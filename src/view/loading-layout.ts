import loadingScenes from '../content/loading-scenes.json' with { type: 'json' };

// Pure geometry shared by the canvas opening overlay and static CG reviews.
export const LOADING_ART_VERSION = 'solo-scenes-v1';
export const LOADING_LAYOUT_VERSION = 'solo-cover-responsive-v5';
export const LOADING_SCENE_BOUNDS = Object.freeze({ x: 0, y: 0, width: 1024, height: 1536 });
// Composition candidate, not measured face evidence. Per-image reviewed bounds
// belong in loading-scenes.json and are consumed by this same geometry.
export const LOADING_FACE_BOUNDS = Object.freeze({ x: 358.4, y: 460.8, width: 307.2, height: 307.2 });
export const LOADING_LOGO_INK = Object.freeze({ x: 0, y: 85, width: 1024, height: 220 });

// The viewport's own orientation picks which of an image's two versions to show.
export const orientationOf = (box) => (box && box.width >= box.height ? 'landscape' : 'portrait');

// The image fills the viewport. `focus` is the share of the cut-off part that lies left of and above it.
export function coverBox({ x = 0, y = 0, width, height }, art: any) {
  const scale = Math.max(width / art.width, height / art.height);
  const focus = art.focus ?? { x: 0.5, y: 0.5 };
  return { x: x + (width - art.width * scale) * focus.x, y: y + (height - art.height * scale) * focus.y,
    width: art.width * scale, height: art.height * scale, scale };
}

// The logo and the progress group depend only on the viewport, never on which image is shown:
// they keep their size and place while the save is restored, the role is drawn and either
// orientation's image arrives.
// Highest face top among the portrait images (share of image height): the portrait logo clears it.
const portraitFaceTop = Math.min(...loadingScenes.scenes.map(({ faceBounds, height }) => faceBounds.y / height));

// Portrait viewport: logo centred above every portrait face, progress across the full width.
function portraitOverlay({ x = 0, y = 0, width, height }, usableHeight, insetTop) {
  const center = x + width / 2;
  const spacious = Math.max(0, Math.min(1, (usableHeight - 568) / 276));
  const inkTop = y + insetTop + Math.max(20, usableHeight * 0.04);
  const scale = Math.max(width / LOADING_SCENE_BOUNDS.width, height / LOADING_SCENE_BOUNDS.height);
  const sceneHeight = LOADING_SCENE_BOUNDS.height * scale;
  const faceTop = y + (height - sceneHeight) / 2 + portraitFaceTop * sceneHeight;
  const logoWidth = Math.min(width * (0.84 + 0.04 * spacious),
    Math.max(1, faceTop - inkTop - 12) * 1024 / LOADING_LOGO_INK.height);
  return { regions: { center, width, barSpan: width }, ...logoAt(x + (width - logoWidth) / 2, inkTop, logoWidth) };
}

// Landscape viewport: logo top-left, progress centred at the bottom in a capped width.
function landscapeOverlay({ x = 0, y = 0, width, inset }, usableHeight, insetTop) {
  const left = Math.max(0, inset?.left ?? 0);
  const right = Math.max(0, inset?.right ?? 0);
  const span = Math.max(1, Math.min(width - 2 * Math.max(left, right), 520));
  const inkTop = y + insetTop + Math.max(16, usableHeight * 0.04);
  const logoWidth = Math.max(1, Math.min(width * 0.34, usableHeight * 0.2 * 1024 / LOADING_LOGO_INK.height));
  return { regions: { center: x + width / 2, width: span, barSpan: span },
    ...logoAt(x + left + Math.max(16, width * 0.02), inkTop, logoWidth) };
}

function logoAt(left, inkTop, logoWidth) {
  const logoScale = logoWidth / 1024;
  return {
    logo: { x: left, y: inkTop - LOADING_LOGO_INK.y * logoScale, width: logoWidth, height: logoWidth * 400 / 1024 },
    logoInk: { x: left, y: inkTop, width: logoWidth, height: LOADING_LOGO_INK.height * logoScale },
  };
}

export function loadingLayout(viewport, { scene: art, failed = false, problem = false, labelHeight = 20, labelWidth }: any = {}) {
  const { x = 0, y = 0, width, height } = viewport;
  const landscape = width >= height;
  const insetTop = Math.max(0, viewport.inset?.top ?? 0);
  const insetBottom = Math.max(0, viewport.inset?.bottom ?? 0);
  const usableHeight = height - insetTop - insetBottom;
  const { regions, logo, logoInk } = landscape ? landscapeOverlay(viewport, usableHeight, insetTop)
    : portraitOverlay(viewport, usableHeight, insetTop);
  const sourceWidth = art?.width ?? LOADING_SCENE_BOUNDS.width;
  const sourceHeight = art?.height ?? LOADING_SCENE_BOUNDS.height;
  const scene = coverBox(viewport, { width: sourceWidth, height: sourceHeight });
  const sceneScale = scene.scale;
  const faceSource = art?.faceBounds ?? LOADING_FACE_BOUNDS;
  const face = { x: scene.x + faceSource.x * sceneScale, y: scene.y + faceSource.y * sceneScale,
    width: faceSource.width * sceneScale, height: faceSource.height * sceneScale };
  if (landscape && !art?.isHouse && art?.faceBounds) {
    // Portrait art in a landscape viewport (until the landscape image arrives) is much taller than
    // the screen: move its crop so the face sits mid-screen and below the logo. Landscape art keeps
    // the centred crop with the face under the top safe inset. Cover scale and image edges stay.
    const portraitArt = sourceWidth < sourceHeight;
    const centered = y + insetTop + (usableHeight - face.height) / 2;
    const faceTop = portraitArt ? Math.max(centered, logoInk.y + logoInk.height + 12)
      : Math.max(face.y, y + insetTop + 8);
    scene.y = Math.max(y + height - scene.height, Math.min(y, faceTop - faceSource.y * sceneScale));
    face.y = scene.y + faceSource.y * sceneScale;
  }
  const crop = { x: (x - scene.x) / sceneScale, y: (y - scene.y) / sceneScale,
    width: width / sceneScale, height: height / sceneScale };
  return { scene, face, crop, logo, logoInk, ...controlsLayout(viewport, regions, usableHeight, insetBottom,
    { failed, problem, labelHeight, labelWidth }) };
}

function controlsLayout({ y = 0, width, height }, regions, usableHeight, insetBottom, { failed, problem, labelHeight, labelWidth }) {
  const bottom = y + height - insetBottom - Math.max(16, usableHeight * 0.025);
  const stackedControls = problem && regions.width < 304;
  const controlsY = bottom - (stackedControls ? 84 : 38);
  const captionBottom = failed ? controlsY - 2 : bottom;
  const label = { x: regions.center, y: captionBottom - labelHeight - 3, width: regions.width * 0.9,
    fontSize: Math.max(11, Math.min(17, width * 0.039)) };
  const barWidth = regions.barSpan * 0.74;
  const bar = { x: regions.center - barWidth / 2, y: label.y - 18, width: barWidth, height: 11 };
  const captionWidth = Math.min(regions.width * 0.96, (labelWidth ?? label.width) + 24);
  const caption = { x: label.x - captionWidth / 2, y: label.y - 3, width: captionWidth, height: labelHeight + 6 };
  const retry = { x: regions.center - (problem && !stackedControls ? 138 : 65), y: controlsY, width: 130, height: 38 };
  const problemBox = { x: regions.center + (stackedControls ? 0 : 74),
    y: controlsY + (stackedControls ? 67 : 19), width: 140, height: 34 };
  return { bar, label, caption, retry, problem: problemBox };
}
