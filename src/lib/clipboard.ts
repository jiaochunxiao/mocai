/**
 * 富文本复制：微信公众号编辑器粘贴时保留内联样式的 HTML。
 * 优先走选区 + execCommand（Chrome/Safari 最稳），失败再尝试 Clipboard API。
 */
export function copyRichText(html: string): Promise<boolean> {
  try {
    const wrapper = document.createElement('div')
    wrapper.setAttribute('contenteditable', 'true')
    wrapper.style.cssText =
      'position:fixed;left:-9999px;top:0;opacity:0;white-space:normal;'
    wrapper.innerHTML = html
    document.body.appendChild(wrapper)

    const range = document.createRange()
    range.selectNodeContents(wrapper)
    const sel = window.getSelection()!
    sel.removeAllRanges()
    sel.addRange(range)

    const ok = document.execCommand('copy')
    sel.removeAllRanges()
    document.body.removeChild(wrapper)
    if (ok) return Promise.resolve(true)
  } catch {
    /* fallthrough */
  }
  return copyViaClipboardApi(html)
}

async function copyViaClipboardApi(html: string): Promise<boolean> {
  try {
    const item = new ClipboardItem({
      'text/html': new Blob([html], { type: 'text/html' }),
      'text/plain': new Blob([html.replace(/<[^>]+>/g, '')], { type: 'text/plain' }),
    })
    await navigator.clipboard.write([item])
    return true
  } catch {
    return false
  }
}

export function copyPlainText(text: string): Promise<boolean> {
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    if (ok) return Promise.resolve(true)
  } catch {
    /* fallthrough */
  }
  return navigator.clipboard
    .writeText(text)
    .then(() => true)
    .catch(() => false)
}
