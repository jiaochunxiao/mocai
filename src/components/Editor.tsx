import { useEffect, useRef } from 'react'
import { EditorView, keymap } from '@codemirror/view'
import { EditorState } from '@codemirror/state'
import { markdown } from '@codemirror/lang-markdown'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { basicSetup } from 'codemirror'
import { wrapInline, insertSnippet, prefixLines, TABLE_SNIPPET } from '../lib/editorActions'

interface Props {
  value: string
  onChange: (v: string) => void
  onReady: (view: EditorView) => void
  onScrollRatio: (ratio: number) => void
  onPasteImage: (file: File) => void
}

export default function Editor({ value, onChange, onReady, onScrollRatio, onPasteImage }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const viewRef = useRef<EditorView | null>(null)
  const cbRef = useRef({ onChange, onScrollRatio, onPasteImage })
  cbRef.current = { onChange, onScrollRatio, onPasteImage }

  useEffect(() => {
    if (!hostRef.current) return
    const view = new EditorView({
      parent: hostRef.current,
      state: EditorState.create({
        doc: value,
        extensions: [
          basicSetup,
          history(),
          keymap.of([...defaultKeymap, ...historyKeymap, indentWithTab]),
          markdown(),
          EditorView.lineWrapping,
          EditorState.allowMultipleSelections.of(true),
          keymap.of([
            { key: 'Mod-b', run: (v) => (wrapInline(v, '**', '**', '加粗文字'), true) },
            { key: 'Mod-i', run: (v) => (wrapInline(v, '*', '*', '斜体文字'), true) },
            { key: 'Mod-k', run: (v) => (wrapInline(v, '[', '](https://)', '链接文字'), true) },
          ]),
          EditorView.updateListener.of((u) => {
            if (u.docChanged) cbRef.current.onChange(u.state.doc.toString())
          }),
        ],
      }),
    })
    viewRef.current = view
    onReady(view)

    view.scrollDOM.addEventListener('scroll', () => {
      const el = view.scrollDOM
      const max = el.scrollHeight - el.clientHeight
      cbRef.current.onScrollRatio(max > 0 ? el.scrollTop / max : 0)
    })

    // 粘贴/拖拽图片 → base64
    view.dom.addEventListener('paste', (e: ClipboardEvent) => {
      const files = e.clipboardData?.files
      if (files && files.length && files[0].type.startsWith('image/')) {
        e.preventDefault()
        cbRef.current.onPasteImage(files[0])
      }
    })
    view.dom.addEventListener('drop', (e: DragEvent) => {
      const files = e.dataTransfer?.files
      if (files && files.length && files[0].type.startsWith('image/')) {
        e.preventDefault()
        cbRef.current.onPasteImage(files[0])
      }
    })

    return () => {
      view.destroy()
      viewRef.current = null
    }
    // 仅初始化一次；外部 value 变化不同步回编辑器（编辑器是唯一来源）
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // 切换草稿时外部重设内容
  useEffect(() => {
    const view = viewRef.current
    if (!view) return
    const cur = view.state.doc.toString()
    if (cur !== value) {
      view.dispatch({ changes: { from: 0, to: cur.length, insert: value } })
    }
  }, [value])

  return (
    <div className="pane editor-pane">
      <div className="pane-toolbar">
        <span className="label">写作</span>
        <button className="tool-btn" title="加粗 (Cmd/Ctrl+B)" onClick={() => viewRef.current && wrapInline(viewRef.current, '**', '**', '加粗文字')}><b>B</b></button>
        <button className="tool-btn" title="斜体 (Cmd/Ctrl+I)" onClick={() => viewRef.current && wrapInline(viewRef.current, '*', '*', '斜体文字')}><i>I</i></button>
        <button className="tool-btn" title="删除线" onClick={() => viewRef.current && wrapInline(viewRef.current, '~~', '~~', '删除文字')}><s>S</s></button>
        <button className="tool-btn" title="行内代码" onClick={() => viewRef.current && wrapInline(viewRef.current, '`', '`', 'code')}>{'</>'}</button>
        <span className="tool-sep" />
        <button className="tool-btn" title="一级标题" onClick={() => viewRef.current && prefixLines(viewRef.current, '# ')}>H1</button>
        <button className="tool-btn" title="二级标题" onClick={() => viewRef.current && prefixLines(viewRef.current, '## ')}>H2</button>
        <button className="tool-btn" title="三级标题" onClick={() => viewRef.current && prefixLines(viewRef.current, '### ')}>H3</button>
        <button className="tool-btn" title="引用" onClick={() => viewRef.current && prefixLines(viewRef.current, '> ')}>❝</button>
        <button className="tool-btn" title="无序列表" onClick={() => viewRef.current && prefixLines(viewRef.current, '- ')}>≡</button>
        <span className="tool-sep" />
        <button className="tool-btn" title="代码块" onClick={() => viewRef.current && insertSnippet(viewRef.current, '```javascript\n\n```\n', 5)}>{'{ }'}</button>
        <button className="tool-btn" title="表格" onClick={() => viewRef.current && insertSnippet(viewRef.current, TABLE_SNIPPET)}>⊞</button>
        <button className="tool-btn" title="链接 (Cmd/Ctrl+K)" onClick={() => viewRef.current && wrapInline(viewRef.current, '[', '](https://)', '链接文字')}>🔗</button>
        <button className="tool-btn" title="分隔线" onClick={() => viewRef.current && insertSnippet(viewRef.current, '\n---\n')}>—</button>
      </div>
      <div className="editor-host" ref={hostRef} />
    </div>
  )
}
