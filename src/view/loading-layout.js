// Pure geometry shared by the Pixi opening overlay and static CG reviews.
export const LOADING_ART_VERSION = 'solo-scenes-v1';
export const LOADING_LAYOUT_VERSION = 'solo-cover-centered-v1';
export const LOADING_SCENE_BOUNDS = Object.freeze({ x: 0, y: 0, width: 1024, height: 1536 });
// Composition candidate, not measured face evidence. Per-image reviewed bounds
// belong in loading-scenes.json and are consumed by this same geometry.
export const LOADING_FACE_BOUNDS = Object.freeze({ x: 358.4, y: 460.8, width: 307.2, height: 307.2 });
export const LOADING_LOGO_INK = Object.freeze({ x: 0, y: 85, width: 1024, height: 220 });
// Landscape: the progress, caption and buttons share one centered region at most this wide.
export const LOADING_LANDSCAPE_CONTROLS_WIDTH = 520;

// `scene` describes the image actually displayed ({ width, height, faceBounds }); it is
// covered over the whole viewport in both orientations. The viewport orientation alone
// picks the rules: portrait (width < height) keeps the original layout; landscape
// (width >= height) puts the logo top-left and the controls in a centered region.
export function loadingLayout(viewport, { scene: art, failed = false, problem = false, labelHeight = 20, labelWidth } = {}) {
  const { x = 0, y = 0, width, height } = viewport;
  const insetTop = Math.max(0, viewport.inset?.top ?? 0);
  const insetBottom = Math.max(0, viewport.inset?.bottom ?? 0);
  const usableHeight = height - insetTop - insetBottom;
  const sourceWidth = art?.width ?? LOADING_SCENE_BOUNDS.width;
  const sourceHeight = art?.height ?? LOADING_SCENE_BOUNDS.height;
  const sceneScale = Math.max(width / sourceWidth, height / sourceHeight);
  const scene = { x: x + (width - sourceWidth * sceneScale) / 2,
    y: y + (height - sourceHeight * sceneScale) / 2,
    width: sourceWidth * sceneScale, height: sourceHeight * sceneScale, scale: sceneScale };
  const faceSource = art?.faceBounds ?? LOADING_FACE_BOUNDS;
  const face = { x: scene.x + faceSource.x * sceneScale, y: scene.y + faceSource.y * sceneScale,
    width: faceSource.width * sceneScale, height: faceSource.height * sceneScale };
  const crop = { x: (x - scene.x) / sceneScale, y: (y - scene.y) / sceneScale,
    width: width / sceneScale, height: height / sceneScale };
  const landscape = width >= height;
  let logo;
  let logoInk;
  // Controls are laid out across `controlX`..`controlX + controlWidth`.
  let controlX = x;
  let controlWidth = width;
  if (landscape) {
    const insetLeft = Math.max(0, viewport.inset?.left ?? 0);
    const insetRight = Math.max(0, viewport.inset?.right ?? 0);
    const inkLeft = x + insetLeft + Math.max(16, width * 0.02);
    const inkTop = y + insetTop + Math.max(16, usableHeight * 0.04);
    const logoWidth = Math.min(width * 0.34, usableHeight * 0.2 * 1024 / LOADING_LOGO_INK.height);
    const logoScale = logoWidth / 1024;
    logo = { x: inkLeft - LOADING_LOGO_INK.x * logoScale, y: inkTop - LOADING_LOGO_INK.y * logoScale,
      width: logoWidth, height: logoWidth * 400 / 1024 };
    logoInk = { x: inkLeft, y: inkTop, width: logoWidth, height: LOADING_LOGO_INK.height * logoScale };
    const safeWidth = Math.max(1, width - insetLeft - insetRight);
    controlWidth = Math.min(safeWidth, LOADING_LANDSCAPE_CONTROLS_WIDTH);
    controlX = x + insetLeft + (safeWidth - controlWidth) / 2;
  } else {
    const spacious = Math.max(0, Math.min(1, (usableHeight - 568) / 276));
    const inkTop = y + insetTop + Math.max(20, usableHeight * 0.04);
    const desiredLogoWidth = width * (0.84 + 0.04 * spacious);
    const logoWidth = Math.min(desiredLogoWidth, Math.max(1, face.y - inkTop - 12) * 1024 / LOADING_LOGO_INK.height);
    const logoScale = logoWidth / 1024;
    // Transparent logo margins may overlap open space; actual ink clears the face.
    logo = { x: x + (width - logoWidth) / 2,
      y: inkTop - LOADING_LOGO_INK.y * logoScale, width: logoWidth, height: logoWidth * 400 / 1024 };
    logoInk = { x: logo.x, y: inkTop, width: logoWidth, height: LOADING_LOGO_INK.height * logoScale };
  }
  const bottom = y + height - insetBottom - Math.max(16, usableHeight * 0.025);
  const stackedControls = problem && controlWidth < 304;
  const controlsY = bottom - (stackedControls ? 84 : 38);
  const captionBottom = failed ? controlsY - 2 : bottom;
  const label = { x: controlX + controlWidth / 2, y: captionBottom - labelHeight - 3, width: controlWidth * 0.9,
    fontSize: Math.max(11, Math.min(17, controlWidth * 0.039)) };
  const bar = { x: controlX + controlWidth * 0.13, y: label.y - 18, width: controlWidth * 0.74, height: 11 };
  const captionWidth = Math.min(controlWidth * 0.96, (labelWidth ?? label.width) + 24);
  const caption = { x: label.x - captionWidth / 2, y: label.y - 3, width: captionWidth, height: labelHeight + 6 };
  const retry = { x: controlX + controlWidth / 2 - (problem && !stackedControls ? 138 : 65), y: controlsY, width: 130, height: 38 };
  const problemBox = { x: controlX + controlWidth / 2 + (stackedControls ? 0 : 74),
    y: controlsY + (stackedControls ? 67 : 19), width: 140, height: 34 };
  return { scene, face, crop, logo, logoInk, bar, label, caption, retry, problem: problemBox };
}
