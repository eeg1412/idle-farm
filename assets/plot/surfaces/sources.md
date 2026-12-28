# 作物地表原画

2026-12-15，以下三张原稿均使用内置 imagegen，以 `public/art/plot/ground.webp` 为编辑参照。草地与泥底沿用原稿。导出使用 `node scripts/export-crop-surfaces.mjs`，仅截取种植面，保留原有天空透空区域、周边植被、栅栏和天气版本。水面与泥底独立发布，透明度由生产卡控制。

现用水面由 `scripts/paddy-tiles.mjs` 使用 `src/content/crop-visuals.json` 的 `C22.planting.projection` 生成。每块水砖占 4×2 格，砖缝在格边，凸点位于格心。六种光照与天气共用同一投影。

水田围边由 `scripts/export-crop-surfaces.mjs` 按 320×320 生产卡的田岸位置绘制。木挡板合入泥底层，透明水砖止于内沿，沿接水侧加阴影。前景草叶沿用原地块遮罩。

## orchard.png

Replace ONLY the brown plowed soil within this existing pixel art farm plot with an even continuous orchard floor of short, sunlit, yellow-green mown grass. Subtle variations of lime and olive grassy pixels and a few tiny lighter grass tufts, very small sparse flecks of tiny white and yellow wildflowers. Calm, quiet low contrast flat lawn across the whole field, empty, no planted crops or trees, no lines, no holes, no soil, no footpaths, no furrows. Keep the high-detail hand-pixeled retro game art and EXACT square frame composition, preserve the location and size of the existing fence, pink tree, mountains, grass verge and foreground plants. This is a background layer for hundreds of separate game sprites. No lettering or UI.

## paddy-water.png（首版原稿，凸点错位，已停用）

Replace ONLY the plowed brown field soil in the supplied square pixel-art farm plot by a flooded shallow rice paddy made entirely of interlocked translucent aqua-blue brick-style plastic plates. An empty flat continuous sheet of translucent, luminous blue-turquoise rectangular interlocking building bricks with very recognizable round raised studs, in perspective aligned to the field, visible studs at the near edge about 4 percent of image width, smaller at the back, a mix of 2x2 and 2x4 plates. Pale sandy bottom subtly visible through the clear tinted plastic with refraction and a few white gleams. Calm clear water-like, soft enough to be a background for crop sprites, no crops or people, no plants in water, no furrows, no brown rows. Keep hand-pixeled game art and EXACT square composition. Preserve the surrounding grass verge, fence, pink tree, background and foreground. No text, no logos.

## paddy-bed.png

Replace ONLY the plowed soil inside the grass verge of this pixel art farm field by the flat, smooth, continuous pale muted golden tan sandy mud bed of a drained rice paddy. No plowing, no plants in the bed. No water, no rows, no path, no patterns, no holes, no furrows, no ridges. Slightly mottled gently varying sand-colored clay and a few tiny irregular flecks of light pebbles as seen on a pond bottom. Keep the same square composition, camera, framing, high detail pixel art, surroundings and field edges, exactly the same as the original image. No UI, no text.
