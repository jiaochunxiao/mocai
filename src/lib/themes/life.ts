import type { Theme } from './types'
import { SERIF, SANS, tableSet, footnoteSet, codeInlineSet, imgSet, DEFAULT_CODE_BLOCK } from './shared'

/** 朱砂：印章红 + 宋体标题，中式生活记录 */
export const zhusha: Theme = {
  id: 'zhusha',
  name: '朱砂',
  category: 'life',
  desc: '朱砂红宋体标题，中式生活手记',
  styles: {
    p: `margin:0;font-size:1em;color:#403A35;line-height:1.9;${SANS};text-align:justify;`,
    h1: `margin:1.8em 0 1.2em;font-size:1.6em;font-weight:bold;color:#26221E;text-align:center;${SERIF};line-height:1.5;`,
    h2: `margin:2.2em 0 1.1em;font-size:1.3em;font-weight:bold;color:#26221E;${SERIF};line-height:1.5;`,
    h3: `margin:1.8em 0 0.8em;font-size:1.12em;font-weight:bold;color:#7A2A1A;${SERIF};`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#7A2A1A;${SERIF};`,
    ul: `margin:1em 0;padding-left:1.5em;font-size:1em;color:#403A35;line-height:1.9;`,
    ol: `margin:1em 0;padding-left:1.7em;font-size:1em;color:#403A35;line-height:1.9;`,
    li: `margin-bottom:0.4em;`,
    blockquote: `margin:1.8em 0;padding:13px 16px;border-left:3px solid #B43A26;background:#FAF4F0;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#6B5B52;line-height:1.9;`,
    strong: `font-weight:bold;color:#93301F;`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#A99A90;`,
    link: `color:#B43A26;text-decoration:none;border-bottom:1px solid rgba(180,58,38,.4);`,
    codeInline: codeInlineSet('#F6EBE7', '#93301F'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '6px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#A99A90;`,
    img: imgSet('4px'),
    table: tableSet('#E8DCD4', '#F8F1EC').table,
    th: tableSet('#E8DCD4', '#F8F1EC').th,
    td: tableSet('#E8DCD4', '#F8F1EC').td,
    hr: `border:none;border-top:1px solid #E8DCD4;margin:2.4em 0;`,
    footnote: footnoteSet('#9B8D82', '#E8DCD4'),
  },
  heading: (level, html) => {
    if (level === 1)
      return (
        `<section style="margin:2em 0 1.4em;text-align:center;">` +
        `<span style="display:inline-block;padding:2px 10px;border:2px solid #B43A26;border-radius:4px;color:#B43A26;font-size:1.6em;font-weight:bold;${SERIF};line-height:1.5;">${html}</span>` +
        `</section>`
      )
    if (level === 2)
      return (
        `<section style="margin:2.3em 0 1.2em;display:flex;align-items:center;">` +
        `<span style="display:inline-block;width:10px;height:10px;background:#B43A26;transform:rotate(45deg);margin-right:12px;"></span>` +
        `<span style="font-size:1.3em;font-weight:bold;color:#26221E;${SERIF};line-height:1.5;">${html}</span>` +
        `</section>`
      )
    return ''
  },
  hrHtml: () =>
    `<section style="display:flex;align-items:center;justify-content:center;margin:2.5em 0;">` +
    `<span style="margin:0 14px;width:52px;border-top:1px solid #D9BFB4;"></span>` +
    `<span style="color:#B43A26;font-size:12px;${SERIF};">☕</span>` +
    `<span style="margin:0 14px;width:52px;border-top:1px solid #D9BFB4;"></span>` +
    `</section>`,
}

/** 茶事：茶褐与米色，温润日常 */
export const chashi: Theme = {
  id: 'chashi',
  name: '茶事',
  category: 'life',
  desc: '茶褐米色，温润的日常随笔',
  styles: {
    p: `margin:0;font-size:1em;color:#4A4238;line-height:1.9;${SANS};`,
    h1: `margin:1.8em 0 1.2em;font-size:1.55em;font-weight:bold;color:#3B322A;text-align:center;${SERIF};line-height:1.5;`,
    h2: `margin:2.2em 0 1.1em;font-size:1.3em;font-weight:bold;color:#3B322A;${SERIF};line-height:1.5;`,
    h3: `margin:1.8em 0 0.8em;font-size:1.12em;font-weight:bold;color:#7A6855;`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#7A6855;`,
    ul: `margin:1em 0;padding-left:1.5em;font-size:1em;color:#4A4238;line-height:1.9;`,
    ol: `margin:1em 0;padding-left:1.7em;font-size:1em;color:#4A4238;line-height:1.9;`,
    li: `margin-bottom:0.4em;`,
    blockquote: `margin:1.8em 0;padding:14px 18px;border-radius:0 10px 10px 0;background:#F5F0E6;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#6B5F4F;line-height:1.9;`,
    strong: `font-weight:bold;color:#5C4B33;`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#A99C8A;`,
    link: `color:#7A6855;text-decoration:none;border-bottom:1px solid rgba(122,104,85,.45);`,
    codeInline: codeInlineSet('#F0EADC', '#5C4B33'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '8px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#A99C8A;`,
    img: imgSet('10px'),
    table: tableSet('#E5DECF', '#F7F3EA').table,
    th: tableSet('#E5DECF', '#F7F3EA').th,
    td: tableSet('#E5DECF', '#F7F3EA').td,
    hr: `border:none;border-top:1px solid #E5DECF;margin:2.4em 0;`,
    footnote: footnoteSet('#9C9080', '#E5DECF'),
  },
  heading: (level, html) => {
    if (level === 2)
      return (
        `<section style="margin:2.3em 0 1.2em;display:flex;align-items:center;">` +
        `<span style="display:inline-block;width:6px;height:1.15em;border-radius:3px;background:linear-gradient(180deg,#A08454,#6B5836);margin-right:11px;"></span>` +
        `<span style="font-size:1.3em;font-weight:bold;color:#3B322A;${SERIF};line-height:1.5;">${html}</span>` +
        `</section>`
      )
    return ''
  },
  blockquoteWrap: (inner) =>
    `<section style="margin:1.8em 0;padding:14px 18px;border-radius:0 10px 10px 0;background:#F5F0E6;border-left:3px solid #A08454;">` +
    `<span style="display:block;font-size:1.4em;color:#C4B29A;line-height:1;">❝</span>` +
    inner +
    `</section>`,
}

/** 青梅：清新绿，vlog 式生活记录 */
export const qingmei: Theme = {
  id: 'qingmei',
  name: '青梅',
  category: 'life',
  desc: '清新青梅绿，vlog 式记录',
  styles: {
    p: `margin:0;font-size:1em;color:#3C443C;line-height:1.9;${SANS};`,
    h1: `margin:1.8em 0 1.2em;font-size:1.55em;font-weight:bold;color:#24352A;text-align:center;line-height:1.5;`,
    h2: `margin:2.2em 0 1.1em;font-size:1.3em;font-weight:bold;color:#24352A;line-height:1.5;`,
    h3: `margin:1.8em 0 0.8em;font-size:1.12em;font-weight:bold;color:#3E7A4E;`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#3E7A4E;`,
    ul: `margin:1em 0;padding-left:1.5em;font-size:1em;color:#3C443C;line-height:1.9;`,
    ol: `margin:1em 0;padding-left:1.7em;font-size:1em;color:#3C443C;line-height:1.9;`,
    li: `margin-bottom:0.4em;`,
    blockquote: `margin:1.8em 0;padding:13px 16px;border-radius:10px;background:#EFF5EC;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#54654F;line-height:1.9;`,
    strong: `font-weight:bold;color:#2F6640;`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#9DAB9B;`,
    link: `color:#3E7A4E;text-decoration:none;border-bottom:1px solid rgba(62,122,78,.4);`,
    codeInline: codeInlineSet('#E7F1E6', '#2F6640'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '8px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#9DAB9B;`,
    img: imgSet('12px'),
    table: tableSet('#D9E5D6', '#F1F7EE').table,
    th: tableSet('#D9E5D6', '#F1F7EE').th,
    td: tableSet('#D9E5D6', '#F1F7EE').td,
    hr: `border:none;border-top:1px dashed #B9CDB4;margin:2.4em 0;`,
    footnote: footnoteSet('#87958A', '#D9E5D6'),
  },
  heading: (level, html) => {
    if (level === 2)
      return (
        `<section style="margin:2.3em 0 1.2em;">` +
        `<section style="display:flex;align-items:center;">` +
        `<span style="display:inline-block;width:22px;height:22px;border-radius:50%;background:#3E7A4E;color:#F4FAF1;font-size:12px;line-height:22px;text-align:center;margin-right:10px;font-weight:bold;">❀</span>` +
        `<span style="font-size:1.3em;font-weight:bold;color:#24352A;line-height:1.5;">${html}</span>` +
        `</section>` +
        `<span style="display:block;width:44px;height:3px;border-radius:2px;background:#3E7A4E;margin-top:9px;opacity:.85;"></span>` +
        `</section>`
      )
    return ''
  },
}

/** 蜜柑：暖橙，手账感 */
export const migan: Theme = {
  id: 'migan',
  name: '蜜柑',
  category: 'life',
  desc: '暖橙手账风，甜而不腻',
  styles: {
    p: `margin:0;font-size:1em;color:#4A4038;line-height:1.9;${SANS};`,
    h1: `margin:1.8em 0 1.2em;font-size:1.55em;font-weight:bold;color:#3E2F22;text-align:center;line-height:1.5;`,
    h2: `margin:2.2em 0 1.1em;font-size:1.3em;font-weight:bold;color:#3E2F22;line-height:1.5;`,
    h3: `margin:1.8em 0 0.8em;font-size:1.12em;font-weight:bold;color:#C2691B;`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#C2691B;`,
    ul: `margin:1em 0;padding-left:1.5em;font-size:1em;color:#4A4038;line-height:1.9;`,
    ol: `margin:1em 0;padding-left:1.7em;font-size:1em;color:#4A4038;line-height:1.9;`,
    li: `margin-bottom:0.4em;`,
    blockquote: `margin:1.8em 0;padding:13px 16px;border-left:3px solid #E58B3A;background:#FBF4EA;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#6E5C48;line-height:1.9;`,
    strong: `font-weight:bold;color:#B05E12;`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#AC9E8F;`,
    link: `color:#C2691B;text-decoration:none;border-bottom:1px solid rgba(194,105,27,.4);`,
    codeInline: codeInlineSet('#F8ECDD', '#B05E12'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '8px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#AC9E8F;`,
    img: imgSet('10px'),
    table: tableSet('#EADCC9', '#FAF3E7').table,
    th: tableSet('#EADCC9', '#FAF3E7').th,
    td: tableSet('#EADCC9', '#FAF3E7').td,
    hr: `border:none;border-top:1px dashed #E3C9A6;margin:2.4em 0;`,
    footnote: footnoteSet('#9E9081', '#EADCC9'),
  },
  heading: (level, html) => {
    if (level === 2)
      return (
        `<section style="margin:2.3em 0 1.2em;display:flex;align-items:center;">` +
        `<span style="display:inline-block;padding:3px 12px;background:#E58B3A;border-radius:8px 8px 8px 0;color:#FFF9F0;font-size:1.14em;font-weight:bold;line-height:1.5;">${html}</span>` +
        `<span style="flex:1;margin-left:12px;border-top:2px dotted #EBC9A2;"></span>` +
        `</section>`
      )
    return ''
  },
}

/** 紫藤：紫罗兰渐变，轻盈文艺 */
export const ziteng: Theme = {
  id: 'ziteng',
  name: '紫藤',
  category: 'life',
  desc: '紫罗兰渐变，轻盈文艺',
  styles: {
    p: `margin:0;font-size:1em;color:#423A4E;line-height:1.9;${SANS};`,
    h1: `margin:1.8em 0 1.2em;font-size:1.55em;font-weight:bold;color:#322A3E;text-align:center;line-height:1.5;`,
    h2: `margin:2.2em 0 1.1em;font-size:1.3em;font-weight:bold;color:#322A3E;line-height:1.5;`,
    h3: `margin:1.8em 0 0.8em;font-size:1.12em;font-weight:bold;color:#7C55B8;`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#7C55B8;`,
    ul: `margin:1em 0;padding-left:1.5em;font-size:1em;color:#423A4E;line-height:1.9;`,
    ol: `margin:1em 0;padding-left:1.7em;font-size:1em;color:#423A4E;line-height:1.9;`,
    li: `margin-bottom:0.4em;`,
    blockquote: `margin:1.8em 0;padding:13px 16px;border-left:3px solid #9A6FD0;background:#F7F2FC;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#5E5470;line-height:1.9;`,
    strong: `font-weight:bold;color:#6B44A5;`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#A79DB4;`,
    link: `color:#7C55B8;text-decoration:none;border-bottom:1px solid rgba(124,85,184,.4);`,
    codeInline: codeInlineSet('#F0E9F9', '#6B44A5'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '8px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#A79DB4;`,
    img: imgSet('10px'),
    table: tableSet('#E4DBEF', '#F6F1FB').table,
    th: tableSet('#E4DBEF', '#F6F1FB').th,
    td: tableSet('#E4DBEF', '#F6F1FB').td,
    hr: `border:none;border-top:1px solid #E4DBEF;margin:2.4em 0;`,
    footnote: footnoteSet('#948BA1', '#E4DBEF'),
  },
  heading: (level, html) => {
    if (level === 2)
      return (
        `<section style="margin:2.3em 0 1.2em;display:flex;align-items:center;">` +
        `<span style="font-size:1.3em;font-weight:bold;color:#322A3E;line-height:1.5;">${html}</span>` +
        `<span style="flex:1;margin-left:14px;height:3px;border-radius:2px;background:linear-gradient(90deg,#9A6FD0,rgba(154,111,208,0));"></span>` +
        `</section>`
      )
    return ''
  },
}
