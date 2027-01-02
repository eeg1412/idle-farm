# 黑白棋与抽鬼牌：图像绘制清单与提示词

读者：绘制图像的 AI 与审图者。

桌游社新增「黑白棋」与「抽鬼牌」，本清单列出两款游戏需要新画的全部图像，共 29 张。玩法见[式样](2026-12-29-reversi-old-maid.md)。

## 状态

- 图像：29 张全部通过审图并导出发布图。
- 接入：已接入界面，渲染审查状态见[式样](2026-12-29-reversi-old-maid.md#状态)。

## 绘制要求

1. **全部新画。** 用户要求：「强烈禁止硬套原有的图片资源！」禁止拿项目内任何现有图片裁切、换色、描摹、拼接或改名交付，也禁止以现有图片为底图做图生图。
2. 每张单独生成，不拼图集。每段提示词都是完整的，单独复制即可使用。
3. 透明图必须带原生透明通道，四角完全透明，不得有画进去的棋盘格。输出没有透明通道时重新生成，禁止抠图。
4. 不透明图铺满整张画布。工具不支持指定尺寸时，按相同宽高比输出更大的尺寸，不得拉伸变形。
5. 图中没有文字、字母、数字、花色和水印。
6. 同一组的图放在一起必须像同一套：描边粗细、光源方向（左上）和细节密度一致。先画 B 组的小麦、奶牛和鬼牌三张，确认画风统一后再画其余各张。
7. 原图按清单中的「原图」路径与文件名保存。绘图者只交付原图，发布图由接入者导出。

## 总表

| 序号 | 组 | 名称 | 类型 | 原图 |
| ---: | --- | --- | --- | --- |
| 1 | A 大厅游戏图标 | 黑白棋图标 | 透明 | `assets/source/ui-icons/raw/boardgame-reversi.png` |
| 2 | A 大厅游戏图标 | 抽鬼牌图标 | 透明 | `assets/source/ui-icons/raw/boardgame-old-maid.png` |
| 3 | B 抽鬼牌牌面图案 | 小麦 | 透明 | `assets/source/art/boardgame/old-maid/card-wheat.png` |
| 4 | B 抽鬼牌牌面图案 | 番茄 | 透明 | `assets/source/art/boardgame/old-maid/card-tomato.png` |
| 5 | B 抽鬼牌牌面图案 | 胡萝卜 | 透明 | `assets/source/art/boardgame/old-maid/card-carrot.png` |
| 6 | B 抽鬼牌牌面图案 | 葡萄 | 透明 | `assets/source/art/boardgame/old-maid/card-grape.png` |
| 7 | B 抽鬼牌牌面图案 | 向日葵 | 透明 | `assets/source/art/boardgame/old-maid/card-sunflower.png` |
| 8 | B 抽鬼牌牌面图案 | 西瓜 | 透明 | `assets/source/art/boardgame/old-maid/card-watermelon.png` |
| 9 | B 抽鬼牌牌面图案 | 奶牛 | 透明 | `assets/source/art/boardgame/old-maid/card-cow.png` |
| 10 | B 抽鬼牌牌面图案 | 母鸡 | 透明 | `assets/source/art/boardgame/old-maid/card-hen.png` |
| 11 | B 抽鬼牌牌面图案 | 小猪 | 透明 | `assets/source/art/boardgame/old-maid/card-pig.png` |
| 12 | B 抽鬼牌牌面图案 | 鱼 | 透明 | `assets/source/art/boardgame/old-maid/card-fish.png` |
| 13 | B 抽鬼牌牌面图案 | 蜂蜜 | 透明 | `assets/source/art/boardgame/old-maid/card-honey.png` |
| 14 | B 抽鬼牌牌面图案 | 风车 | 透明 | `assets/source/art/boardgame/old-maid/card-windmill.png` |
| 15 | B 抽鬼牌牌面图案 | 拖拉机 | 透明 | `assets/source/art/boardgame/old-maid/card-tractor.png` |
| 16 | B 抽鬼牌牌面图案 | 鬼牌·草帽幽灵 | 透明 | `assets/source/art/boardgame/old-maid/card-ghost.png` |
| 17 | C 抽鬼牌牌背 | 牌背 | 不透明 | `assets/source/art/boardgame/old-maid/card-back.png` |
| 18 | D 牌桌与棋盘表面 | 黑白棋桌面 | 不透明 | `assets/source/art/boardgame/reversi/table.png` |
| 19 | D 牌桌与棋盘表面 | 抽鬼牌桌面 | 不透明 | `assets/source/art/boardgame/old-maid/table.png` |
| 20 | D 牌桌与棋盘表面 | 黑白棋棋盘绒面 | 不透明 | `assets/source/art/boardgame/reversi/board-felt.png` |
| 21 | E 黑白棋棋子徽记 | 黑面·月亮 | 透明 | `assets/source/art/boardgame/reversi/emblem-moon.png` |
| 22 | E 黑白棋棋子徽记 | 白面·太阳 | 透明 | `assets/source/art/boardgame/reversi/emblem-sun.png` |
| 23 | F 对局按钮图标 | 黑白棋·跳过回合 | 透明 | `assets/source/ui-icons/raw/boardgame-reversi-pass.png` |
| 24 | F 对局按钮图标 | 抽鬼牌·洗手牌 | 透明 | `assets/source/ui-icons/raw/boardgame-old-maid-shuffle.png` |
| 25 | F 对局按钮图标 | 抽鬼牌·请对方抽 | 透明 | `assets/source/ui-icons/raw/boardgame-old-maid-offer.png` |
| 26 | F 对局按钮图标 | 抽鬼牌·抽这张 | 透明 | `assets/source/ui-icons/raw/boardgame-old-maid-draw.png` |
| 27 | F 对局按钮图标 | 抽鬼牌·直接看结果 | 透明 | `assets/source/ui-icons/raw/boardgame-old-maid-skip.png` |
| 28 | G 终局结算底图 | 黑白棋结算底图 | 不透明 | `assets/source/art/boardgame/reversi/settlement.png` |
| 29 | G 终局结算底图 | 抽鬼牌结算底图 | 不透明 | `assets/source/art/boardgame/old-maid/settlement.png` |

## A. 大厅游戏图标

用于大厅的游戏选择、开始按钮与统计窗口，显示约 24×24 逻辑像素。发布为 96×96 透明 WebP。

### 1. 黑白棋图标

- 原图：`assets/source/ui-icons/raw/boardgame-reversi.png`
- 发布图：`public/ui-icons/boardgame-reversi.webp`
- 验收重点：绿色棋盘一角加黑白棋子，能看出「翻面」。不得画骰子、飞机、赛道。

```text
Subject: a small thick square game board in slight three-quarter view, with a deep green felt top divided into a simple four by four grid and a warm wooden rim. On it lie three chunky round game discs: one glossy black, one ivory white, and in front a larger disc standing on its edge and caught in the middle of flipping over, clearly showing its black face on one side and its ivory white face on the other. Do not draw dice, airplanes, pawns or a race track.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render.

Composition: one single centered subject with a bold, simple silhouette that is still recognizable at 24 x 24 pixels on a dark brown background, filling about 88% of the canvas, nothing touching the edges.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark.
```

### 2. 抽鬼牌图标

- 原图：`assets/source/ui-icons/raw/boardgame-old-maid.png`
- 发布图：`public/ui-icons/boardgame-old-maid.webp`
- 验收重点：三张扇形展开的牌，中间一张抽高并露出幽灵。牌面不得有花色和数字。

```text
Subject: three chunky playing cards spread in a fan. The left and right cards show only their plain deep-plum backs with a thin gold border. The middle card is pulled up higher than the others and shows its pale cream front with a cute round white ghost wearing a tiny straw hat, sticking out its tongue. Do not draw card suits, letters, numbers or dice.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render.

Composition: one single centered subject with a bold, simple silhouette that is still recognizable at 24 x 24 pixels on a dark brown background, filling about 88% of the canvas, nothing touching the edges.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark.
```

## B. 抽鬼牌牌面图案

13 种成对图案加 1 张鬼牌。程序绘制米白色圆角牌面与边框，图案放在牌面中央；鬼牌由程序改用深紫牌面。最小显示约 36×36 逻辑像素。发布为 256×256 透明 WebP。14 张须能只凭轮廓互相区分，不得只靠颜色。

### 3. 小麦

- 原图：`assets/source/art/boardgame/old-maid/card-wheat.png`
- 发布图：`public/art/boardgame/old-maid/card-wheat.webp`
- 验收重点：一捆扎好的麦穗，上宽中窄。

```text
Subject: a tied sheaf of ripe golden wheat, ears fanning out wide at the top, a narrow waist tied with a red ribbon, short straw stalks at the bottom.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render. This is one illustration of a matching set of fourteen playing-card pictures; all of them share the same outline thickness, the same lighting and the same level of detail.

Composition: one single centered subject seen from the front, bold simple silhouette that is still recognizable at 36 x 36 pixels on a pale cream card, filling about 88% of the canvas, nothing touching the edges. No sparkles, no extra props.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark. Do not draw a playing card, a card border, card suits or a card corner index.
```

### 4. 番茄

- 原图：`assets/source/art/boardgame/old-maid/card-tomato.png`
- 发布图：`public/art/boardgame/old-maid/card-tomato.webp`
- 验收重点：单个圆番茄，绿色星形蒂。

```text
Subject: one big, round, glossy red tomato with a bold green star-shaped leafy top.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render. This is one illustration of a matching set of fourteen playing-card pictures; all of them share the same outline thickness, the same lighting and the same level of detail.

Composition: one single centered subject seen from the front, bold simple silhouette that is still recognizable at 36 x 36 pixels on a pale cream card, filling about 88% of the canvas, nothing touching the edges. No sparkles, no extra props.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark. Do not draw a playing card, a card border, card suits or a card corner index.
```

### 5. 胡萝卜

- 原图：`assets/source/art/boardgame/old-maid/card-carrot.png`
- 发布图：`public/art/boardgame/old-maid/card-carrot.webp`
- 验收重点：单根斜放的胡萝卜，缨子明显。

```text
Subject: one plump orange carrot placed diagonally, pointed tip at the lower left, a large tuft of bright green leaves at the upper right.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render. This is one illustration of a matching set of fourteen playing-card pictures; all of them share the same outline thickness, the same lighting and the same level of detail.

Composition: one single centered subject seen from the front, bold simple silhouette that is still recognizable at 36 x 36 pixels on a pale cream card, filling about 88% of the canvas, nothing touching the edges. No sparkles, no extra props.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark. Do not draw a playing card, a card border, card suits or a card corner index.
```

### 6. 葡萄

- 原图：`assets/source/art/boardgame/old-maid/card-grape.png`
- 发布图：`public/art/boardgame/old-maid/card-grape.webp`
- 验收重点：倒三角形的一串，葡萄粒大而少。

```text
Subject: one bunch of large round purple grapes forming an inverted triangle, about ten big grapes, one broad green vine leaf and a short curly tendril at the top.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render. This is one illustration of a matching set of fourteen playing-card pictures; all of them share the same outline thickness, the same lighting and the same level of detail.

Composition: one single centered subject seen from the front, bold simple silhouette that is still recognizable at 36 x 36 pixels on a pale cream card, filling about 88% of the canvas, nothing touching the edges. No sparkles, no extra props.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark. Do not draw a playing card, a card border, card suits or a card corner index.
```

### 7. 向日葵

- 原图：`assets/source/art/boardgame/old-maid/card-sunflower.png`
- 发布图：`public/art/boardgame/old-maid/card-sunflower.webp`
- 验收重点：正面花盘加短茎双叶，不得只画成圆形。

```text
Subject: one sunflower facing the viewer, big dark-brown seed center, a ring of thick pointed yellow petals, a short green stem with two leaves below.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render. This is one illustration of a matching set of fourteen playing-card pictures; all of them share the same outline thickness, the same lighting and the same level of detail.

Composition: one single centered subject seen from the front, bold simple silhouette that is still recognizable at 36 x 36 pixels on a pale cream card, filling about 88% of the canvas, nothing touching the edges. No sparkles, no extra props.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark. Do not draw a playing card, a card border, card suits or a card corner index.
```

### 8. 西瓜

- 原图：`assets/source/art/boardgame/old-maid/card-watermelon.png`
- 发布图：`public/art/boardgame/old-maid/card-watermelon.webp`
- 验收重点：一片三角形切片，不画整瓜。

```text
Subject: one thick triangular slice of watermelon standing on its curved green rind, juicy red flesh, a few large black seeds, one small bite missing from the top corner. Not a whole melon.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render. This is one illustration of a matching set of fourteen playing-card pictures; all of them share the same outline thickness, the same lighting and the same level of detail.

Composition: one single centered subject seen from the front, bold simple silhouette that is still recognizable at 36 x 36 pixels on a pale cream card, filling about 88% of the canvas, nothing touching the edges. No sparkles, no extra props.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark. Do not draw a playing card, a card border, card suits or a card corner index.
```

### 9. 奶牛

- 原图：`assets/source/art/boardgame/old-maid/card-cow.png`
- 发布图：`public/art/boardgame/old-maid/card-cow.webp`
- 验收重点：黑白花牛头正面，有角和粉鼻。

```text
Subject: the friendly head of a black-and-white dairy cow seen from the front, small cream horns, ears sticking out to both sides, a wide pink muzzle, a small brass bell under the chin.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render. This is one illustration of a matching set of fourteen playing-card pictures; all of them share the same outline thickness, the same lighting and the same level of detail.

Composition: one single centered subject seen from the front, bold simple silhouette that is still recognizable at 36 x 36 pixels on a pale cream card, filling about 88% of the canvas, nothing touching the edges. No sparkles, no extra props.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark. Do not draw a playing card, a card border, card suits or a card corner index.
```

### 10. 母鸡

- 原图：`assets/source/art/boardgame/old-maid/card-hen.png`
- 发布图：`public/art/boardgame/old-maid/card-hen.webp`
- 验收重点：白母鸡侧面全身，红冠明显。

```text
Subject: one plump white hen in full side view facing left, bright red comb and wattle, small orange beak and feet, a short fan-shaped tail.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render. This is one illustration of a matching set of fourteen playing-card pictures; all of them share the same outline thickness, the same lighting and the same level of detail.

Composition: one single centered subject seen from the front, bold simple silhouette that is still recognizable at 36 x 36 pixels on a pale cream card, filling about 88% of the canvas, nothing touching the edges. No sparkles, no extra props.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark. Do not draw a playing card, a card border, card suits or a card corner index.
```

### 11. 小猪

- 原图：`assets/source/art/boardgame/old-maid/card-pig.png`
- 发布图：`public/art/boardgame/old-maid/card-pig.webp`
- 验收重点：粉色小猪侧面全身，卷尾；与奶牛的头像构图区分。

```text
Subject: one chubby pink piglet in full side view facing right, round body, short legs, floppy ears, a big round snout and a curly tail.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render. This is one illustration of a matching set of fourteen playing-card pictures; all of them share the same outline thickness, the same lighting and the same level of detail.

Composition: one single centered subject seen from the front, bold simple silhouette that is still recognizable at 36 x 36 pixels on a pale cream card, filling about 88% of the canvas, nothing touching the edges. No sparkles, no extra props.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark. Do not draw a playing card, a card border, card suits or a card corner index.
```

### 12. 鱼

- 原图：`assets/source/art/boardgame/old-maid/card-fish.png`
- 发布图：`public/art/boardgame/old-maid/card-fish.webp`
- 验收重点：蓝鱼跃起的弧形，不带水面。

```text
Subject: one chunky blue fish in side view, its body curved in a leaping arc, a large forked tail fin, a pale belly, a few big scales. No water.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render. This is one illustration of a matching set of fourteen playing-card pictures; all of them share the same outline thickness, the same lighting and the same level of detail.

Composition: one single centered subject seen from the front, bold simple silhouette that is still recognizable at 36 x 36 pixels on a pale cream card, filling about 88% of the canvas, nothing touching the edges. No sparkles, no extra props.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark. Do not draw a playing card, a card border, card suits or a card corner index.
```

### 13. 蜂蜜

- 原图：`assets/source/art/boardgame/old-maid/card-honey.png`
- 发布图：`public/art/boardgame/old-maid/card-honey.webp`
- 验收重点：矮胖玻璃罐加木蜂蜜棒，罐上无标签文字。

```text
Subject: one short, wide glass jar full of glowing amber honey, a cloth cover tied with string on top, a wooden honey dipper leaning in front of it with a thick drip of honey. The jar has no label.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render. This is one illustration of a matching set of fourteen playing-card pictures; all of them share the same outline thickness, the same lighting and the same level of detail.

Composition: one single centered subject seen from the front, bold simple silhouette that is still recognizable at 36 x 36 pixels on a pale cream card, filling about 88% of the canvas, nothing touching the edges. No sparkles, no extra props.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark. Do not draw a playing card, a card border, card suits or a card corner index.
```

### 14. 风车

- 原图：`assets/source/art/boardgame/old-maid/card-windmill.png`
- 发布图：`public/art/boardgame/old-maid/card-windmill.webp`
- 验收重点：塔身加四片十字风叶。

```text
Subject: one small Dutch-style windmill with a teal tapered tower, a cream cap and four large lattice sails forming a bold X shape, a tiny round door at the bottom.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render. This is one illustration of a matching set of fourteen playing-card pictures; all of them share the same outline thickness, the same lighting and the same level of detail.

Composition: one single centered subject seen from the front, bold simple silhouette that is still recognizable at 36 x 36 pixels on a pale cream card, filling about 88% of the canvas, nothing touching the edges. No sparkles, no extra props.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark. Do not draw a playing card, a card border, card suits or a card corner index.
```

### 15. 拖拉机

- 原图：`assets/source/art/boardgame/old-maid/card-tractor.png`
- 发布图：`public/art/boardgame/old-maid/card-tractor.webp`
- 验收重点：绿色拖拉机侧面，后轮大前轮小。

```text
Subject: one small green farm tractor in side view facing left, a very large rear wheel and a small front wheel with yellow rims, an upright exhaust pipe, an open seat. No driver, no brand marks.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render. This is one illustration of a matching set of fourteen playing-card pictures; all of them share the same outline thickness, the same lighting and the same level of detail.

Composition: one single centered subject seen from the front, bold simple silhouette that is still recognizable at 36 x 36 pixels on a pale cream card, filling about 88% of the canvas, nothing touching the edges. No sparkles, no extra props.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark. Do not draw a playing card, a card border, card suits or a card corner index.
```

### 16. 鬼牌·草帽幽灵

- 原图：`assets/source/art/boardgame/old-maid/card-ghost.png`
- 发布图：`public/art/boardgame/old-maid/card-ghost.webp`
- 验收重点：调皮可爱，不恐怖；轮廓与其他 13 张差别最大。

```text
Subject: one cute mischievous round white ghost with a wavy lower edge, wearing a frayed yellow straw hat tilted to one side with a small crow feather in it, winking with one eye and sticking out its pink tongue, both stubby hands raised as if saying boo, a faint lavender glow along the inside of its outline. Playful and funny, never scary. This is the special odd card of the set and must look like the troublemaker.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render. This is one illustration of a matching set of fourteen playing-card pictures; all of them share the same outline thickness, the same lighting and the same level of detail.

Composition: one single centered subject seen from the front, bold simple silhouette that is still recognizable at 36 x 36 pixels on a pale cream card, filling about 88% of the canvas, nothing touching the edges. No sparkles, no extra props.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark. Do not draw a playing card, a card border, card suits or a card corner index.
```

## C. 抽鬼牌牌背

所有牌共用一张牌背。圆角由程序裁切。发布为 320×480 不透明 WebP。

### 17. 牌背

- 原图：`assets/source/art/boardgame/old-maid/card-back.png`
- 发布图：`public/art/boardgame/old-maid/card-back.webp`
- 验收重点：旋转 180° 后图案必须一致，否则玩家能靠牌背方向记住鬼牌。中央不得出现幽灵或任何牌面图案。

```text
Subject: the back design of a playing card for a cozy farm-themed card game. Deep plum-purple ground, one thin gold border line set in from the edge, a symmetrical lattice of small tone-on-tone clover leaves, and in the exact center one round gold medallion containing a simple four-leaf clover. Do not draw a ghost, animals, crops, card suits or dice.

Style: hand-painted cozy storybook game art, soft painterly shading, calm and refined. Not flat vector, not photorealistic, not a 3D render.

Composition: perfectly flat front view with no perspective and no surrounding table. The design has exact 180-degree rotational symmetry: turned upside down it looks identical. Keep the outer 5% of every side plain plum so that rounded corners can be cut there. Do not draw rounded corners, a shadow or a card edge.

Output: 1024 x 1536 (portrait, 2:3) fully opaque PNG, artwork filling the whole canvas edge to edge. No text, no letters, no numbers, no people, no characters, no logo, no watermark.
```

## D. 牌桌与棋盘表面

贴在三维桌面和棋盘上。发布为不透明 WebP：桌面 1440×810，棋盘绒面 1024×1024。

### 18. 黑白棋桌面

- 原图：`assets/source/art/boardgame/reversi/table.png`
- 发布图：`public/art/boardgame/reversi/table.webp`
- 验收重点：均匀平铺的布面，无边框、无中心图案。明显不同于现有的胡桃木板桌面。

```text
Subject: a tabletop covered with deep slate-blue woven linen cloth, fine visible weave, a few very soft wide folds, a faint tone-on-tone pattern of tiny suns and crescent moons that is barely visible.

Style: hand-painted cozy storybook game art, soft painterly shading, calm and refined. Not flat vector, not photorealistic, not a 3D render.

Composition: flat view from directly above, the cloth fills the whole canvas, even lighting, low contrast, no focal point. No table edge, no border, no ornament frame, no wooden planks, no objects.

Output: 1920 x 1080 (landscape, 16:9) fully opaque PNG, artwork filling the whole canvas edge to edge. No text, no letters, no numbers, no people, no characters, no logo, no watermark.
```

### 19. 抽鬼牌桌面

- 原图：`assets/source/art/boardgame/old-maid/table.png`
- 发布图：`public/art/boardgame/old-maid/table.webp`
- 验收重点：暗酒红色，米白牌面放上去要突出；与牌背的紫色能区分。

```text
Subject: a tabletop covered with deep burgundy-red velvet cloth, soft directional sheen, a faint tone-on-tone pattern of small wheat ears that is barely visible.

Style: hand-painted cozy storybook game art, soft painterly shading, calm and refined. Not flat vector, not photorealistic, not a 3D render.

Composition: flat view from directly above, the cloth fills the whole canvas, even lighting, low contrast, darker rather than brighter so that cream-colored cards stand out on it, no focal point. No table edge, no border, no ornament frame, no wooden planks, no objects.

Output: 1920 x 1080 (landscape, 16:9) fully opaque PNG, artwork filling the whole canvas edge to edge. No text, no letters, no numbers, no people, no characters, no logo, no watermark.
```

### 20. 黑白棋棋盘绒面

- 原图：`assets/source/art/boardgame/reversi/board-felt.png`
- 发布图：`public/art/boardgame/reversi/board-felt.webp`
- 验收重点：禁止画格线和星位点，格线由程序绘制，画进图里会与落点错位。

```text
Subject: a plain sheet of deep emerald-green wool felt, fine soft fibers, tiny natural color variation.

Style: hand-painted cozy storybook game art, soft painterly shading, calm and refined. Not flat vector, not photorealistic, not a 3D render.

Composition: flat view from directly above, the felt fills the whole canvas, perfectly even lighting, low contrast, no vignette. Do not draw any grid, lines, dots, squares, stitching, border, frame, board edge or game pieces.

Output: 1024 x 1024 (square) fully opaque PNG, artwork filling the whole canvas edge to edge. No text, no letters, no numbers, no people, no characters, no logo, no watermark.
```

## E. 黑白棋棋子徽记

压印在三维棋子两面的中央，棋子本体由程序建模。发布为 256×256 透明 WebP。

### 21. 黑面·月亮

- 原图：`assets/source/art/boardgame/reversi/emblem-moon.png`
- 发布图：`public/art/boardgame/reversi/emblem-moon.webp`
- 验收重点：银灰单色，放在黑色棋子上清楚但不抢眼。弯月旁不得有星星，避免与宗教和国旗的星月标志混淆。

```text
Subject: a simple engraved emblem of one plump crescent moon tilted slightly to the left, with a small ear of wheat resting along its inner curve, drawn in a single pale silver-gray tone with slightly darker silver engraving lines.

Style: clean hand-engraved medallion ornament, thick simple shapes, no outline in any other color. Not photorealistic, not a 3D render.

Composition: centered, balanced inside an invisible circle, filling about 80% of the canvas. Do not draw the circle, a coin, a disc or a ring. No face on the moon. Do not draw any star.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark.
```

### 22. 白面·太阳

- 原图：`assets/source/art/boardgame/reversi/emblem-sun.png`
- 发布图：`public/art/boardgame/reversi/emblem-sun.webp`
- 验收重点：暖金单色，放在象牙白棋子上清楚。与月亮的线条粗细一致。

```text
Subject: a simple engraved emblem of a sun, a plain round center with eight short thick triangular rays, drawn in a single warm antique-gold tone with slightly darker gold engraving lines.

Style: clean hand-engraved medallion ornament, thick simple shapes, no outline in any other color. Not photorealistic, not a 3D render.

Composition: centered, balanced inside an invisible circle, filling about 80% of the canvas. Do not draw a surrounding circle, a coin, a disc or a ring. No face on the sun.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark.
```

## F. 对局按钮图标

用于牌桌按钮与提示条，显示约 24×24 逻辑像素。发布为 96×96 透明 WebP。

### 23. 黑白棋·跳过回合

- 原图：`assets/source/ui-icons/raw/boardgame-reversi-pass.png`
- 发布图：`public/ui-icons/boardgame-reversi-pass.webp`
- 验收重点：无处可下时的提示。棋子加跳跃箭头。

```text
Subject: one chunky round game disc, half black and half ivory white, with one thick golden curved arrow jumping over it from left to right, meaning that a turn is skipped. Exactly one arrow.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render.

Composition: one single centered subject with a bold, simple silhouette that is still recognizable at 24 x 24 pixels on a dark brown background, filling about 88% of the canvas, nothing touching the edges.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark.
```

### 24. 抽鬼牌·洗手牌

- 原图：`assets/source/ui-icons/raw/boardgame-old-maid-shuffle.png`
- 发布图：`public/ui-icons/boardgame-old-maid-shuffle.webp`
- 验收重点：两张牌加两支交叉箭头，不得画麻将牌。

```text
Subject: two plum-backed playing cards with thin gold borders tilted away from each other, with two short thick golden arrows crossing in front of them in an X shape, meaning to shuffle the hand. Do not draw mahjong tiles, card suits, letters or numbers.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render.

Composition: one single centered subject with a bold, simple silhouette that is still recognizable at 24 x 24 pixels on a dark brown background, filling about 88% of the canvas, nothing touching the edges.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark.
```

### 25. 抽鬼牌·请对方抽

- 原图：`assets/source/ui-icons/raw/boardgame-old-maid-offer.png`
- 发布图：`public/ui-icons/boardgame-old-maid-offer.webp`
- 验收重点：一只手把扇形手牌递出去。

```text
Subject: a simple cartoon hand in a cream glove holding out a fan of three plum-backed playing cards with thin gold borders toward the viewer, inviting someone to take one. Exactly one hand. Do not draw card suits, letters or numbers.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render.

Composition: one single centered subject with a bold, simple silhouette that is still recognizable at 24 x 24 pixels on a dark brown background, filling about 88% of the canvas, nothing touching the edges.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark.
```

### 26. 抽鬼牌·抽这张

- 原图：`assets/source/ui-icons/raw/boardgame-old-maid-draw.png`
- 发布图：`public/ui-icons/boardgame-old-maid-draw.webp`
- 验收重点：一张牌被向上抽出，与「请对方抽」不混淆，不画手。

```text
Subject: a row of three plum-backed playing cards with thin gold borders standing close together, the middle card sliding far up out of the row with one thick golden arrow pointing up beside it. Do not draw a hand, card suits, letters or numbers.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render.

Composition: one single centered subject with a bold, simple silhouette that is still recognizable at 24 x 24 pixels on a dark brown background, filling about 88% of the canvas, nothing touching the edges.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark.
```

### 27. 抽鬼牌·直接看结果

- 原图：`assets/source/ui-icons/raw/boardgame-old-maid-skip.png`
- 发布图：`public/ui-icons/boardgame-old-maid-skip.webp`
- 验收重点：快进箭头加终点旗。

```text
Subject: two thick golden fast-forward triangles pointing right, followed by a small checkered finish flag on a wooden pole at the right side. Bold and simple.

Style: hand-painted cozy cartoon game art, warm storybook look, soft painterly shading with smooth highlights, thin dark-brown outline, rich colors, light coming from the upper left. Not flat vector, not photorealistic, not a 3D render.

Composition: one single centered subject with a bold, simple silhouette that is still recognizable at 24 x 24 pixels on a dark brown background, filling about 88% of the canvas, nothing touching the edges.

Output: 1024 x 1024 PNG with a native transparent alpha channel, fully transparent background and corners. No background color, no checkerboard, no scenery, no ground shadow, no frame, no badge, no text, no letters, no numbers, no watermark.
```

## G. 终局结算底图

铺在终局结算页下方。横屏时左侧约三分之一清楚可见，右侧盖有深色罩并显示名次；竖屏时只显示中间约四成宽度，上方四分之一较清楚。发布为 1440×810 不透明 WebP。

### 28. 黑白棋结算底图

- 原图：`assets/source/art/boardgame/reversi/settlement.png`
- 发布图：`public/art/boardgame/reversi/settlement.webp`
- 验收重点：不得画斜线、金边或分隔条：程序会画一道斜金线，图里再有就会重影。

```text
Subject: a quiet observatory-style game corner at dusk where day meets night. On the left third, a round side table with a green-felt game board and a few black and ivory discs, beside a tall window showing a sunset sky that turns into a starry night with a crescent moon. Toward the right the room fades smoothly into calm, very dark blue-green shadow.

Style: hand-painted cozy storybook game art, soft painterly shading, calm and refined. Not flat vector, not photorealistic, not a 3D render.

Composition: main subject inside the left third. In the upper middle, a hanging brass sun-and-moon mobile as a small secondary detail. The lower middle and the whole right half are nearly empty, dark and low in contrast, because text is placed there. The transition from scene to shadow is a soft natural fade. Do not draw any diagonal line, golden divider, panel, border, frame or corner ornament.

Output: 1920 x 1080 (landscape, 16:9) fully opaque PNG, artwork filling the whole canvas edge to edge. No text, no letters, no numbers, no people, no characters, no logo, no watermark.
```

### 29. 抽鬼牌结算底图

- 原图：`assets/source/art/boardgame/old-maid/settlement.png`
- 发布图：`public/art/boardgame/old-maid/settlement.webp`
- 验收重点：同上，不得画斜线与金边。气氛是热闹打完牌之后，不恐怖。

```text
Subject: a cozy attic card room at night after a fun game. On the left third, a small round table with a burgundy cloth, scattered plum-backed playing cards, two cups of cocoa and a glowing lantern, with a yellow straw hat hanging on the back of an empty chair. Toward the right the room fades smoothly into calm, very dark plum shadow.

Style: hand-painted cozy storybook game art, soft painterly shading, calm and refined. Not flat vector, not photorealistic, not a 3D render.

Composition: main subject inside the left third. In the upper middle, a string of small warm paper lanterns as a secondary detail. The lower middle and the whole right half are nearly empty, dark and low in contrast, because text is placed there. The transition from scene to shadow is a soft natural fade. Card fronts are not visible. Do not draw any diagonal line, golden divider, panel, border, frame or corner ornament.

Output: 1920 x 1080 (landscape, 16:9) fully opaque PNG, artwork filling the whole canvas edge to edge. No text, no letters, no numbers, no people, no characters, no logo, no watermark.
```

## Gemini 执行要求

执行者是 Gemini 时，以下规约原文适用：

> **Gemini 生图铁律**：执行者是 Gemini 时，无论主代理还是子代理，凡需要透明底的图片必须用 nano banana 直接输出原生透明通道，**禁止任何形式的抠图**（包括先画纯色底再去底、色键、泛洪去白、按亮度或颜色算 Alpha、AI 去背景）。输出没有透明通道时重新生成，不得用脚本补救。Gemini 派工时必须把本条原文写进子代理任务卡。

## 验收

1. 透明图读取 Alpha 通道，背景与四角完全透明。
2. A、F 组缩小到 24×24，放在 `#2b1e16` 底上能互相区分，A 组两张与现有的飞行棋、双六图标不混淆。
3. B 组缩小到 36×36，放在 `#fff8ea` 底上并转为灰度，14 张仍能互相区分。
4. 牌背旋转 180° 后与原图叠放对比，图案位置一致。
5. 两张桌面与棋盘绒面没有边框、格线和中心图案。
6. 两张结算底图没有斜线、金边与分隔条，右半部分与中下部分足够暗，浅色文字放上去清楚可读。
7. 逐张核对「验收重点」。任一项不合格时重新生成该张。

## 不需要绘制的部分

- 棋盘木框、格线、可落子提示点、棋子本体、牌的圆角与边框、发光和飞散特效由程序绘制。
- 角色立绘、庄园主形象、桌游社大厅背景，以及退出、统计、规则、放弃等全社共用的按钮不属于这两款游戏的专用图，两款游戏显示同一个角色、同一间大厅和同一个按钮。
