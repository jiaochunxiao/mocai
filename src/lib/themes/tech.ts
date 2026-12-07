import type { Theme } from './types'
import { SERIF, SANS, MONO, tableSet, footnoteSet, codeInlineSet, imgSet, DEFAULT_CODE_BLOCK } from './shared'

/** 青码：科技蓝，编程/互联网内容最经典的配色 */
export const qingma: Theme = {
  id: 'qingma',
  name: '青码',
  category: 'tech',
  desc: '科技蓝经典款，代码教程首选',
  styles: {
    p: `margin:0;font-size:1em;color:#3A3F45;line-height:1.85;${SANS};`,
    h1: `margin:1.7em 0 1.1em;font-size:1.6em;font-weight:bold;color:#1F2937;text-align:center;line-height:1.4;`,
    h2: `margin:2.1em 0 1em;font-size:1.3em;font-weight:bold;color:#1F2937;line-height:1.4;`,
    h3: `margin:1.7em 0 0.8em;font-size:1.14em;font-weight:bold;color:#24406B;`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#24406B;`,
    ul: `margin:1em 0;padding-left:1.4em;font-size:1em;color:#3A3F45;line-height:1.85;`,
    ol: `margin:1em 0;padding-left:1.6em;font-size:1em;color:#3A3F45;line-height:1.85;`,
    li: `margin-bottom:0.35em;`,
    blockquote: `margin:1.6em 0;padding:12px 16px;border-left:3px solid #3E7BFA;background:#F3F7FF;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#4A5872;line-height:1.8;`,
    strong: `font-weight:bold;color:#24406B;`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#9AA3AE;`,
    link: `color:#3E7BFA;text-decoration:none;border-bottom:1px solid rgba(62,123,250,.35);`,
    codeInline: codeInlineSet('#EBF1FF', '#3E7BFA'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '6px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#999;`,
    img: imgSet('6px'),
    table: tableSet('#DFE5EC', '#F2F6FC').table,
    th: tableSet('#DFE5EC', '#F2F6FC').th,
    td: tableSet('#DFE5EC', '#F2F6FC').td,
    hr: `border:none;border-top:1px solid #E3E8EF;margin:2.2em 0;`,
    footnote: footnoteSet('#8792A2', '#DFE5EC'),
  },
  heading: (level, html) => {
    if (level === 2)
      return (
        `<section style="margin:2.2em 0 1.1em;display:flex;align-items:center;">` +
        `<span style="display:inline-block;width:8px;height:8px;background:#3E7BFA;border-radius:2px;margin-right:10px;"></span>` +
        `<span style="font-size:1.3em;font-weight:bold;color:#1F2937;line-height:1.4;">${html}</span>` +
        `<span style="flex:1;margin-left:14px;border-top:1px solid #E3E8EF;"></span>` +
        `</section>`
      )
    return ''
  },
}

/** 终宵：终端极客风，黑绿荧光，适合硬核技术文 */
export const zhongxiao: Theme = {
  id: 'zhongxiao',
  name: '终宵',
  category: 'tech',
  desc: '终端绿极客风，硬核技术文',
  styles: {
    p: `margin:0;font-size:1em;color:#2B2F2B;line-height:1.85;${SANS};`,
    h1: `margin:1.7em 0 1.1em;font-size:1.55em;font-weight:bold;color:#0E2A18;text-align:center;line-height:1.4;`,
    h2: `margin:2.1em 0 1em;font-size:1.3em;font-weight:bold;color:#0E2A18;line-height:1.4;`,
    h3: `margin:1.7em 0 0.8em;font-size:1.14em;font-weight:bold;color:#1C5C34;`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#1C5C34;`,
    ul: `margin:1em 0;padding-left:1.4em;font-size:1em;color:#2B2F2B;line-height:1.85;`,
    ol: `margin:1em 0;padding-left:1.6em;font-size:1em;color:#2B2F2B;line-height:1.85;`,
    li: `margin-bottom:0.35em;`,
    blockquote: `margin:1.6em 0;padding:12px 16px;border-left:3px solid #22A05B;background:#EFF7F1;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#3E5C48;line-height:1.8;`,
    strong: `font-weight:bold;color:#14522C;`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#8FA396;`,
    link: `color:#177A44;text-decoration:none;border-bottom:1px solid rgba(34,160,91,.4);`,
    codeInline: codeInlineSet('#E8F3EC', '#14522C'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '6px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#8FA396;`,
    img: imgSet('6px'),
    table: tableSet('#D8E5DC', '#EFF7F1').table,
    th: tableSet('#D8E5DC', '#EFF7F1').th,
    td: tableSet('#D8E5DC', '#EFF7F1').td,
    hr: `border:none;border-top:1px dashed #9DBFA9;margin:2.2em 0;`,
    footnote: footnoteSet('#75877C', '#C9DACE'),
  },
  heading: (level, html) => {
    if (level === 2)
      return (
        `<section style="margin:2.2em 0 1.1em;display:flex;align-items:center;background:#14522C;border-radius:4px;padding:9px 14px;">` +
        `<span style="color:#7CF0AE;font-weight:bold;${MONO};margin-right:9px;">&gt;_</span>` +
        `<span style="font-size:1.24em;font-weight:bold;color:#F2FBF5;line-height:1.4;">${html}</span>` +
        `</section>`
      )
    if (level === 3)
      return (
        `<section style="margin:1.8em 0 0.8em;display:flex;align-items:center;">` +
        `<span style="color:#22A05B;font-weight:bold;${MONO};margin-right:8px;">//</span>` +
        `<span style="font-size:1.14em;font-weight:bold;color:#1C5C34;">${html}</span>` +
        `</section>`
      )
    return ''
  },
  hrHtml: () =>
    `<section style="display:flex;align-items:center;margin:2.4em 0;">` +
    `<span style="flex:1;border-top:1px dashed #9DBFA9;"></span>` +
    `<span style="margin:0 12px;color:#22A05B;font-size:12px;${MONO};">EOF</span>` +
    `<span style="flex:1;border-top:1px dashed #9DBFA9;"></span>` +
    `</section>`,
}

/** 靛青：靛蓝渐变标题条，兼顾科技感与优雅 */
export const dianqing: Theme = {
  id: 'dianqing',
  name: '靛青',
  category: 'tech',
  desc: '靛蓝渐变标题，优雅的科技感',
  styles: {
    p: `margin:0;font-size:1em;color:#3C3F52;line-height:1.85;${SANS};`,
    h1: `margin:1.7em 0 1.1em;font-size:1.6em;font-weight:bold;color:#23264A;text-align:center;line-height:1.4;`,
    h2: `margin:2.1em 0 1em;font-size:1.3em;font-weight:bold;color:#23264A;line-height:1.4;`,
    h3: `margin:1.7em 0 0.8em;font-size:1.14em;font-weight:bold;color:#3D429E;`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#3D429E;`,
    ul: `margin:1em 0;padding-left:1.4em;font-size:1em;color:#3C3F52;line-height:1.85;`,
    ol: `margin:1em 0;padding-left:1.6em;font-size:1em;color:#3C3F52;line-height:1.85;`,
    li: `margin-bottom:0.35em;`,
    blockquote: `margin:1.6em 0;padding:12px 16px;border-left:3px solid #5B5FD6;background:#F4F4FC;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#4A4E6D;line-height:1.8;`,
    strong: `font-weight:bold;color:#3D429E;`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#9CA0B8;`,
    link: `color:#5B5FD6;text-decoration:none;border-bottom:1px solid rgba(91,95,214,.35);`,
    codeInline: codeInlineSet('#EEEEFA', '#5B5FD6'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '6px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#999;`,
    img: imgSet('8px'),
    table: tableSet('#E0E1EE', '#F3F3FA').table,
    th: tableSet('#E0E1EE', '#F3F3FA').th,
    td: tableSet('#E0E1EE', '#F3F3FA').td,
    hr: `border:none;border-top:1px solid #E4E5F2;margin:2.2em 0;`,
    footnote: footnoteSet('#8A8DA8', '#E0E1EE'),
  },
  heading: (level, html) => {
    if (level === 2)
      return (
        `<section style="margin:2.2em 0 1.2em;">` +
        `<span style="font-size:1.3em;font-weight:bold;color:#23264A;line-height:1.4;">${html}</span>` +
        `<span style="display:block;width:100%;height:3px;border-radius:2px;margin-top:9px;background:linear-gradient(90deg,#5B5FD6,#B06AD9 55%,rgba(255,255,255,0));"></span>` +
        `</section>`
      )
    return ''
  },
}

/** 晨码：灰蓝低饱和，安静的工作日志风 */
export const chenma: Theme = {
  id: 'chenma',
  name: '晨码',
  category: 'tech',
  desc: '灰蓝低饱和，安静的工作笔记',
  styles: {
    p: `margin:0;font-size:1em;color:#434A52;line-height:1.85;${SANS};`,
    h1: `margin:1.7em 0 1.1em;font-size:1.55em;font-weight:bold;color:#2C343B;text-align:center;line-height:1.4;`,
    h2: `margin:2.1em 0 1em;font-size:1.28em;font-weight:bold;color:#2C343B;line-height:1.4;`,
    h3: `margin:1.7em 0 0.8em;font-size:1.12em;font-weight:bold;color:#4A6478;`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#4A6478;`,
    ul: `margin:1em 0;padding-left:1.4em;font-size:1em;color:#434A52;line-height:1.85;`,
    ol: `margin:1em 0;padding-left:1.6em;font-size:1em;color:#434A52;line-height:1.85;`,
    li: `margin-bottom:0.35em;`,
    blockquote: `margin:1.6em 0;padding:12px 16px;border-left:3px solid #8FA6B8;background:#F4F7F9;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#5B6B77;line-height:1.8;`,
    strong: `font-weight:bold;color:#2C343B;`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#A0A9B2;`,
    link: `color:#4A6478;text-decoration:none;border-bottom:1px solid rgba(74,100,120,.4);`,
    codeInline: codeInlineSet('#EEF2F5', '#4A6478'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '6px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#A0A9B2;`,
    img: imgSet('4px'),
    table: tableSet('#E2E7EB', '#F4F7F9').table,
    th: tableSet('#E2E7EB', '#F4F7F9').th,
    td: tableSet('#E2E7EB', '#F4F7F9').td,
    hr: `border:none;border-top:1px solid #E4E9ED;margin:2.2em 0;`,
    footnote: footnoteSet('#8B95A0', '#E2E7EB'),
  },
  heading: (level, html) => {
    if (level === 2)
      return (
        `<section style="margin:2.2em 0 1.1em;padding-bottom:10px;border-bottom:1px solid #E4E9ED;">` +
        `<span style="font-size:1.28em;font-weight:bold;color:#2C343B;">${html}</span>` +
        `<span style="display:inline-block;margin-left:10px;font-size:0.78em;color:#8FA6B8;vertical-align:middle;">· NOTES</span>` +
        `</section>`
      )
    return ''
  },
}
