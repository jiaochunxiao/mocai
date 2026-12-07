import type { Theme } from './types'
import { SERIF, SANS, MONO, tableSet, footnoteSet, codeInlineSet, imgSet, DEFAULT_CODE_BLOCK } from './shared'

/** 清渐：无色极简，最接近微信原生质感的默认主题 */
export const qingjian: Theme = {
  id: 'qingjian',
  name: '清渐',
  category: 'classic',
  desc: '黑白灰极简，最稳的默认选择',
  styles: {
    p: `margin:0;font-size:1em;color:#3F3F3F;line-height:1.85;${SANS}`,
    h1: `margin:1.6em 0 1.1em;font-size:1.6em;font-weight:bold;color:#1A1A1A;text-align:center;line-height:1.4;`,
    h2: `margin:2em 0 1em;font-size:1.32em;font-weight:bold;color:#1A1A1A;line-height:1.4;`,
    h3: `margin:1.7em 0 0.8em;font-size:1.14em;font-weight:bold;color:#2B2B2B;line-height:1.4;`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#2B2B2B;`,
    ul: `margin:1em 0;padding-left:1.4em;font-size:1em;color:#3F3F3F;line-height:1.8;`,
    ol: `margin:1em 0;padding-left:1.6em;font-size:1em;color:#3F3F3F;line-height:1.8;`,
    li: `margin-bottom:0.35em;`,
    blockquote: `margin:1.6em 0;padding:12px 16px;border-left:3px solid #D8D8D8;background:#FAFAFA;color:#666;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#666;line-height:1.8;`,
    strong: `font-weight:bold;color:#1A1A1A;`,
    em: `font-style:italic;color:#555;`,
    del: `text-decoration:line-through;color:#999;`,
    link: `color:#576B95;text-decoration:none;border-bottom:1px solid rgba(87,107,149,.35);`,
    codeInline: codeInlineSet('#F1F1F1', '#B43A26'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '6px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#999;`,
    img: imgSet('4px'),
    table: tableSet('#E5E5E5', '#F7F7F7').table,
    th: tableSet('#E5E5E5', '#F7F7F7').th,
    td: tableSet('#E5E5E5', '#F7F7F7').td,
    hr: `border:none;border-top:1px solid #E0E0E0;margin:2.2em 0;`,
    footnote: footnoteSet('#8A8A8A', '#DDDDDD'),
  },
  heading: (level, html) => {
    if (level === 2) {
      return (
        `<section style="margin:2.1em 0 1.1em;display:flex;align-items:center;">` +
        `<span style="width:4px;height:1.05em;background:#2B2B2B;border-radius:2px;display:inline-block;margin-right:10px;"></span>` +
        `<span style="font-size:1.32em;font-weight:bold;color:#1A1A1A;line-height:1.4;">${html}</span>` +
        `</section>`
      )
    }
    return ''
  },
  hrHtml: () =>
    `<section style="display:flex;align-items:center;margin:2.4em 0;">` +
    `<span style="flex:1;border-top:1px solid #E0E0E0;"></span>` +
    `<span style="margin:0 14px;color:#C9C9C9;font-size:11px;">◆</span>` +
    `<span style="flex:1;border-top:1px solid #E0E0E0;"></span>` +
    `</section>`,
}

/** 墨书：衬线学术风，适合书评、深度长文 */
export const moshu: Theme = {
  id: 'moshu',
  name: '墨书',
  category: 'classic',
  desc: '衬线排版，书卷气，适合深度长文',
  styles: {
    p: `margin:0;font-size:1em;color:#33302B;line-height:1.95;${SANS};text-align:justify;`,
    h1: `margin:1.8em 0 1.2em;font-size:1.55em;font-weight:bold;color:#211E19;text-align:center;${SERIF};line-height:1.5;`,
    h2: `margin:2.2em 0 1.1em;font-size:1.3em;font-weight:bold;color:#211E19;${SERIF};line-height:1.5;`,
    h3: `margin:1.8em 0 0.8em;font-size:1.12em;font-weight:bold;color:#211E19;${SERIF};`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#443F37;${SERIF};`,
    ul: `margin:1em 0;padding-left:1.5em;font-size:1em;color:#33302B;line-height:1.9;`,
    ol: `margin:1em 0;padding-left:1.7em;font-size:1em;color:#33302B;line-height:1.9;`,
    li: `margin-bottom:0.4em;`,
    blockquote: `margin:1.8em 0;padding:14px 18px;border-left:3px solid #8C6B3F;background:#F7F4EE;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#5C544A;line-height:1.9;${SERIF};`,
    strong: `font-weight:bold;color:#211E19;`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#999;`,
    link: `color:#8C6B3F;text-decoration:none;border-bottom:1px solid rgba(140,107,63,.4);`,
    codeInline: codeInlineSet('#F1EDE4', '#8C6B3F'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '4px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#999;`,
    img: imgSet('2px'),
    table: tableSet('#E2DCD0', '#F5F1E8').table,
    th: tableSet('#E2DCD0', '#F5F1E8').th,
    td: tableSet('#E2DCD0', '#F5F1E8').td,
    hr: `border:none;border-top:1px solid #DCD5C6;margin:2.4em 0;`,
    footnote: footnoteSet('#918A7C', '#DCD5C6'),
  },
  heading: (level, html) => {
    if (level === 1)
      return (
        `<section style="margin:1.9em 0 1.3em;text-align:center;">` +
        `<section style="font-size:1.55em;font-weight:bold;color:#211E19;${SERIF};line-height:1.5;">${html}</section>` +
        `<section style="margin-top:10px;display:flex;align-items:center;justify-content:center;"><span style="width:28px;border-top:1px solid #8C6B3F;"></span><span style="width:5px;height:5px;background:#8C6B3F;transform:rotate(45deg);display:inline-block;margin:0 8px;"></span><span style="width:28px;border-top:1px solid #8C6B3F;"></span></section>` +
        `</section>`
      )
    if (level === 2)
      return (
        `<section style="margin:2.3em 0 1.1em;">` +
        `<span style="font-size:1.3em;font-weight:bold;color:#211E19;${SERIF};">${html}</span>` +
        `<span style="display:block;margin-top:8px;border-top:1px solid #DCD5C6;"></span>` +
        `</section>`
      )
    return ''
  },
}

/** 疏影：黑白杂志风，强对比大标题 */
export const shuying: Theme = {
  id: 'shuying',
  name: '疏影',
  category: 'classic',
  desc: '黑白强对比，杂志式大标题',
  styles: {
    p: `margin:0;font-size:1em;color:#262626;line-height:1.85;${SANS};text-align:justify;`,
    h1: `margin:1.7em 0 1em;font-size:1.75em;font-weight:900;color:#111;letter-spacing:0.02em;line-height:1.35;`,
    h2: `margin:2.2em 0 1em;font-size:1.4em;font-weight:900;color:#111;line-height:1.4;`,
    h3: `margin:1.8em 0 0.8em;font-size:1.15em;font-weight:bold;color:#111;`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#333;`,
    ul: `margin:1em 0;padding-left:1.4em;font-size:1em;color:#262626;line-height:1.85;`,
    ol: `margin:1em 0;padding-left:1.6em;font-size:1em;color:#262626;line-height:1.85;`,
    li: `margin-bottom:0.4em;`,
    blockquote: `margin:1.8em 0;padding:14px 18px;border-left:4px solid #111;background:#F4F4F4;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#444;line-height:1.85;`,
    strong: `font-weight:bold;color:#000;background:linear-gradient(transparent 62%, rgba(0,0,0,.09) 62%);`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#999;`,
    link: `color:#111;font-weight:bold;text-decoration:none;border-bottom:2px solid #111;`,
    codeInline: codeInlineSet('#EFEFEF', '#111'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '0px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#999;`,
    img: imgSet('0px'),
    table: tableSet('#DDD', '#F2F2F2').table,
    th: tableSet('#DDD', '#F2F2F2').th,
    td: tableSet('#DDD', '#F2F2F2').td,
    hr: `border:none;border-top:2px solid #111;margin:2.4em 0;`,
    footnote: footnoteSet('#777', '#CCC'),
  },
  heading: (level, html) => {
    if (level === 2)
      return (
        `<section style="margin:2.3em 0 1.1em;">` +
        `<section style="display:flex;align-items:baseline;">` +
        `<span style="font-size:1.4em;font-weight:900;color:#111;line-height:1.4;">${html}</span>` +
        `</section>` +
        `<span style="display:block;width:2.2em;height:4px;background:#111;margin-top:8px;"></span>` +
        `</section>`
      )
    return ''
  },
}
