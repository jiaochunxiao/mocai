# 墨裁 · 公众号排版工坊

写 Markdown，出一手好排版。本地优先的微信公众号排版与预览工具：左边写作，右边长出公众号成品，一键复制到公众号后台，也可通过本机代理存入草稿箱 / 直接发布。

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
npm run dev        # 开发模式 http://localhost:5173（复制/排版功能开箱即用）
npm run build      # 产出 dist/
npm run server     # 启动本机发布代理（仅一键发布需要），默认 http://127.0.0.1:8787
npm start          # build + 单进程静态托管 + 发布代理
```

## 一键发布到公众号：可行性结论与配置

**结论：可行，但有账号门槛。** 发布走的是微信官方「草稿箱 / 发布能力」接口，本工具通过 `server/index.mjs` 本机代理调用（AppSecret 不进前端、不落第三方服务器）：

| 接口 | 用途 | 限制 |
| --- | --- | --- |
| `media/uploadimg` | 正文图片转存（外链图会被草稿接口过滤，代理自动改写） | ≤10MB/张 |
| `material/add_material` | 封面上传为永久素材，取 `thumb_media_id` | 必填封面 |
| `draft/add` | 新建草稿（未认证订阅号也可用） | 正文 <2 万字符 / <1M |
| `freepublish/submit` | 提交发布，审核通过后自动群发 | **仅已认证公众号**；未认证账号请「存入草稿箱」后到后台手动群发 |

配置步骤：

1. 复制 `server/wx.config.example.json` 为 `server/wx.config.json`，填入 AppID / AppSecret（公众平台 › 设置与开发 › 基本配置）
2. 在「基本配置 › IP 白名单」中加入本机**公网出口 IP**
3. `npm run server` 后刷新页面，点右上角「发布」即可存草稿 / 提交发布

常见错误已在代理里做了中文映射（40001 密钥错误、40164 IP 不在白名单、48001 接口无权限等）。

> 说明：微信公众号未提供「绕过后台直接发表」的开放接口，所有路径最终都经由草稿箱 → 发布；自动发布仅对认证账号开放，这是平台侧限制，不是工具限制。个人未认证订阅号的推荐工作流是「一键存草稿 → 手机/后台预览 → 手动群发」。

## 目录结构

```
src/
  lib/
    renderer.ts        # 核心：markdown-it 定制渲染器，输出全内联样式 HTML
    themes/            # 主题契约 + 18 套文章主题 + 6 套代码高亮
    clipboard.ts       # 富文本复制（选区 execCommand + Clipboard API 兜底）
    api.ts             # 发布代理客户端
    storage.ts         # 本地草稿 / 偏好
  components/          # TopBar / Sidebar / Editor / Preview / 发布与设置弹层
  styles/app.css       # 工作台 UI（墨 · 纸 · 朱砂）
server/index.mjs       # 本机发布代理（零依赖，Node 18+）
```

## 技术说明（微信兼容性）

- 微信编辑器粘贴时丢弃 `class` 与伪元素，只保留 `style` —— 因此所有装饰（标题竖条、终端绿标题条、分隔线菱形等）全部用真实 `section/span` 元素实现，代码高亮色也在渲染时直接内联，全程不依赖 juice 类的事后内联
- 粘贴方案为「隐藏节点选区 + `document.execCommand('copy')`」，Clipboard API 作为兜底
- 字号体系以 em 相对基准字号，工作台的「排版参数」改动会传导到全部主题

## 参考

- [找Tab · 公众号排版](https://www.zhaotab.com/typeset)
- [doocs/md](https://github.com/doocs/md)
- [微信草稿箱接口 · 新建草稿](https://developers.weixin.qq.com/doc/subscription/api/draftbox/draftmanage/api_draft_add.html)
