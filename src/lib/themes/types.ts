/**
 * 主题契约：所有样式必须能转成「内联样式」。
 * 微信公众号编辑器粘贴时会丢弃 class / 伪元素，只保留 style，
 * 因此装饰一律用真实元素（section / span）实现，不写 ::before / ::after。
 * 字号统一用 em 相对基准字号（预览容器上由全局设置注入 px），主题可随全局字号缩放。
 */
export interface ThemeStyles {
  /** 正文段落 */
  p: string
  h1: string
  h2: string
  h3: string
  h4: string
  ul: string
  ol: string
  li: string
  /** 引用块外层 */
  blockquote: string
  /** 引用块内段落（可与 p 不同） */
  blockquoteP: string
  strong: string
  em: string
  del: string
  link: string
  /** 行内代码 */
  codeInline: string
  /** 代码块外层 section（外边距/边框） */
  pre: string
  /** 代码块 code 标签（颜色交给代码主题，这里只给字重等） */
  codeBlock: string
  /** 代码块圆角（外层与内层共用） */
  codeRadius: string
  /** 代码块底部语言徽标 */
  codeFooter: string
  img: string
  /** 图片题注 */
  imgCaption?: string
  table: string
  th: string
  td: string
  /** 分隔线（用于 section 的 border 样式） */
  hr: string
  /** 文末「引用链接」区域 */
  footnote: string
}

export interface Theme {
  id: string
  name: string
  category: 'classic' | 'tech' | 'life'
  desc: string
  /** 主题主色（侧栏卡片色点等 UI 提示用） */
  accent?: string
  styles: ThemeStyles
  /** 自定义标题结构（返回完整 HTML，装饰用真实 span 实现） */
  heading?: (level: 1 | 2 | 3 | 4, html: string) => string
  /** 自定义分隔线（返回完整 HTML） */
  hrHtml?: () => string
  /** 自定义引用块包裹（inner 为渲染好的内部 HTML） */
  blockquoteWrap?: (inner: string) => string
}

export interface CodeTheme {
  id: string
  name: string
  dark: boolean
  /** 代码块背景 */
  bg: string
  /** 代码基础颜色 */
  color: string
  /** hljs class 后缀（去 hljs- 前缀）→ 内联样式 */
  tokens: Record<string, string>
}
