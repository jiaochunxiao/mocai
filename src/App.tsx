import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { EditorView } from '@codemirror/view'
import TopBar from './components/TopBar'
import Sidebar from './components/Sidebar'
import Editor from './components/Editor'
import Preview from './components/Preview'
import StatusBar from './components/StatusBar'
import SettingsDialog from './components/SettingsDialog'
import PublishDialog from './components/PublishDialog'
import { renderMarkdown } from './lib/renderer'
import { getTheme } from './lib/themes'
import { copyRichText, copyPlainText } from './lib/clipboard'
import { fileToBase64, api } from './lib/api'
import {
  loadDrafts,
  loadPrefs,
  loadCurrentId,
  saveDrafts,
  saveCurrentId,
  savePrefs,
  newId,
} from './lib/storage'
import type { Draft, Prefs } from './lib/storage'
import { SAMPLE_MD } from './lib/sample'

function deriveTitle(md: string): string {
  const h1 = md.match(/^#\s+(.+)$/m)?.[1]
  const line = (h1 ?? md.split('\n').find((l) => l.trim()) ?? '').trim()
  return line.replace(/^[#>\-*\s]+/, '').replace(/[*`~\[\]()]/g, '').slice(0, 24) || '未命名'
}

export default function App() {
  const [prefs, setPrefs] = useState<Prefs>(() => loadPrefs())
  const [docs, setDocs] = useState<Draft[]>(() => loadDrafts())
  const [currentId, setCurrentId] = useState<string>(() => loadCurrentId() ?? '')
  const [md, setMd] = useState<string>('')
  const [savedAt, setSavedAt] = useState<number | null>(null)
  const [toast, setToast] = useState<{ msg: string; err: boolean; key: number } | null>(null)
  const [stampKey, setStampKey] = useState(0)
  const [showSettings, setShowSettings] = useState(false)
  const [showPublish, setShowPublish] = useState(false)
  const [sidebarHidden, setSidebarHidden] = useState(false)
  const [editorPercent, setEditorPercent] = useState(46)
  const [server, setServer] = useState({ online: false, configured: false })

  const previewRef = useRef<HTMLDivElement | null>(null)
  const editorView = useRef<EditorView | null>(null)
  const syncing = useRef<'none' | 'ed' | 'pv'>('none')
  const saveTimer = useRef<number | null>(null)

  // ---------- 初始化：恢复上次草稿或载入示例 ----------
  useEffect(() => {
    const list = loadDrafts()
    const id = loadCurrentId()
    const cur = (id && list.find((d) => d.id === id)) || list[0]
    if (cur) {
      setCurrentId(cur.id)
      setMd(cur.md)
    } else {
      const d: Draft = { id: newId(), title: deriveTitle(SAMPLE_MD), md: SAMPLE_MD, updatedAt: Date.now() }
      setDocs([d])
      setCurrentId(d.id)
      setMd(SAMPLE_MD)
      saveDrafts([d])
      saveCurrentId(d.id)
    }
  }, [])

  // ---------- 自动保存（防抖） ----------
  useEffect(() => {
    if (!currentId) return
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      setDocs((prev) => {
        const next = prev.some((d) => d.id === currentId)
          ? prev.map((d) => (d.id === currentId ? { ...d, md, title: deriveTitle(md), updatedAt: Date.now() } : d))
          : [...prev, { id: currentId, title: deriveTitle(md), md, updatedAt: Date.now() }]
        saveDrafts(next)
        return next
      })
      saveCurrentId(currentId)
      setSavedAt(Date.now())
    }, 600)
  }, [md, currentId])

  useEffect(() => savePrefs(prefs), [prefs])

  // 工作台明亮/暗黑
  useEffect(() => {
    document.documentElement.setAttribute('data-ui', prefs.uiTheme)
  }, [prefs.uiTheme])

  // ---------- 服务状态轮询 ----------
  useEffect(() => {
    let alive = true
    const check = () =>
      api
        .status()
        .then((s) => alive && setServer({ online: true, configured: s.configured }))
        .catch(() => alive && setServer({ online: false, configured: false }))
    check()
    const t = window.setInterval(check, 30000)
    return () => {
      alive = false
      window.clearInterval(t)
    }
  }, [])

  // ---------- 渲染 ----------
  const theme = useMemo(() => getTheme(prefs.themeId), [prefs.themeId])
  const { html } = useMemo(
    () =>
      renderMarkdown(md, theme, {
        fontSize: prefs.fontSize,
        lineHeight: prefs.lineHeight,
        paragraphSpace: prefs.paragraphSpace,
        letterSpacing: prefs.letterSpacing,
        footnotes: prefs.footnotes,
        macCode: prefs.macCode,
        codeThemeId: prefs.codeThemeId,
      }),
    [md, theme, prefs],
  )
  const wordCount = useMemo(() => md.replace(/\s/g, '').length, [md])
  const readMin = Math.max(1, Math.round(wordCount / 400))

  // ---------- Toast ----------
  const showToast = useCallback((msg: string, err = false) => {
    setToast({ msg, err, key: Date.now() })
  }, [])
  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(null), 2400)
    return () => window.clearTimeout(t)
  }, [toast])

  // ---------- 动作 ----------
  const handleCopy = useCallback(async () => {
    const ok = await copyRichText(html)
    if (ok) {
      setStampKey((k) => k + 1)
      showToast('已复制，去公众号后台粘贴即可')
    } else {
      showToast('复制失败，请用导出 HTML 代替', true)
    }
  }, [html, showToast])

  const handleExport = useCallback(
    (kind: 'html' | 'md' | 'html-source') => {
      const name = deriveTitle(md)
      if (kind === 'md') {
        download(`${name}.md`, md, 'text/markdown')
        showToast('已导出 Markdown')
        return
      }
      if (kind === 'html-source') {
        copyPlainText(html).then((ok) => showToast(ok ? 'HTML 源码已复制' : '复制失败', !ok))
        return
      }
      const doc = `<!doctype html>
<html lang="zh-CN">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${name}</title>
<style>body{margin:0;background:#f5f4f0;display:flex;justify-content:center;}main{min-width:0;max-width:677px;background:#fff;padding:32px 24px 60px;min-height:100vh;}</style>
</head>
<body><main>${html}</main></body>
</html>`
      download(`${name}.html`, doc, 'text/html')
      showToast('已导出 HTML')
    },
    [md, html, showToast],
  )

  const handleImportFile = useCallback(
    (file: File) => {
      file.text().then((text) => {
        const d: Draft = { id: newId(), title: deriveTitle(text) || file.name, md: text, updatedAt: Date.now() }
        setDocs((prev) => {
          const next = [...prev, d]
          saveDrafts(next)
          return next
        })
        setCurrentId(d.id)
        saveCurrentId(d.id)
        setMd(text)
        showToast(`已导入「${d.title}」`)
      })
    },
    [showToast],
  )

  const handleOpenDraft = useCallback(
    (id: string) => {
      const d = docs.find((x) => x.id === id)
      if (!d) return
      setCurrentId(id)
      saveCurrentId(id)
      setMd(d.md)
    },
    [docs],
  )

  const handleNewDraft = useCallback(() => {
    const d: Draft = { id: newId(), title: '未命名', md: '', updatedAt: Date.now() }
    setDocs((prev) => {
      const next = [...prev, d]
      saveDrafts(next)
      return next
    })
    setCurrentId(d.id)
    saveCurrentId(d.id)
    setMd('')
  }, [])

  const handleDeleteDraft = useCallback(
    (id: string) => {
      setDocs((prev) => {
        const next = prev.filter((d) => d.id !== id)
        saveDrafts(next)
        return next
      })
      if (id === currentId) {
        const rest = docs.filter((d) => d.id !== id)
        const next = rest[0]
        if (next) {
          setCurrentId(next.id)
          saveCurrentId(next.id)
          setMd(next.md)
        } else {
          handleNewDraft()
        }
      }
      showToast('草稿已删除')
    },
    [docs, currentId, showToast, handleNewDraft],
  )

  const handlePasteImage = useCallback(
    (file: File) => {
      fileToBase64(file).then((b64) => {
        const view = editorView.current
        if (!view) return
        const pos = view.state.selection.main.to
        view.dispatch({ changes: { from: pos, insert: `\n![${file.name}](data:${file.type};base64,${b64})\n` } })
        showToast('图片已插入（base64，发布时会自动转存微信）')
      })
    },
    [showToast],
  )

  // ---------- 滚动同步 ----------
  const onEditorScrollRatio = useCallback(
    (ratio: number) => {
      if (!prefs.syncScroll || syncing.current === 'pv') return
      const el = previewRef.current
      if (!el) return
      syncing.current = 'ed'
      const max = el.scrollHeight - el.clientHeight
      el.scrollTop = ratio * max
      window.requestAnimationFrame(() => (syncing.current = 'none'))
    },
    [prefs.syncScroll],
  )

  useEffect(() => {
    const el = previewRef.current
    if (!el) return
    const onScroll = () => {
      if (!prefs.syncScroll || syncing.current === 'ed') return
      const view = editorView.current
      if (!view) return
      syncing.current = 'pv'
      const max = view.scrollDOM.scrollHeight - view.scrollDOM.clientHeight
      const pMax = el.scrollHeight - el.clientHeight
      view.scrollDOM.scrollTop = pMax > 0 ? (el.scrollTop / pMax) * max : 0
      window.requestAnimationFrame(() => (syncing.current = 'none'))
    }
    el.addEventListener('scroll', onScroll)
    return () => el.removeEventListener('scroll', onScroll)
  }, [prefs.syncScroll])

  // ---------- 分栏拖拽 ----------
  const dragState = useRef<{ startX: number; startPercent: number } | null>(null)
  const onDividerDown = (e: React.MouseEvent) => {
    dragState.current = { startX: e.clientX, startPercent: editorPercent }
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
  }
  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!dragState.current) return
      const dx = e.clientX - dragState.current.startX
      const next = dragState.current.startPercent + (dx / window.innerWidth) * 100
      setEditorPercent(Math.min(72, Math.max(24, next)))
    }
    const up = () => {
      if (!dragState.current) return
      dragState.current = null
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
    }
  }, [])

  const patchPrefs = useCallback((patch: Partial<Prefs>) => setPrefs((p) => ({ ...p, ...patch })), [])
  const toggleUiTheme = useCallback(
    () => setPrefs((p) => ({ ...p, uiTheme: p.uiTheme === 'light' ? 'ink' : 'light' })),
    [],
  )

  return (
    <div className="app">
      <TopBar
        onCopy={handleCopy}
        onPublish={() => setShowPublish(true)}
        onImportFile={handleImportFile}
        onExport={handleExport}
        onSettings={() => setShowSettings(true)}
        onToggleSidebar={() => setSidebarHidden((v) => !v)}
        uiTheme={prefs.uiTheme}
        onToggleUiTheme={toggleUiTheme}
      />
      <div className="main">
        <Sidebar
          themeId={prefs.themeId}
          onThemeChange={(id) => patchPrefs({ themeId: id })}
          codeThemeId={prefs.codeThemeId}
          onCodeThemeChange={(id) => patchPrefs({ codeThemeId: id })}
          drafts={docs}
          currentId={currentId}
          onOpenDraft={handleOpenDraft}
          onDeleteDraft={handleDeleteDraft}
          onNewDraft={handleNewDraft}
          hidden={sidebarHidden}
        />
        <div className="workspace">
          <div className="pane" style={{ flex: `0 0 ${editorPercent}%` }}>
            <Editor
              value={md}
              onChange={setMd}
              onReady={(v) => (editorView.current = v)}
              onScrollRatio={onEditorScrollRatio}
              onPasteImage={handlePasteImage}
            />
          </div>
          <div
            className={`divider ${dragState.current ? 'dragging' : ''}`}
            onMouseDown={onDividerDown}
          />
          <Preview
            html={html}
            canvas={prefs.canvas}
            onCanvasChange={(c) => patchPrefs({ canvas: c })}
            syncScroll={prefs.syncScroll}
            onSyncScrollChange={(v) => patchPrefs({ syncScroll: v })}
            stampKey={stampKey}
            scrollRef={(el) => (previewRef.current = el)}
          />
        </div>
      </div>
      <StatusBar
        wordCount={wordCount}
        readMin={readMin}
        savedAt={savedAt}
        serverOnline={server.online}
        serverConfigured={server.configured}
      />
      {showSettings && <SettingsDialog prefs={prefs} onChange={patchPrefs} onClose={() => setShowSettings(false)} />}
      {showPublish && (
        <PublishDialog html={html} markdown={md} onClose={() => setShowPublish(false)} onToast={showToast} />
      )}
      {toast && (
        <div className={`toast ${toast.err ? 'err' : ''}`} key={toast.key}>
          {toast.msg}
        </div>
      )}
    </div>
  )
}

function download(name: string, content: string, mime: string): void {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  URL.revokeObjectURL(url)
}
