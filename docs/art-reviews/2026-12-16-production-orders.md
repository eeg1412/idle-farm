# 城镇加工与订单图标审阅

2026-12-16 · H55 · [文件与像素范围清单](2026-12-16-production-orders.json)

## 原稿与裁切

以[城镇现用原画](../../assets/source/ui-icons/raw/harbor-town.png)的暖色深描边、圆角体块和明亮高光为参考，保留任务中心木公告板作为对照。按[绘图提示词](../../assets/source/ui-icons/harbor-production-orders-prompt.txt)用内置绘图工具生成[透明原稿](../../assets/source/ui-icons/raw/harbor-production-orders.png)。原稿为 1254×1254，四格各 627×627，右下格空。查看全图时三枚主体各自完整，齿轮孔、麦穗、罐底和票据锯齿边未与邻格相连。

运行 `node scripts/export-harbor-icons.mjs production-orders`，每格单独裁切为 96×96 WebP，质量 70，Alpha 质量 100。已逐张看发布图、菜单上限 32 像素合成、原尺寸浅底合成、最近邻放大及 48 像素牌面色合成。

| 图标 | 原稿与 WebP 静态审阅 | 32 像素辨识 |
| --- | --- | --- |
| [料坊](../../public/ui-icons/menu-processing.webp) | 通过。蓝齿轮、麦穗和散粉分开可辨，没有容器和封装 | 金色麦穗和白色粉堆位于齿轮前方 |
| [工房](../../public/ui-icons/menu-refining.webp) | 通过。蓝齿轮与红色果酱罐，旋盖、封签和草莓标签完整 | 能区分齿轮、罐身和金盖，标签细节以原尺寸为准 |
| [订单中心](../../public/ui-icons/menu-orders.webp) | 通过。明细行、卷纸和绿色大勾，移除礼盒与箭头 | 白色票据和大勾与任务中心木板可区分 |

浅底合成和放大图未见邻格残片或实色底。证据图仅本地保存，路径 `assets/source/ui-icons/reviews/production-orders.png`，SHA256 `fd6ed0e75294b1bfa69ae30b6f2d69840b51ee5a5e13cc8e0cadf453287ff37b`。复现时用 sharp 新建 1200×504、RGB #fff9ed 底图，四列宽 300，按表中顺序及 menu-tasks 居中排列。每列依次在 y = 8、48、152 合成宽 32、96、288 的方图，前两行用 Lanczos3，第三行最近邻。前三列在 y = 448 加宽 48 的 Lanczos3 方图，以 #00686b、#d74921、#00686b 依次合成底色。原文件版本与证据图哈希见清单。

## 实际使用

用户随后提供工房罐底贴下框截图。十二张图以 Alpha ≥ 92 的最上行和最下行后一行确定可见高度，牌面布局见[H55](../harbor-delivery.md#h55-城镇牌面图标和垂直居中)。图标静态审阅与三维牌面分开判定。仅审阅源码和图片，未验证浏览器游戏运行，调整后的三维透视、灯罩遮挡、远近景及用户认可待复查。
