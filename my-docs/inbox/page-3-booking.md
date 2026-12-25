# Page 3 — Booking Confirmation

## 1. 页面名称、地址、标题与用途

- 页面名称：Booking Confirmation（预订确认）。
- 地址：`/booking/:id`，接收详情页传入的日期和人数查询参数。
- 标签页标题要求：`Confirm your getaway — Away`；成功后为 `You’re a little closer to away — Away`。
- 用途：核对住宿与费用，允许修改行程，并展示演示确认结果。

## 2. Figma 链接

`none`。用户原始 Figma 未提供。待将 `deliverables/figma/` 中预订页的 1440px SVG 和 PNG 导入本人文件，整理原生组件后填写预订页 frame 链接：`【待填写】`。

## 3. 页面区块：从上到下

1. **Header**：复用 `away.` 字标、`Explore stays`、`Your wishlist`、`Our story`、`USD · EN` 和旅客菜单。
2. **Booking heading**：返回当前房源的入口、英文页面标题和演示说明。
3. **Your trip**：展示入住与退房日期、住宿晚数和人数，并提供编辑控件。
4. **Booking information**：简短说明确认步骤，明确不收款、不创建真实预订。不要求输入真实银行卡信息。
5. **Price summary**：桌面放在右栏。依次展示房源照片、名称、地点和评分，再展示住宿费、演示附加费用及 USD 总价。窄屏放在行程信息上方。
6. **Demo confirmation**：确认操作和反馈区域。提交前显示演示确认按钮；成功后显示成功状态与未真实预订提示，并提供返回浏览入口。
7. **Footer**：复用字标、品牌说明、`Find your next escape`、版权信息、`Privacy` 和 `Terms`。

第 3–6 项组成主要确认区域；桌面左侧按行程、说明、确认操作阅读，右侧为费用摘要。全部房源信息和计算与详情页共用，不另建价格逻辑。

## 4. 可点击、可输入的内容

| 区块 | 元素 | 行为 |
| --- | --- | --- |
| Header | `away.` / `Explore stays` | 前往 `/` |
| Header | `Your wishlist` | 前往 `/?saved=1`，查看已收藏房源 |
| Header | `Our story` / 旅客菜单 | 打开对应说明 dialog；菜单内收藏链接前往 `/?saved=1` |
| Booking heading | 返回房源入口 | 前往当前 `/listing/:id`，保留当前日期和人数 |
| Your trip | 日期与人数编辑 | 修改行程，校验退房晚于入住且人数在容量内 |
| Your trip / Price summary | 晚数和费用 | 随有效日期更新，保持与详情页相同计算规则 |
| Demo confirmation | 演示确认按钮 | 校验通过后显示成功反馈，不调用支付或真实预订接口 |
| Demo confirmation | 成功反馈 | 明确告知已完成演示，使用辅助技术可感知的反馈区域 |
| 成功状态 | 返回浏览入口 | 前往 `/` |
| Price summary / Booking information | 房源和说明 | 静态展示 |
| Footer | 字标 / `Find your next escape` | 前往 `/` |
| Footer | `Privacy` / `Terms` | 打开本地存储说明或演示条款 dialog |
| 说明 dialog | 关闭按钮 / Escape | 关闭，并将焦点返回触发处 |

刷新和往返导航应通过查询字符串恢复行程。无参数直达时使用清楚显示的演示默认值；无效参数需规范化或提示，不能产生负数晚数、人数或金额。重复确认不创建任何真实订单。

## 5. 三页共用设计规则

- 桌面主版为 1440px；统一内容容器和左右留白，窄屏采用单栏并保持确认按钮可见。
- Header、Footer、按钮、表单和摘要样式与前两页一致，复用相同组件。
- 暖白 `#FBFAF7` 为背景，墨黑 `#242522` 为主要文字，珊瑚红 `#F35B50` 为主要操作；淡绿用于辅助状态。
- DM Sans 用于界面，DM Serif Display 用于主标题。首页主标题 59px，详情 47px，预订 51px；区块标题约 18–34px，正文/辅助文字约 10–14px，并适配窄屏。
- 文案为英文，金额为 USD；日期、费用名称和小数格式与详情页一致。
- 表单具备明确标签、可见焦点和就地错误提示。反馈不能仅靠颜色表达。
- 动画为 150–220ms 轻微变化，并尊重 reduced motion。
- 确认均为课程演示。没有原始 Figma，也没有已完成的人工批准；导入和本人审核后再补记录。
