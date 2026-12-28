import { Container, Graphics, Rectangle, Sprite, Text } from '../gl-ui/index.ts';
import { coverBox, loadingLayout, orientationOf } from './loading-layout.ts';
import { allOpeningLogoPaths, openingLogoPathFor } from './opening-logo.ts';
import { coverArt, openingPresented } from '../platform/canvas-cover.ts';
import loadingScenes from '../content/loading-scenes.json' with { type: 'json' };
import houseLoadingScenes from '../content/house-loading-scenes.json' with { type: 'json' };
import { managerDefaultGenders } from '../game/managers.ts';
import { assetUrl } from './asset-url.ts';
import { localeTypography, onLocaleChange, t } from '../i18n/index.ts';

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
const openingRoles = [...new Set(loadingScenes.scenes.map(({ role }) => role))];
// Every opening image the overlay can request (build-time manifest check).
export const openingAssetPaths = () => [...allOpeningLogoPaths,
  coverArt.portrait.path, coverArt.landscape.path,
  ...loadingScenes.scenes.flatMap((scene) => [scene.path, scene.landscape.path]),
  ...Object.values(houseLoadingScenes.houses).flatMap((house) => [house.portrait.path, house.landscape.path])];
// Each scene has a portrait image and a landscape one; the viewport picks which to show.
const sceneVariant = (scene, orientation) => (orientation === 'landscape' ? scene.landscape : scene);

// Bar units given to the map's download, build and first frame, next to one unit per task.
const mapStageWeight = 6;
const sceneFadeMs = 300;

// A single UI overlay shares the game's canvas; it never pauses page construction.
// `stage` returns the map's own progress (0-1), or undefined when this opening shows no map.
// `waitingArt` shows the empty estate until the scene arrives: at startup the role is not known yet.
// `enterMs` fades the screen in over the running game; `covered` resolves once nothing shows through it.
export function createLoadingScreen(app, { tasks, load, markDirty, retry, retryStartup, onComplete, preparedArt, logoTexture, stage,
  waitingArt = false, enterMs = 0, leaveMs = 300 }: any) {
  const layer = app.stage.addChild(new Container({ label: 'opening-screen' }));
  layer.eventMode = 'static';
  const shade = layer.addChild(new Graphics());
  const waiting = waitingArt ? layer.addChild(new Sprite({ label: 'opening-waiting', roundPixels: true })) : undefined;
  if (waiting) {
    waiting.visible = false;
    waiting.eventMode = 'none';
  }
  let currentLogoPath = openingLogoPathFor();
  let logoRequestId = 0;
  let logoLoadingPath: string | undefined;
  const preparedLogo = preparedArt && preparedArt.logoPath === currentLogoPath
    ? preparedArt.textures?.logo
    : undefined;
  const initialLogo = preparedLogo && !preparedLogo.destroyed
    ? preparedLogo
    : (logoTexture && !logoTexture.destroyed ? logoTexture : undefined);
  const art = ['scene', 'logo'].map((name) => {
    const sprite = layer.addChild(new Sprite({ label: 'opening-' + name, roundPixels: true }));
    const texture = name === 'logo'
      ? initialLogo
      : preparedArt?.textures?.portrait ?? preparedArt?.textures?.landscape;
    if (texture && !texture.destroyed) sprite.texture = texture;
    sprite.visible = Boolean(texture && !texture.destroyed);
    sprite.eventMode = 'none';
    return sprite;
  });
  let displayedLogoPath = art[1].visible ? currentLogoPath : undefined;
  const mask = layer.addChild(new Graphics());
  for (const sprite of art) sprite.mask = mask;
  if (waiting) waiting.mask = mask;
  const houseTitleSurface = layer.addChild(new Graphics());
  const { fontFamily } = localeTypography();
  const houseTitleLabel = layer.addChild(new Text({ text: '', style: {
    fontFamily, fontSize: 20, fontWeight: '800', fill: 0xf6dfa2, align: 'center',
  } }));
  houseTitleSurface.eventMode = 'none';
  houseTitleLabel.eventMode = 'none';
  houseTitleSurface.visible = false;
  houseTitleLabel.visible = false;
  const track = layer.addChild(new Graphics());
  const fill = layer.addChild(new Graphics());
  const captionSurface = layer.addChild(new Graphics());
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
    for (const text of [label, retryLabel, problemLabel, houseTitleLabel]) text.style.fontFamily = typography.fontFamily;
    retryLabel.text = t('boot.loading.retry');
    problemLabel.text = t('boot.loading.showProblem');
    fitButtonLabels();
    const nextLogoPath = openingLogoPathFor();
    if (nextLogoPath !== currentLogoPath) {
      currentLogoPath = nextLogoPath;
      logoRequestId += 1;
      logoLoadingPath = undefined;
      logoFailed = false;
      if (displayedLogoPath !== nextLogoPath) requestLogo();
    }
    // The caption is rebuilt from the current language on the next update.
    lastCaption = undefined;
    arrange();
  });
  let viewport;
  let selectedScene = preparedArt?.scene;
  // Loaded scene textures by orientation. Only the orientation of the first request counts
  // toward opening progress; the other one loads quietly after a rotation and may fail.
  const sceneTextures = { portrait: preparedArt?.textures.portrait, landscape: preparedArt?.textures.landscape };
  const sceneRequests = new Set();
  // The waiting art is optional: it never counts toward progress, blocks or fails the opening.
  const waitingTextures: any = {};
  const waitingRequests = new Set();
  let waitingRendered = false;
  let waitingFailed = false;
  let presented = false;
  // The scene fades in over a waiting image that was on screen. Undefined when no fade is running.
  let sceneFade: { elapsed: number; tick?: number } | undefined;
  let requiredOrientation;
  let completedArt;
  let shownMs = 0;
  let lastTick;
  let wasVisible = !document.hidden;
  // Time spent fading in. Undefined once the screen covers everything.
  let entering: { elapsed: number; tick?: number } | undefined = enterMs > 0 ? { elapsed: 0 } : undefined;
  let reportCovered: () => void;
  const covered = new Promise<void>((resolve) => { reportCovered = resolve; });
  // A hidden page draws no frames; whoever waits for the cover goes on all the same.
  const enterTimer = entering ? setTimeout(() => finishEntering(), enterMs + 1500) : undefined;
  if (entering) layer.alpha = 0;
  else reportCovered();
  function finishEntering() {
    if (!entering) return;
    entering = undefined;
    clearTimeout(enterTimer);
    if (!done) { layer.alpha = 1; markDirty(); }
    reportCovered();
  }
  const resetVisibleTime = () => {
    lastTick = undefined; wasVisible = !document.hidden; fadeAt = undefined; stableFrames = 0;
    if (sceneFade) sceneFade.tick = undefined;
    if (entering) entering.tick = undefined;
  };
  document.addEventListener('visibilitychange', resetVisibleTime);
  let firstCompleteRendered = false;
  // The scene image has been part of a rendered frame at full opacity, or its required request ended without one.
  let sceneRendered = false;
  let sceneUnavailable = false;
  let fadeAt;
  let lastVersion = -1;
  let stableFrames = 0;
  let done = false;
  let revealedProblem = false;
  // The status page asks which save to continue with. That is no failure: the opening waits out of sight.
  let steppedAside = false;
  let startupProblem;
  let pageReady = false;
  let displayedProgress = 0;
  let progressBarWidth = 0;
  let lastPixels = -1;
  let lastCaption;
  let lastFailure;
  let retrying = false;
  let sceneFailed = false;
  let logoFailed = false;
  // A resumed opening reuses the cached scene and, when the locale matches, the cached logo.
  const preparedSnapshot = () => {
    const sceneReady = art[0].visible || sceneFailed;
    const logoMatches = art[1].visible && displayedLogoPath === currentLogoPath;
    const logoReady = logoMatches || logoFailed;
    const doneCount = (art[0].visible ? 1 : 0) + (logoMatches ? 1 : 0);
    return { total: art.length, done: doneCount, pending: !sceneReady || !logoReady, failed: [] };
  };
  const snapshot = () => (preparedArt && !tasks
    ? preparedSnapshot()
    : tasks?.snapshot() ?? { total: 0, done: 0, pending: false, failed: [] });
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

  function drawProgress(state) {
    const completed = state.done + (pageReady ? 1 : 0);
    const mapStage = stage?.();
    const ratio = mapStage === undefined ? completed / (state.total + 1)
      : (completed + mapStageWeight * mapStage) / (state.total + 1 + mapStageWeight);
    // The fade can be canceled. The overlay disappears when opening completes.
    displayedProgress = Math.max(displayedProgress, Math.min(ratio, 0.99));
    const pixels = Math.floor(progressBarWidth * displayedProgress);
    if (pixels === lastPixels) return;
    fill.scale.x = progressBarWidth ? pixels / progressBarWidth : 0;
    lastPixels = pixels;
    markDirty();
  }

  // The viewport's own orientation when loaded, else the other one until it arrives.
  function shownOrientation(textures = sceneTextures) {
    const current = orientationOf(viewport);
    const live = (o) => textures[o] && !textures[o].destroyed;
    if (live(current)) return current;
    const other = current === 'landscape' ? 'portrait' : 'landscape';
    return live(other) ? other : undefined;
  }

  function arrangeWaiting() {
    if (!waiting) return;
    if (art[0].visible && !sceneFade) { waiting.visible = false; return; }
    const shown = shownOrientation(waitingTextures);
    if (!shown) return;
    const box = coverBox(viewport, coverArt[shown]);
    waiting.texture = waitingTextures[shown];
    waiting.scale.set(box.width / waiting.texture.width);
    waiting.position.set(box.x, box.y);
    waiting.visible = true;
  }

  function arrange() {
    if (!viewport) return;
    const { x, y, width, height } = viewport;
    const shown = shownOrientation();
    if (shown && art[0].texture !== sceneTextures[shown]) {
      if (!art[0].visible && waitingRendered) { sceneFade = { elapsed: 0 }; art[0].alpha = 0; }
      art[0].texture = sceneTextures[shown];
      art[0].visible = true;
    }
    arrangeWaiting();
    const sceneArt = selectedScene && sceneVariant(selectedScene, shown ?? orientationOf(viewport));
    shade.clear().rect(0, 0, app.screen.width, app.screen.height).fill(0x000000)
      .rect(x, y, width, height).fill(0x172b20);
    layer.hitArea = new Rectangle(0, 0, app.screen.width, app.screen.height);
    mask.clear().rect(x, y, width, height).fill(0xffffff);
    const state = snapshot();
    const hasFailure = state.failed.length > 0 || Boolean(startupProblem);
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
    const houseTitle = selectedScene?.isHouse && selectedScene.kind
      ? (selectedScene.houseName || t('harbor.' + selectedScene.kind))
      : '';
    if (houseTitle) {
      houseTitleLabel.text = houseTitle;
      const maxPillW = Math.max(120, Math.min(width - 32, Math.max(barWidth + 24, 340)));
      const padX = 20;
      fitSingleLine(houseTitleLabel, 20, Math.max(60, maxPillW - padX * 2));
      const pillW = Math.min(maxPillW, Math.max(140, Math.ceil(houseTitleLabel.width + padX * 2)));
      const pillH = Math.max(36, Math.ceil(houseTitleLabel.height + 12));
      const pillX = Math.round(barX + barWidth / 2 - pillW / 2);
      const pillY = Math.round(barY - 3 - 12 - pillH);
      houseTitleSurface.clear()
        .roundRect(pillX, pillY, pillW, pillH, pillH / 2)
        .fill({ color: 0x172b20, alpha: 0.78 })
        .stroke({ color: 0xf6dfa2, width: 1.5, alpha: 0.9 });
      houseTitleLabel.anchor.set(0.5);
      houseTitleLabel.position.set(pillX + pillW / 2, pillY + pillH / 2);
      houseTitleSurface.visible = true;
      houseTitleLabel.visible = true;
    } else {
      houseTitleSurface.visible = false;
      houseTitleLabel.visible = false;
    }
    track.clear().roundRect(barX - 3, barY - 3, barWidth + 6, 17, 8).fill(0x263f29)
      .stroke({ color: 0xf6dfa2, width: 2 });
    // Keep the fill geometry local so changing its x scale cannot shift its anchor.
    fill.clear().roundRect(0, 0, barWidth, 11, 5).fill(0xeacb64);
    fill.position.set(barX, barY);
    progressBarWidth = barWidth;
    lastPixels = -1;
    drawProgress(state);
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
  function requestScene(orientation, required) {
    const loaded = sceneTextures[orientation];
    if (!load || !selectedScene || sceneRequests.has(orientation) || (loaded && !loaded.destroyed)) return;
    sceneRequests.add(orientation);
    const url = assetUrl(sceneVariant(selectedScene, orientation).path);
    load(url, selectedScene.role === 'orders' ? 'nearest' : 'linear', required).then((texture) => {
      sceneRequests.delete(orientation);
      if (!texture || texture.destroyed || done) {
        if (orientation === requiredOrientation) sceneUnavailable = true;
        if (!tasks && orientation === requiredOrientation && !done) { sceneFailed = true; markDirty(); }
        return;
      }
      sceneTextures[orientation] = texture;
      arrange();
    });
  }
  function requestWaiting() {
    if (!waiting || !load || done || !viewport || art[0].visible) return;
    const orientation = orientationOf(viewport);
    if (waitingTextures[orientation] || waitingRequests.has(orientation)) return;
    waitingRequests.add(orientation);
    load(assetUrl(coverArt[orientation].path), 'linear', false).then((texture) => {
      waitingRequests.delete(orientation);
      if (done) return;
      if (!texture || texture.destroyed) { waitingFailed = true; markDirty(); return; }
      waitingTextures[orientation] = texture;
      arrange();
    });
  }
  function requestLogo() {
    const logo = art[1];
    if (!load || done || logo.destroyed) return;
    const targetPath = currentLogoPath;
    if ((displayedLogoPath === targetPath && logo.visible) || logoLoadingPath === targetPath) return;
    const requestId = ++logoRequestId;
    logoLoadingPath = targetPath;
    logoFailed = false;
    load(assetUrl(targetPath), 'linear', true).then((texture) => {
      if (requestId === logoRequestId) logoLoadingPath = undefined;
      if (done || logo.destroyed || requestId !== logoRequestId || targetPath !== currentLogoPath) return;
      if (!texture || texture.destroyed) {
        if (!tasks && !done) { logoFailed = true; markDirty(); }
        return;
      }
      logo.texture = texture;
      logo.visible = true;
      displayedLogoPath = targetPath;
      arrange();
    });
  }
  function loadArt() {
    requestLogo();
    requestWaiting();
    if (!selectedScene || !viewport) return;
    requiredOrientation ??= orientationOf(viewport);
    // A retained opening can outlive an evicted texture. With no usable
    // orientation left, the replacement belongs to the retryable tasks.
    requestScene(requiredOrientation, !preparedArt || !shownOrientation());
    requestScene(orientationOf(viewport), false);
  }
  function dispose() {
    if (done) return;
    done = true;
    finishEntering();
    tasks?.finish();
    document.removeEventListener('visibilitychange', resetVisibleTime);
    stopLocaleChange();
    layer.destroy({ children: true });
    markDirty();
  }
  if (!preparedArt || !art[1].visible) loadArt();
  return {
    get blocking() { return !done && !revealedProblem && !steppedAside; },
    get complete() { return done; },
    covered,
    get completedArt() { return completedArt; },
    // True once waiting longer cannot bring the scene image to the screen any sooner: it was
    // rendered, it failed, or this overlay is closed, hidden or has no scene to show.
    get artSettled() {
      return done || !layer.visible || sceneRendered || sceneUnavailable || !selectedScene || (!load && !art[0].visible);
    },
    cancel: dispose,
    setWorld(world, houseTarget?: { kind: string; instanceId: number } | null) {
      // Called once the save has been read or a new estate exists in memory. Lock the one
      // startup draw, including its selected gender or villa target, across resource retries.
      if (selectedScene || done || !world) return;
      const houseEntry = houseTarget?.kind && Object.hasOwn(houseLoadingScenes.houses, houseTarget.kind)
        ? houseLoadingScenes.houses[houseTarget.kind as keyof typeof houseLoadingScenes.houses]
        : undefined;
      if (houseEntry && houseTarget) {
        const houseName = world.houseInteriors?.[String(houseTarget.instanceId)]?.name;
        selectedScene = {
          id: 'house-' + houseTarget.kind,
          isHouse: true,
          kind: houseTarget.kind,
          instanceId: houseTarget.instanceId,
          houseName,
          path: houseEntry.portrait.path,
          width: houseEntry.portrait.width,
          height: houseEntry.portrait.height,
          landscape: { ...houseEntry.landscape, isHouse: true },
        };
      } else {
        const role = openingRoles[Math.floor(Math.random() * openingRoles.length)];
        const savedGender = world.managers?.roles?.[role]?.gender;
        const gender = savedGender === 'female' || savedGender === 'male' ? savedGender : managerDefaultGenders[role];
        selectedScene = loadingScenes.scenes.find((scene) => scene.role === role && scene.gender === gender);
      }
      loadArt();
      arrange();
    },
    resize(next) { viewport = next; if (!done) { loadArt(); arrange(); } },
    retryArt: loadArt,
    retryFailed,
    pageState(ready, problem) {
      if (done) return;
      pageReady = ready;
      steppedAside = Boolean(problem?.cloudChoice || problem?.resume);
      startupProblem = steppedAside ? undefined : problem;
      if (!startupProblem) revealedProblem = false;
      const shown = !revealedProblem && !steppedAside;
      if (layer.visible !== shown) { layer.visible = shown; markDirty(); }
    },
    afterRender() {
      // The map build waits for the end of the fade, which it would stall.
      if (!done && layer.visible && art[0].visible && !sceneFade) sceneRendered = true;
      const logoReady = (art[1].visible && displayedLogoPath === currentLogoPath) || logoFailed;
      if (waiting && !done && layer.visible && (!waitingRendered || !presented) && !app.renderer?.gl?.isContextLost()) {
        if (waiting.visible) waitingRendered = true;
        // The cover shows the logo too: it must not vanish and come back. A failed logo brings up the retry button.
        const drawn = (waiting.visible || art[0].visible || waitingFailed) && logoReady;
        if (!presented && (drawn || retryButton.visible)) {
          presented = true;
          openingPresented();
        }
      }
      const artReady = (art[0].visible || sceneFailed) && logoReady;
      // The startup cover must not hide the status page either.
      if (waiting && !done && steppedAside && !presented && !app.renderer?.gl?.isContextLost()) {
        presented = true;
        openingPresented();
      }
      if (!done && !firstCompleteRendered && layer.visible && artReady) {
        firstCompleteRendered = true; shownMs = 0; lastTick = undefined;
      }
      return !done && layer.visible && layer.alpha === 1 && artReady;
    },
    update(now, settled) {
      if (done) return;
      const visible = !document.hidden;
      const elapsed = lastTick === undefined || !wasVisible || !visible ? 0 : Math.max(0, now - lastTick);
      lastTick = now;
      wasVisible = visible;
      if (firstCompleteRendered && layer.visible && visible) shownMs += elapsed;
      if (sceneFade && visible) {
        sceneFade.elapsed += sceneFade.tick === undefined ? 0 : Math.max(0, now - sceneFade.tick);
        sceneFade.tick = now;
        art[0].alpha = Math.min(1, sceneFade.elapsed / sceneFadeMs);
        if (art[0].alpha === 1) { sceneFade = undefined; waiting.visible = false; }
        markDirty();
      }
      if (entering && visible) {
        entering.elapsed += entering.tick === undefined ? 0 : Math.max(0, now - entering.tick);
        entering.tick = now;
        layer.alpha = Math.min(1, entering.elapsed / enterMs);
        if (layer.alpha === 1) finishEntering();
        markDirty();
      }
      const state = snapshot();
      const failed = state.failed.length > 0 || Boolean(startupProblem);
      const total = state.total + 1;
      const completed = state.done + (pageReady ? 1 : 0);
      drawProgress(state);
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
      const ready = !entering && pageReady && !state.pending && !failed && settled && firstCompleteRendered;
      const version = tasks?.version ?? 0;
      if (ready && lastVersion === version) stableFrames += 1;
      else { stableFrames = 0; fadeAt = undefined; }
      lastVersion = version;
      if (!ready || stableFrames < 2 || shownMs < 1000 || document.hidden) {
        if (!entering && layer.alpha !== 1) { layer.alpha = 1; markDirty(); }
        return;
      }
      fadeAt ??= now;
      layer.alpha = Math.max(0, 1 - (now - fadeAt) / leaveMs);
      markDirty();
      if (layer.alpha > 0) return;
      if (art[0].visible && art[1].visible && (!preparedArt || preparedArt.logoPath !== displayedLogoPath)) {
        completedArt = {
          scene: selectedScene,
          isHouse: Boolean(selectedScene?.isHouse),
          logoPath: displayedLogoPath,
          textures: { ...sceneTextures, logo: art[1].texture },
        };
      }
      dispose();
      onComplete?.();
    },
  };
}
