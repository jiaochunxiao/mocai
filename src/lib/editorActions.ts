import type { EditorView } from '@codemirror/view'

/** 选区包裹（加粗/斜体/删除线/行内代码/链接） */
export function wrapInline(view: EditorView, before: string, after: string, placeholder: string): void {
  const { from, to } = view.state.selection.main
  const selected = view.state.sliceDoc(from, to)
  view.dispatch({
    changes: { from, to, insert: `${before}${selected || placeholder}${after}` },
    selection: { anchor: from + before.length, head: from + before.length + (selected || placeholder).length },
  })
  view.focus()
}

/** 在光标处插入文本块 */
export function insertSnippet(view: EditorView, snippet: string, cursorOffset?: number): void {
  const pos = view.state.selection.main.to
  const lineStart = view.state.doc.lineAt(pos).from
  const needNewline = lineStart !== pos
  const text = (needNewline ? '\n' : '') + snippet
  view.dispatch({
    changes: { from: pos, insert: text },
    selection: { anchor: pos + text.length - (cursorOffset ?? 0) },
  })
  view.focus()
}

/** 行首加前缀（标题/引用/列表） */
export function prefixLines(view: EditorView, prefix: string): void {
  const { from, to } = view.state.selection.main
  const startLine = view.state.doc.lineAt(from)
  const endLine = view.state.doc.lineAt(to)
  const changes: { from: number; insert?: string }[] = []
  for (let n = startLine.number; n <= endLine.number; n++) {
    const line = view.state.doc.line(n)
    if (line.text.startsWith(prefix)) continue
    changes.push({ from: line.from, insert: prefix })
  }
  if (changes.length) view.dispatch({ changes })
  view.focus()
}

export const TABLE_SNIPPET = `| 列一 | 列二 | 列三 |
| --- | --- | --- |
| 内容 | 内容 | 内容 |
| 内容 | 内容 | 内容 |
`
