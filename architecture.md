# Away 网站架构

## 实现

使用已有 Manus React 19 + TypeScript + Vite 静态模板；无数据库、无支付和登录服务器。wouter 提供稳定三页路由，详情通过动态 id 找到共享房源数据。lucide-react 提供统一线性图标。共享组件位于 client/src/components/stay/，页面位于 client/src/pages/，房源数据与预订计算位于 client/src/lib/stays.ts。所有价格计算、过滤、预订查询解析使用单一纯函数模块并编写 Vitest 测试。

Storybook 使用 @storybook/react-vite，单独构建至 storybook-static，网站构建至 dist/public。VS Code 交付为可独立运行的项目 ZIP，不包含 node_modules、.git、环境密钥。Figma 导入资源放在 deliverables/figma，三页需求文件放在 my-docs/inbox，真实检查记录在 docs/review-log.md。

## 已确认设计方向

- Design Movement：现代旅行编辑设计与 Airbnb 清晰的产品布局。
- Core Principles：摄影为先、信息轻盈、动作明确、组件一致。
- Color Philosophy：暖白 #FBFAF7 带来安静亲和感，墨黑 #242522 保持阅读对比，珊瑚红 #F35B50 标记关键操作。
- Layout Paradigm：通栏细线导航，左对齐编辑式标题，带轻渐变遮罩的宽幅摄影 hero；首页用四列住宿卡片呈现对比，详情用非对称图库与固定宽度预订摘要。
- Signature Elements：衬线大标题、紧凑字距的 away. 字标、淡绿细节徽章。
- Interaction Philosophy：清楚回应每次操作；收藏即时变化、筛选及时更新、预订总价跟随参数。
- Animation：150–220ms 轻微位移与 opacity，禁用 reduced-motion 用户的动画，不制造强滚动效果。
- Typography：DM Sans 作为界面字体，DM Serif Display 作为主标题；28/38/60px 标题，14/16px 文字。字体随代码提供授权文件或使用可替代系统字体。
- Brand Essence：为寻找短暂放空的人，精选更有个性的住处。Calm、curated、warm。
- Brand Voice：简洁而具体。示例：Somewhere worth slowing down. / Find your kind of getaway.
- Wordmark：away. 小写圆润字标，珊瑚红小圆点与房屋弧线图标。
- Signature Brand Color：珊瑚红 #F35B50。

## 交付约束

不自动公开发布、不操作用户本地 VS Code 或 Figma 账号。没有原始 Figma 设计，不生成虚假像素匹配或人工批准记录。Figma SVG 可导入编辑但不自动含 Auto Layout、原生 variants 或交互原型。照片与房源为课程演示，照片来源单独记录。
