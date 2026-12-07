import type { Prefs } from '../lib/storage'

interface Props {
  prefs: Prefs
  onChange: (patch: Partial<Prefs>) => void
  onClose: () => void
}

export default function SettingsDialog({ prefs, onChange, onClose }: Props) {
  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog" style={{ width: 460 }}>
        <div className="dialog-head">
          <h3>排版参数</h3>
          <span className="sub">全局字号与间距，所有主题共用</span>
          <button className="close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="dialog-body">
          <div className="toggle-row" style={{ borderTop: 'none', paddingTop: 0 }}>
            <div>
              <div className="t-label">工作台外观</div>
              <div className="t-sub">只影响编辑器界面，不影响文章排版</div>
            </div>
            <span className="seg">
              <button className={prefs.uiTheme === 'light' ? 'active' : ''} onClick={() => onChange({ uiTheme: 'light' })}>
                明亮
              </button>
              <button className={prefs.uiTheme === 'ink' ? 'active' : ''} onClick={() => onChange({ uiTheme: 'ink' })}>
                暗黑
              </button>
            </span>
          </div>
          <div className="slider-row" style={{ marginTop: 14 }}>
            <span className="s-label">字号</span>
            <input
              type="range"
              min={13}
              max={17}
              step={0.5}
              value={prefs.fontSize}
              onChange={(e) => onChange({ fontSize: Number(e.target.value) })}
            />
            <span className="s-val">{prefs.fontSize}px</span>
          </div>
          <div className="slider-row">
            <span className="s-label">行距</span>
            <input
              type="range"
              min={1.5}
              max={2.2}
              step={0.05}
              value={prefs.lineHeight}
              onChange={(e) => onChange({ lineHeight: Number(e.target.value) })}
            />
            <span className="s-val">{prefs.lineHeight.toFixed(2)}</span>
          </div>
          <div className="slider-row">
            <span className="s-label">段间距</span>
            <input
              type="range"
              min={6}
              max={28}
              step={1}
              value={prefs.paragraphSpace}
              onChange={(e) => onChange({ paragraphSpace: Number(e.target.value) })}
            />
            <span className="s-val">{prefs.paragraphSpace}px</span>
          </div>
          <div className="slider-row">
            <span className="s-label">字间距</span>
            <input
              type="range"
              min={0}
              max={1.5}
              step={0.25}
              value={prefs.letterSpacing}
              onChange={(e) => onChange({ letterSpacing: Number(e.target.value) })}
            />
            <span className="s-val">{prefs.letterSpacing}px</span>
          </div>

          <div className="toggle-row">
            <div>
              <div className="t-label">外链转文末引用</div>
              <div className="t-sub">公众号不支持外链，正文链接会变成「[1]」并在文末列出地址</div>
            </div>
            <span className={`switch ${prefs.footnotes ? 'on' : ''}`} onClick={() => onChange({ footnotes: !prefs.footnotes })}>
              <span className="track" />
            </span>
          </div>
          <div className="toggle-row">
            <div>
              <div className="t-label">Mac 风格代码块</div>
              <div className="t-sub">红黄绿圆点 + 右上角语言标签</div>
            </div>
            <span className={`switch ${prefs.macCode ? 'on' : ''}`} onClick={() => onChange({ macCode: !prefs.macCode })}>
              <span className="track" />
            </span>
          </div>
        </div>
        <div className="dialog-foot">
          <button className="btn" style={{ color: '#33302a' }} onClick={onClose}>
            完成
          </button>
        </div>
      </div>
    </div>
  )
}
