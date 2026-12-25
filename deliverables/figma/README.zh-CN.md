# Away｜Figma 导入素材

把以下三个 SVG 拖入 Figma 的 Screens 页面。每页建立宽 1440px 的 frame，保持原图比例：

| 页面 | SVG | 参考 PNG | 尺寸 |
| --- | --- | --- | --- |
| Home | `01-Home.svg` | `01-Home.png` | 1440 × 1982 |
| Listing Detail | `02-Listing-Detail.svg` | `02-Listing-Detail.png` | 1440 × 1868 |
| Booking Confirmation | `03-Booking-Confirmation.svg` | `03-Booking-Confirmation.png` | 1440 × 1259 |

先安装 fonts 文件夹内的 DM Sans 和 DM Serif Display（附 OFL 许可）。网站中的图片已经嵌入 SVG，不需要联网。SVG 保留可编辑文本、图形与图标，照片为压缩位图。PNG 为实际网站整页截图，用于锁定参考与视觉比对。

SVG 不包含原生 Figma components、Auto Layout、variants 或原型连线。请在 Figma 中整理组件并替换页面重复元素，设置 Auto Layout，再连接首页卡片 → 详情 → 预订。第三页是确认操作前的核对页面；点击后的演示成功状态可在 Figma 增加反馈 frame 或 overlay。

导入时检查字体、文字基线和照片裁切。原生日期、下拉框、复选框的小图标使用矢量近似，细微阴影有所省略。`design-tokens.json` 为人工建变量的参考，不是 Figma 原生变量导入格式。

最终提交本人 Figma 文件的 Share 链接。完整五项作业步骤见随包的 `submission-guide.md`；本项目没有访问或写入你的 Figma 账号。
