# away.｜住宿网站课程作业

这是依据两份课件制作的 Airbnb 风格住宿重设计。三页为 Home、Listing Detail、Booking Confirmation，英文界面、USD 价格。房源、房东、评分与预订为演示数据，不收款、不创建真实订单。

## 在 VS Code 里打开

解压源码包，使用 VS Code 的 **File → Open Folder** 打开 `awaystay` 文件夹，确认终端与 `package.json` 在同一目录。安装 Node.js 22+，再执行：

```bash
npm install -g pnpm@10.18.0
pnpm install
pnpm dev:static
```

已安装 pnpm 时跳过第一行。浏览器打开 `http://localhost:3000`。该网站启动命令适用于 Windows、macOS 和 Linux。若 3000 被占用，先停止占用该端口的程序，或运行 `pnpm exec vite --host 0.0.0.0 --port 3001`。

另开终端运行 `pnpm storybook`，访问 `http://localhost:6006` 可实时检查组件。源码中也带有已构建的组件库，网站的 `/storybook/index.html` 可直接打开。

## 三页入口

| 页面 | 路由 | 功能 |
| --- | --- | --- |
| Home | `/` | 关键词、分类、预算、人数容量筛选，旅行时长偏好，收藏 |
| Listing Detail | `/listing/casa-blue` | 图库、介绍、设施、评论、日期人数、费用摘要 |
| Booking Confirmation | `/booking/casa-blue` | 编辑行程、核对费用、确认演示、成功反馈 |

从首页点击卡片进入详情，`Reserve your escape` 进入确认页。确认演示声明后点击 `Confirm demo getaway` 查看成功状态。收藏保存在本浏览器，日期人数通过 URL 查询参数传递。日期默认使用 2027 年 1 月的演示行程。

## 修改位置

| 文件 / 目录 | 内容 |
| --- | --- |
| `client/src/pages/` | 三页页面 |
| `client/src/components/stay/StayUI.tsx` | Header、Footer、Button、StayCard、TripFields、PriceBreakdown 等共享组件 |
| `client/src/index.css` | 颜色、字体、布局与响应式样式 |
| `client/src/lib/stays.ts` | 房源资料、图片、价格与计算 |
| `client/public/images/`、`fonts/` | 本地图片与字体 |
| `my-docs/inbox/page-*.md` | 课件五问对应的三页规格 |
| `docs/` | 提交指南、真实检查记录、素材说明 |
| `deliverables/figma/` | 三页 SVG、PNG、设计令牌 |

## 检查和打包

```bash
pnpm check
pnpm test:stays
pnpm build:coursework
```

`build:coursework` 构建 Storybook，将它复制到 `/storybook/`，随后构建网站。最终输出为 `dist/public`。只构建网站用 `pnpm build:static`，只构建 Storybook 用 `pnpm build-storybook`，后者输出 `storybook-static`。

## 在 Figma 提交

将 `deliverables/figma/` 的三个 SVG 拖入 Figma，每页设为宽 1440px 的 frame；PNG 作为锁定参考图。SVG 保留文本、图标和基本图形，照片为位图。请在 Figma 中检查字体，重建原生组件、variants 和 Auto Layout，并连接首页卡片 → 详情 → 预订的原型。最终提交 Figma 文件分享链接。

原始 Figma 和 Airbnb UI Kit 未提供，因此这是自主重设计，导出素材不是原生 `.fig` 文件。本项目是 React/Vite 实现，不是官方 DS-Starter，未提供 kit 的 `ds:review` 命令或 Qwen hooks。

## 五项提交

按照 `docs/submission-guide.md` 上传自己的 GitHub 仓库并部署到 Vercel。默认 Vercel 设置会部署网站与组件库；网站链接为实际 `vercel.app` 地址，组件库可使用该地址后加 `/storybook/index.html`。如 task sheet 要求独立 Storybook 域名，也可单独部署。

Figma、GitHub 和 Vercel 账号操作由本人完成。Manus 当前预览用于开发演示；项目保存版本未自动公开发布。`docs/review-log.md` 已记录实际自动检查与修复，需补充本人 Figma 比对与人工审核。
