import { useMemo, useState } from 'react'
import { THEMES, CODE_THEMES, CATEGORY_NAMES } from '../lib/themes'
import type { Theme } from '../lib/themes/types'
import { renderMarkdown } from '../lib/renderer'
import type { Draft } from '../lib/storage'

type Tab = 'theme' | 'code' | 'draft'

interface Props {
  themeId: string
  onThemeChange: (id: string) => void
  codeThemeId: string
  onCodeThemeChange: (id: string) => void
  drafts: Draft[]
  currentId: string
  onOpenDraft: (id: string) => void
  onDeleteDraft: (id: string) => void
  onNewDraft: () => void
  hidden?: boolean
}

const MINI_MD = '# 写给读者的话\n\n## 文章小节\n\n从这里开始一段正文。\n\n> 留下一段引文。'

/** 每套主题的真实样张缩略（只随主题计算一次） */
function useThemeMinis(): Record<string, string> {
  return useMemo(() => {
    const map: Record<string, string> = {}
    for (const t of THEMES) {
      map[t.id] = renderMarkdown(MINI_MD, t, {
        fontSize: 13,
        paragraphSpace: 10,
        footnotes: false,
        macCode: false,
        codeThemeId: 'github',
      }).html
    }
    return map
  }, [])
}

function ThemeGroup({
  title,
  themes,
  activeId,
  minis,
  onSelect,
}: {
  title: string
  themes: Theme[]
  activeId: string
  minis: Record<string, string>
  onSelect: (id: string) => void
}) {
  return (
    <>
      <div className="side-section-title">{title}</div>
      <div className="theme-grid">
        {themes.map((t) => (
          <button
            key={t.id}
            className={`theme-card ${t.id === activeId ? 'active' : ''}`}
            title={t.desc}
            aria-label={t.name}
            aria-pressed={t.id === activeId}
            onClick={() => onSelect(t.id)}
          >
            <div className="thumb" aria-hidden="true">
              <div className="scale-box" dangerouslySetInnerHTML={{ __html: minis[t.id] ?? '' }} />
            </div>
            <div className="meta">
              <span className="dot" style={{ background: t.accent ?? '#8C8578' }} />
              <span className="t-name">{t.name}</span>
              {t.id === activeId && <span className="check">✓</span>}
            </div>
          </button>
        ))}
      </div>
    </>
  )
}

export default function Sidebar(props: Props) {
  const [tab, setTab] = useState<Tab>('theme')
  const minis = useThemeMinis()
  const groups: { key: Theme['category']; label: string }[] = [
    { key: 'classic', label: CATEGORY_NAMES.classic },
    { key: 'tech', label: CATEGORY_NAMES.tech },
    { key: 'life', label: CATEGORY_NAMES.life },
  ]

  return (
    <div className={`sidebar ${props.hidden ? 'hidden' : ''}`}>
      <div className="side-tabs">
        <button className={`side-tab ${tab === 'theme' ? 'active' : ''}`} onClick={() => setTab('theme')}>
          主题
        </button>
        <button className={`side-tab ${tab === 'code' ? 'active' : ''}`} onClick={() => setTab('code')}>
          代码
        </button>
        <button className={`side-tab ${tab === 'draft' ? 'active' : ''}`} onClick={() => setTab('draft')}>
          草稿
        </button>
      </div>
      <div className="side-body">
        {tab === 'theme' &&
          groups.map((g) => (
            <ThemeGroup
              key={g.key}
              title={g.label}
              themes={THEMES.filter((t) => t.category === g.key)}
              activeId={props.themeId}
              minis={minis}
              onSelect={props.onThemeChange}
            />
          ))}

        {tab === 'code' && (
          <>
            <div className="side-section-title">代码高亮</div>
            {CODE_THEMES.map((c) => (
              <button
                key={c.id}
                className={`code-row ${c.id === props.codeThemeId ? 'active' : ''}`}
                onClick={() => props.onCodeThemeChange(c.id)}
              >
                <span className="swatch" style={{ background: c.bg, color: c.color }}>
                  Aa
                </span>
                {c.name}
                <span className="mode">{c.dark ? '深色' : '浅色'}</span>
              </button>
            ))}
          </>
        )}

        {tab === 'draft' && (
          <>
            <button className="side-add-btn" onClick={props.onNewDraft}>
              ＋ 新建草稿
            </button>
            {props.drafts.length === 0 && <div className="side-empty">还没有草稿</div>}
            {[...props.drafts]
              .sort((a, b) => b.updatedAt - a.updatedAt)
              .map((d) => (
                <div key={d.id} className={`draft-row ${d.id === props.currentId ? 'active' : ''}`}>
                  <button className="d-title" title={d.title} onClick={() => props.onOpenDraft(d.id)}>
                    {d.title || '未命名'}
                  </button>
                  <span className="d-time">{fmtTime(d.updatedAt)}</span>
                  <button className="d-del" title="删除草稿" onClick={() => props.onDeleteDraft(d.id)}>
                    ✕
                  </button>
                </div>
              ))}
            <div className="side-empty" style={{ paddingTop: 10 }}>
              草稿自动保存在本机浏览器，不会上传。
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function fmtTime(ts: number): string {
  const d = new Date(ts)
  const now = new Date()
  const sameDay = d.toDateString() === now.toDateString()
  const hm = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  return sameDay ? hm : `${d.getMonth() + 1}/${d.getDate()}`
}
