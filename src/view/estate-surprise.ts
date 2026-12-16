import { CanvasTextMetrics, Container, Graphics, Rectangle, Sprite, Text, Texture } from '../gl-ui/index.ts';
import { itemName } from '../i18n/game-text.ts';
import { localeTypography, t } from '../i18n/index.ts';
import { assetUrl, reportAssetLoadFailure } from './asset-url.ts';
import { compact } from './numbers.ts';

const balloonPaths = ['red', 'blue', 'gold'].map((color) => `art/estate/surprise-balloon-${color}.webp`);
const routeLeft = 0.10;
const routeWidth = 0.80;
const bobHeight = 4;
const popMs = 240;
const feedbackHoldMs = 1600;
const feedbackFadeMs = 300;
const feedbackMargin = 8;
const feedbackPadding = 4;
const feedbackFontSize = 14;
const iconSize = 16;
const iconGap = 4;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function estateSurpriseAssetPaths() {
  return [...balloonPaths];
}

function balloonPose(balloon, width) {
  const phase = (balloon.phase + balloon.elapsed * 0.000018) % (routeWidth * 2);
  return {
    x: routeLeft + Math.min(phase, routeWidth * 2 - phase),
    y: balloon.lane + bobHeight * Math.sin(balloon.elapsed * Math.PI * 2 / 2800) / width,
    rotation: 3.5 * Math.PI / 180 * Math.sin(balloon.elapsed * Math.PI * 2 / 3600),
  };
}

function feedbackText(reward) {
  if (reward.kind === 'progress') {
    return t('estate.surprise.progress', { itemName: itemName(reward.itemId), seconds: compact(reward.durationMs / 1000) });
  }
  return t(`estate.surprise.${reward.kind}`, { count: compact(reward.amount) });
}

// State contains only transient route and feedback data. UI nodes and requests belong to this mount.
export function mountEstateSurprise(parent, {
  width, height, hudBottom = 0, state, canSpawn, onClaim, isBlocked,
  getImage, loadImage, getIcon, loadIcon, markDirty, flight = null,
}) {
  const spriteWidth = clamp(width * 0.1, 30, 34);
  const spriteHeight = spriteWidth * 1.5;
  const hitWidth = 48;
  const hitHeight = 56;
  const layer = parent.addChild(new Container({ label: 'estate-surprise', eventMode: 'passive' }));
  const shadow = layer.addChild(new Graphics({ label: 'estate-surprise-shadow', eventMode: 'none' })
    .ellipse(0, 0, 12, 3).fill({ color: 0x29221c, alpha: 0.12 }));
  const actor = layer.addChild(new Container({ label: 'estate-surprise-balloon', eventMode: 'none' }));
  actor.hitArea = new Rectangle(-hitWidth / 2, (spriteHeight - hitHeight) / 2, hitWidth, hitHeight);
  actor.cursor = 'pointer';
  const sprite = actor.addChild(new Sprite({ roundPixels: true, eventMode: 'none' }));
  sprite.anchor.set(0.5, 0);
  const caption = layer.addChild(new Container({ label: 'estate-surprise-feedback', eventMode: 'none' }));
  const label = caption.addChild(new Text({
    style: {
      fontFamily: localeTypography().fontFamily, fontSize: feedbackFontSize, fontWeight: '800',
      fill: 0xfff6d6, stroke: { color: 0x3d2a19, width: 2, join: 'round' },
    },
  }));
  label.anchor.set(0, 0.5);
  const icon = caption.addChild(new Sprite({ roundPixels: true }));
  icon.anchor.set(0, 0.5);
  shadow.visible = actor.visible = caption.visible = icon.visible = false;

  let viewportTop = 0;
  let viewportHeight = 0;
  let lastNow;
  let active = false;
  let imageSkin;
  let imageUrl;
  let imageTexture;
  let feedback;
  let halfCaptionWidth = 0;

  function loadBalloon(url) {
    imageUrl = url;
    imageTexture = getImage?.(url);
    if (imageTexture && !imageTexture.destroyed) return;
    void loadImage(url).then((texture) => {
      if (layer.destroyed || imageUrl !== url || !texture || texture.destroyed) return;
      imageTexture = texture;
      markDirty();
    }, () => {});
  }

  function selectBalloon(skin) {
    imageSkin = skin;
    let url;
    try {
      url = assetUrl(balloonPaths[skin]);
    } catch {
      imageUrl = imageTexture = undefined;
      reportAssetLoadFailure();
      return;
    }
    loadBalloon(url);
  }

  function mountFeedback(next) {
    feedback = next;
    icon.texture = Texture.EMPTY;
    icon.visible = false;
    if (!next) return;
    const { reward } = next;
    const withIcon = reward.kind === 'progress';
    const iconRoom = withIcon ? iconSize + iconGap : 0;
    const textRoom = Math.max(1, width - 2 * (feedbackMargin + feedbackPadding) - iconRoom);
    label.text = feedbackText(reward);
    const measuredWidth = CanvasTextMetrics.measureText(label.text, label.style).width;
    label.scale.set(Math.max(0.25, Math.min(1, textRoom / measuredWidth)));
    halfCaptionWidth = Math.min(width / 2 - feedbackMargin, feedbackPadding + (label.width + iconRoom) / 2);
    icon.x = feedbackPadding - halfCaptionWidth;
    label.x = icon.x + iconRoom;
    if (!withIcon) return;
    const showIcon = (texture) => {
      if (layer.destroyed || state.feedback !== next || feedback !== next || !texture || texture.destroyed) return;
      icon.texture = texture;
      icon.width = icon.height = iconSize;
      icon.visible = true;
      markDirty();
    };
    const cached = getIcon?.(reward.itemId);
    if (cached && !cached.destroyed) showIcon(cached);
    else void loadIcon?.(reward.itemId).then(showIcon, () => {});
  }

  function paint(animate = false) {
    const wasActorVisible = actor.visible;
    const wasShadowVisible = shadow.visible;
    const wasCaptionVisible = caption.visible;
    const balloon = state.balloon;
    const nextFeedback = state.feedback;
    if (feedback !== nextFeedback) mountFeedback(nextFeedback);
    const pop = !balloon && nextFeedback && nextFeedback.elapsed < popMs ? nextFeedback : undefined;
    const pose = pop?.pose ?? (balloon && (flight ? flight.pose(balloon) : balloonPose(balloon, width)));
    const skin = pop?.skin ?? balloon?.skin;
    if (flight) {
      flight.paint(pose, skin, pop ? pop.elapsed / popMs : 0, Boolean(active && balloon && !balloon.pending));
    } else if (skin !== undefined && imageSkin !== skin) selectBalloon(skin);
    const y = pose?.y * width;
    const screenBottom = viewportTop + viewportHeight;
    const ready = Boolean(!flight && pose && imageTexture && !imageTexture.destroyed);
    actor.visible = ready && y + hitHeight > viewportTop && y < screenBottom;
    actor.eventMode = actor.visible && balloon && !balloon.pending && active && !isBlocked?.() ? 'static' : 'none';
    const groundY = (balloon?.lane ?? pop?.lane) * width + spriteHeight + 22;
    shadow.visible = ready && groundY + 3 > viewportTop && groundY - 3 < screenBottom;
    if (actor.visible) {
      if (sprite.texture !== imageTexture) {
        sprite.texture = imageTexture;
        sprite.width = spriteWidth;
        sprite.height = spriteHeight;
      }
      const popProgress = pop ? pop.elapsed / popMs : 0;
      actor.position.set(pose.x * width, y - 8 * popProgress);
      actor.rotation = pose.rotation;
      actor.scale.set(1 + 0.14 * Math.sin(Math.PI * popProgress));
      actor.alpha = 1 - popProgress;
    }
    if (shadow.visible) {
      shadow.position.set(pose.x * width + 6, groundY);
      shadow.alpha = pop ? 1 - pop.elapsed / popMs : 1;
    }
    const anchor = nextFeedback && flight?.anchor(nextFeedback.pose);
    const captionX = nextFeedback && (anchor?.x ?? nextFeedback.x * width);
    const captionY = nextFeedback && (anchor?.y ?? nextFeedback.y * width) - 12 - 24 * Math.min(1, nextFeedback.elapsed / popMs);
    caption.visible = Boolean(nextFeedback && captionX >= 0 && captionX <= width &&
      captionY + iconSize > viewportTop && captionY - iconSize < screenBottom);
    if (caption.visible) {
      const margin = feedbackMargin + halfCaptionWidth;
      caption.position.set(clamp(captionX, margin, width - margin), captionY);
      caption.alpha = 1 - clamp((nextFeedback.elapsed - feedbackHoldMs) / feedbackFadeMs, 0, 1);
    }
    return actor.visible !== wasActorVisible || shadow.visible !== wasShadowVisible ||
      caption.visible !== wasCaptionVisible || (animate && (actor.visible || shadow.visible || caption.visible));
  }

  function spawn() {
    const top = viewportTop + hudBottom + spriteHeight + bobHeight;
    const bottom = Math.min(height, viewportTop + viewportHeight * 0.88) - spriteHeight - bobHeight;
    if (!flight && bottom < top) return;
    const offset = 0.04 + Math.random() * 0.72;
    state.balloon = {
      skin: Math.floor(Math.random() * balloonPaths.length),
      lane: flight ? flight.lane() : (top + Math.random() * (bottom - top)) / width,
      phase: Math.random() < 0.5 ? offset : routeWidth * 2 - offset,
      elapsed: 0,
      pending: false,
    };
  }

  async function claim(event?) {
    const balloon = state.balloon;
    if (!active || !balloon || balloon.pending || (event && event.button !== 0) || isBlocked?.()) return;
    const pose = flight ? flight.pose(balloon) : balloonPose(balloon, width);
    const click = flight ? flight.anchor(pose) : layer.toLocal(event.global);
    balloon.pending = true;
    actor.eventMode = 'none';
    event?.stopPropagation();
    try {
      const reward = await onClaim();
      if (!reward?.ok || state.balloon !== balloon) return;
      state.balloon = null;
      state.feedback = {
        x: click.x / width, y: click.y / width, pose, lane: balloon.lane,
        skin: balloon.skin, reward, elapsed: 0,
      };
    } catch {
      // The caller owns save error feedback. A failed claim leaves the same balloon available.
    } finally {
      balloon.pending = false;
      if (!layer.destroyed) {
        paint();
        markDirty();
      }
    }
  }
  if (!flight) actor.on('pointertap', claim);

  return {
    claim: () => flight && claim(),
    setViewport(scroll, visibleHeight) {
      viewportTop = scroll;
      viewportHeight = visibleHeight;
      paint();
    },
    update(now, enabled = true) {
      active = enabled;
      const elapsed = enabled && lastNow !== undefined ? Math.max(0, now - lastNow) : 0;
      lastNow = enabled ? now : undefined;
      if (enabled) {
        if (state.balloon && !state.balloon.pending) state.balloon.elapsed += elapsed;
        if (state.feedback) {
          state.feedback.elapsed += elapsed;
          if (state.feedback.elapsed >= feedbackHoldMs + feedbackFadeMs) state.feedback = null;
        }
        if (!state.balloon && !state.feedback && canSpawn()) spawn();
      }
      return paint(elapsed > 0 && (!state.balloon?.pending || Boolean(state.feedback)));
    },
    pause() {
      active = false;
      lastNow = undefined;
      actor.eventMode = 'none';
    },
    retryFailedAssets(keys) {
      if (imageUrl && keys.has('image:' + imageUrl)) loadBalloon(imageUrl);
    },
  };
}
