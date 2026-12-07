interface Props {
  html: string
  canvas: 'phone' | 'wide'
  onCanvasChange: (c: 'phone' | 'wide') => void
  syncScroll: boolean
  onSyncScrollChange: (v: boolean) => void
  stampKey: number
  scrollRef: (el: HTMLDivElement | null) => void
}

export default function Preview({
  html,
  canvas,
  onCanvasChange,
  syncScroll,
  onSyncScrollChange,
  stampKey,
  scrollRef,
}: Props) {
  return (
    <div className="pane preview-pane">
      <div className="pane-toolbar">
        <span className="label">预览 · 公众号画布</span>
        <span className="seg">
          <button className={canvas === 'phone' ? 'active' : ''} onClick={() => onCanvasChange('phone')}>
            手机
          </button>
          <button className={canvas === 'wide' ? 'active' : ''} onClick={() => onCanvasChange('wide')}>
            宽屏
          </button>
        </span>
        <span
          className={`switch ${syncScroll ? 'on' : ''}`}
          onClick={() => onSyncScrollChange(!syncScroll)}
          title="编辑区与预览区同步滚动"
        >
          <span className="track" />
          同步滚动
        </span>
      </div>
      <div className="preview-scroll" ref={scrollRef}>
        <div className={`canvas ${canvas}`}>
          {html ? (
            <div className="article-body" dangerouslySetInnerHTML={{ __html: html }} />
          ) : (
            <div className="preview-empty">
              <div className="big">✎</div>
              左边写下第一行，这里就会长出排版
            </div>
          )}
          {stampKey > 0 && (
            <div className="seal-stamp" key={stampKey}>
              <span className="s1">已复制</span>
              <span className="s2">MOCAI · 墨裁</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
