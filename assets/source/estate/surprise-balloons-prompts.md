# 庄园拾遗气球原画

内置 ImageGen 生成统一透明 PNG。左上为暖红，右上为晴蓝，左下为暖黄，右下留白。原图保存于 [raw/surprise-balloons.png](raw/surprise-balloons.png)，生成记录 ID 为 `01a263e5-58de-7801-b8c2-7da3f4e05f45`。

## 生成提示词

> Generate one genuinely transparent PNG 2x2 grid source sheet for Idle Manor, a cozy warm pixel-art estate management game. Three isolated, sharply pixelated low-resolution 2:3 sprites, centered exactly at the center of each square quadrant and fully clear of edges: top-left warm red hot-air balloon; top-right clear sky blue hot-air balloon; bottom-left golden yellow hot-air balloon; bottom-right entirely transparent blank. All three are exact duplicates in pixel silhouette, scale, highlights, orientation and lower parts, with only the hue of the round balloon changed. Each sprite has a rounded fully inflated simple toy balloon with a tiny specular pixel cluster, tied knot, a thin straight visible hemp cord, and one small square warm wood chest with dark plank seams, brass trims and a distinct copper latch hanging directly below. Front three-quarter chest angle, readable at 32x48. Pixel-perfect hard staircase edges, chunky evenly sized pixels, hand-placed clusters, compact 4–6 colors per element, warm mellow farming game look. Transparent background everywhere outside the sprites, absolutely no grid lines, labels, outlines around the cells, baked shadows, glow, gradients, AA, backdrop, or props. Each object should occupy at most 68% of its cell height and 50% of width, minimum 12% transparent inter-cell margin. All sprites vertical.

## 导出

在仓库根目录运行 `node scripts/export-estate-surprise-balloons.mjs`。原图保留生成器输出，右下空格有 337 个 Alpha 为 1 的噪点。导出时将红格 Alpha 低于 16 的像素设为透明，并以红格的 234 × 433 主体作为三种成品的共同原画。

蓝格与金格提供四组布面色阶采样。发布蓝色与金色时，按四组色阶调整共同原画的气球和扎口 RGB，保留浅色高光。调整范围截至源图第 328 行之前（从 0 开始计数）。三色共用同一 Alpha 蒙版，麻绳和木匣复用同一组源像素。

三色统一采用最近邻等比缩放，主体高 115 像素，置于 96 × 144 的透明画布中央。输出位于 `public/art/estate/surprise-balloon-{red,blue,gold}.webp`，WebP 质量 70，Alpha 质量 100。有损编码可造成不同配色导出后的局部 RGB 量化差异。
