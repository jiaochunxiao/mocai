interface Props {
  wordCount: number
  readMin: number
  savedAt: number | null
}

export default function StatusBar({ wordCount, readMin, savedAt }: Props) {
  return (
    <div className="statusbar">
      <span>{wordCount} 字</span>
      <span>约 {readMin} 分钟读完</span>
      <span className="spacer" />
      {savedAt && <span>已自动保存 {new Date(savedAt).toTimeString().slice(0, 5)}</span>}
    </div>
  )
}
