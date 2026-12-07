interface Props {
  wordCount: number
  readMin: number
  savedAt: number | null
  serverOnline: boolean
  serverConfigured: boolean
}

export default function StatusBar({ wordCount, readMin, savedAt, serverOnline, serverConfigured }: Props) {
  return (
    <div className="statusbar">
      <span>{wordCount} 字</span>
      <span>约 {readMin} 分钟读完</span>
      <span className="spacer" />
      {savedAt && <span>已自动保存 {new Date(savedAt).toTimeString().slice(0, 5)}</span>}
      <span>
        <span className={`dot ${serverOnline ? 'on' : ''}`} />
        {serverOnline
          ? serverConfigured
            ? '发布服务已连接'
            : '发布服务待配置'
          : '发布服务未启动（复制功能不受影响）'}
      </span>
    </div>
  )
}
