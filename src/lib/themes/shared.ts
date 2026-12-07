import type { ThemeStyles } from './types'

export const SERIF = `font-family:'Noto Serif SC','Songti SC','STSong','SimSun',serif`
export const SANS = `font-family:-apple-system,'PingFang SC','Hiragino Sans GB','Microsoft YaHei','Helvetica Neue',sans-serif`
export const MONO = `font-family:-apple-system,'SF Mono','JetBrains Mono',Menlo,Consolas,'PingFang SC',monospace`

/** 表格三件套 */
export function tableSet(line: string, thBg: string): Pick<ThemeStyles, 'table' | 'th' | 'td'> {
  return {
    table: `width:100%;border-collapse:collapse;font-size:0.9em;`,
    th: `border:1px solid ${line};padding:8px 12px;background:${thBg};font-weight:bold;`,
    td: `border:1px solid ${line};padding:8px 12px;`,
  }
}

export function footnoteSet(color: string, line: string): string {
  return `margin-top:2.4em;padding:14px 12px 4px;border-top:1px dashed ${line};font-size:0.84em;line-height:1.8;color:${color};word-break:break-all;`
}

export function codeInlineSet(bg: string, color: string): string {
  return `padding:2px 6px;border-radius:4px;background:${bg};color:${color};font-size:0.85em;${MONO}`
}

export function imgSet(radius: string): string {
  return `max-width:100%;border-radius:${radius};display:block;margin:0 auto;`
}

export const DEFAULT_CODE_BLOCK = `font-weight:normal;`
