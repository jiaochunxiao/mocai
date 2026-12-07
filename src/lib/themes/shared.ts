import type { ThemeStyles } from './types'

export const SERIF = `font-family:'Noto Serif SC','Songti SC','STSong','SimSun',serif`
export const SANS = `font-family:-apple-system,'PingFang SC','Hiragino Sans GB','Microsoft YaHei','Helvetica Neue',sans-serif`
export const MONO = `font-family:'SF Mono','JetBrains Mono',Menlo,Consolas,'PingFang SC',monospace`

/** 表格三件套 */
export function tableSet(line: string, thBg: string): Pick<ThemeStyles, 'table' | 'th' | 'td'> {
  return {
    table: `width:100%;border-collapse:collapse;font-size:.92em;line-height:1.55;`,
    th: `min-width:5.5em;border:1px solid ${line};padding:.5em .65em;background:${thBg};font-weight:700;text-align:left;`,
    td: `min-width:5.5em;border:1px solid ${line};padding:.5em .65em;vertical-align:top;`,
  }
}

export function footnoteSet(color: string, line: string): string {
  return `margin-top:2.2em;padding:.8em 0 .3em;border-top:1px solid ${line};font-size:.88em;line-height:1.65;color:${color};overflow-wrap:anywhere;`
}

export function codeInlineSet(bg: string, color: string): string {
  return `padding:2px 6px;border-radius:4px;background:${bg};color:${color};font-size:0.85em;${MONO}`
}

export function imgSet(radius: string): string {
  return `max-width:100%;height:auto;border-radius:${radius};vertical-align:middle;`
}

export const DEFAULT_CODE_BLOCK = `font-weight:normal;`
