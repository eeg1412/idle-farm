# 双六惊喜事件图标审阅

- 规格与提示词：[双六惊喜事件图标](../tasks/2026-12-28-sugoroku-event-icons.md)。
- 风格参考：6 张现有道具图标 `public/ui-icons/boardgame-item-*.webp`。
- 原图：`assets/source/ui-icons/raw/boardgame-event-<名称>.png`，由用户安排其他 AI 绘制。
- 发布图：`public/ui-icons/boardgame-event-<名称>.webp`，由 `node scripts/export-boardgame-art.mjs events` 导出，只裁切与缩放，没有去底处理。

## 结论

8 张全部通过静态审图。

| 名称 | 事件 | 结论 | 核对要点 |
| --- | --- | --- | --- |
| `tailwind-all` | 顺风派对 | 通过 | 四色气球与两股风线清晰 |
| `big-wind-rotate` | 大风吹 | 通过 | 旋风为主体，四色棋子环绕，没有箭头 |
| `random-swap` | 惊喜对调 | 通过 | 红蓝棋子左右分明，箭头交叉，不成环 |
| `catchup-dash` | 借力冲刺 | 通过 | 翅膀清晰。鞋头朝右下，提示词写的是略朝上，不影响辨认 |
| `lucky-double` | 双倍好运 | 通过 | 四叶草为主体，只有一颗骰子 |
| `leader-slip` | 领跑打滑 | 通过 | 皇冠明显倾斜，水渍为蓝色 |
| `rainbow-bridge` | 彩虹桥 | 通过 | 拱形完整，两端各落在云上 |
| `gacha-party` | 扭蛋派对 | 通过 | 红白两色，金边，大金星 |

- **画风**：描边、明暗与色调和 6 张道具图标一致。
- **辨识度**：在 `#2b1e16` 底上缩至 22×22，8 张能互相区分，也不与道具图标混淆。
- **技术项**：原图 1024×1024，带透明通道，背景透明。发布图 128×128，带透明通道。`big-wind-rotate` 原图有一个角的 Alpha 为 2，肉眼不可见，导出时按主体范围裁去大部分边缘。

## 文件校验

| 名称 | 原图 sha256 | 发布图 sha256 |
| --- | --- | --- |
| `tailwind-all` | `9115d6c947665aac8583ddd79f638a66b4a81dda4397de8490026a655cb00aaa` | `7e31717230ae2925d3cda80d0f2dbebfbff7c60720292e57781f8d8d458fe2dc` |
| `big-wind-rotate` | `d1a363a1cb155046536e846726bbcdd3ddbc5b02435ac868860c742110956631` | `6ea72fee21b2349a13d1ed6be533371ff54e0f4e437ba81344495e477d452d01` |
| `random-swap` | `9db815b136b0d88c1e3c9f6f759682a01e2008febbb3e54044f6bf83b2b12316` | `8bf8bb03f74aa9e9cdad09462758b7105a4f7d155003e20acbc9d3dfc3b9ee62` |
| `catchup-dash` | `3ec4cb1bb4c6a9ab89310a27d175b0e81e86c0ddb23436895cd2cbfada9681ec` | `f7d4c812fc00f0ae18fce6259f6ce1e7216d1178d461dcbda54b29be848adb9f` |
| `lucky-double` | `a23cd5bd487e849c558732742ad310ce9f3c5eaf9a8c081a2eb8043f40a5a6d2` | `f2c3064bae07bc6b0fbb5e00d99fca5bcb3be822315562119717e1f4ffbb7725` |
| `leader-slip` | `bafd6fa9f529f6c4c9ef83577d87cd1a34c0aa8bf93b66c77955137388d3177f` | `b4469888865e4b45317067f001d34365e4d91709388abcd3e44aafd9576d8cab` |
| `rainbow-bridge` | `ce56fa4d33445bfb0a5289426794c63055f1f0c5ed6051f99f7488aac09ac4c2` | `3e4c673a7406ef31ad39f1be2dfab21529d0f75a3fa4995f5195143d040eb22d` |
| `gacha-party` | `b1460524b33b756ea6fa15e3a69f6cad21a8f85514231208e2ca716733b30ba5` | `26006c42376f388997c23b6da0c156a98b804acceeb23635dbac36445b2a122b` |

## 未验证

战绩窗口「道具」页的实际显示未渲染。
