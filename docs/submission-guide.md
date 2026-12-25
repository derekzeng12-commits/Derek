# away.｜作业提交指南

课件要求五项：Figma 文件链接、Storybook URL、Vercel 网站 URL、GitHub 仓库链接，以及 1–2 页 review log。现在可用的材料是网站源码、13 个 Storybook stories、三页 Figma 导入素材、三份页面规格和真实检查日志。账号链接需本人补充。

## 1. 本地检查

在 VS Code 打开源码文件夹，运行 `pnpm install` 与 `pnpm dev:static`。网站为 `http://localhost:3000`。另开终端运行 `pnpm storybook`，组件库为 `http://localhost:6006`。执行 `pnpm check`、`pnpm test:stays` 和 `pnpm build:coursework`，保留实际输出。

检查首页搜索、分类、预算、旅行偏好与收藏；点击卡片进入详情，调整日期人数，检查总价；进入预订页并确认演示声明，完成演示确认。刷新收藏页与预订页面，确认状态按设计保留。

## 2. 将三页素材放入 Figma

在本人账号中新建文件，设 `Screens` 与 `Components` 两个页面。安装交付字体或启用 Figma 字体服务。把 `01-Home.svg`、`02-Listing-Detail.svg`、`03-Booking-Confirmation.svg` 拖入 Screens，各自放入宽 **1440px** 的 frame，并按名称命名。PNG 放在参考区并锁定。

SVG 为可编辑图形/文字素材，照片为位图；它不含原生 Auto Layout 或交互组件。导入后先检查字体替换、照片裁切、文字基线和图标。将 Header、Footer、Button、StayCard、FavoriteButton、日期人数表单与 PriceSummary 重建为原生 components，再以实例替换重复部分。按钮整理 default/hover/disabled，收藏整理 off/on，分类整理 default/selected variants。

用 Auto Layout 组织横向导航和按钮、纵向卡片文字和日期表单，并设置间距、padding、Hug/Fill 与约束。修改一段文字验证重排。原型以 Home 为起点，连接卡片 → Listing Detail，Reserve → Booking Confirmation，返回详情和首页。演示确认可用额外的反馈 frame 或 overlay 表达。

本人逐页检查后，在 Share 中按学校要求设置教师可访问的权限，复制文件 URL。分别选中三个整页 frame 并 Copy link to selection，将链接填回 `my-docs/inbox/page-*.md`。最终提交 Figma 文件 URL，而不是本地 SVG 或 PNG。

## 3. 上传 GitHub

在本人 GitHub 账号创建课程仓库。使用 VS Code Source Control 提交并上传源码；不要上传 `node_modules`、`.env`、账号令牌或开发日志。确认教师具有访问权限，记录实际仓库 URL。

本任务已保存 Manus 项目版本；这不是本人 GitHub 仓库。若课件要求在官方 DS-Starter 中完成，先备份本人 kit，再逐项接入素材和代码，保留其 `scripts/`、`QWEN.md` 和基础配置，不整目录覆盖。

## 4. 在 Vercel 部署

登录本人 Vercel，导入上述仓库，根目录选择仓库根目录。项目的 `vercel.json` 已提供以下设置：

| 项目 | 设置 |
| --- | --- |
| Framework preset | Vite |
| Node.js | 22.x 或更高兼容版本 |
| Install | `pnpm install --frozen-lockfile` |
| Build | `pnpm build:coursework` |
| Output | `dist/public` |

这条构建命令同时生成三页网站与 Storybook。部署后记录实际 `vercel.app` 网站 URL。直接打开 `/listing/casa-blue` 与 `/booking/casa-blue` 并刷新，确认动态路由回退正常。再打开 `/storybook/index.html` 检查组件库。

Storybook 提交 URL 可以是 `https://你的项目.vercel.app/storybook/index.html`。课件说其具体步骤在 task sheet 中，本任务未收到该 task sheet；若老师明确要求独立域名，请从同一仓库建立另一个 Vercel 项目，采用 Framework Other、构建 `pnpm build-storybook`、输出 `storybook-static`，并为该部署移除主网站的 `vercel.json` 重写和输出设置。

Manus Preview 与 localhost 可用于开发展示；本任务没有替你创建 Vercel 或 GitHub 账号链接。

## 5. 整理 review log

`docs/review-log.md` 是实际开发检查记录。包含已确认方案、自动测试和真实修复。本人需补充导入 Figma 后的逐页比对、键盘检查、两到三条本人要求的修复与人工批准日期。不要把自动类型检查写成已完成的人工组件签署。

## 最终提交表

| 作业材料 | 最终链接 / 文件 | 本人完成状态 |
| --- | --- | --- |
| Figma file link | 【待填写】 | 三页、原生组件、Auto Layout、原型与分享权限 |
| Storybook URL | 【待填写】 | 已部署并打开 stories 检查 |
| Live site URL | 【待填写】 | Vercel 生产地址，三页可直达刷新 |
| GitHub repo link | 【待填写】 | 本人仓库、教师可访问 |
| Review log | 1–2 页真实记录 | 自动记录已提供，补本人审核 |

最后用无痕窗口打开所有提交链接，确认教师不必使用你的登录状态。作业日期以学校最新通知为准。
