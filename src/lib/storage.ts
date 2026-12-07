/** 本地草稿与偏好设置（全部存 localStorage，不上传任何服务器） */

export interface Draft {
  id: string
  title: string
  md: string
  updatedAt: number
}

export interface Prefs {
  themeId: string
  codeThemeId: string
  fontSize: number
  lineHeight: number
  paragraphSpace: number
  letterSpacing: number
  footnotes: boolean
  macCode: boolean
  syncScroll: boolean
  canvas: 'phone' | 'wide'
  /** 工作台外观：ink=暗黑（默认墨色），light=明亮 */
  uiTheme: 'ink' | 'light'
}

const DOCS_KEY = 'mocai.docs.v1'
const CURRENT_KEY = 'mocai.current.v1'
const PREFS_KEY = 'mocai.prefs.v1'

export const DEFAULT_PREFS: Prefs = {
  themeId: 'qingjian',
  codeThemeId: 'github',
  fontSize: 15,
  lineHeight: 1.75,
  paragraphSpace: 16,
  letterSpacing: 0,
  footnotes: true,
  macCode: true,
  syncScroll: true,
  canvas: 'phone',
  uiTheme: 'light',
}

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function loadDrafts(): Draft[] {
  return safeParse<Draft[]>(localStorage.getItem(DOCS_KEY), [])
}

export function saveDrafts(docs: Draft[]): void {
  localStorage.setItem(DOCS_KEY, JSON.stringify(docs))
}

export function loadCurrentId(): string | null {
  return localStorage.getItem(CURRENT_KEY)
}

export function saveCurrentId(id: string): void {
  localStorage.setItem(CURRENT_KEY, id)
}

export function loadPrefs(): Prefs {
  return { ...DEFAULT_PREFS, ...safeParse<Partial<Prefs>>(localStorage.getItem(PREFS_KEY), {}) }
}

export function savePrefs(p: Prefs): void {
  localStorage.setItem(PREFS_KEY, JSON.stringify(p))
}

export function newId(): string {
  return `d_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`
}
