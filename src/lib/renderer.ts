import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js/lib/common'
import type { Theme } from './themes/types'
import { getCodeTheme, inlineHighlight, MONO } from './themes/codeThemes'

export interface RenderOptions {
  /** 基准字号 px */
  fontSize: number
  /** 行距倍数 */
  lineHeight: number
  /** 段间距 px */
  paragraphSpace: number
  /** 字间距 px */
  letterSpacing: number
  /** 外链转文末脚注（公众号不支持外链） */
  footnotes: boolean
  /** Mac 风格代码块（红黄绿圆点 + 语言标签） */
  macCode: boolean
  codeThemeId: string
}

export interface FootnoteItem {
  index: number
  href: string
  text: string
}

export interface RenderResult {
  html: string
  footnotes: FootnoteItem[]
}

export const DEFAULT_RENDER_OPTIONS: RenderOptions = {
  fontSize: 15,
  lineHeight: 1.75,
  paragraphSpace: 16,
  letterSpacing: 0,
  footnotes: true,
  macCode: true,
  codeThemeId: 'github',
}

type Env = { __bqStack?: boolean[] }

function findClose(tokens: { nesting: number }[], idx: number): number {
  let depth = 1
  for (let i = idx + 1; i < tokens.length; i++) {
    const n = tokens[i].nesting
    if (n === 1) depth++
    else if (n === -1) {
      depth--
      if (depth === 0) return i
    }
  }
  return tokens.length - 1
}

function isExternalFootnote(href: string): boolean {
  return /^https?:\/\//i.test(href)
}

/**
 * 哨兵 token：markdown-it 的 render 循环缓存了数组长度，不能 splice，
 * 把已消费的 token 原位替换成 __consumed（规则返回空串）最安全。
 */
function consume(tokens: { type: string }[], from: number, count: number): void {
  for (let i = from; i < from + count && i < tokens.length; i++) {
    ;(tokens[i] as unknown as { type: string }).type = '__consumed'
  }
}

export function renderMarkdown(src: string, theme: Theme, userOpts?: Partial<RenderOptions>): RenderResult {
  const opts: RenderOptions = { ...DEFAULT_RENDER_OPTIONS, ...userOpts }
  const s = theme.styles
  const ct = getCodeTheme(opts.codeThemeId)
  const footnotes: FootnoteItem[] = []

  const md = new MarkdownIt({ html: true, breaks: false, linkify: false })

  const radius = s.codeRadius || '6px'
  const mono = MONO

  // ---------- 代码块 ----------
  md.renderer.rules.fence = (tokens, idx) => {
    const token = tokens[idx]
    const code = token.content
    const info = (token.info || '').trim().split(/\s+/)[0].toLowerCase()
    let hl: string
    if (info && hljs.getLanguage(info)) {
      try {
        hl = hljs.highlight(code, { language: info, ignoreIllegals: true }).value
      } catch {
        hl = md.utils.escapeHtml(code)
      }
    } else {
      hl = md.utils.escapeHtml(code)
    }
    hl = inlineHighlight(hl, ct)

    const header = opts.macCode
      ? `<section style="display:flex;align-items:center;padding:9px 12px 8px;border-bottom:1px solid rgba(128,128,128,.18);">` +
        `<span style="width:11px;height:11px;border-radius:50%;background:#FF5F56;display:inline-block;"></span>` +
        `<span style="width:11px;height:11px;border-radius:50%;background:#FFBD2E;display:inline-block;margin-left:7px;"></span>` +
        `<span style="width:11px;height:11px;border-radius:50%;background:#27C93F;display:inline-block;margin-left:7px;"></span>` +
        (info
          ? `<span style="margin-left:auto;font-size:12px;color:${ct.color};opacity:.55;${mono}">${md.utils.escapeHtml(info)}</span>`
          : '') +
        `</section>`
      : ''

    const footer =
      !opts.macCode && info
        ? `<section style="${s.codeFooter}">${md.utils.escapeHtml(info)}</section>`
        : ''

    return (
      `<section style="${s.pre};background:${ct.bg};border-radius:${radius};overflow:hidden;">` +
      header +
      `<pre style="margin:0;padding:12px 14px;overflow-x:auto;background:transparent;">` +
      `<code style="${mono}font-size:0.86em;line-height:1.7;white-space:pre;display:block;background:transparent;color:${ct.color};${s.codeBlock}">${hl}</code>` +
      `</pre>` +
      footer +
      `</section>`
    )
  }

  // ---------- 标题 ----------
  // 渲染完标题内部后把 inline/close 两个 token 置为哨兵，避免外层循环二次渲染
  md.renderer.rules.heading_open = (tokens, idx, options, env, self) => {
    const level = Number(tokens[idx].tag.slice(1)) as 1 | 2 | 3 | 4
    const inline = tokens[idx + 1]
    const html = inline && inline.children ? self.renderInline(inline.children, options, env) : ''
    consume(tokens, idx + 1, 2)
    const custom = theme.heading ? theme.heading(level, html) : ''
    if (custom) return custom
    return `<h${level} style="${s[`h${level}`]}">${html}</h${level}>`
  }
  md.renderer.rules['__consumed' as never] = (() => '') as never

  // ---------- 引用块 ----------
  // 整块渲染后把内部 token 置为哨兵；__bqStack 支持嵌套引用
  md.renderer.rules.blockquote_open = (tokens, idx, options, env, self) => {
    const close = findClose(tokens, idx)
    const stack = ((env as Env).__bqStack ??= [])
    stack.push(true)
    const inner = self.render(tokens.slice(idx + 1, close), options, env)
    stack.pop()
    consume(tokens, idx + 1, close - idx - 1)
    if (theme.blockquoteWrap) return theme.blockquoteWrap(inner)
    return `<blockquote style="${s.blockquote}">${inner}`
  }
  md.renderer.rules.blockquote_close = () => (theme.blockquoteWrap ? '' : '</blockquote>')

  // ---------- 段落（引用块内用独立样式） ----------
  md.renderer.rules.paragraph_open = (_t, _i, _o, env) => {
    if ((env as Env).__bqStack?.length) return `<p style="${s.blockquoteP}">`
    return `<p style="${s.p};margin-bottom:${opts.paragraphSpace}px">`
  }
  md.renderer.rules.paragraph_close = () => '</p>'

  // ---------- 列表 ----------
  md.renderer.rules.bullet_list_open = () => `<ul style="${s.ul}">`
  md.renderer.rules.bullet_list_close = () => '</ul>'
  md.renderer.rules.ordered_list_open = () => `<ol style="${s.ol}">`
  md.renderer.rules.ordered_list_close = () => '</ol>'
  md.renderer.rules.list_item_open = () => `<li style="${s.li}">`
  md.renderer.rules.list_item_close = () => '</li>'

  // ---------- 行内 ----------
  md.renderer.rules.code_inline = (tokens, idx) =>
    `<code style="${s.codeInline}">${md.utils.escapeHtml(tokens[idx].content)}</code>`

  md.renderer.rules.strong_open = () => `<strong style="${s.strong}">`
  md.renderer.rules.strong_close = () => '</strong>'
  md.renderer.rules.em_open = () => `<em style="${s.em}">`
  md.renderer.rules.em_close = () => '</em>'
  md.renderer.rules.s_open = () => `<s style="${s.del}">`
  md.renderer.rules.s_close = () => '</s>'

  // ---------- 链接（外链可转文末脚注） ----------
  md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const href = tokens[idx].attrGet('href') || ''
    const close = findClose(tokens, idx)
    const inner = self.renderInline(tokens.slice(idx + 1, close), options, env)
    consume(tokens, idx + 1, close - idx - 1)
    if (opts.footnotes && isExternalFootnote(href)) {
      const text = inner.replace(/<[^>]+>/g, '') || href
      const index = footnotes.length + 1
      footnotes.push({ index, href, text })
      return (
        `<span style="${s.link}">${inner}</span>` +
        `<sup style="font-size:0.72em;opacity:.65;">[${index}]</sup>`
      )
    }
    return `<a href="${md.utils.escapeHtml(href)}" style="${s.link}">${inner}</a>`
  }
  md.renderer.rules.link_close = () => ''

  // ---------- 图片 ----------
  md.renderer.rules.image = (tokens, idx, options, env, self) => {
    const token = tokens[idx]
    const src = token.attrGet('src') || ''
    const alt = token.children ? self.renderInlineAsText(token.children, options, env) : ''
    const img = `<img src="${md.utils.escapeHtml(src)}" alt="${md.utils.escapeHtml(alt)}" style="${s.img}" />`
    const caption =
      alt && s.imgCaption
        ? `<section style="${s.imgCaption}">${md.utils.escapeHtml(alt)}</section>`
        : ''
    return `<section style="text-align:center;margin:1.4em 0;">${img}${caption}</section>`
  }

  // ---------- 分隔线 ----------
  md.renderer.rules.hr = () => (theme.hrHtml ? theme.hrHtml() : `<section style="${s.hr}"></section>`)

  // ---------- 表格 ----------
  md.renderer.rules.table_open = () =>
    `<section style="overflow-x:auto;margin:1.4em 0;">` + `<table style="${s.table}">`
  md.renderer.rules.table_close = () => '</table></section>'
  md.renderer.rules.th_open = (tokens, idx) =>
    `<th style="${s.th};${tokens[idx].attrGet('style') || ''}">`
  md.renderer.rules.th_close = () => '</th>'
  md.renderer.rules.td_open = (tokens, idx) =>
    `<td style="${s.td};${tokens[idx].attrGet('style') || ''}">`
  md.renderer.rules.td_close = () => '</td>'

  md.renderer.rules.hardbreak = () => '<br/>'

  const body = md.render(src, {})

  // ---------- 文末引用 ----------
  let footnotesHtml = ''
  if (opts.footnotes && footnotes.length) {
    const rows = footnotes
      .map(
        (f) =>
          `<section style="margin-bottom:4px;">${f.index}. ${md.utils.escapeHtml(f.text)}：<span style="opacity:.6;">${md.utils.escapeHtml(f.href)}</span></section>`,
      )
      .join('')
    footnotesHtml = `<section style="${s.footnote}"><section style="font-weight:bold;margin-bottom:8px;">引用链接</section>${rows}</section>`
  }

  const rootStyle =
    `font-size:${opts.fontSize}px;line-height:${opts.lineHeight};` +
    (opts.letterSpacing > 0 ? `letter-spacing:${opts.letterSpacing}px;` : '')
  const html = `<section style="${rootStyle}">${body}${footnotesHtml}</section>`

  return { html, footnotes }
}
