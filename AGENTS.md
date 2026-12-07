# Repository Guidelines

## 项目结构

墨裁是面向微信公众号的本地 Markdown 排版工具，前端使用 React、TypeScript 和 Vite。

- `src/App.tsx` 管理工作台状态。`src/components/` 包含编辑器、预览和弹窗，`src/styles/app.css` 定义工作台样式。
- `src/lib/renderer.ts` 生成带内联样式的 HTML，文章主题在 `src/lib/themes/` 注册，`src/lib/storage.ts` 管理本地草稿和偏好。
- `server/index.mjs` 提供发布代理并托管构建产物。静态资源可放入 `public/`，构建产物位于 `dist/`。

## 安装、运行与构建

- `npm install` 安装依赖。
- `npm run dev` 启动 Vite 开发服务器，默认端口为 `5173`。
- `npm run build` 先运行 TypeScript 类型检查，再生成 `dist/`。构建后用 `npm run preview` 查看产物。
- `npm run server` 单独启动发布代理，默认端口为 `8787`。`npm start` 先构建，再由代理托管前端。

## 代码风格与命名

沿用 2 空格缩进。TS、TSX 和 MJS 使用单引号，省略可选的行末分号。React 组件和文件用 `PascalCase`（如 `Preview.tsx`），工具函数用 `camelCase`（如 `loadDrafts`）。项目使用 TypeScript 严格模式，目前未配置独立的 lint 或格式化命令。修改排版时保留导出 HTML 的内联样式，便于粘贴到微信公众号编辑器。

## 测试与手动验证

项目尚未配置自动化测试框架或覆盖率阈值。改动后运行 `npm run build`，并用 `npm run dev` 打开内置示例，按改动范围检查主题切换、代码高亮、富文本复制和刷新后的草稿恢复。改动发布代理时，运行 `node --check server/index.mjs`，启动代理后用 `GET /api/wx/status` 确认本地响应。

## 提交与拉取请求

建议用简短的中文提交标题概括改动，例如 `修复公众号粘贴后的代码高亮`。拉取请求说明改动目的和验证结果，有关联问题时附编号，涉及界面变化时附截图。

## 发布配置

以 `server/wx.config.example.json` 为模板创建本地 `server/wx.config.json`。AppSecret 只保存在代理端配置中，禁止提交真实密钥。
