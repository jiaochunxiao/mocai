/**
 * 墨裁 · 本机发布代理
 *
 * 为什么需要它：
 *  1. 公众号接口不允许跨域，浏览器无法直接调用；
 *  2. AppSecret 只应存在本机，不进前端代码；
 *  3. 微信要求调用方 IP 在白名单里，本机代理方便对准白名单。
 *
 * 提供能力：
 *  - access_token 获取与缓存（有效期 2h，提前 5min 刷新）
 *  - 正文图片转存（media/uploadimg）：base64 / 外链 → 微信 URL（外链图会被草稿接口过滤）
 *  - 封面永久素材上传（material/add_material）→ thumb_media_id
 *  - 新建草稿（draft/add）
 *  - 提交发布（freepublish/submit，仅已认证公众号）
 *  - 顺带静态托管 dist/（npm run build && npm start 即单进程使用）
 *
 * 配置：复制 wx.config.example.json 为 wx.config.json（本目录），或用环境变量
 *       WX_APPID / WX_SECRET / PORT。
 */
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DIST = path.join(__dirname, '..', 'dist')

// ---------- 配置 ----------
let config = null
try {
  config = JSON.parse(fs.readFileSync(path.join(__dirname, 'wx.config.json'), 'utf8'))
  if (!config.appid || !config.appsecret) config = null
} catch {
  config = null
}
if (!config && process.env.WX_APPID && process.env.WX_SECRET) {
  config = { appid: process.env.WX_APPID, appsecret: process.env.WX_SECRET }
}
const PORT = Number(process.env.PORT || config?.port || 8787)

// ---------- access_token 缓存 ----------
let tokenCache = { token: '', expiresAt: 0 }

async function getAccessToken() {
  if (!config) {
    const e = new Error('尚未配置 AppID/AppSecret：复制 server/wx.config.example.json 为 wx.config.json 并填写后重启')
    e.friendly = true
    throw e
  }
  if (tokenCache.token && Date.now() < tokenCache.expiresAt) return tokenCache.token
  const url =
    `https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential` +
    `&appid=${encodeURIComponent(config.appid)}&secret=${encodeURIComponent(config.appsecret)}`
  const j = await (await fetch(url)).json()
  if (!j.access_token) throw wxError(j)
  tokenCache = { token: j.access_token, expiresAt: Date.now() + (j.expires_in - 300) * 1000 }
  return tokenCache.token
}

const ERR_HINTS = {
  40001: 'AppSecret 不正确（或刚重置过），请到「设置与开发 › 基本配置」核对',
  40013: 'AppID 无效',
  40125: 'AppSecret 无效',
  40164: '调用 IP 不在白名单：请到「基本配置 › IP白名单」添加本机公网 IP',
  48001: '该公众号无此接口权限（发布接口需要已认证的公众号；未认证账号请用「存入草稿箱」）',
  45009: '调用频率超限，稍后再试',
  40007: 'media_id 无效：封面素材上传可能失败了',
}

function wxError(j) {
  const hint = ERR_HINTS[j.errcode] ? `（提示：${ERR_HINTS[j.errcode]}）` : ''
  const e = new Error(`微信接口错误 ${j.errcode}：${j.errmsg || '未知错误'}${hint}`)
  e.friendly = true
  return e
}

// ---------- 微信调用 ----------
async function uploadImage(buffer, filename, kind) {
  const token = await getAccessToken()
  const endpoint = kind === 'material' ? 'material/add_material?type=image' : 'media/uploadimg'
  const fd = new FormData()
  fd.append('media', new Blob([buffer]), filename || 'image.png')
  const res = await fetch(`https://api.weixin.qq.com/cgi-bin/${endpoint}&access_token=${token}`, {
    method: 'POST',
    body: fd,
  })
  const j = await res.json()
  if (kind === 'material' && j.media_id) return { mediaId: j.media_id }
  if (kind !== 'material' && j.url) return { url: j.url }
  throw wxError(j)
}

async function wechatPost(pathname, payload) {
  const token = await getAccessToken()
  const res = await fetch(`https://api.weixin.qq.com/cgi-bin/${pathname}?access_token=${token}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const j = await res.json()
  if (j.errcode && j.errcode !== 0) throw wxError(j)
  return j
}

/** 把正文里的 base64 / 外链图片全部转存为微信 URL */
async function prepareContent(html) {
  const imgRe = /<img[^>]+src="(data:image\/[a-zA-Z+.-]+;base64,[^"]+|https?:\/\/[^"]+)"/g
  const seen = new Map()
  let uploaded = 0
  const cache = new Map()
  const jobs = []
  let m
  while ((m = imgRe.exec(html))) {
    const src = m[1]
    if (seen.has(src)) continue
    seen.set(src, true)
    jobs.push(
      (async () => {
        try {
          let buffer
          let ext = 'png'
          if (src.startsWith('data:')) {
            const head = src.slice(5, src.indexOf(';'))
            ext = head.split('/')[1] || 'png'
            buffer = Buffer.from(src.slice(src.indexOf(',') + 1), 'base64')
          } else {
            const res = await fetch(src, { signal: AbortSignal.timeout(15000) })
            if (!res.ok) throw new Error(`拉取失败 ${res.status}`)
            const ct = res.headers.get('content-type') || 'image/jpeg'
            ext = ct.includes('png') ? 'png' : ct.includes('gif') ? 'gif' : ct.includes('webp') ? 'webp' : 'jpg'
            buffer = Buffer.from(await res.arrayBuffer())
          }
          if (buffer.length > 10 * 1024 * 1024) throw new Error('图片超过 10MB')
          const { url } = await uploadImage(buffer, `img.${ext}`, 'uploadimg')
          cache.set(src, url)
          uploaded++
        } catch (e) {
          console.error(`[prepare] 图片转存失败: ${src.slice(0, 60)}… →`, e.message)
        }
      })(),
    )
  }
  await Promise.all(jobs)
  const out = html.replace(imgRe, (whole, src) => (cache.get(src) ? whole.replace(src, cache.get(src)) : whole))
  return { html: out, uploaded }
}

// ---------- HTTP 基础 ----------
function send(res, code, data) {
  const body = JSON.stringify(data)
  res.writeHead(code, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
  })
  res.end(body)
}

function readBody(req, limit = 25 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    req.on('data', (c) => {
      size += c.length
      if (size > limit) {
        reject(new Error('请求体过大'))
        req.destroy()
        return
      }
      chunks.push(c)
    })
    req.on('end', () => resolve(Buffer.concat(chunks)))
    req.on('error', reject)
  })
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
}

// ---------- 路由 ----------
async function handleApi(req, res, pathname) {
  const route = `${req.method} ${pathname}`
  try {
    if (route === 'GET /api/wx/status') {
      return send(res, 200, {
        configured: !!config,
        appid: config?.appid ? `${config.appid.slice(0, 6)}…` : undefined,
      })
    }

    if (route === 'POST /api/wx/uploadimg') {
      const { base64, filename } = JSON.parse((await readBody(req)).toString() || '{}')
      if (!base64) return send(res, 400, { error: '缺少 base64 图片数据' })
      return send(res, 200, await uploadImage(Buffer.from(base64, 'base64'), filename, 'uploadimg'))
    }

    if (route === 'POST /api/wx/cover') {
      const { base64, filename } = JSON.parse((await readBody(req)).toString() || '{}')
      if (!base64) return send(res, 400, { error: '缺少 base64 图片数据' })
      return send(res, 200, await uploadImage(Buffer.from(base64, 'base64'), filename, 'material'))
    }

    if (route === 'POST /api/wx/prepare') {
      const { html } = JSON.parse((await readBody(req)).toString() || '{}')
      if (typeof html !== 'string') return send(res, 400, { error: '缺少 html' })
      return send(res, 200, await prepareContent(html))
    }

    if (route === 'POST /api/wx/draft') {
      const b = JSON.parse((await readBody(req)).toString() || '{}')
      const article = {
        title: b.title,
        content: b.content,
        thumb_media_id: b.thumbMediaId,
        need_open_comment: b.needOpenComment ?? 0,
        only_fans_can_comment: b.onlyFansCanComment ?? 0,
      }
      if (b.author) article.author = b.author
      if (b.digest) article.digest = b.digest
      if (b.sourceUrl) article.content_source_url = b.sourceUrl
      const j = await wechatPost('draft/add', { articles: [article] })
      return send(res, 200, { mediaId: j.media_id })
    }

    if (route === 'POST /api/wx/publish') {
      const { mediaId } = JSON.parse((await readBody(req)).toString() || '{}')
      if (!mediaId) return send(res, 400, { error: '缺少 mediaId（先存草稿）' })
      const j = await wechatPost('freepublish/submit', { media_id: mediaId })
      return send(res, 200, { publishId: j.publish_id })
    }

    return send(res, 404, { error: `未知接口 ${route}` })
  } catch (e) {
    console.error('[api]', route, e.message)
    return send(res, e.friendly ? 400 : 500, { error: e.friendly ? e.message : `服务内部错误：${e.message}` })
  }
}

function serveStatic(req, res, pathname) {
  let file = pathname === '/' ? '/index.html' : pathname
  let full = path.join(DIST, file)
  if (!fs.existsSync(full) || fs.statSync(full).isDirectory()) {
    full = path.join(DIST, 'index.html') // SPA fallback
  }
  if (!fs.existsSync(full)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
    return res.end('dist/ 不存在：请先 npm run build，或开发模式用 npm run dev')
  }
  const ext = path.extname(full).toLowerCase()
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' })
  fs.createReadStream(full).pipe(res)
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)
  const pathname = decodeURIComponent(url.pathname)

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    })
    return res.end()
  }

  if (pathname.startsWith('/api/')) return handleApi(req, res, pathname)
  if (req.method !== 'GET') return send(res, 404, { error: 'Not Found' })
  serveStatic(req, res, pathname)
})

server.listen(PORT, () => {
  console.log(`\n  墨裁发布代理已启动: http://127.0.0.1:${PORT}`)
  console.log(`  公众号密钥: ${config ? `已配置（${config.appid.slice(0, 8)}…）` : '未配置 —— 复制 server/wx.config.example.json 为 wx.config.json 并填写'}`)
  console.log(`  注意: 调用微信接口的出口 IP 需加入公众号后台的 IP 白名单\n`)
})
