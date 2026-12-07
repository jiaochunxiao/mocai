# 墨裁 · 公众号排版工坊

墨裁是本地优先的微信公众号 Markdown 排版工具。左侧写作，右侧预览。文章排版完成后，可复制到微信公众号后台继续编辑和发布。

![](https://img.shields.io/badge/theme-18%20套-23201C) ![](https://img.shields.io/badge/code%20theme-6%20套-B43A26)

## 功能

- **所见即所得预览**：渲染引擎直接产出「全内联样式」HTML（微信编辑器粘贴时只保留内联样式），预览即成品，不做二次转换
- **18 套主题**：经典（清渐 / 墨书 / 疏影 / 曙红 / 石墨）、科技（青码 / 终宵 / 黛蓝 / 夜航 / 靛青 / 晨码）、生活（朱砂 / 茶事 / 青梅 / 蜜柑 / 紫藤 / 蔷薇 / 琥珀），侧栏两栏样张卡片，名称 + 主题色点醒目展示
- **6 套代码高亮**：GitHub 亮 / One Dark / Dracula / Monokai / Nord / Solarized 亮，Mac 风格圆点代码块可开关
- **排版参数**：字号 / 行距 / 段间距 / 字间距全局可调，与主题叠加生效
- **外链转文末引用**：公众号不支持外链，正文链接自动转成 `[1]` 上标并在文末列出地址（可关闭）
- **复制排版**：富文本一键复制，到公众号后台粘贴即可；另支持导出 HTML / Markdown / 复制 HTML 源码
- **本地草稿**：多草稿管理 + 自动保存，全部存 localStorage，不上传任何服务器
- **图片题注**：单独成段的图片可用 `![替代文本](photo.jpg "图片题注")` 添加题注。
- **编辑体验**：CodeMirror 编辑器、常用语法工具栏、`Cmd/Ctrl+B / I / K` 快捷键、粘贴/拖拽图片自动转 base64、编辑-预览同步滚动、分栏拖拽、字数与阅读时长

## 快速开始

```bash
npm install
npm run dev        # 启动本地开发环境，默认端口 5173
npm run build      # 产出 dist/
npm run preview    # 在本机预览构建产物
```

部署时将 `dist/` 上传到静态网站托管服务即可。

## 目录结构

```
src/
  lib/
    renderer.ts        # 核心：markdown-it 定制渲染器，输出全内联样式 HTML
    themes/            # 主题契约 + 18 套文章主题 + 6 套代码高亮
    clipboard.ts       # 富文本复制（选区 execCommand + Clipboard API 兜底）
    storage.ts         # 本地草稿 / 偏好
  components/          # TopBar / Sidebar / Editor / Preview / 设置弹层
  styles/app.css       # 工作台 UI（墨 · 纸 · 朱砂）
```

## 技术说明（微信兼容性）

- 微信编辑器粘贴时丢弃 `class` 与伪元素，只保留 `style` —— 因此所有装饰（标题竖条、终端绿标题条、分隔线菱形等）全部用真实 `section/span` 元素实现，代码高亮色也在渲染时直接内联，全程不依赖 juice 类的事后内联
- 粘贴方案为「隐藏节点选区 + `document.execCommand('copy')`」，Clipboard API 作为兜底
- 粘贴或拖入墨裁的图片以 Base64 保存。发布时如有图片未带入，请在微信公众号后台上传。
- 字号体系以 em 相对基准字号，工作台的「排版参数」改动会传导到全部主题

## 参考

- [找Tab · 公众号排版](https://www.zhaotab.com/typeset)
- [doocs/md](https://github.com/doocs/md)
