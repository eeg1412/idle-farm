import { Container, Graphics, Rectangle, Sprite, Text } from 'pixi.js';
import { loadingLayout } from './loading-layout.js';
import loadingScenes from '../content/loading-scenes.json' with { type: 'json' };
import { managerDefaultGenders } from '../game/managers.js';
import { assetUrl } from './asset-url.js';
import { localeTypography, onLocaleChange, t } from '../i18n/index.js';

const minimumFontRatio = 0.25;
const reportedOverflow = new Set();
// Single-line text shrinks to fit its box, down to 25% of its base size, with no ellipsis.
function fitSingleLine(text, baseSize, maxWidth) {
  text.style.fontSize = baseSize;
  if (text.width <= maxWidth) return;
  const size = Math.max(baseSize * minimumFontRatio, baseSize * maxWidth / text.width);
  text.style.fontSize = size;
  if (text.width > maxWidth && import.meta.env?.DEV && !reportedOverflow.has(text.text)) {
    reportedOverflow.add(text.text);
    console.warn('[i18n] text does not fit at 25% size:', text.text, 'container width:', maxWidth);
  }
}
const openingLogoPath = 'art/loading/logo.webp';
const openingRoles = [...new Set(loadingScenes.scenes.map(({ role }) => role))];
// Every opening image the overlay can request (build-time manifest check).
export const openingAssetPaths = () => [openingLogoPath,
  ...loadingScenes.scenes.flatMap((scene) => [scene.path, scene.landscape.path])];
// Each scene has a portrait image (the scene entry itself) and a landscape image.
const sceneVariant = (scene, orientation) => (orientation === 'landscape' ? scene.landscape : scene);
const orientationOf = (box) => (box && box.width >= box.height ? 'landscape' : 'portrait');

// A single Pixi overlay shares the game's canvas; it never pauses page construction.
export function createLoadingScreen(app, { tasks, load: loadOption, markDirty, retry, retryStartup, onComplete, preparedArt }) {
  // An offline opening reuses the loader captured with the completed art.
  const load = loadOption ?? preparedArt?.load;
  const layer = app.stage.addChild(new Container({ label: 'opening-screen' }));
  layer.eventMode = 'static';
  const shade = layer.addChild(new Graphics());
  // Loaded scene textures by orientation. The scene sprite shows the current
  // orientation's texture, or the other one until the current one arrives.
  const sceneTextures = { portrait: preparedArt?.textures.portrait, landscape: preparedArt?.textures.landscape };
  const requestedVariants = new Set();
  // Optional (non-startup) scene variants whose load failed; not requested again.
  const abandonedVariants = new Set();
  // Only the startup orientation's scene counts toward progress and completion.
  let requiredOrientation;
  const art = ['scene', 'logo'].map((name) => {
    const sprite = layer.addChild(new Sprite({ label: 'opening-' + name, roundPixels: true }));
    const texture = name === 'logo' ? preparedArt?.textures.logo
      : sceneTextures.portrait ?? sceneTextures.landscape;
    if (texture) sprite.texture = texture;
    sprite.visible = Boolean(texture);
    sprite.eventMode = 'none';
    return sprite;
  });
  const mask = layer.addChild(new Graphics());
  for (const sprite of art) sprite.mask = mask;
  const track = layer.addChild(new Graphics());
  const fill = layer.addChild(new Graphics());
  const captionSurface = layer.addChild(new Graphics());
  const { fontFamily } = localeTypography();
  const label = layer.addChild(new Text({ text: t('boot.loading.preparing'), style: {
    fontFamily, fontSize: 15, wordWrap: true, breakWords: true, fontWeight: '700', fill: 0xfff4d6, align: 'center',
  } }));
  // Container labels are control identities, not display text.
  const retryButton = layer.addChild(new Container({ label: '重试加载' }));
  const retrySurface = retryButton.addChild(new Graphics());
  const retryLabel = retryButton.addChild(new Text({ text: t('boot.loading.retry'), style: {
    fontFamily, fontSize: 16, fontWeight: '800', fill: 0x243d27,
  } }));
  const problemButton = layer.addChild(new Container({ label: '查看存档问题' }));
  const problemSurface = problemButton.addChild(new Graphics());
  const problemLabel = problemButton.addChild(new Text({ text: t('boot.loading.showProblem'), style: {
    fontFamily, fontSize: 14, fill: 0xfff4d6,
  } }));
  const fitButtonLabels = () => {
    fitSingleLine(retryLabel, 16, 130 - 12);
    fitSingleLine(problemLabel, 14, 140 - 12);
  };
  fitButtonLabels();
  const stopLocaleChange = onLocaleChange(() => {
    const typography = localeTypography();
    for (const text of [label, retryLabel, problemLabel]) text.style.fontFamily = typography.fontFamily;
    retryLabel.text = t('boot.loading.retry');
    problemLabel.text = t('boot.loading.showProblem');
    fitButtonLabels();
    // The caption is rebuilt from the current language on the next update.
    lastCaption = undefined;
    arrange();
  });
  let viewport;
  let selectedScene = preparedArt?.scene;
  let completedArt;
  let shownMs = 0;
  let lastTick;
  let wasVisible = !document.hidden;
  const resetVisibleTime = () => {
    lastTick = undefined; wasVisible = !document.hidden; fadeAt = undefined; stableFrames = 0;
  };
  document.addEventListener('visibilitychange', resetVisibleTime);
  let firstCompleteRendered = false;
  let fadeAt;
  let lastVersion = -1;
  let stableFrames = 0;
  let done = false;
  let revealedProblem = false;
  let startupProblem;
  let pageReady = false;
  let displayedProgress = 0;
  let progressBarWidth = 0;
  let lastPixels = -1;
  let lastCaption;
  let lastFailure;
  let retrying = false;
  // A resumed opening starts with the two textures already drawn during cold startup.
  const preparedTasks = preparedArt && { total: art.length, done: art.length, pending: false, failed: [] };
  const snapshot = () => preparedTasks ?? tasks.snapshot();
  const stop = (event) => event.stopPropagation();
  for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointertap', 'wheel']) layer.on(type, stop);
  retryButton.eventMode = 'static';
  retryButton.cursor = 'pointer';
  const retryFailed = () => {
    if (!retry || retrying || (!snapshot().failed.length && !startupProblem)) return;
    retrying = true;
    revealedProblem = false;
    fadeAt = undefined;
    Promise.resolve(retry()).then(() => {
      if (startupProblem) return retryStartup?.();
    }).catch(() => {}).finally(() => { retrying = false; markDirty(); });
  };
  retryButton.on('pointertap', retryFailed);
  problemButton.eventMode = 'static';
  problemButton.cursor = 'pointer';
  problemButton.on('pointertap', () => { revealedProblem = true; layer.visible = false; markDirty(); });
  retryButton.visible = false;
  problemButton.visible = false;

  function drawProgress(completed, total) {
    // The fade can be canceled. The overlay disappears when opening completes.
    displayedProgress = Math.max(displayedProgress, Math.min(completed / total, 0.99));
    const pixels = Math.floor(progressBarWidth * displayedProgress);
    if (pixels === lastPixels) return;
    fill.scale.x = progressBarWidth ? pixels / progressBarWidth : 0;
    lastPixels = pixels;
    markDirty();
  }

  function arrange() {
    if (!viewport) return;
    const { x, y, width, height } = viewport;
    shade.clear().rect(0, 0, app.screen.width, app.screen.height).fill(0x000000)
      .rect(x, y, width, height).fill(0x172b20);
    layer.hitArea = new Rectangle(0, 0, app.screen.width, app.screen.height);
    mask.clear().rect(x, y, width, height).fill(0xffffff);
    const state = snapshot();
    const hasFailure = state.failed.length > 0 || Boolean(startupProblem);
    // Show the current orientation's scene; until it arrives, keep the other loaded one,
    // covered with the current orientation's geometry.
    const current = orientationOf(viewport);
    const other = current === 'landscape' ? 'portrait' : 'landscape';
    const shown = sceneTextures[current] ? current : sceneTextures[other] ? other : undefined;
    if (shown) { art[0].texture = sceneTextures[shown]; art[0].visible = true; }
    const sceneArt = selectedScene && sceneVariant(selectedScene, shown ?? current);
    let geometry = loadingLayout(viewport, { scene: sceneArt, failed: hasFailure, problem: Boolean(startupProblem) });
    label.style.wordWrapWidth = geometry.label.width;
    label.style.fontSize = geometry.label.fontSize;
    label.anchor.set(0.5, 0);
    geometry = loadingLayout(viewport, { scene: sceneArt, failed: hasFailure, problem: Boolean(startupProblem), labelHeight: label.height, labelWidth: label.width });
    for (const [index, sprite] of art.entries()) {
      if (!sprite.visible) continue;
      const texture = sprite.texture;
      const box = index === 0 ? geometry.scene : geometry.logo;
      sprite.scale.set(box.width / texture.width);
      sprite.position.set(box.x, box.y);
    }
    const { width: barWidth, x: barX, y: barY } = geometry.bar;
    track.clear().roundRect(barX - 3, barY - 3, barWidth + 6, 17, 8).fill(0x263f29)
      .stroke({ color: 0xf6dfa2, width: 2 });
    // Keep the fill geometry local so changing its x scale cannot shift its anchor.
    fill.clear().roundRect(0, 0, barWidth, 11, 5).fill(0xeacb64);
    fill.position.set(barX, barY);
    progressBarWidth = barWidth;
    lastPixels = -1;
    drawProgress(state.done + (pageReady ? 1 : 0), state.total + 1);
    captionSurface.clear().roundRect(geometry.caption.x, geometry.caption.y,
      geometry.caption.width, geometry.caption.height, 7).fill(0x203b2a);
    label.position.set(geometry.label.x, geometry.label.y);
    retryButton.position.set(geometry.retry.x, geometry.retry.y);
    retrySurface.clear().roundRect(0, 0, 130, 38, 9).fill(0xf6dfa2);
    retryButton.hitArea = new Rectangle(0, 0, 130, 38);
    retryLabel.anchor.set(0.5);
    retryLabel.position.set(65, 19);
    problemLabel.anchor.set(0.5);
    problemSurface.clear().roundRect(-70, -17, 140, 34, 8).fill(0x203b2a);
    problemButton.position.set(geometry.problem.x, geometry.problem.y);
    problemButton.hitArea = new Rectangle(-70, -17, 140, 34);
    markDirty();
  }
  // Requests at most one outstanding load per image; a settled required failure may be
  // requested again (resource retry or the next rotation).
  function request(key, path, scaleMode, apply, required = true) {
    if (!load || requestedVariants.has(key) || abandonedVariants.has(key)) return;
    requestedVariants.add(key);
    load(assetUrl(path), scaleMode, required).then((texture) => {
      // A failed optional image stays failed for this session: keep the loaded one.
      if (!texture && !required) abandonedVariants.add(key);
      if (!texture || texture.destroyed || done || layer.destroyed) return;
      apply(texture);
      arrange();
    }).finally(() => requestedVariants.delete(key));
  }
  function loadArt() {
    if (done) return;
    const logo = art[1];
    if (!logo.visible) request('logo', openingLogoPath, 'linear', (texture) => { logo.texture = texture; logo.visible = true; });
    if (!selectedScene) return;
    const current = orientationOf(viewport ?? app.screen);
    if (!preparedArt) requiredOrientation ??= current;
    for (const orientation of new Set([requiredOrientation, current])) {
      if (!orientation || sceneTextures[orientation]) continue;
      // Only the startup orientation's scene counts toward progress, completion and retry;
      // the other orientation is optional and never blocks the opening.
      request(orientation, sceneVariant(selectedScene, orientation).path,
        selectedScene.role === 'orders' ? 'nearest' : 'linear',
        (texture) => { sceneTextures[orientation] = texture; }, orientation === requiredOrientation);
    }
  }
  function dispose() {
    if (done) return;
    done = true;
    tasks?.finish();
    document.removeEventListener('visibilitychange', resetVisibleTime);
    stopLocaleChange();
    layer.destroy({ children: true });
    markDirty();
  }
  if (!preparedArt) loadArt();
  return {
    get blocking() { return !done && !revealedProblem; },
    get complete() { return done; },
    get completedArt() { return completedArt; },
    cancel: dispose,
    setWorld(world) {
      // Called only after restoration/new-save creation has resolved. Lock the one
      // startup draw, including its selected gender, across resource retries.
      if (selectedScene || done || !world) return;
      const role = openingRoles[Math.floor(Math.random() * openingRoles.length)];
      const savedGender = world.managers?.roles?.[role]?.gender;
      const gender = savedGender === 'female' || savedGender === 'male' ? savedGender : managerDefaultGenders[role];
      selectedScene = loadingScenes.scenes.find((scene) => scene.role === role && scene.gender === gender);
      loadArt();
      arrange();
    },
    // Rotation requests the new orientation's scene when it is missing (see loadArt).
    resize(next) { viewport = next; if (!done) { loadArt(); arrange(); } },
    retryArt: loadArt,
    retryFailed,
    pageState(ready, problem) {
      pageReady = ready;
      startupProblem = problem;
      if (!problem && revealedProblem) { revealedProblem = false; layer.visible = true; markDirty(); }
    },
    afterRender() {
      if (!done && !firstCompleteRendered && layer.visible && art.every((sprite) => sprite.visible)) {
        firstCompleteRendered = true; shownMs = 0; lastTick = undefined;
      }
    },
    update(now, settled) {
      if (done) return;
      const visible = !document.hidden;
      const elapsed = lastTick === undefined || !wasVisible || !visible ? 0 : Math.max(0, now - lastTick);
      lastTick = now;
      wasVisible = visible;
      if (firstCompleteRendered && layer.visible && visible) shownMs += elapsed;
      const state = snapshot();
      const failed = state.failed.length > 0 || Boolean(startupProblem);
      const total = state.total + 1;
      const completed = state.done + (pageReady ? 1 : 0);
      drawProgress(completed, total);
      const caption = startupProblem?.title ??
        (failed ? t('boot.loading.failed') : t('boot.loading.progress', { completed, total }));
      if (caption !== lastCaption) { label.text = caption; lastCaption = caption; arrange(); markDirty(); }
      const failureKey = failed + ":" + Boolean(startupProblem);
      if (failureKey !== lastFailure) {
        retryButton.visible = failed;
        problemButton.visible = Boolean(startupProblem);
        lastFailure = failureKey;
        arrange();
        markDirty();
      }
      // Promise continuations may request another redraw or discover dependent textures.
      // Require two quiet rendered frames; an arrival during fading cancels that fade.
      const ready = pageReady && !state.pending && !failed && settled && firstCompleteRendered;
      const version = tasks?.version ?? 0;
      if (ready && lastVersion === version) stableFrames += 1;
      else { stableFrames = 0; fadeAt = undefined; }
      lastVersion = version;
      if (!ready || stableFrames < 2 || shownMs < 1000 || document.hidden) {
        if (layer.alpha !== 1) { layer.alpha = 1; markDirty(); }
        return;
      }
      fadeAt ??= now;
      layer.alpha = Math.max(0, 1 - (now - fadeAt) / 300);
      markDirty();
      if (layer.alpha > 0) return;
      if (!preparedArt) {
        // The offline opening reuses every loaded scene variant and requests a missing one
        // through the same loader.
        completedArt = { scene: selectedScene, textures: { ...sceneTextures, logo: art[1].texture }, load };
      }
      dispose();
      onComplete?.();
    },
  };
}
