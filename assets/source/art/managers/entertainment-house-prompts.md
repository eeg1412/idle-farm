# 娱乐与房屋管理页横幅背景提示词

共 12 张，两页各 6 张。先生成白天图，确认后再以它为底生成同页的 5 张变体。

1. 每张图复制对应的整段英文提示词，并按编号附上参考图。
2. 尺寸为 3:1 横幅，2304×768，不得小于 960×320。背景不透明，PNG 格式。
3. 按「原图保存为」的路径和文件名保存。
4. 运行 `node scripts/export-entertainment-house-art.mjs --backgrounds`，导出 960×320 的 WebP。缺少的原图会列出，已有的照常导出。比例不是 3:1 时居中裁切并提示。

游戏里立绘占左侧约 40%，对白气泡占中间偏上，右下是按钮。手机只显示画面中间约 75% 的宽度，宽屏只显示中间约 75% 的高度。

## 娱乐页（罗莎·卢西）

### entertainment 白天

白天原图：星空主题的游戏大厅，左侧浅色留给立绘，右侧是拱窗和摆着麻将、棋盘、骰子的游戏桌。

- 原图保存为：`assets/source/art/managers/backgrounds/entertainment.png`
- 导出成品：`public/art/managers/backgrounds/entertainment.webp`
- 参考图 1（画风、横幅构图）：`assets/source/art/managers/commerce/background-day.png`
- 参考图 2（画风、左侧留空）：`assets/source/art/managers/backgrounds/construction.png`
- 参考图 3（建筑配色与装饰）：`assets/plot/reviews/town-buildings/entertainment-front-left.png`

```text
Create an original game background. ONE extra wide panoramic horizontal 3:1 banner, 2304x768 pixels, full bleed to all four edges, fully opaque. Reference images 1 and 2 define ONLY the pixel art style, level of detail and banner framing; do not copy their rooms. Reference image 3 shows the outside of the building and defines ONLY colors and decorative motifs; do not copy its toy-brick look. Fine artisanal pixel art for a cozy countryside farming sim, like an exquisitely detailed 32-bit Japanese adventure game backdrop: crisp stepped pixel edges, deliberate color clusters, dark brown outlines, dappled lighting, clear depth. Interior of a star-themed game hall in a sunny farm harbor town at noon, seen straight on at eye level across the room. The hall belongs to the entertainment building in reference image 3: use its colors, indigo-violet walls, rose-red curtains and doors, warm gold trim with small round marquee bulbs, cream-white pillars and window frames, together with small dark teal and gold accents. LAYOUT FOR GAME OVERLAYS: a character portrait will later cover the left 40% of the picture and a speech panel will cover the upper middle, but do not draw them. Phones show only the middle 75% of the width and very wide windows show only the middle 75% of the height, so keep every important object inside x 13%-87% and y 13%-87%. LEFT 0%-40%: a calm, softly lit wall of pale lavender and cream panels with thin gold trim, light in tone and low in contrast, because the characters have dark wine-red and black hair and dark teal clothes; only at the far left edge, a tall walnut shelf with colorful plain game boxes and one small potted plant. MIDDLE 40%-62%: a quiet indigo-violet wall holding a small rounded stage arch with gold trim, tiny bulbs and one gold star on top, its rose-red curtains half drawn in front of a plain deep blue backdrop with a few painted gold stars. RIGHT 62%-100%: a generous arched multi-pane window with cream frames and tied-back rose-red curtains, overlooking turquoise sea, small sailboats, red-roofed harbor houses and green hills under a blue sky. FOREGROUND from x 45% to 87%, y 58%-87%: one long walnut game table with a deep green felt top, carrying from left to right a short row of ivory mahjong tiles with green backs that show only simple round dots or bamboo sticks, a wooden winding-path board game with green, gold and sky-blue person-shaped pawns, one large cream die with rose-red pips and one smaller rose-red die with white pips, and a small brass orrery with a golden sun and blue planets. CEILING: a dark indigo vault painted with small gold four-point stars, two hanging star-shaped glass lanterns, unlit. FLOOR: polished honey-brown wood with a rose-red runner and two short gold posts joined by a velvet rope near the right edge. Bright cheerful noon sunlight falls from the window across the table and floor in soft window-shaped patches; warm, playful and elegant. No people, no animals, no text, no letters, no numbers, no Chinese characters, no logos, no real brands, no interface, no speech bubbles, no border, no watermark, no collage. Not a 3D render, not toy bricks, no brick studs, no vector art, no blur.
```

### entertainment dawn

清晨：粉紫天空、薄雾、低斜晨光。

- 原图保存为：`assets/source/art/scene-variants/managers/backgrounds/entertainment-dawn.png`
- 导出成品：`public/art/scene-variants/managers/backgrounds/entertainment-dawn.webp`
- 参考图 1（底图，逐像素保持构图）：`assets/source/art/managers/backgrounds/entertainment.png`
- 参考图 2（只参考光线）：`assets/source/art/scene-variants/managers/backgrounds/commerce-dawn.png`

```text
Edit reference image 1, a finished pixel art game background. Repaint ONLY its lighting and weather. Reference image 2 shows ONLY the target light and mood; copy no object from it. Output ONE horizontal 3:1 banner with exactly the same pixel dimensions and framing as image 1, full bleed, fully opaque. EARLY DAWN, clear weather. Soft pale lilac and peach-pink sky and thin pale blue mist outside the window. Very low pink light enters through the window, the room has cool lavender shadows with a few peach highlights. All lamps are off: the two star lanterns and the small bulbs around the stage arch. A quiet, luminous pastel morning. The composition must match image 1 pixel for pixel: same camera, same crop, and every object keeps its exact position, size, shape and outline. Keep unchanged: the left shelf with plain game boxes and the potted plant, the pale lavender and cream wall panels, the stage arch with its star, bulbs and curtains, the arched multi-pane window with its curtains, the sailboats, harbor houses and hills outside, the long game table, the mahjong tiles, the path board and its pawns, both dice, the brass orrery, the painted ceiling stars, the two star lanterns, the runner and the rope posts. Add nothing and remove nothing. The room stays dry; weather appears only outside the window. Express the change through local highlights, shadows, lamp glow and a repainted sky and water, with crisp pixel clusters in the same fine 32-bit adventure game pixel art style; no flat color filter, no soft focus. No people, no animals, no text, no letters, no numbers, no Chinese characters, no logos, no real brands, no interface, no speech bubbles, no border, no watermark, no collage. Not a 3D render, not toy bricks, no brick studs, no vector art, no blur.
```

### entertainment sunset

日落：橙红低阳、长影。

- 原图保存为：`assets/source/art/scene-variants/managers/backgrounds/entertainment-sunset.png`
- 导出成品：`public/art/scene-variants/managers/backgrounds/entertainment-sunset.webp`
- 参考图 1（底图，逐像素保持构图）：`assets/source/art/managers/backgrounds/entertainment.png`
- 参考图 2（只参考光线）：`assets/source/art/scene-variants/managers/backgrounds/commerce-sunset.png`

```text
Edit reference image 1, a finished pixel art game background. Repaint ONLY its lighting and weather. Reference image 2 shows ONLY the target light and mood; copy no object from it. Output ONE horizontal 3:1 banner with exactly the same pixel dimensions and framing as image 1, full bleed, fully opaque. GOLDEN SUNSET, clear weather. A low orange sun just above the horizon, coral and vermilion clouds and glittering amber water outside the window. Long golden light streams through the window over the game table and the stage arch, with long burgundy shadows across the floor. All lamps are off: the two star lanterns and the small bulbs around the stage arch. The composition must match image 1 pixel for pixel: same camera, same crop, and every object keeps its exact position, size, shape and outline. Keep unchanged: the left shelf with plain game boxes and the potted plant, the pale lavender and cream wall panels, the stage arch with its star, bulbs and curtains, the arched multi-pane window with its curtains, the sailboats, harbor houses and hills outside, the long game table, the mahjong tiles, the path board and its pawns, both dice, the brass orrery, the painted ceiling stars, the two star lanterns, the runner and the rope posts. Add nothing and remove nothing. The room stays dry; weather appears only outside the window. Express the change through local highlights, shadows, lamp glow and a repainted sky and water, with crisp pixel clusters in the same fine 32-bit adventure game pixel art style; no flat color filter, no soft focus. No people, no animals, no text, no letters, no numbers, no Chinese characters, no logos, no real brands, no interface, no speech bubbles, no border, no watermark, no collage. Not a 3D render, not toy bricks, no brick studs, no vector art, no blur.
```

### entertainment night

晴夜：星空、新月、室内灯亮。

- 原图保存为：`assets/source/art/scene-variants/managers/backgrounds/entertainment-night.png`
- 导出成品：`public/art/scene-variants/managers/backgrounds/entertainment-night.webp`
- 参考图 1（底图，逐像素保持构图）：`assets/source/art/managers/backgrounds/entertainment.png`
- 参考图 2（只参考光线）：`assets/source/art/scene-variants/managers/backgrounds/commerce-night.png`

```text
Edit reference image 1, a finished pixel art game background. Repaint ONLY its lighting and weather. Reference image 2 shows ONLY the target light and mood; copy no object from it. Output ONE horizontal 3:1 banner with exactly the same pixel dimensions and framing as image 1, full bleed, fully opaque. CLEAR STARRY NIGHT. Midnight navy sky with stars and a white crescent moon, dark blue water and small amber-lit windows in the houses outside. Pale blue moonlight falls into the room. Now switched on: the two star lanterns and the small bulbs around the stage arch, casting warm golden light on the game table, the stage arch and the painted gold stars on the ceiling. Every object stays readable and the left 40% stays lighter than the characters' dark hair. Everything outside is dry. The composition must match image 1 pixel for pixel: same camera, same crop, and every object keeps its exact position, size, shape and outline. Keep unchanged: the left shelf with plain game boxes and the potted plant, the pale lavender and cream wall panels, the stage arch with its star, bulbs and curtains, the arched multi-pane window with its curtains, the sailboats, harbor houses and hills outside, the long game table, the mahjong tiles, the path board and its pawns, both dice, the brass orrery, the painted ceiling stars, the two star lanterns, the runner and the rope posts. Add nothing and remove nothing. The room stays dry; weather appears only outside the window. Express the change through local highlights, shadows, lamp glow and a repainted sky and water, with crisp pixel clusters in the same fine 32-bit adventure game pixel art style; no flat color filter, no soft focus. No people, no animals, no text, no letters, no numbers, no Chinese characters, no logos, no real brands, no interface, no speech bubbles, no border, no watermark, no collage. Not a 3D render, not toy bricks, no brick studs, no vector art, no blur.
```

### entertainment rain-day

雨天：灰云、窗外雨丝、室内灯亮。

- 原图保存为：`assets/source/art/scene-variants/managers/backgrounds/entertainment-rain-day.png`
- 导出成品：`public/art/scene-variants/managers/backgrounds/entertainment-rain-day.webp`
- 参考图 1（底图，逐像素保持构图）：`assets/source/art/managers/backgrounds/entertainment.png`
- 参考图 2（只参考光线）：`assets/source/art/scene-variants/managers/backgrounds/commerce-rain-day.png`

```text
Edit reference image 1, a finished pixel art game background. Repaint ONLY its lighting and weather. Reference image 2 shows ONLY the target light and mood; copy no object from it. Output ONE horizontal 3:1 banner with exactly the same pixel dimensions and framing as image 1, full bleed, fully opaque. OVERCAST RAINY DAY. Silver-gray rain clouds, mist over the hills, muted blue-gray water and wet roofs, clearly visible fine slanting rain outside and small water drops on the window panes. No sun, diffuse cool daylight, no sharp shadows. Now switched on: the two star lanterns and the small bulbs around the stage arch, giving a gentle warm glow on the game table, the stage arch and the painted gold stars on the ceiling. The composition must match image 1 pixel for pixel: same camera, same crop, and every object keeps its exact position, size, shape and outline. Keep unchanged: the left shelf with plain game boxes and the potted plant, the pale lavender and cream wall panels, the stage arch with its star, bulbs and curtains, the arched multi-pane window with its curtains, the sailboats, harbor houses and hills outside, the long game table, the mahjong tiles, the path board and its pawns, both dice, the brass orrery, the painted ceiling stars, the two star lanterns, the runner and the rope posts. Add nothing and remove nothing. The room stays dry; weather appears only outside the window. Express the change through local highlights, shadows, lamp glow and a repainted sky and water, with crisp pixel clusters in the same fine 32-bit adventure game pixel art style; no flat color filter, no soft focus. No people, no animals, no text, no letters, no numbers, no Chinese characters, no logos, no real brands, no interface, no speech bubbles, no border, no watermark, no collage. Not a 3D render, not toy bricks, no brick studs, no vector art, no blur.
```

### entertainment rain-night

雨夜：无月无星、窗外斜雨、室内灯亮。

- 原图保存为：`assets/source/art/scene-variants/managers/backgrounds/entertainment-rain-night.png`
- 导出成品：`public/art/scene-variants/managers/backgrounds/entertainment-rain-night.webp`
- 参考图 1（底图，逐像素保持构图）：`assets/source/art/managers/backgrounds/entertainment.png`
- 参考图 2（只参考光线）：`assets/source/art/scene-variants/managers/backgrounds/commerce-rain-night.png`

```text
Edit reference image 1, a finished pixel art game background. Repaint ONLY its lighting and weather. Reference image 2 shows ONLY the target light and mood; copy no object from it. Output ONE horizontal 3:1 banner with exactly the same pixel dimensions and framing as image 1, full bleed, fully opaque. RAINY NIGHT. Dark blue-black clouds with no moon and no stars, amber-lit house windows reflected on wet ground and dark water, distinct slanting rain outside and drops trailing down the window panes. Soft blue reflections in the room. Now switched on: the two star lanterns and the small bulbs around the stage arch, casting warm golden light on the game table, the stage arch and the painted gold stars on the ceiling. Every object stays readable and the left 40% stays lighter than the characters' dark hair. The composition must match image 1 pixel for pixel: same camera, same crop, and every object keeps its exact position, size, shape and outline. Keep unchanged: the left shelf with plain game boxes and the potted plant, the pale lavender and cream wall panels, the stage arch with its star, bulbs and curtains, the arched multi-pane window with its curtains, the sailboats, harbor houses and hills outside, the long game table, the mahjong tiles, the path board and its pawns, both dice, the brass orrery, the painted ceiling stars, the two star lanterns, the runner and the rope posts. Add nothing and remove nothing. The room stays dry; weather appears only outside the window. Express the change through local highlights, shadows, lamp glow and a repainted sky and water, with crisp pixel clusters in the same fine 32-bit adventure game pixel art style; no flat color filter, no soft focus. No people, no animals, no text, no letters, no numbers, no Chinese characters, no logos, no real brands, no interface, no speech bubbles, no border, no watermark, no collage. Not a 3D render, not toy bricks, no brick studs, no vector art, no blur.
```

## 房屋页（琪珂·诺恩）

### house 白天

白天原图：房屋接待厅，左侧浅色留给立绘，中间是钥匙墙，右侧是窗景和摆着房屋模型、户型图的接待台。

- 原图保存为：`assets/source/art/managers/backgrounds/house.png`
- 导出成品：`public/art/managers/backgrounds/house.webp`
- 参考图 1（画风、横幅构图）：`assets/source/art/managers/commerce/background-day.png`
- 参考图 2（画风、左侧留空）：`assets/source/art/managers/backgrounds/construction.png`
- 参考图 3（建筑配色与装饰）：`assets/plot/reviews/town-buildings/house-front-left.png`

```text
Create an original game background. ONE extra wide panoramic horizontal 3:1 banner, 2304x768 pixels, full bleed to all four edges, fully opaque. Reference images 1 and 2 define ONLY the pixel art style, level of detail and banner framing; do not copy their rooms. Reference image 3 shows the outside of the building and defines ONLY colors and decorative motifs; do not copy its toy-brick look. Fine artisanal pixel art for a cozy countryside farming sim, like an exquisitely detailed 32-bit Japanese adventure game backdrop: crisp stepped pixel edges, deliberate color clusters, dark brown outlines, dappled lighting, clear depth. Interior of a bright housing reception hall in a sunny farm harbor town at noon, seen straight on at eye level across the room. The hall belongs to the housing building in reference image 3: use its colors, powder-blue walls, clean white pillars, wainscot and window frames, terracotta-red accents, mustard-yellow and gold details, together with small navy and burgundy accents and warm oak furniture. LAYOUT FOR GAME OVERLAYS: a character portrait will later cover the left 40% of the picture and a speech panel will cover the upper middle, but do not draw them. Phones show only the middle 75% of the width and very wide windows show only the middle 75% of the height, so keep every important object inside x 13%-87% and y 13%-87%. LEFT 0%-40%: a calm, softly lit powder-blue and cream wall with white wainscot, light in tone and low in contrast, because the characters have dark raspberry-red and dark indigo hair and burgundy or navy clothes; only at the far left edge, a white wooden rack of small mailbox doors in red, green, blue and yellow without any markings, and one leafy potted plant. MIDDLE 40%-62%: the key wall, a navy board in a gold frame with neat rows of small hooks holding many brass house keys, each with a plain blank colored tag, and one large golden ornamental key mounted above it. RIGHT 62%-100%: a wide white multi-pane window with a flower box, overlooking a village lane of cream cottages with terracotta-red gabled roofs and small gardens, turquoise sea and green hills under a blue sky. FOREGROUND from x 45% to 87%, y 58%-87%: one long white and oak reception counter carrying from left to right four charming miniature house models in a row, a tiny one-room cabin, a family villa, a larger villa with a balcony and a small palace with towers, then an unrolled cream-colored floor plan showing only simple brown room outlines and door arcs, a ring with three brass keys lying on it, a small brass desk bell, and a brass desk lamp, unlit, at the right end. CEILING: white beams with two small black iron lanterns, unlit. FLOOR: light oak boards with a terracotta-red and yellow rug. Bright cheerful noon sunlight falls from the window across the counter and floor in soft window-shaped patches; fresh, tidy and welcoming. The room must look clearly different from the builder's studio in reference image 2: no blue blueprint, no mallet, no set square, no workbench. No people, no animals, no text, no letters, no numbers, no Chinese characters, no logos, no real brands, no interface, no speech bubbles, no border, no watermark, no collage. Not a 3D render, not toy bricks, no brick studs, no vector art, no blur.
```

### house dawn

清晨：粉紫天空、薄雾、低斜晨光。

- 原图保存为：`assets/source/art/scene-variants/managers/backgrounds/house-dawn.png`
- 导出成品：`public/art/scene-variants/managers/backgrounds/house-dawn.webp`
- 参考图 1（底图，逐像素保持构图）：`assets/source/art/managers/backgrounds/house.png`
- 参考图 2（只参考光线）：`assets/source/art/scene-variants/managers/backgrounds/commerce-dawn.png`

```text
Edit reference image 1, a finished pixel art game background. Repaint ONLY its lighting and weather. Reference image 2 shows ONLY the target light and mood; copy no object from it. Output ONE horizontal 3:1 banner with exactly the same pixel dimensions and framing as image 1, full bleed, fully opaque. EARLY DAWN, clear weather. Soft pale lilac and peach-pink sky and thin pale blue mist outside the window. Very low pink light enters through the window, the room has cool lavender shadows with a few peach highlights. All lamps are off: the two iron ceiling lanterns and the brass desk lamp. A quiet, luminous pastel morning. The composition must match image 1 pixel for pixel: same camera, same crop, and every object keeps its exact position, size, shape and outline. Keep unchanged: the left mailbox rack and the potted plant, the powder-blue wall and white wainscot, the navy key board with every key and the large golden key, the multi-pane window with its flower box, the cottages, gardens, sea and hills outside, the reception counter, the four house models, the floor plan, the key ring, the desk bell, the brass desk lamp, the ceiling beams, the two iron lanterns and the rug. Add nothing and remove nothing. The room stays dry; weather appears only outside the window. Express the change through local highlights, shadows, lamp glow and a repainted sky and water, with crisp pixel clusters in the same fine 32-bit adventure game pixel art style; no flat color filter, no soft focus. No people, no animals, no text, no letters, no numbers, no Chinese characters, no logos, no real brands, no interface, no speech bubbles, no border, no watermark, no collage. Not a 3D render, not toy bricks, no brick studs, no vector art, no blur.
```

### house sunset

日落：橙红低阳、长影。

- 原图保存为：`assets/source/art/scene-variants/managers/backgrounds/house-sunset.png`
- 导出成品：`public/art/scene-variants/managers/backgrounds/house-sunset.webp`
- 参考图 1（底图，逐像素保持构图）：`assets/source/art/managers/backgrounds/house.png`
- 参考图 2（只参考光线）：`assets/source/art/scene-variants/managers/backgrounds/commerce-sunset.png`

```text
Edit reference image 1, a finished pixel art game background. Repaint ONLY its lighting and weather. Reference image 2 shows ONLY the target light and mood; copy no object from it. Output ONE horizontal 3:1 banner with exactly the same pixel dimensions and framing as image 1, full bleed, fully opaque. GOLDEN SUNSET, clear weather. A low orange sun just above the horizon, coral and vermilion clouds and glittering amber water outside the window. Long golden light streams through the window over the reception counter and the house models, with long burgundy shadows across the floor. All lamps are off: the two iron ceiling lanterns and the brass desk lamp. The composition must match image 1 pixel for pixel: same camera, same crop, and every object keeps its exact position, size, shape and outline. Keep unchanged: the left mailbox rack and the potted plant, the powder-blue wall and white wainscot, the navy key board with every key and the large golden key, the multi-pane window with its flower box, the cottages, gardens, sea and hills outside, the reception counter, the four house models, the floor plan, the key ring, the desk bell, the brass desk lamp, the ceiling beams, the two iron lanterns and the rug. Add nothing and remove nothing. The room stays dry; weather appears only outside the window. Express the change through local highlights, shadows, lamp glow and a repainted sky and water, with crisp pixel clusters in the same fine 32-bit adventure game pixel art style; no flat color filter, no soft focus. No people, no animals, no text, no letters, no numbers, no Chinese characters, no logos, no real brands, no interface, no speech bubbles, no border, no watermark, no collage. Not a 3D render, not toy bricks, no brick studs, no vector art, no blur.
```

### house night

晴夜：星空、新月、室内灯亮。

- 原图保存为：`assets/source/art/scene-variants/managers/backgrounds/house-night.png`
- 导出成品：`public/art/scene-variants/managers/backgrounds/house-night.webp`
- 参考图 1（底图，逐像素保持构图）：`assets/source/art/managers/backgrounds/house.png`
- 参考图 2（只参考光线）：`assets/source/art/scene-variants/managers/backgrounds/commerce-night.png`

```text
Edit reference image 1, a finished pixel art game background. Repaint ONLY its lighting and weather. Reference image 2 shows ONLY the target light and mood; copy no object from it. Output ONE horizontal 3:1 banner with exactly the same pixel dimensions and framing as image 1, full bleed, fully opaque. CLEAR STARRY NIGHT. Midnight navy sky with stars and a white crescent moon, dark blue water and small amber-lit windows in the houses outside. Pale blue moonlight falls into the room. Now switched on: the two iron ceiling lanterns and the brass desk lamp, casting warm golden light on the reception counter, the house models and the brass keys on the wall. Every object stays readable and the left 40% stays lighter than the characters' dark hair. Everything outside is dry. The composition must match image 1 pixel for pixel: same camera, same crop, and every object keeps its exact position, size, shape and outline. Keep unchanged: the left mailbox rack and the potted plant, the powder-blue wall and white wainscot, the navy key board with every key and the large golden key, the multi-pane window with its flower box, the cottages, gardens, sea and hills outside, the reception counter, the four house models, the floor plan, the key ring, the desk bell, the brass desk lamp, the ceiling beams, the two iron lanterns and the rug. Add nothing and remove nothing. The room stays dry; weather appears only outside the window. Express the change through local highlights, shadows, lamp glow and a repainted sky and water, with crisp pixel clusters in the same fine 32-bit adventure game pixel art style; no flat color filter, no soft focus. No people, no animals, no text, no letters, no numbers, no Chinese characters, no logos, no real brands, no interface, no speech bubbles, no border, no watermark, no collage. Not a 3D render, not toy bricks, no brick studs, no vector art, no blur.
```

### house rain-day

雨天：灰云、窗外雨丝、室内灯亮。

- 原图保存为：`assets/source/art/scene-variants/managers/backgrounds/house-rain-day.png`
- 导出成品：`public/art/scene-variants/managers/backgrounds/house-rain-day.webp`
- 参考图 1（底图，逐像素保持构图）：`assets/source/art/managers/backgrounds/house.png`
- 参考图 2（只参考光线）：`assets/source/art/scene-variants/managers/backgrounds/commerce-rain-day.png`

```text
Edit reference image 1, a finished pixel art game background. Repaint ONLY its lighting and weather. Reference image 2 shows ONLY the target light and mood; copy no object from it. Output ONE horizontal 3:1 banner with exactly the same pixel dimensions and framing as image 1, full bleed, fully opaque. OVERCAST RAINY DAY. Silver-gray rain clouds, mist over the hills, muted blue-gray water and wet roofs, clearly visible fine slanting rain outside and small water drops on the window panes. No sun, diffuse cool daylight, no sharp shadows. Now switched on: the two iron ceiling lanterns and the brass desk lamp, giving a gentle warm glow on the reception counter, the house models and the brass keys on the wall. The composition must match image 1 pixel for pixel: same camera, same crop, and every object keeps its exact position, size, shape and outline. Keep unchanged: the left mailbox rack and the potted plant, the powder-blue wall and white wainscot, the navy key board with every key and the large golden key, the multi-pane window with its flower box, the cottages, gardens, sea and hills outside, the reception counter, the four house models, the floor plan, the key ring, the desk bell, the brass desk lamp, the ceiling beams, the two iron lanterns and the rug. Add nothing and remove nothing. The room stays dry; weather appears only outside the window. Express the change through local highlights, shadows, lamp glow and a repainted sky and water, with crisp pixel clusters in the same fine 32-bit adventure game pixel art style; no flat color filter, no soft focus. No people, no animals, no text, no letters, no numbers, no Chinese characters, no logos, no real brands, no interface, no speech bubbles, no border, no watermark, no collage. Not a 3D render, not toy bricks, no brick studs, no vector art, no blur.
```

### house rain-night

雨夜：无月无星、窗外斜雨、室内灯亮。

- 原图保存为：`assets/source/art/scene-variants/managers/backgrounds/house-rain-night.png`
- 导出成品：`public/art/scene-variants/managers/backgrounds/house-rain-night.webp`
- 参考图 1（底图，逐像素保持构图）：`assets/source/art/managers/backgrounds/house.png`
- 参考图 2（只参考光线）：`assets/source/art/scene-variants/managers/backgrounds/commerce-rain-night.png`

```text
Edit reference image 1, a finished pixel art game background. Repaint ONLY its lighting and weather. Reference image 2 shows ONLY the target light and mood; copy no object from it. Output ONE horizontal 3:1 banner with exactly the same pixel dimensions and framing as image 1, full bleed, fully opaque. RAINY NIGHT. Dark blue-black clouds with no moon and no stars, amber-lit house windows reflected on wet ground and dark water, distinct slanting rain outside and drops trailing down the window panes. Soft blue reflections in the room. Now switched on: the two iron ceiling lanterns and the brass desk lamp, casting warm golden light on the reception counter, the house models and the brass keys on the wall. Every object stays readable and the left 40% stays lighter than the characters' dark hair. The composition must match image 1 pixel for pixel: same camera, same crop, and every object keeps its exact position, size, shape and outline. Keep unchanged: the left mailbox rack and the potted plant, the powder-blue wall and white wainscot, the navy key board with every key and the large golden key, the multi-pane window with its flower box, the cottages, gardens, sea and hills outside, the reception counter, the four house models, the floor plan, the key ring, the desk bell, the brass desk lamp, the ceiling beams, the two iron lanterns and the rug. Add nothing and remove nothing. The room stays dry; weather appears only outside the window. Express the change through local highlights, shadows, lamp glow and a repainted sky and water, with crisp pixel clusters in the same fine 32-bit adventure game pixel art style; no flat color filter, no soft focus. No people, no animals, no text, no letters, no numbers, no Chinese characters, no logos, no real brands, no interface, no speech bubbles, no border, no watermark, no collage. Not a 3D render, not toy bricks, no brick studs, no vector art, no blur.
```
