# away.｜Review log

**项目：** Airbnb 风格住宿重设计。**开发记录日期：** 2026-12-26（UTC+8）。**作者：** 【本人填写姓名 / 学号】。

## 方案与批准

本任务确认界面已于 00:01:47 确认三页面方案：Home、Listing Detail、Booking Confirmation；共享组件、Storybook、Figma 导入素材和提交文档。预订为课程演示，不处理真实付款。此项记录是本项目方案确认，不是官方 DS-Starter 的组件签署。

用户原始 Figma 设计与 Airbnb UI Kit 未提供。本次按课件方向自主重设计，使用暖白、珊瑚红、DM Sans 和 DM Serif Display。界面英文、价格 USD，摄影与房源资料用于演示。

## 实际检查

| 检查 | 已执行结果 / 依据 |
| --- | --- |
| TypeScript | `pnpm check` 多次通过，包括三页连接、参数传递及无障碍修复后检查。 |
| 业务规则 | `pnpm test:stays`：21 项通过。覆盖搜索、组合过滤、收藏过滤、日期合法性、最多 30 晚、人数容量、UTC 晚数、费用计算和 URL 参数往返。 |
| 网站构建 | `pnpm build:static` 已通过；修复本地字体文件名后再次构建。 |
| Storybook | `pnpm build-storybook` 已通过。`storybook-static/index.json` 实际包含 13 个 stories，展示按钮、卡片、收藏、评分、日期表单、费用摘要、共享导航、页脚与弹窗。 |
| HTTP | 首页、`/listing/casa-blue`、`/booking/casa-blue`、本地字体与 `manus-routes.json` 均返回 200；路由清单返回 JSON。 |
| 静态代码审阅 | 独立只读审阅检查页面/组件/状态关系，发现六项访问性与收藏页问题，按下表修复。未以浏览器端自动化点击替代人工审核。 |
| Figma 导出 | 从实际网站渲染三页 1440px 素材，用于导入后的本人比对；SVG 是基础矢量/文本与嵌入照片，不是原生 `.fig` 或 Auto Layout。 |

## 实际修复

| 检查发现 | 修改 | 复查 |
| --- | --- | --- |
| 关闭弹窗没有显式恢复触发按钮焦点；Skip link 指向含 Header 的外层；确认成功内容没有焦点/反馈声明。 | InfoDialog 在打开时保存触发元素并在关闭时恢复焦点；将目标 ID 放到每页实际 main；成功标题可接收焦点，并为成功说明加 status。 | 代码审阅定位后修改，类型检查通过；本人仍需用 Tab / Escape / 屏幕阅读器实际核对。 |
| 收藏页仍高亮 Explore stays；空收藏页的 Clear filters 不会离开空收藏视图。 | 根据 saved 查询参数选择导航，提供 aria-current；空收藏页提供 Browse all stays 返回首页。 | 修改后代码与类型检查通过；需本人验证点击和焦点。 |
| 显式 smooth 滚动绕过 reduced-motion；模板启动命令使用 Unix 环境变量语法；字体路径与下载格式不一致。 | 滚动尊重用户减少动画偏好；将网站启动命令改为跨平台固定 3000 端口；字体使用实际本地 TTF 与对应字重。 | 网站与 Storybook 构建通过，本地字体 HTTP 200。Windows 本地启动由本人完成后补记录。 |

以上是实际开发修复，不冒充“本人已要求”的课堂复盘。若 task sheet 要求本人提出两到三次修复，请导入和体验后写出自己的问题、要求和复查记录。

## 本人审核待填

| 日期 | 页面 / 组件 | 本人发现的问题与要求 | 修改与复查 | 批准 / 签署 |
| --- | --- | --- | --- | --- |
| 【填写】 | Home | 【与 Figma 对照 / 搜索收藏检查】 | 【填写】 | 【填写】 |
| 【填写】 | Listing Detail | 【图库 / 日期人数 / 总价检查】 | 【填写】 | 【填写】 |
| 【填写】 | Booking Confirmation | 【行程编辑 / 演示确认 / 返回检查】 | 【填写】 | 【填写】 |

最后补上 Figma、Storybook、Vercel 和本人 GitHub 的实际可访问链接。公开部署、Figma 原生组件整理与本人签署未在此开发记录中预先标为完成。

最终补充：00:16 执行 `pnpm build:coursework` 成功，00:18 最后修改空收藏页后再次通过类型检查、21 项测试和网站构建。`/storybook/index.html`、`/storybook/iframe.html`、组件索引与本地字体均返回 HTTP 200；组件索引包含 13 个 stories。三页 SVG 已通过 XML 解析，并各含可编辑 text 节点，图片为内嵌数据。
