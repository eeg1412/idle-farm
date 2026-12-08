import { Container, Sprite } from 'pixi.js';

// Dedicated forest side art beside the landscape map column. Both images share the map art's
// pixel grid (map art 816 wide, 2326 high; side y equals map y): side-left's last column meets
// map x = 0, side-right's first column meets map x = 815.
const sideArtWidth = 960;
const mapArtWidth = 816;
const sideArtHeight = 2326;
const sideAssetPath = (side) => `art/estate/side-${side}.webp`;
export const estateSideAssetPaths = () => ['left', 'right'].map(sideAssetPath);

// Built by the estate map inside its background layer, in map-local coordinates: the map column
// is 0..`width`, the frame spans `spanLeft`..`spanRight` (spanLeft ≤ 0 ≤ width ≤ spanRight). Each
// side is drawn at the map's scale (width ÷ 816) from y 0, its inner edge against the column, so
// it scrolls with the map body. Where a side is wider than its image, copies continue outward,
// mirrored and plain in turn, so every outer seam meets the same image column. A side shows
// nothing until its image has loaded and stays empty when it fails. Its tint follows the map's
// landscape tint (`setTint`). It loads only its own two images and takes no input; buildings,
// managers, weather and lights belong to other layers.
//
// `assetUrl(path)` resolves a public path; `getImage(url)` returns a cached texture and
// `loadImage(url)` resolves to the texture, or undefined on failure (optional decoration).
export function mountEstateSideScenery(parent, {
  width, spanLeft, spanRight, assetUrl, getImage, loadImage, markDirty, tint = 0xffffff,
}) {
  if (!(width > 0) || (spanLeft >= 0 && spanRight <= width)) return undefined;
  const scale = width / mapArtWidth;
  const drawnWidth = sideArtWidth * scale;
  const drawnHeight = sideArtHeight * scale;

  const layer = parent.addChild(new Container({ label: 'estate-side-scenery' }));
  layer.eventMode = 'none';
  layer.interactiveChildren = false;
  const sprites = [];
  let currentTint = tint;

  // Copy k covers the k-th image width outward from the column edge; odd copies are mirrored.
  function mountSide(side, room, place) {
    if (!(room > 0)) return;
    const url = assetUrl(sideAssetPath(side));
    const count = Math.ceil(room / drawnWidth);
    const apply = (texture) => {
      if (!texture || texture.destroyed || layer.destroyed) return;
      const scaleX = drawnWidth / Math.max(1, texture.width);
      const scaleY = drawnHeight / Math.max(1, texture.height);
      for (let k = 0; k < count; k += 1) {
        const mirrored = k % 2 === 1;
        const x = place(k);
        const sprite = layer.addChild(new Sprite({ texture, roundPixels: true, label: `estate-side-${side}` }));
        sprite.eventMode = 'none';
        // A mirrored copy is drawn with a negative x scale from its right edge.
        sprite.scale.set(mirrored ? -scaleX : scaleX, scaleY);
        sprite.position.set(mirrored ? x + drawnWidth : x, 0);
        sprite.tint = currentTint;
        sprites.push(sprite);
      }
      markDirty?.();
    };
    const cached = getImage?.(url);
    if (cached && !cached.destroyed) apply(cached);
    else Promise.resolve(loadImage(url)).then(apply).catch(() => {});
  }
  mountSide('left', -spanLeft, (k) => -(k + 1) * drawnWidth);
  mountSide('right', spanRight - width, (k) => width + k * drawnWidth);

  return {
    layer,
    // Follows the map's landscape (day) tint; true when a shown image changed color.
    setTint(next) {
      if (currentTint === next) return false;
      currentTint = next;
      for (const sprite of sprites) sprite.tint = next;
      return sprites.length > 0;
    },
  };
}
