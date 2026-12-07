import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { createServer } from 'vite'

const vite = await createServer({ server: { middlewareMode: true, ws: false }, appType: 'custom' })
after(() => vite.close())

const { renderMarkdown } = await vite.ssrLoadModule('/src/lib/renderer.ts')
const { THEMES } = await vite.ssrLoadModule('/src/lib/themes/index.ts')

test('文章主题保留各级 Markdown 标题的语义和行内格式', { timeout: 10_000 }, () => {
  const markdown = Array.from({ length: 6 }, (_, i) => `${'#'.repeat(i + 1)} 第 ${i + 1} 级 **标题**`).join('\n\n')

  for (const theme of THEMES) {
    const { html } = renderMarkdown(markdown, theme)
    for (let level = 1; level <= 6; level++) {
      const heading = new RegExp(`<h${level} style="[^"]*color:[^"]+">第 ${level} 级 <strong style="[^"]+">标题</strong></h${level}>`)
      assert.match(html, heading, `${theme.name}应输出带内联样式的第 ${level} 级标题`)
    }
  }
})

test('文章主题在手机宽度下保留横向滚动的代码块和表格容器', { timeout: 10_000 }, () => {
  const markdown = ['```javascript', 'const word = "very_long_code_line_for_mobile_preview"', '```', '', '| 参数 | 说明 |', '| --- | --- |', '| 名称 | 可选 |'].join('\n')

  for (const theme of THEMES) {
    const { html } = renderMarkdown(markdown, theme)
    assert.match(html, /<pre style="[^"]*overflow-x:auto[^"]*"><code/, theme.name)
    assert.match(html, /<section style="[^"]*overflow-x:auto[^"]*"><table/, theme.name)
    assert.doesNotMatch(html, /class="hljs-/, theme.name)
  }
})

test('独立图片用标题作题注，并保留替代文本', { timeout: 10_000 }, () => {
  const markdown = '![图像说明](photo.jpg "手写稿 & 初版")\n\n参考 ![图标](icon.png "界面图标")。'

  for (const theme of THEMES) {
    const { html } = renderMarkdown(markdown, theme)
    assert.match(html, /<figure style="[^"]+"><img[^>]+alt="图像说明"[^>]+><figcaption style="[^"]+">手写稿 &amp; 初版<\/figcaption><\/figure>/, theme.name)
    assert.match(html, /参考 <img[^>]+alt="图标"[^>]+>。/, theme.name)
  }
})
