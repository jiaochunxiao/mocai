import { useEffect, useRef, useState } from 'react'

interface Props {
  onCopy: () => void
  onPublish: () => void
  onImportFile: (file: File) => void
  onExport: (kind: 'html' | 'md' | 'html-source') => void
  onSettings: () => void
  onToggleSidebar: () => void
  uiTheme: 'ink' | 'light'
  onToggleUiTheme: () => void
}

export default function TopBar({
  onCopy,
  onPublish,
  onImportFile,
  onExport,
  onSettings,
  onToggleSidebar,
  uiTheme,
  onToggleUiTheme,
}: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const close = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [menuOpen])

  return (
    <div className="topbar">
      <button className="burger" onClick={onToggleSidebar} title="面板">
        ☰
      </button>
      <div className="wordmark">
        <span className="seal-glyph">墨</span>
        <div>
          <div className="name">墨裁</div>
          <div className="sub">公众号排版工坊</div>
        </div>
      </div>
      <div className="spacer" />
      <button
        className="btn ghost-dark"
        onClick={onToggleUiTheme}
        title={uiTheme === 'light' ? '切换到暗黑工作台' : '切换到明亮工作台'}
      >
        {uiTheme === 'light' ? '☾' : '☀'} <span className="btn-text">{uiTheme === 'light' ? '暗黑' : '明亮'}</span>
      </button>
      <button className="btn ghost-dark" onClick={onSettings} title="字号 / 行距 / 段落间距">
        ⚙ <span className="btn-text">排版参数</span>
      </button>
      <button className="btn ghost-dark" onClick={() => fileRef.current?.click()} title="导入 .md 文件">
        ↥ <span className="btn-text">导入</span>
      </button>
      <div className="menu-wrap" ref={menuRef}>
        <button className="btn ghost-dark" onClick={() => setMenuOpen((v) => !v)} title="导出">
          ↧ <span className="btn-text">导出</span>
        </button>
        {menuOpen && (
          <div className="menu">
            <div className="menu-note">导出当前文章</div>
            <button onClick={() => (onExport('html'), setMenuOpen(false))}>HTML 文件（可直接打开）</button>
            <button onClick={() => (onExport('md'), setMenuOpen(false))}>Markdown 源文件</button>
            <button onClick={() => (onExport('html-source'), setMenuOpen(false))}>复制排版后的 HTML 源码</button>
          </div>
        )}
      </div>
      <button className="btn outline" onClick={onPublish} title="存入公众号草稿箱或直接发布">
        ↑ <span className="btn-text">发布</span>
      </button>
      <button className="btn primary" onClick={onCopy} title="复制为公众号可粘贴的富文本">
        ⧉ <span className="btn-text">复制排版</span>
      </button>
      <input
        ref={fileRef}
        type="file"
        accept=".md,.markdown,.txt"
        style={{ display: 'none' }}
        onChange={(e) => {
          const f = e.target.files?.[0]
          if (f) onImportFile(f)
          e.target.value = ''
        }}
      />
    </div>
  )
}
