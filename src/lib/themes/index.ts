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
  qingjian: '#2B2B2B',
  moshu: '#8C6B3F',
  shuying: '#111111',
  shuhong: '#C03A2B',
  shimo: '#4A4A4A',
  qingma: '#3E7BFA',
  zhongxiao: '#22A05B',
  dailan: '#2F5D8C',
  yehang: '#1E3A5F',
  dianqing: '#5B5FD6',
  chenma: '#4A6478',
  zhusha: '#B43A26',
  chashi: '#A08454',
  qingmei: '#3E7A4E',
  migan: '#E58B3A',
  ziteng: '#9A6FD0',
  qiangwei: '#C2586E',
  hupo: '#C08A1E',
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
