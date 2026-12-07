/** 内置示例文章：展示所有可排版元素 */
export const SAMPLE_MD = `# 在墨裁写一篇像样的公众号

打开就是编辑器：左边写 Markdown，右边直接长出公众号成品。挑一套顺眼的主题，点「复制排版」，到公众号后台粘贴即可。

## 为什么要专门排版

公众号后台只认**内联样式**，写好的 Markdown 直接贴进去会变成「白纸黑字」。墨裁帮你把标题、引用、代码块全部转成内联样式的富文本。

> 排版不是为了花哨，是为了让读者愿意读完。
> 好的排版是隐形的。

### 代码块照样好看

\`\`\`javascript
// 把 Markdown 变成公众号图文
function typeset(markdown) {
  const html = render(markdown, { theme: 'qingma' })
  return inlineAllStyles(html) // 微信只认内联样式
}

const themes = ['清渐', '青码', '终宵', '朱砂']
console.log(\`内置 \${themes.length}+ 套主题\`)
\`\`\`

行内代码也照顾到了：运行 \`npm run dev\` 即可开始。

## 常用元素速览

1. **加粗**与*斜体*，还有~~删除线~~
2. [外部链接](https://mp.weixin.qq.com)会自动转成文末「引用链接」（可在设置里关闭）
3. 图片支持粘贴与拖拽，本地保存

| 功能 | 快捷键 |
| --- | --- |
| 加粗 | Cmd/Ctrl + B |
| 斜体 | Cmd/Ctrl + I |
| 插入链接 | Cmd/Ctrl + K |

---

内容写完，右上角一键带走。祝写作愉快。`
