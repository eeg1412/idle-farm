import { Container, Graphics, Sprite } from 'pixi.js';
import livestockVisuals from '../content/livestock-visuals.json' with { type: 'json' };
import { livestockFeedLayout, livestockLayout } from './livestock-layout.js';

export const livestockFrameSize = 320;
export const livestockIdleFrames = 4;
// There is no display floor: the stage timeline follows the real batch.
export const livestockSpecies = livestockVisuals;

const idleFrameMs = 300;
// Short-batch tiers: each shown state needs at least `stageMinMs`, plus one
// spare second. Full: N states; first/last: states 0 and N-1; else last only.
const stageMinMs = 1000;
const tierSpareMs = 1000;

function shownStages(duration, count) {
  if (duration >= count * stageMinMs + tierSpareMs) return Array.from({ length: count }, (_, index) => index);
  if (count > 1 && duration >= 2 * stageMinMs + tierSpareMs) return [0, count - 1];
  return [count - 1];
}
// Spread the three possible placements across the loop, including between frame ticks.
const idlePlacementStepMs = idleFrameMs * livestockIdleFrames / 3;
const harvestLeadMs = 3000;
const transitionMs = 300;
const animalRoot = { x: 138, y: 270 };

function smoothstep(progress) {
  const bounded = Math.max(0, Math.min(1, progress));
  return bounded * bounded * (3 - 2 * bounded);
}

function idleFrameAt(now, offsetMs = 0) {
  return Math.floor((Math.max(0, now) + offsetMs) / idleFrameMs) % livestockIdleFrames;
}

// The shared feed image is a separate ground layer in front of each stage's
// registered mouth, transformed by the same perspective as its animal.
function positionFeed(feed, shadow, feeding, texture, { animalScale, left, top }, baseAnimalScale) {
  shadow.clear();
  feed.visible = Boolean(feeding);
  if (!feeding) return;
  const geometry = livestockFeedLayout(feeding, texture, baseAnimalScale);
  feed.scale.set(animalScale * geometry.scale);
  feed.position.set(left + geometry.x * animalScale, top + geometry.y * animalScale);
  const ground = geometry.shadow;
  shadow.ellipse(ground.x, ground.y, ground.radiusX, ground.radiusY)
    .fill({ color: 0x2b2118, alpha: ground.alpha });
}

// The phase always follows the real batch.
export function sampleLivestockAnimation({
  batch, clock, now = clock, previousHarvestAt,
}) {
  const species = livestockSpecies[batch.id];
  const duration = Math.max(1, batch.end - batch.start);
  const lastStage = species.stages - 1;
  // Meat animals show their growth stages. Attached-product animals add one
  // state after their adult stage: adult without product, then with product.
  const shown = shownStages(duration, species.slaughter ? species.stages : species.stages + 1);
  if (shown.length === 1) {
    // Last-only: a steady mature animal (meat) or adult with its product
    // (attached); no per-batch harvest fade, so nothing flashes.
    return {
      stage: lastStage, idleFrame: idleFrameAt(now),
      animalAlpha: 1, productAlpha: species.slaughter ? 0 : 1,
    };
  }
  const elapsed = Math.max(0, clock - batch.start);
  const cycle = Math.floor(elapsed / duration);
  const phase = elapsed % duration;
  const state = shown[Math.min(shown.length - 1, Math.floor(phase * shown.length / duration))];
  // The product arrives within the last shown state: 3 s when it lasts that
  // long, otherwise the whole last state.
  const leadMs = Math.min(harvestLeadMs, duration / shown.length);
  const harvestProgress = phase - (duration - leadMs);
  const productAppeared = smoothstep(harvestProgress / transitionMs);
  const predictedHarvestAt = cycle > 0 ? batch.start + cycle * duration : -Infinity;
  const lastHarvestAt = Math.max(previousHarvestAt ?? -Infinity, predictedHarvestAt);
  const sinceHarvest = clock - lastHarvestAt;
  let productAlpha = productAppeared;
  if (sinceHarvest >= 0 && sinceHarvest < transitionMs) {
    productAlpha = 1 - smoothstep(sinceHarvest / transitionMs);
  }

  return {
    stage: Math.min(state, lastStage),
    idleFrame: idleFrameAt(now),
    animalAlpha: species.slaughter ? 1 - productAppeared : 1,
    productAlpha,
  };
}

export function mountLivestockAnimation(
  parent, textures, { x, y, width, height }, batch, previousHarvestAt,
) {
  const species = livestockSpecies[batch.id];
  const container = new Container();
  container.label = 'livestock-animation';
  container.eventMode = 'none';
  container.position.set(x, y);
  const clip = new Graphics().roundRect(0, 0, width, height, 10).fill(0xffffff);
  const scene = new Container();
  const factor = Math.max(width, height) / livestockFrameSize;
  scene.scale.set(factor);
  scene.position.set((width - livestockFrameSize * factor) / 2, (height - livestockFrameSize * factor) / 2);
  container.addChild(scene, clip);
  scene.mask = clip;

  for (const texture of [textures.barn, textures.feed, ...textures.stages.flat(), textures.product]) {
    texture.source.scaleMode = 'nearest';
  }
  const addSprite = (parent, texture, label) => {
    const sprite = new Sprite({ texture, roundPixels: true });
    sprite.label = label;
    sprite.eventMode = 'none';
    parent.addChild(sprite);
    return sprite;
  };
  const barn = addSprite(scene, textures.barn, 'livestock-barn');
  const layout = livestockLayout(batch.id);
  const bounds = species.product.bounds;
  const matureGrounding = species.grounding[species.stages - 1];
  const matureFeeding = species.feeding?.[species.stages - 1];
  const animals = layout.placements.map((placement, index) => {
    const group = new Container();
    group.label = 'livestock-group-' + index;
    group.eventMode = 'none';
    scene.addChild(group);
    const animalScale = layout.animalScale * placement.depth;
    const left = placement.x - animalRoot.x * animalScale;
    const top = placement.y - animalRoot.y * animalScale;
    const shadow = new Graphics();
    shadow.label = 'livestock-shadow';
    shadow.eventMode = 'none';
    group.addChild(shadow);
    const feedShadow = new Graphics();
    feedShadow.label = 'livestock-feed-shadow';
    feedShadow.eventMode = 'none';
    feedShadow.scale.set(animalScale);
    feedShadow.position.set(left, top);
    group.addChild(feedShadow);
    const feed = addSprite(group, textures.feed, 'livestock-feed');
    const idleOffsetMs = index * idlePlacementStepMs;
    const animal = addSprite(group, textures.stages[0][idleFrameAt(0, idleOffsetMs)], 'livestock-animal');
    animal.scale.set(animalScale);
    animal.position.set(left, top);

    const productScale = layout.productSize * placement.depth / Math.max(bounds.width, bounds.height);
    const productWidth = bounds.width * productScale;
    const productHeight = bounds.height * productScale;
    const feedSide = matureFeeding ? Math.sign(matureFeeding.x - animalRoot.x) || 1 : -1;
    const sideProductX = left + matureGrounding.x * animalScale - feedSide * (
      matureGrounding.radiusX * animalScale + 8 * placement.depth + productWidth / 2
    );
    const productGround = {
      // Meat is centered on each animal's registered stance, rather than the
      // asymmetric hoof span. A single large animal and its meat use x=160.
      x: species.slaughter ? placement.x : Math.max(
        16 + productWidth / 2, Math.min(
        livestockFrameSize - 16 - productWidth / 2,
        sideProductX,
      )),
      y: top + matureGrounding.y * animalScale + (species.slaughter ? 0 : 3 * placement.depth),
    };
    const productShadow = new Graphics();
    productShadow.label = 'livestock-product-shadow';
    productShadow.eventMode = 'none';
    // Let the lower body overlap its own ground shadow, keeping the ellipse
    // centered under the visible product instead of below its transparent pad.
    productShadow.ellipse(productGround.x, productGround.y - productHeight * 0.035,
      productWidth * 0.41, Math.max(2, Math.min(6, productWidth * 0.085)))
      .fill({ color: 0x2b2118, alpha: 0.36 });
    productShadow.alpha = 0;
    group.addChildAt(productShadow, 1);
    const product = addSprite(group, textures.product, 'livestock-product');
    product.scale.set(productScale);
    product.position.set(
      productGround.x - (bounds.x + bounds.width / 2) * productScale,
      productGround.y - (bounds.y + bounds.height) * productScale,
    );
    product.alpha = 0;
    return { animal, shadow, feed, feedShadow, product, productShadow, animalScale, left, top, idleOffsetMs };
  });

  let groundStage;
  const updateGroundLayers = (stage) => {
    if (groundStage === stage) return;
    const grounding = species.grounding[stage];
    for (const { shadow, feed, feedShadow, animalScale, left, top } of animals) {
      shadow.clear()
        .ellipse(left + grounding.x * animalScale, top + grounding.y * animalScale,
          grounding.radiusX * animalScale, grounding.radiusY * animalScale)
        .fill({ color: 0x2b2118, alpha: 0.45 });
      positionFeed(feed, feedShadow, species.feeding?.[stage], species.feedTexture,
        { animalScale, left, top }, layout.animalScale);
    }
    groundStage = stage;
  };
  updateGroundLayers(0);
  parent.addChild(container);

  return {
    container,
    environment: { scene, size: livestockFrameSize, layers: { barn }, actors: scene.children.slice(1) },
    update({ clock, now = clock }) {
      const sample = sampleLivestockAnimation({ batch, clock, now, previousHarvestAt });
      const stageTextures = textures.stages[sample.stage];
      updateGroundLayers(sample.stage);
      for (const { animal, shadow, product, productShadow, idleOffsetMs } of animals) {
        const frame = idleOffsetMs === 0 ? sample.idleFrame : idleFrameAt(now, idleOffsetMs);
        const texture = stageTextures[frame];
        if (animal.texture !== texture) animal.texture = texture;
        animal.alpha = sample.animalAlpha;
        shadow.alpha = sample.animalAlpha;
        product.alpha = sample.productAlpha;
        productShadow.alpha = sample.productAlpha;
      }
    },
    destroy() {
      if (container.destroyed) return;
      scene.mask = null;
      clip.destroy();
      container.destroy({ children: true });
    },
  };
}
