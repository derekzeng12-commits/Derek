# Page 1 — Home

## 1. 页面名称、地址、标题与用途

- 页面名称：Home（首页）。
- 地址：`/`。
- 标签页标题要求：`Away — Find your kind of getaway`。
- 用途：浏览精选住宿，按文本、分类和价格筛选，再进入房源详情。

## 2. Figma 链接

`none`。用户原始 Figma 未提供。待将 `deliverables/figma/` 中首页的 1440px SVG 和 PNG 导入本人文件，整理原生组件后填写首页 frame 链接：`【待填写】`。

## 3. 页面区块：从上到下

1. **Header**：共享 `away.` 字标、`Explore stays`、`Your wishlist`、`Our story`、`USD · EN` 和旅客菜单。
2. **Hero**：宽幅住宿摄影、英文主标题和简短介绍。标题方向为 “Somewhere worth slowing down.”。
3. **Search**：文本搜索框及搜索操作，用于输入地点或房源关键词。
4. **Filters**：住宿分类选项、价格筛选和收藏筛选。显示当前选中状态。
5. **Stay list**：结果数量与房源卡片网格。卡片包含照片、地点、名称、每晚 USD 价格、评分和收藏按钮。无匹配结果时显示空状态与重置入口。
6. **Editorial banner**：品牌短句 “A little away. A little more you.” 和返回住宿列表的链接。
7. **Footer**：共享字标、品牌说明、`Find your next escape`、版权信息、`Privacy` 和 `Terms`。

搜索与筛选可在视觉上组成同一区域，阅读顺序保持以上顺序。房源信息取自 `client/src/lib/stays.ts`，不另编真实住宿或交易信息。

## 4. 可点击、可输入的内容

| 区块 | 元素 | 行为 |
| --- | --- | --- |
| Header | `away.` / `Explore stays` | 前往 `/` |
| Header | `Your wishlist` | 前往 `/?saved=1`，仅查看已收藏房源 |
| Header | `Our story` / 旅客菜单 | 打开对应说明 dialog；菜单内收藏链接前往 `/?saved=1` |
| Search | 文本输入与搜索操作 | 按关键词筛选，更新结果与空状态 |
| Search | WHEN / WHO | WHEN 使用演示日期的两晚、三晚、七晚选择；WHO 按人数过滤容量并将参数传入详情，可在详情编辑具体日期 |
| Filters | 分类选项 | 切换分类，与文本和价格条件组合筛选 |
| Filters | 价格控件 | 调整 USD 价格条件，更新结果 |
| Filters | 收藏筛选 | 切换为仅查看收藏，并显示选中状态 |
| Filters / 空状态 | 重置入口 | 清除搜索、分类、价格和旅行偏好；空收藏页的 Browse all stays 前往 `/` |
| Stay list | 卡片图片或标题 | 前往该房源的 `/listing/:id` |
| Stay list | 心形按钮 | 切换收藏并写入 `localStorage`，不触发卡片跳转 |
| Footer | 字标 / `Find your next escape` | 前往 `/` |
| Footer | `Privacy` / `Terms` | 打开本地存储说明或演示条款 dialog |
| 说明 dialog | 关闭按钮 / Escape | 关闭，并将焦点返回触发处 |
| Hero / Footer | 图片及说明文字 | 静态展示 |

刷新后收藏仍保留。键盘可访问链接、输入和按钮，焦点状态可见。空状态不能只留白。

## 5. 三页共用设计规则

- 桌面主版为 1440px；首页桌面采用四列卡片。窄屏减少列数，避免横向溢出。
- 统一内容容器和左右留白；Header、Footer 与按钮复用，不为单页重新绘制。
- 暖白 `#FBFAF7` 为背景，墨黑 `#242522` 为主要文字，珊瑚红 `#F35B50` 用于主要操作；淡绿用于辅助徽章。
- DM Sans 用于界面，DM Serif Display 用于主标题。首页主标题 59px，详情 47px，预订 51px；区块标题约 18–34px，正文/辅助文字约 10–14px，并适配窄屏。
- 网站文案为英文，价格为 USD；房源与评分为虚构演示数据。
- 控件具备 hover、focus、selected 和必要的 disabled 状态。动画为 150–220ms 的轻微变化，并尊重 reduced motion。
- 图片具备一致裁切规则和替代文本。以 `architecture.md` 和最终代码统一组件状态；没有原始 Figma，不填写虚假的像素比对或人工签署。
