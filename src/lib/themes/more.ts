import type { Theme } from './types'
import { SERIF, SANS, MONO, tableSet, footnoteSet, codeInlineSet, imgSet, DEFAULT_CODE_BLOCK } from './shared'

/** 曙红：报刊红黑，衬线标题带双线，适合文化随笔 */
export const shuhong: Theme = {
  id: 'shuhong',
  name: '曙红',
  category: 'classic',
  desc: '报刊红黑，衬线标题带双线',
  styles: {
    p: `margin:0;font-size:1em;color:#33302B;line-height:1.9;${SANS};text-align:justify;`,
    h1: `margin:1.8em 0 1.2em;font-size:1.6em;font-weight:bold;color:#1C1916;text-align:center;${SERIF};line-height:1.5;`,
    h2: `margin:2.2em 0 1.1em;font-size:1.3em;font-weight:bold;color:#1C1916;${SERIF};line-height:1.5;`,
    h3: `margin:1.8em 0 0.8em;font-size:1.12em;font-weight:bold;color:#9A2E20;${SERIF};`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#9A2E20;`,
    ul: `margin:1em 0;padding-left:1.5em;font-size:1em;color:#33302B;line-height:1.9;`,
    ol: `margin:1em 0;padding-left:1.7em;font-size:1em;color:#33302B;line-height:1.9;`,
    li: `margin-bottom:0.4em;`,
    blockquote: `margin:1.8em 0;padding:13px 16px;border-left:3px solid #C03A2B;background:#FAF1EE;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#6B544C;line-height:1.9;`,
    strong: `font-weight:bold;color:#A32A1C;`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#A99A90;`,
    link: `color:#9A2E20;text-decoration:none;border-bottom:1px solid rgba(154,46,32,.4);`,
    codeInline: codeInlineSet('#F7E8E4', '#9A2E20'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '4px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#A99A90;`,
    img: imgSet('2px'),
    table: tableSet('#E4D2CC', '#F7E8E4').table,
    th: tableSet('#E4D2CC', '#F7E8E4').th,
    td: tableSet('#E4D2CC', '#F7E8E4').td,
    hr: `border:none;border-top:1px solid #E4D2CC;margin:2.4em 0;`,
    footnote: footnoteSet('#9B8D82', '#E4D2CC'),
  },
  heading: (level, html) => {
    if (level === 1)
      return (
        `<section style="margin:2em 0 1.4em;text-align:center;">` +
        `<span style="font-size:1.6em;font-weight:bold;color:#1C1916;${SERIF};line-height:1.5;">${html}</span>` +
        `<span style="display:block;width:64px;height:3px;background:#C03A2B;margin:12px auto 0;"></span>` +
        `<span style="display:block;width:96px;height:1px;background:#1C1916;margin:3px auto 0;"></span>` +
        `</section>`
      )
    if (level === 2)
      return (
        `<section style="margin:2.3em 0 1.2em;">` +
        `<section style="display:flex;align-items:center;">` +
        `<span style="display:inline-block;width:9px;height:9px;background:#C03A2B;margin-right:11px;"></span>` +
        `<span style="font-size:1.3em;font-weight:bold;color:#1C1916;${SERIF};line-height:1.5;">${html}</span>` +
        `</section>` +
        `<span style="display:block;border-top:1px solid #2A2622;margin-top:9px;"></span>` +
        `</section>`
      )
    return ''
  },
  hrHtml: () =>
    `<section style="display:flex;align-items:center;justify-content:center;margin:2.5em 0;">` +
    `<span style="margin:0 14px;width:52px;border-top:1px solid #2A2622;"></span>` +
    `<span style="width:7px;height:7px;background:#C03A2B;transform:rotate(45deg);display:inline-block;"></span>` +
    `<span style="margin:0 14px;width:52px;border-top:1px solid #2A2622;"></span>` +
    `</section>`,
}

/** 石墨：极简灰 + 等宽细节，适合工具与评测 */
export const shimo: Theme = {
  id: 'shimo',
  name: '石墨',
  category: 'classic',
  desc: '极简灰调，深灰引用卡',
  styles: {
    p: `margin:0;font-size:1em;color:#3A3A3A;line-height:1.85;${SANS};`,
    h1: `margin:1.7em 0 1.1em;font-size:1.55em;font-weight:bold;color:#232323;text-align:center;line-height:1.4;`,
    h2: `margin:2.1em 0 1em;font-size:1.28em;font-weight:bold;color:#232323;line-height:1.4;`,
    h3: `margin:1.7em 0 0.8em;font-size:1.12em;font-weight:bold;color:#4A4A4A;`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#4A4A4A;`,
    ul: `margin:1em 0;padding-left:1.4em;font-size:1em;color:#3A3A3A;line-height:1.85;`,
    ol: `margin:1em 0;padding-left:1.6em;font-size:1em;color:#3A3A3A;line-height:1.85;`,
    li: `margin-bottom:0.35em;`,
    blockquote: `margin:1.6em 0;padding:13px 16px;border-left:3px solid #4A4A4A;background:#3A3A3A;border-radius:0 8px 8px 0;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#D8D8D8;line-height:1.8;`,
    strong: `font-weight:bold;color:#1E1E1E;`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#9C9C9C;`,
    link: `color:#2E2E2E;font-weight:bold;text-decoration:none;border-bottom:1px solid rgba(46,46,46,.45);`,
    codeInline: codeInlineSet('#ECECEC', '#333333'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '6px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#9C9C9C;`,
    img: imgSet('4px'),
    table: tableSet('#DCDCDC', '#F2F2F2').table,
    th: tableSet('#DCDCDC', '#F2F2F2').th,
    td: tableSet('#DCDCDC', '#F2F2F2').td,
    hr: `border:none;border-top:1px solid #DEDEDE;margin:2.2em 0;`,
    footnote: footnoteSet('#8A8A8A', '#DEDEDE'),
  },
  heading: (level, html) => {
    if (level === 2)
      return (
        `<section style="margin:2.2em 0 1.1em;display:flex;align-items:center;">` +
        `<span style="display:inline-block;width:5px;height:1.05em;background:#4A4A4A;margin-right:10px;"></span>` +
        `<span style="font-size:1.28em;font-weight:bold;color:#232323;line-height:1.4;">${html}</span>` +
        `<span style="flex:1;margin-left:14px;border-top:1px solid #DEDEDE;"></span>` +
        `</section>`
      )
    if (level === 3)
      return (
        `<section style="margin:1.8em 0 0.8em;display:flex;align-items:center;">` +
        `<span style="color:#9C9C9C;${MONO};margin-right:8px;font-size:0.9em;">##</span>` +
        `<span style="font-size:1.12em;font-weight:bold;color:#4A4A4A;">${html}</span>` +
        `</section>`
      )
    return ''
  },
  blockquoteWrap: (inner) =>
    `<section style="margin:1.6em 0;padding:13px 16px;border-left:3px solid #757575;background:#3A3A3A;border-radius:0 8px 8px 0;">` +
    inner +
    `</section>`,
}

/** 黛蓝：普鲁士蓝色块标题，沉稳的科技蓝 */
export const dailan: Theme = {
  id: 'dailan',
  name: '黛蓝',
  category: 'tech',
  desc: '普鲁士蓝色块标题，沉稳',
  styles: {
    p: `margin:0;font-size:1em;color:#37414C;line-height:1.85;${SANS};`,
    h1: `margin:1.7em 0 1.1em;font-size:1.58em;font-weight:bold;color:#1C3040;text-align:center;line-height:1.4;`,
    h2: `margin:2.1em 0 1em;font-size:1.28em;font-weight:bold;color:#1C3040;line-height:1.4;`,
    h3: `margin:1.7em 0 0.8em;font-size:1.13em;font-weight:bold;color:#2F5D8C;`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#2F5D8C;`,
    ul: `margin:1em 0;padding-left:1.4em;font-size:1em;color:#37414C;line-height:1.85;`,
    ol: `margin:1em 0;padding-left:1.6em;font-size:1em;color:#37414C;line-height:1.85;`,
    li: `margin-bottom:0.35em;`,
    blockquote: `margin:1.6em 0;padding:12px 16px;border-left:3px solid #2F5D8C;background:#F0F5FA;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#4A5E72;line-height:1.8;`,
    strong: `font-weight:bold;color:#24507C;`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#9AA8B5;`,
    link: `color:#2F5D8C;text-decoration:none;border-bottom:1px solid rgba(47,93,140,.4);`,
    codeInline: codeInlineSet('#E8F0F8', '#2F5D8C'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '6px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#9AA8B5;`,
    img: imgSet('6px'),
    table: tableSet('#D8E2EC', '#EFF5FA').table,
    th: tableSet('#D8E2EC', '#EFF5FA').th,
    td: tableSet('#D8E2EC', '#EFF5FA').td,
    hr: `border:none;border-top:1px solid #DCE5EE;margin:2.2em 0;`,
    footnote: footnoteSet('#8795A5', '#D8E2EC'),
  },
  heading: (level, html) => {
    if (level === 2)
      return (
        `<section style="margin:2.2em 0 1.1em;display:flex;align-items:center;background:#2F5D8C;border-radius:4px;padding:9px 14px;">` +
        `<span style="color:#A8C8E8;${MONO};margin-right:10px;font-weight:bold;">§</span>` +
        `<span style="font-size:1.22em;font-weight:bold;color:#F2F7FC;line-height:1.4;">${html}</span>` +
        `</section>`
      )
    if (level === 3)
      return (
        `<section style="margin:1.8em 0 0.8em;display:flex;align-items:center;">` +
        `<span style="display:inline-block;width:7px;height:7px;border:2px solid #2F5D8C;margin-right:9px;"></span>` +
        `<span style="font-size:1.13em;font-weight:bold;color:#2F5D8C;">${html}</span>` +
        `</section>`
      )
    return ''
  },
  hrHtml: () =>
    `<section style="margin:2.4em 0;">` +
    `<span style="display:block;border-top:3px solid #2F5D8C;"></span>` +
    `<span style="display:block;border-top:1px solid #DCE5EE;margin-top:2px;"></span>` +
    `</section>`,
}

/** 夜航：深藏青引用卡，冷静的深夜码字感 */
export const yehang: Theme = {
  id: 'yehang',
  name: '夜航',
  category: 'tech',
  desc: '深藏青引用卡，夜航静谧',
  styles: {
    p: `margin:0;font-size:1em;color:#3B4654;line-height:1.85;${SANS};`,
    h1: `margin:1.7em 0 1.1em;font-size:1.55em;font-weight:bold;color:#16283C;text-align:center;line-height:1.4;`,
    h2: `margin:2.1em 0 1em;font-size:1.28em;font-weight:bold;color:#16283C;line-height:1.4;`,
    h3: `margin:1.7em 0 0.8em;font-size:1.12em;font-weight:bold;color:#2C5A8C;`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#2C5A8C;`,
    ul: `margin:1em 0;padding-left:1.4em;font-size:1em;color:#3B4654;line-height:1.85;`,
    ol: `margin:1em 0;padding-left:1.6em;font-size:1em;color:#3B4654;line-height:1.85;`,
    li: `margin-bottom:0.35em;`,
    blockquote: `margin:1.6em 0;padding:13px 16px;border-radius:8px;background:#1E3A5F;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#D7E3F0;line-height:1.8;`,
    strong: `font-weight:bold;color:#16283C;`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#9AA8B8;`,
    link: `color:#2C5A8C;text-decoration:none;border-bottom:1px solid rgba(44,90,140,.4);`,
    codeInline: codeInlineSet('#E8EDF4', '#1E3A5F'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '6px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#9AA8B8;`,
    img: imgSet('8px'),
    table: tableSet('#D9E2ED', '#F0F4F9').table,
    th: tableSet('#D9E2ED', '#F0F4F9').th,
    td: tableSet('#D9E2ED', '#F0F4F9').td,
    hr: `border:none;border-top:1px solid #DFE7F0;margin:2.2em 0;`,
    footnote: footnoteSet('#8794A6', '#D9E2ED'),
  },
  heading: (level, html) => {
    if (level === 2)
      return (
        `<section style="margin:2.2em 0 1.2em;">` +
        `<span style="font-size:1.28em;font-weight:bold;color:#16283C;line-height:1.4;">${html}</span>` +
        `<span style="display:block;height:3px;border-radius:2px;margin-top:9px;background:linear-gradient(90deg,#1E3A5F,#7FA3C8 60%,rgba(255,255,255,0));"></span>` +
        `</section>`
      )
    if (level === 3)
      return (
        `<section style="margin:1.8em 0 0.8em;display:flex;align-items:center;">` +
        `<span style="color:#2C5A8C;margin-right:8px;font-size:0.95em;">✦</span>` +
        `<span style="font-size:1.12em;font-weight:bold;color:#2C5A8C;">${html}</span>` +
        `</section>`
      )
    return ''
  },
  blockquoteWrap: (inner) =>
    `<section style="margin:1.6em 0;padding:13px 16px;border-radius:8px;background:#1E3A5F;">` +
    `<span style="display:block;font-size:1.3em;color:#7FA3C8;line-height:1;">❞</span>` +
    inner +
    `</section>`,
}

/** 蔷薇：玫瑰粉，柔和的种草与测评 */
export const qiangwei: Theme = {
  id: 'qiangwei',
  name: '蔷薇',
  category: 'life',
  desc: '玫瑰粉圆点标题，柔和甜美',
  styles: {
    p: `margin:0;font-size:1em;color:#4A3B40;line-height:1.9;${SANS};`,
    h1: `margin:1.8em 0 1.2em;font-size:1.55em;font-weight:bold;color:#3C2E33;text-align:center;line-height:1.5;`,
    h2: `margin:2.2em 0 1.1em;font-size:1.3em;font-weight:bold;color:#3C2E33;line-height:1.5;`,
    h3: `margin:1.8em 0 0.8em;font-size:1.12em;font-weight:bold;color:#B34E63;`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#B34E63;`,
    ul: `margin:1em 0;padding-left:1.5em;font-size:1em;color:#4A3B40;line-height:1.9;`,
    ol: `margin:1em 0;padding-left:1.7em;font-size:1em;color:#4A3B40;line-height:1.9;`,
    li: `margin-bottom:0.4em;`,
    blockquote: `margin:1.8em 0;padding:13px 16px;border-left:3px solid #D98A9C;border-radius:0 10px 10px 0;background:#FBF0F2;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#6E545C;line-height:1.9;`,
    strong: `font-weight:bold;color:#A34B5E;`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#B09AA0;`,
    link: `color:#B34E63;text-decoration:none;border-bottom:1px solid rgba(179,78,99,.4);`,
    codeInline: codeInlineSet('#F9E9ED', '#A34B5E'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '8px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#B09AA0;`,
    img: imgSet('12px'),
    table: tableSet('#EDD6DC', '#FBF0F2').table,
    th: tableSet('#EDD6DC', '#FBF0F2').th,
    td: tableSet('#EDD6DC', '#FBF0F2').td,
    hr: `border:none;border-top:1px dashed #E3C3CB;margin:2.4em 0;`,
    footnote: footnoteSet('#9C868D', '#EDD6DC'),
  },
  heading: (level, html) => {
    if (level === 2)
      return (
        `<section style="margin:2.3em 0 1.2em;">` +
        `<section style="display:flex;align-items:center;">` +
        `<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#C2586E;margin-right:10px;"></span>` +
        `<span style="font-size:1.3em;font-weight:bold;color:#3C2E33;line-height:1.5;">${html}</span>` +
        `</section>` +
        `<span style="display:block;height:2px;border-radius:1px;background:#E8B7C2;margin-top:9px;"></span>` +
        `</section>`
      )
    return ''
  },
  hrHtml: () =>
    `<section style="display:flex;align-items:center;justify-content:center;margin:2.5em 0;">` +
    `<span style="margin:0 14px;width:52px;border-top:1px solid #E3C3CB;"></span>` +
    `<span style="color:#C2586E;font-size:12px;">✿</span>` +
    `<span style="margin:0 14px;width:52px;border-top:1px solid #E3C3CB;"></span>` +
    `</section>`,
}

/** 琥珀：琥珀金菱形标题，复古暖调 */
export const hupo: Theme = {
  id: 'hupo',
  name: '琥珀',
  category: 'life',
  desc: '琥珀金菱形标题，复古暖调',
  styles: {
    p: `margin:0;font-size:1em;color:#4E4436;line-height:1.9;${SANS};`,
    h1: `margin:1.8em 0 1.2em;font-size:1.55em;font-weight:bold;color:#3B3222;text-align:center;line-height:1.5;`,
    h2: `margin:2.2em 0 1.1em;font-size:1.3em;font-weight:bold;color:#3B3222;line-height:1.5;`,
    h3: `margin:1.8em 0 0.8em;font-size:1.12em;font-weight:bold;color:#8A6A14;`,
    h4: `margin:1.5em 0 0.7em;font-size:1em;font-weight:bold;color:#8A6A14;`,
    ul: `margin:1em 0;padding-left:1.5em;font-size:1em;color:#4E4436;line-height:1.9;`,
    ol: `margin:1em 0;padding-left:1.7em;font-size:1em;color:#4E4436;line-height:1.9;`,
    li: `margin-bottom:0.4em;`,
    blockquote: `margin:1.8em 0;padding:13px 16px;border-left:3px solid #C08A1E;border-radius:0 8px 8px 0;background:#FAF3E3;`,
    blockquoteP: `margin:0;font-size:0.95em;color:#6B5E45;line-height:1.9;`,
    strong: `font-weight:bold;color:#8A6A14;`,
    em: `font-style:italic;`,
    del: `text-decoration:line-through;color:#AC9F87;`,
    link: `color:#9A7316;text-decoration:none;border-bottom:1px solid rgba(154,115,22,.4);`,
    codeInline: codeInlineSet('#F6EDD8', '#8A6A14'),
    pre: `margin:1.5em 0;`,
    codeBlock: DEFAULT_CODE_BLOCK,
    codeRadius: '6px',
    codeFooter: `text-align:right;padding:5px 12px;font-size:11px;color:#AC9F87;`,
    img: imgSet('8px'),
    table: tableSet('#E8DCC0', '#FAF3E3').table,
    th: tableSet('#E8DCC0', '#FAF3E3').th,
    td: tableSet('#E8DCC0', '#FAF3E3').td,
    hr: `border:none;border-top:1px solid #E8DCC0;margin:2.4em 0;`,
    footnote: footnoteSet('#9E9077', '#E8DCC0'),
  },
  heading: (level, html) => {
    if (level === 2)
      return (
        `<section style="margin:2.3em 0 1.2em;display:flex;align-items:center;">` +
        `<span style="display:inline-block;width:9px;height:9px;background:#C08A1E;transform:rotate(45deg);margin-right:11px;"></span>` +
        `<span style="font-size:1.3em;font-weight:bold;color:#3B3222;line-height:1.5;">${html}</span>` +
        `<span style="flex:1;margin-left:13px;height:2px;background:linear-gradient(90deg,#D8B75A,rgba(216,183,90,0));"></span>` +
        `</section>`
      )
    return ''
  },
}
