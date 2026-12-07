import type { Theme } from './types'
import { qingjian, moshu, shuying } from './classic'
import { qingma, zhongxiao, dianqing, chenma } from './tech'
import { zhusha, chashi, qingmei, migan, ziteng } from './life'
import { shuhong, shimo, dailan, yehang, qiangwei, hupo } from './more'

export * from './types'
export { CODE_THEMES, DEFAULT_CODE_THEME, getCodeTheme } from './codeThemes'

export const THEMES: Theme[] = [
  // 经典
  qingjian,
  moshu,
  shuying,
  shuhong,
  shimo,
  // 科技
  qingma,
  zhongxiao,
  dailan,
  yehang,
  dianqing,
  chenma,
  // 生活
  zhusha,
  chashi,
  qingmei,
  migan,
  ziteng,
  qiangwei,
  hupo,
]

/** 各主题主色（侧栏卡片色点） */
const ACCENTS: Record<string, string> = {
  qingjian: '#202124',
  moshu: '#A28B69',
  shuying: '#161719',
  shuhong: '#A32C22',
  shimo: '#4A4D50',
  qingma: '#2859A8',
  zhongxiao: '#2C774E',
  dailan: '#2F5D8C',
  yehang: '#1E3A5F',
  dianqing: '#5555AD',
  chenma: '#425F74',
  zhusha: '#A1352A',
  chashi: '#9C845F',
  qingmei: '#5C8D61',
  migan: '#B76B2D',
  ziteng: '#966DAE',
  qiangwei: '#B67482',
  hupo: '#9B782F',
}

for (const t of THEMES) {
  t.accent = ACCENTS[t.id] ?? '#8C8578'
}

export const DEFAULT_THEME_ID = 'qingjian'

export function getTheme(id: string): Theme {
  return THEMES.find((t) => t.id === id) ?? THEMES[0]
}

export const CATEGORY_NAMES: Record<Theme['category'], string> = {
  classic: '经典',
  tech: '科技',
  life: '生活',
}
