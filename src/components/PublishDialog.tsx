import { useEffect, useMemo, useRef, useState } from 'react'
import { api, fileToBase64 } from '../lib/api'
import type { ServerStatus } from '../lib/api'

interface Props {
  html: string
  markdown: string
  onClose: () => void
  onToast: (msg: string, err?: boolean) => void
}

interface LogLine {
  text: string
  kind: 'info' | 'ok' | 'err'
}

/** 从渲染结果里提取第一张图片（外链或 base64） */
function firstImageSrc(html: string): { src: string; isData: boolean } | null {
  const m = html.match(/<img[^>]+src="([^"]+)"/)
  if (!m) return null
  const src = m[1]
  return { src, isData: src.startsWith('data:') }
}

function stripTags(s: string): string {
  return s.replace(/<[^>]+>/g, '')
}

export default function PublishDialog({ html, markdown, onClose, onToast }: Props) {
  const [status, setStatus] = useState<ServerStatus | null>(null)
  const [checking, setChecking] = useState(true)

  const titleGuess = useMemo(() => {
    const h1 = markdown.match(/^#\s+(.+)$/m)?.[1]
    const firstLine = markdown.split('\n').find((l) => l.trim())?.trim() ?? ''
    return stripTags(h1 ?? firstLine.replace(/^#+\s*/, '')).slice(0, 30)
  }, [markdown])

  const digestGuess = useMemo(() => {
    const para = markdown
      .split('\n\n')
      .map((s) => stripTags(s).replace(/[#>*`\-|\n]/g, '').trim())
      .find((s) => s.length > 10)
    return (para ?? '').slice(0, 118)
  }, [markdown])

  const [title, setTitle] = useState(titleGuess)
  const [author, setAuthor] = useState('')
  const [digest, setDigest] = useState(digestGuess)
  const [sourceUrl, setSourceUrl] = useState('')
  const [openComment, setOpenComment] = useState(true)
  const [fansOnly, setFansOnly] = useState(false)

  const [coverData, setCoverData] = useState<{ base64: string; filename: string } | null>(null)
  const [coverId, setCoverId] = useState('')
  const [logs, setLogs] = useState<LogLine[]>([])
  const [busy, setBusy] = useState(false)
  const [draftMediaId, setDraftMediaId] = useState('')
  const logRef = useRef<HTMLDivElement>(null)
  const coverFileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    let alive = true
    let tries = 0
    const check = async (): Promise<void> => {
      tries++
      try {
        const s = await api.status()
        if (alive) {
          setStatus({ ...s, online: true })
          setChecking(false)
        }
      } catch {
        // dev 代理偶发瞬断，重试几次再判定离线
        if (alive && tries < 4) window.setTimeout(check, 900)
        else if (alive) {
          setStatus({ online: false, configured: false })
          setChecking(false)
        }
      }
    }
    check()
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    logRef.current?.scrollTo(0, 1e6)
  }, [logs])

  const log = (text: string, kind: LogLine['kind'] = 'info') => setLogs((l) => [...l, { text, kind }])

  const contentTooLong = useMemo(() => {
    const plain = html.replace(/<[^>]+>/g, '')
    return plain.length > 19000
  }, [html])

  async function pickCoverFromFile(): Promise<void> {
    return new Promise((resolve) => {
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = 'image/*'
      input.onchange = async () => {
        const f = input.files?.[0]
        if (f) {
          setCoverData({ base64: await fileToBase64(f), filename: f.name })
        }
        resolve()
      }
      input.click()
    })
  }

  async function useFirstArticleImage(): Promise<void> {
    const img = firstImageSrc(html)
    if (!img) {
      onToast('正文里没有可用的图片', true)
      return
    }
    if (img.isData) {
      const filename = 'cover.png'
      setCoverData({ base64: img.src.slice(img.src.indexOf(',') + 1), filename })
    } else {
      try {
        setBusy(true)
        log('正在取正文首图…')
        const blob = await (await fetch(img.src)).blob()
        setCoverData({ base64: await fileToBase64(blob), filename: 'cover.jpg' })
        setBusy(false)
      } catch {
        setBusy(false)
        onToast('首图拉取失败，请手动上传封面', true)
      }
    }
  }

  /** 上传封面 → 返回 thumb_media_id */
  async function ensureCover(): Promise<string> {
    if (coverId) return coverId
    if (!coverData) throw new Error('请先设置封面图')
    log('上传封面到永久素材库…')
    const r = await api.uploadCover(coverData.base64, coverData.filename)
    setCoverId(r.mediaId)
    log(`封面已上传（media_id: ${r.mediaId.slice(0, 12)}…）`, 'ok')
    return r.mediaId
  }

  async function saveDraft(): Promise<string> {
    if (!title.trim()) throw new Error('标题不能为空')
    if (!coverData && !coverId) throw new Error('请先设置封面图')
    if (contentTooLong) throw new Error('正文超过 2 万字符限制，请精简后重试')

    log('预处理正文图片（外部/本地图会转存到微信）…')
    const prepared = await api.prepareContent(html)
    log(`正文就绪，转存图片 ${prepared.uploaded} 张`, 'ok')

    const thumbMediaId = await ensureCover()
    log('创建草稿…')
    const r = await api.addDraft({
      title: title.trim().slice(0, 32),
      author: author.trim().slice(0, 16),
      digest: digest.trim().slice(0, 120),
      content: prepared.html,
      thumbMediaId,
      sourceUrl: sourceUrl.trim(),
      needOpenComment: openComment ? 1 : 0,
      onlyFansCanComment: fansOnly ? 1 : 0,
    })
    setDraftMediaId(r.mediaId)
    log(`草稿已创建（media_id: ${r.mediaId.slice(0, 12)}…），可到公众平台后台查看`, 'ok')
    return r.mediaId
  }

  async function handleSaveDraft(): Promise<void> {
    if (busy) return
    setBusy(true)
    setLogs([])
    try {
      await saveDraft()
      onToast('已存入公众号草稿箱')
    } catch (e) {
      log(String((e as Error).message), 'err')
      onToast((e as Error).message, true)
    } finally {
      setBusy(false)
    }
  }

  async function handlePublish(): Promise<void> {
    if (busy) return
    setBusy(true)
    setLogs([])
    try {
      const mediaId = await saveDraft()
      log('提交发布（仅认证公众号可用）…')
      const r = await api.publish(mediaId)
      log(`发布任务已提交（publish_id: ${r.publishId.slice(0, 12)}…），微信审核通过后自动发表`, 'ok')
      onToast('已提交发布')
    } catch (e) {
      log(String((e as Error).message), 'err')
      onToast((e as Error).message, true)
    } finally {
      setBusy(false)
    }
  }

  const configured = status?.online && status?.configured

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog">
        <div className="dialog-head">
          <h3>发布到公众号</h3>
          <span className="sub">通过本机代理调用草稿箱接口，密钥不出本机</span>
          <button className="close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="dialog-body">
          {checking && <div className="setup-box">正在连接本机发布服务…</div>}

          {status && !status.online && (
            <div className="setup-box">
              本机发布服务未启动，一键发布暂不可用（<b>复制排版</b>不受影响）。启动方法：
              <ol>
                <li>
                  在项目目录运行 <code>npm run server</code>（默认端口 8787）
                </li>
                <li>
                  复制 <code>server/wx.config.example.json</code> 为 <code>wx.config.json</code>，填入 AppID 与
                  AppSecret
                </li>
                <li>
                  到「公众平台 › 设置与开发 › 基本配置」把本机公网 IP 加入 <b>IP 白名单</b>
                </li>
                <li>刷新本页面即可使用「存入草稿箱 / 提交发布」</li>
              </ol>
            </div>
          )}

          {status?.online && !status.configured && (
            <div className="setup-box">
              服务已启动，但还没有配置公众号密钥：复制 <code>server/wx.config.example.json</code> 为{' '}
              <code>server/wx.config.json</code>，填入 AppID / AppSecret 后重启 <code>npm run server</code>。
            </div>
          )}

          {configured && (
            <>
              <div className="field">
                <label>标题（≤32 字，必填）</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={32} />
              </div>
              <div className="field">
                <label>作者（≤16 字）</label>
                <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} maxLength={16} />
              </div>
              <div className="field">
                <label>摘要（≤120 字，留空则自动抓取正文开头）</label>
                <textarea value={digest} onChange={(e) => setDigest(e.target.value)} maxLength={120} />
              </div>
              <div className="field">
                <label>封面图（必填，会上传为永久素材）</label>
                <div className="cover-row">
                  <div className="cover-preview">
                    {coverData ? (
                      <img
                        src={`data:image/*;base64,${coverData.base64}`}
                        alt="封面"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      '未设置'
                    )}
                  </div>
                  <div>
                    <button className="btn" style={{ color: '#33302a', background: '#efe9db', marginRight: 8 }} onClick={pickCoverFromFile}>
                      上传本地图片
                    </button>
                    <button className="btn" style={{ color: '#33302a', background: '#efe9db' }} onClick={useFirstArticleImage}>
                      用正文第一张图
                    </button>
                    <div className="hint">封面会先传到公众号素材库（material/add_material）。</div>
                  </div>
                </div>
              </div>
              <div className="field">
                <label>「阅读原文」链接（可选）</label>
                <input type="text" value={sourceUrl} onChange={(e) => setSourceUrl(e.target.value)} placeholder="https://" />
              </div>
              <div className="field" style={{ display: 'flex', gap: 22 }}>
                <span className={`switch ${openComment ? 'on' : ''}`} onClick={() => setOpenComment((v) => !v)}>
                  <span className="track" />
                  打开评论
                </span>
                <span className={`switch ${fansOnly ? 'on' : ''}`} onClick={() => setFansOnly((v) => !v)}>
                  <span className="track" />
                  仅粉丝可评论
                </span>
              </div>
              {contentTooLong && (
                <div className="hint" style={{ color: '#b43a26' }}>
                  正文超过约 2 万字符，超出微信草稿接口限制，请精简。
                </div>
              )}
              {logs.length > 0 && (
                <div className="step-log" ref={logRef}>
                  {logs.map((l, i) => (
                    <div key={i} className={l.kind}>
                      {l.text}
                    </div>
                  ))}
                </div>
              )}
              <div className="hint" style={{ marginTop: 10 }}>
                说明：正文中的外部图片链接会被微信过滤，代理会先经 <code style={{ fontFamily: 'inherit' }}>uploadimg</code>{' '}
                转存为微信地址；「提交发布」需要已认证的公众号，未认证账号请用「存入草稿箱」后到后台手动群发。
              </div>
            </>
          )}
        </div>
        <div className="dialog-foot">
          <button className="btn" style={{ color: '#33302a' }} onClick={onClose}>
            取消
          </button>
          {configured && (
            <>
              <button className="btn outline" disabled={busy} onClick={handleSaveDraft}>
                {busy ? '处理中…' : '存入草稿箱'}
              </button>
              <button className="btn primary" disabled={busy} onClick={handlePublish}>
                {busy ? '处理中…' : '提交发布'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
