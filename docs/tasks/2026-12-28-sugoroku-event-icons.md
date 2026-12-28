# 双六惊喜事件图标

读者：绘制图标的 AI 与审图者。

战绩窗口的双六「道具」页上半部分是 6 种道具，下半部分是 8 种惊喜事件。本清单规定惊喜事件的 8 张图标，与道具图标成套。

## 状态

- 图标：已交付，8 张通过静态审图，见[审图记录](../art-reviews/2026-12-28-sugoroku-event-icons.md)。
- 接入：已接入战绩窗口的双六「道具」页，画面未验证。

## 规格

| 项目 | 要求 |
| --- | --- |
| 数量 | 8 张，每张单独生成，不拼图集 |
| 原图 | 1024×1024 PNG，原生透明通道，四角完全透明 |
| 原图位置 | `assets/source/ui-icons/raw/boardgame-event-<名称>.png` |
| 发布图 | `public/ui-icons/boardgame-event-<名称>.webp`，128×128 透明 WebP，由接入者从原图导出，与现有道具图标同尺寸 |
| 主体大小 | 占画布约 88%，不贴边，四周留白均匀 |
| 显示尺寸 | 24×24 逻辑像素，深棕色底（`#2b1e16`） |

## 参考图

生成时附上以下 6 张现有道具图标作为画风参考，新图放在旁边必须像同一套：

- [boardgame-item-double-dice.webp](../../public/ui-icons/boardgame-item-double-dice.webp)
- [boardgame-item-remote-dice.webp](../../public/ui-icons/boardgame-item-remote-dice.webp)
- [boardgame-item-swap-place.webp](../../public/ui-icons/boardgame-item-swap-place.webp)
- [boardgame-item-banana-trap.webp](../../public/ui-icons/boardgame-item-banana-trap.webp)
- [boardgame-item-rocket-dash.webp](../../public/ui-icons/boardgame-item-rocket-dash.webp)
- [boardgame-item-lucky-shield.webp](../../public/ui-icons/boardgame-item-lucky-shield.webp)

画风要点：手绘卡通质感，柔和明暗，深棕细描边，暖色为主，左上方来光，点缀少量金色四角星。不是像素画。

## 清单

| 名称 | 事件 | 效果 | 画面 |
| --- | --- | --- | --- |
| `tailwind-all` | 顺风派对 | 全员一起前进 | 四只彩色气球被风吹向右侧 |
| `big-wind-rotate` | 大风吹 | 全员轮换位置 | 旋风卷着四枚彩色圆棋子 |
| `random-swap` | 惊喜对调 | 与随机一位对手互换位置 | 红、蓝两枚棋子从礼盒里弹出并交叉换位 |
| `catchup-dash` | 借力冲刺 | 落后的人向前冲 | 带翅膀的跑鞋向右冲 |
| `lucky-double` | 双倍好运 | 再掷一次并获得双骰 | 大四叶草，前方一颗骰子 |
| `leader-slip` | 领跑打滑 | 领先者后退 | 歪倒的金皇冠在水渍上打滑 |
| `rainbow-bridge` | 彩虹桥 | 飞跃一大段 | 五色彩虹拱桥架在两朵云上 |
| `gacha-party` | 扭蛋派对 | 全员获得道具 | 打开的红白扭蛋，中间一颗金星，彩纸飞出 |

## 提示词

每段都是完整提示词，单独复制即可使用。

### 1. 顺风派对

- 文件：`boardgame-event-tailwind-all.png`
- 验收重点：气球为红、蓝、绿、黄四色，整体向右倾斜，风线不超过三条。

```text
Subject: a bunch of four glossy balloons, one red, one blue, one green and one yellow, with thin golden strings tied together at the bottom, the whole bunch leaning strongly to the right as if carried by a tailwind, with two or three thick cream-white curling wind streaks sweeping from left to right behind them. Cheerful party mood.

Style: hand-painted cozy cartoon game item icon, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich warm colors, light coming from the upper left, matching the attached reference icons (dice, remote, arrows, banana peel, rocket, umbrella). Not pixel art, not flat vector, not photorealistic.

Composition: one single centered subject with a bold, simple silhouette that is still recognizable at 22 x 22 pixels, slight three-quarter view, filling about 88% of the canvas, nothing touching the edges. A few small golden four-pointed sparkles around it, no more than five.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no people, no faces, no watermark.
```

### 2. 大风吹

- 文件：`boardgame-event-big-wind-rotate.png`
- 验收重点：主体是上宽下窄的旋风，不得画成首尾相接的两支箭头（与道具「位置互换」重复）。

```text
Subject: a plump, friendly spiral whirlwind, wide at the top and narrow at the bottom, made of thick pale-teal and cream swirling bands, lifting four chunky round wooden game tokens in red, blue, green and yellow that orbit around it. The whirlwind is the dominant shape. Do not draw arrows.

Style: hand-painted cozy cartoon game item icon, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich warm colors, light coming from the upper left, matching the attached reference icons (dice, remote, arrows, banana peel, rocket, umbrella). Not pixel art, not flat vector, not photorealistic.

Composition: one single centered subject with a bold, simple silhouette that is still recognizable at 22 x 22 pixels, slight three-quarter view, filling about 88% of the canvas, nothing touching the edges. A few small golden four-pointed sparkles around it, no more than five.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no people, no faces, no watermark.
```

### 3. 惊喜对调

- 文件：`boardgame-event-random-swap.png`
- 验收重点：两枚棋子左右分明，下方有礼盒；不得画成首尾相接的环形箭头。

```text
Subject: an open wooden gift box with a golden ribbon at the bottom, and two chunky round-headed wooden game pawns, one red and one blue, springing out of it to the left and to the right, with two short thick curved golden arrows crossing between them in an X shape to show that they trade places. The pawns are plain wooden pieces without faces. Do not draw a circular ring of arrows.

Style: hand-painted cozy cartoon game item icon, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich warm colors, light coming from the upper left, matching the attached reference icons (dice, remote, arrows, banana peel, rocket, umbrella). Not pixel art, not flat vector, not photorealistic.

Composition: one single centered subject with a bold, simple silhouette that is still recognizable at 22 x 22 pixels, slight three-quarter view, filling about 88% of the canvas, nothing touching the edges. A few small golden four-pointed sparkles around it, no more than five.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no people, no faces, no watermark.
```

### 4. 借力冲刺

- 文件：`boardgame-event-catchup-dash.png`
- 验收重点：跑鞋鞋头朝右，翅膀清晰可见；不得画火箭或火焰（与道具「火箭飞冲」重复）。

```text
Subject: a single chunky red-and-cream running shoe with brass eyelets and a small white feathered wing on its heel, toe pointing to the right and slightly up, dashing forward with three thick golden speed lines and a small puff of dust trailing behind on the left. Do not draw a rocket or flames.

Style: hand-painted cozy cartoon game item icon, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich warm colors, light coming from the upper left, matching the attached reference icons (dice, remote, arrows, banana peel, rocket, umbrella). Not pixel art, not flat vector, not photorealistic.

Composition: one single centered subject with a bold, simple silhouette that is still recognizable at 22 x 22 pixels, slight three-quarter view, filling about 88% of the canvas, nothing touching the edges. A few small golden four-pointed sparkles around it, no more than five.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no people, no faces, no watermark.
```

### 5. 双倍好运

- 文件：`boardgame-event-lucky-double.png`
- 验收重点：四叶草占画面一半以上，骰子只有一颗；不得画两颗骰子（与道具「双倍骰子」重复）。

```text
Subject: a large glossy emerald-green four-leaf clover with a short curved stem and a thin golden rim on its leaves, with exactly one small ivory die in front of its lower right side, red pip on top and navy pips on the sides. The clover is the dominant shape and covers more than half of the picture. Draw exactly one die, never two.

Style: hand-painted cozy cartoon game item icon, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich warm colors, light coming from the upper left, matching the attached reference icons (dice, remote, arrows, banana peel, rocket, umbrella). Not pixel art, not flat vector, not photorealistic.

Composition: one single centered subject with a bold, simple silhouette that is still recognizable at 22 x 22 pixels, slight three-quarter view, filling about 88% of the canvas, nothing touching the edges. A few small golden four-pointed sparkles around it, no more than five.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no people, no faces, no watermark.
```

### 6. 领跑打滑

- 文件：`boardgame-event-leader-slip.png`
- 验收重点：皇冠明显倾斜，下方是蓝色水渍；不得画香蕉皮（与道具「香蕉陷阱」重复）。

```text
Subject: a chunky golden crown with ruby gems, tilted sharply to one side and skidding across a small glossy light-blue water puddle, with two short curved skid marks and a few water droplets splashing up. Funny, clumsy mood. The puddle is a small shape directly under the crown, not a floor. Do not draw a banana peel.

Style: hand-painted cozy cartoon game item icon, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich warm colors, light coming from the upper left, matching the attached reference icons (dice, remote, arrows, banana peel, rocket, umbrella). Not pixel art, not flat vector, not photorealistic.

Composition: one single centered subject with a bold, simple silhouette that is still recognizable at 22 x 22 pixels, slight three-quarter view, filling about 88% of the canvas, nothing touching the edges. A few small golden four-pointed sparkles around it, no more than five.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no people, no faces, no watermark.
```

### 7. 彩虹桥

- 文件：`boardgame-event-rainbow-bridge.png`
- 验收重点：彩虹为五色，两端各落在一朵云上，拱形完整。

```text
Subject: a thick, solid rainbow arch bridge with five clean color bands, complete from end to end, standing on two fluffy cream-white clouds, one at each foot, with small brass posts where the arch meets the clouds. The arch is wide and bold, with clearly separated bands.

Style: hand-painted cozy cartoon game item icon, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich warm colors, light coming from the upper left, matching the attached reference icons (dice, remote, arrows, banana peel, rocket, umbrella). Not pixel art, not flat vector, not photorealistic.

Composition: one single centered subject with a bold, simple silhouette that is still recognizable at 22 x 22 pixels, slight three-quarter view, filling about 88% of the canvas, nothing touching the edges. A few small golden four-pointed sparkles around it, no more than five.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no people, no faces, no watermark.
```

### 8. 扭蛋派对

- 文件：`boardgame-event-gacha-party.png`
- 验收重点：上半球红色、下半球米白、接缝金色，中间有一颗大金星。

```text
Subject: a round toy capsule popping open, the top half glossy crimson red and tilted up, the bottom half ivory white, a golden band around the seam, with one big shiny golden star jumping out of the middle and a few chunky pieces of colorful confetti around it. Festive mood.

Style: hand-painted cozy cartoon game item icon, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich warm colors, light coming from the upper left, matching the attached reference icons (dice, remote, arrows, banana peel, rocket, umbrella). Not pixel art, not flat vector, not photorealistic.

Composition: one single centered subject with a bold, simple silhouette that is still recognizable at 22 x 22 pixels, slight three-quarter view, filling about 88% of the canvas, nothing touching the edges. A few small golden four-pointed sparkles around it, no more than five.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no people, no faces, no watermark.
```

## Gemini 执行要求

执行者是 Gemini 时，以下规约原文适用：

> **Gemini 生图铁律**：执行者是 Gemini 时，无论主代理还是子代理，凡需要透明底的图片必须用 nano banana 直接输出原生透明通道，**禁止任何形式的抠图**（包括先画纯色底再去底、色键、泛洪去白、按亮度或颜色算 Alpha、AI 去背景）。输出没有透明通道时重新生成，不得用脚本补救。Gemini 派工时必须把本条原文写进子代理任务卡。

## 验收

1. 读取 Alpha 通道，确认背景与四角完全透明，图中没有画进去的棋盘格。
2. 与 6 张参考图并排，描边粗细、明暗和色调一致。
3. 缩小到 22×22 放在 `#2b1e16` 底上，8 张能互相区分，也不与 6 张道具图标混淆。
4. 逐张核对「验收重点」。图中没有文字、数字、人物和表情。
5. 任一项不合格时重新生成该张。

## 接入

由项目代理执行，绘图者只交付 8 张原图。

1. 运行 `node scripts/export-boardgame-art.mjs events` 从原图导出 128×128 发布图，保留原有 Alpha，WebP 质量 70，Alpha 质量 100。
2. 在 `src/view/entertainment-stats.ts` 为 8 种惊喜事件加上图标，与道具条目使用同一排版。
3. 图标键登记在 `src/view/canvas-ui.ts` 的 `uiIconKeys`。
4. 在[素材说明](../assets.md#界面图标)记录原图、发布图与本清单。

事件与图标的对应关系：

| 事件 ID | 图标键 |
| --- | --- |
| `tailwindAll` | `boardgame-event-tailwind-all` |
| `bigWindRotate` | `boardgame-event-big-wind-rotate` |
| `randomSwap` | `boardgame-event-random-swap` |
| `catchupDash` | `boardgame-event-catchup-dash` |
| `luckyDouble` | `boardgame-event-lucky-double` |
| `leaderSlip` | `boardgame-event-leader-slip` |
| `rainbowBridge` | `boardgame-event-rainbow-bridge` |
| `gachaParty` | `boardgame-event-gacha-party` |
