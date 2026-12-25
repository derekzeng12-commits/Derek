# Page 2 — Listing Detail

## 1. 页面名称、地址、标题与用途

- 页面名称：Listing Detail（房源详情）。
- 地址：`/listing/:id`，`:id` 为共享房源数据中的有效 ID。
- 标签页标题要求：`{房源名称} — Away`。
- 用途：了解房源、选择入住日期与人数，核对费用后进入预订确认。

## 2. Figma 链接

`none`。用户原始 Figma 未提供。待将 `deliverables/figma/` 中详情页的 1440px SVG 和 PNG 导入本人文件，整理原生组件后填写详情页 frame 链接：`【待填写】`。

## 3. 页面区块：从上到下

1. **Header**：复用 `away.` 字标、`Explore stays`、`Your wishlist`、`Our story`、`USD · EN` 和旅客菜单。
2. **Listing heading**：返回住宿列表的入口、房源名称、地点、评分和收藏操作。
3. **Photo gallery**：主图与辅助照片构成非对称图库，提供查看全部照片的入口。
4. **Listing information**：住宿类型、房东或演示介绍、可住人数等基础信息，随后展示房源描述。
5. **Amenities / Reviews**：用统一线性图标和英文标签列出设施，随后展示明确标注演示状态的评论。
6. **Reservation summary**：桌面与介绍区组成双栏，右栏为固定宽度预订卡。卡内依次展示每晚 USD 价格、入住与退房日期、人数、费用明细、`Reserve your escape`、演示提示及费用明细和总价。窄屏移至正文上方。
7. **Footer**：复用字标、品牌说明、`Find your next escape`、版权信息、`Privacy` 和 `Terms`。

第 4–6 项属于同一内容区域，左右栏分别按自己的顺序阅读。详情和照片取自同一房源数据，不编造真实房东或可订状态。

## 4. 可点击、可输入的内容

| 区块 | 元素 | 行为 |
| --- | --- | --- |
| Header | `away.` / `Explore stays` | 前往 `/` |
| Header | `Your wishlist` | 前往 `/?saved=1`，查看已收藏房源 |
| Header | `Our story` / 旅客菜单 | 打开对应说明 dialog；菜单内收藏链接前往 `/?saved=1` |
| Listing heading | 返回入口 | 返回 `/` |
| Listing heading | 收藏按钮 | 切换当前房源收藏，写入 `localStorage` |
| Photo gallery | 查看照片入口 | 打开照片 dialog；关闭按钮或 Escape 关闭，恢复焦点 |
| Reservation summary | 入住、退房输入 | 编辑日期；退房须晚于入住，错误就地显示 |
| Reservation summary | 人数控件 | 编辑人数，范围为 1 至房源允许的最大人数 |
| Reservation summary | 费用摘要 | 随有效日期更新晚数及总价，展示住宿费和演示附加费用 |
| Reservation summary | `Reserve` | 验证通过后前往 `/booking/:id`，用查询字符串保留日期和人数 |
| Listing information / Amenities | 介绍和设施 | 静态展示 |
| Footer | 字标 / `Find your next escape` | 前往 `/` |
| Footer | `Privacy` / `Terms` | 打开本地存储说明或演示条款 dialog |
| 说明 dialog | 关闭按钮 / Escape | 关闭，并将焦点返回触发处 |

日期与费用使用 `client/src/lib/stays.ts` 的统一规则。无效输入不能进入确认页。无效房源 ID 应显示错误或未找到状态，并提供回首页入口。

## 5. 三页共用设计规则

- 桌面主版为 1440px；统一内容容器和左右留白。窄屏改为单栏，不遮挡表单。
- Header、Footer、按钮及收藏状态复用，沿用首页视觉规则。
- 背景为暖白 `#FBFAF7`，主要文字为墨黑 `#242522`，主要操作为珊瑚红 `#F35B50`；辅助徽章使用淡绿。
- 界面为 DM Sans，主标题为 DM Serif Display。首页主标题 59px，详情 47px，预订 51px；区块标题约 18–34px，正文/辅助文字约 10–14px，并适配窄屏。
- 文案为英文，价格为 USD。日期和金额格式与预订页一致。
- 保持可见键盘焦点和表单标签。dialog 管理焦点，错误信息与字段关联。
- 动画为 150–220ms 轻微变化，并尊重 reduced motion。照片具备替代文本和一致裁切规则。
- 没有原始 Figma。最终导入后由本人核对布局和组件状态，人工批准只在实际完成后记录。
