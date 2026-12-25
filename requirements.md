# Away 课程作业需求

依据 Working with an AI agent（Session 2）与 From components to a live site（Session 3）制作三页 Airbnb 风格住宿网站。已确认方案为 Home、Listing Detail、Booking Confirmation 三页面，提供 VS Code 源码、Storybook、Figma 导入素材、三个 Markdown 页面需求文件、review log 和部署说明。

## 用户流程

首页 `/` 展示住宿图片、地点、价格、评分；提供文本搜索、住宿分类、价格筛选和收藏。点击卡片进入 `/listing/:id`。房源详情展示图库、介绍、设施、日期/人数、费用摘要；Reserve 进入 `/booking/:id` 并保留选择。预订页展示完整价格明细，可编辑日期和人数，点击演示确认显示成功状态，绝不真实收款。所有页面共享 Header、Footer、Button 等组件。收藏使用 localStorage；预订参数使用查询字符串，在刷新与导航后仍可重现。

## 设计与交付

清爽 Airbnb 风格，暖白色、珊瑚红、旅行杂志式摄影和衬线标题；桌面 1440px 为 Figma 主版并适配移动。页面主体采用英文以适应英语课程，使用 USD 演示价格；交付说明中文。支持键盘、语义标签、表单验证、dialog 焦点管理和 reduced motion。

没有用户原始 Figma 文件和 Airbnb UI Kit，因此本版本是基于课件方向的自主重设计，不能声称像素复刻或已导入用户的原文件。Figma 导入 SVG 是可编辑视觉素材，需用户导入并整理组件、Auto Layout、原型连线，不能冒充原生 Figma 文件或已人工签署的组件。GitHub、Vercel、最终 Figma 提交链接需用户自己的账号补充；Manus 保存版本不等于 Vercel 部署。

## 五项提交物

1. Figma 文件链接：提供三页 SVG/PNG 与整理指南，用户导入后补链接。
2. Storybook URL：提供实际 Storybook 配置和组件 stories，构建静态站后可另行部署。
3. Live site URL：可在 Manus Preview 演示，提供 Vercel 部署配置与指南。
4. GitHub repo link：交付完整源码，用户可上传自己的仓库。
5. Review log：记录实际自动检查和修复；人工 Figma 比对/签署部分留待用户填写。
