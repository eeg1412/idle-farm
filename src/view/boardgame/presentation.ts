import {
  Container,
  Graphics,
  Rectangle,
  Sprite,
  Texture,
  type FederatedPointerEvent,
} from '../../gl-ui/index.ts';
import { t } from '../../i18n/index.ts';
import {
  clearContainer,
  clearDynamicTextures,
  createDynamicCanvasTex,
  makePanelTex,
  makeText,
} from '../entertainment-ui.ts';
import {
  BG_PALETTE,
  clamp,
  type BoardGameClub,
  type OpeningAnimState,
  type TeamVisualStyle,
  type VictoryCue,
  type VictoryCueState,
} from './shared.ts';
import type { BoardGameTableKit } from './table-kit.ts';

// The opening banner and the victory cue drawn over a table.

function easeOutCubic(t: number): number {
  const k = clamp(t, 0, 1);
  const inv = 1 - k;
  return 1 - inv * inv * inv;
}

function easeInCubic(t: number): number {
  const k = clamp(t, 0, 1);
  return k * k * k;
}

function easeOutQuad(t: number): number {
  const k = clamp(t, 0, 1);
  const inv = 1 - k;
  return 1 - inv * inv;
}

function easeOutBack(t: number, overshoot = 1.70158): number {
  const k = clamp(t, 0, 1);
  const c3 = overshoot + 1;
  const x = k - 1;
  return 1 + c3 * x * x * x + overshoot * x * x;
}

export function createTablePresentation(club: BoardGameClub, kit: BoardGameTableKit) {
  const {
    presentationLayer,
    presentationDynamicTextures,
    finalResultRevealedRanks,
    hasActiveMatch,
    opts,
    openOverlay,
  } = club;
  const { computeLayoutMetrics } = kit;

  function clearPresentationLayer(): void {
    clearContainer(presentationLayer);
    clearDynamicTextures(presentationDynamicTextures);
    presentationLayer.eventMode = 'none';
  }

  function makeChampagneSheenTex(
    bucket: Texture[],
    width: number,
    height: number,
    peakAlpha = 0.44,
    label = 'bg-champagne-sheen',
  ): Texture {
    const w = Math.max(24, Math.ceil(width));
    const h = Math.max(16, Math.ceil(height));
    const slant = Math.round(Math.min(w * 0.32, h * 0.36));
    return createDynamicCanvasTex(bucket, w, h, label, (ctx, cw, ch) => {
      const grad = ctx.createLinearGradient(0, 0, cw, 0);
      grad.addColorStop(0, 'rgba(255, 236, 178, 0)');
      grad.addColorStop(0.28, `rgba(255, 228, 148, ${(peakAlpha * 0.48).toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(255, 248, 220, ${peakAlpha.toFixed(3)})`);
      grad.addColorStop(0.72, `rgba(255, 228, 148, ${(peakAlpha * 0.48).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(255, 236, 178, 0)');

      ctx.beginPath();
      ctx.moveTo(slant, 0);
      ctx.lineTo(cw, 0);
      ctx.lineTo(cw - slant, ch);
      ctx.lineTo(0, ch);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    });
  }

  // ── Opening & Victory Presentation Sequences ─────────────────────────────

  function clearAllPresentations(stop3d = true): void {
    club.openingAnim = null;
    club.victoryCue = null;
    club.finalResultHandle?.dispose();
    club.finalResultHandle = null;
    club.finalResultAnimStartAt = 0;
    club.finalResultAnimSkipped = false;
    finalResultRevealedRanks.clear();
    for (const table of club.tables) table.clearPresentation();
    clearPresentationLayer();
    if (stop3d) {
      for (const table of club.tables) {
        const board = table.board();
        board?.stopOpeningAnimation();
        board?.stopVictoryCelebration();
      }
    }
  }

  function buildOpeningPresentationNodes(startedAt: number, durationMs: number): OpeningAnimState | null {
    if (club.disposed || !hasActiveMatch()) return null;
    const { W, H, inset, usableW, isLandscape, sc, fs } = computeLayoutMetrics();

    clearPresentationLayer();
    presentationLayer.eventMode = 'passive';

    const bannerTopBound = inset.top + 48;
    const scrim = new Graphics();
    scrim.rect(0, 0, W, H).fill({ color: 0x0b0603, alpha: 1 });
    scrim.alpha = 0;
    scrim.eventMode = 'static';
    scrim.cursor = 'pointer';
    scrim.hitArea = new Rectangle(0, 0, W, H);
    scrim.on('pointertap', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      finishOpeningPresentation(performance.now());
    });
    presentationLayer.addChild(scrim);

    const bandH = isLandscape ? clamp(sc(96), 82, 110) : clamp(sc(90), 78, 102);
    const minCenterY = bannerTopBound + Math.round(bandH * 0.5) + 10;
    const maxCenterY = Math.max(minCenterY, H - inset.bottom - Math.round(bandH * 0.5) - 44);
    const centerY = clamp(Math.round(H * 0.44), minCenterY, maxCenterY);

    const bandBg = new Graphics();
    bandBg
      .rect(0, 0, W, bandH)
      .fill({ color: 0x1c130d, alpha: 0.88 })
      .rect(0, 3, W, Math.round(bandH * 0.44))
      .fill({ color: 0x3b2919, alpha: 0.28 });
    bandBg.pivot.set(0, Math.round(bandH * 0.5));
    bandBg.position.set(0, centerY);
    bandBg.scale.set(1, 0.06);
    bandBg.alpha = 0;
    bandBg.eventMode = 'none';
    presentationLayer.addChild(bandBg);

    let sheenSpr: Sprite | null = null;
    let sheenStartX = -160;
    let sheenEndX = W + 160;
    if (club.pulseFps > 0) {
      const sheenClip = new Container();
      sheenClip.position.set(0, centerY - Math.round(bandH * 0.5));
      sheenClip.eventMode = 'none';
      presentationLayer.addChild(sheenClip);

      const sheenMask = new Graphics();
      sheenMask.rect(0, 0, W, bandH).fill({ color: 0xffffff });
      sheenMask.eventMode = 'none';
      sheenClip.addChild(sheenMask);

      const sheenWrap = new Container();
      sheenWrap.mask = sheenMask;
      sheenWrap.eventMode = 'none';
      sheenClip.addChild(sheenWrap);

      const sheenW = clamp(Math.round(W * 0.22), 110, 210);
      const sheenTex = makeChampagneSheenTex(
        presentationDynamicTextures,
        sheenW,
        bandH,
        0.38,
        'bg-opening-sheen',
      );
      sheenSpr = new Sprite({ texture: sheenTex, roundPixels: true });
      sheenSpr.width = sheenW;
      sheenSpr.height = bandH;
      sheenSpr.alpha = 0;
      sheenSpr.eventMode = 'none';
      sheenStartX = -sheenW - 24;
      sheenEndX = W + 24;
      sheenSpr.position.set(sheenStartX, 0);
      sheenWrap.addChild(sheenSpr);
    }

    const halfW = W * 0.5;
    const topLine = new Graphics();
    topLine
      .moveTo(-halfW, 0)
      .lineTo(halfW, 0)
      .stroke({ color: BG_PALETTE.goldBright, width: 1.8, alpha: 0.96 });
    topLine.position.set(halfW, centerY - Math.round(bandH * 0.5));
    topLine.scale.set(0, 1);
    topLine.alpha = 0;
    topLine.eventMode = 'none';
    presentationLayer.addChild(topLine);

    const botLine = new Graphics();
    botLine
      .moveTo(-halfW, 0)
      .lineTo(halfW, 0)
      .stroke({ color: BG_PALETTE.goldBright, width: 1.8, alpha: 0.96 });
    botLine.position.set(halfW, centerY + Math.round(bandH * 0.5));
    botLine.scale.set(0, 1);
    botLine.alpha = 0;
    botLine.eventMode = 'none';
    presentationLayer.addChild(botLine);

    // Main title
    const titleContainer = new Container();
    titleContainer.position.set(Math.round(W * 0.5), centerY - Math.round(bandH * 0.16));
    titleContainer.alpha = 0;
    titleContainer.eventMode = 'none';
    presentationLayer.addChild(titleContainer);

    const titleFont = isLandscape ? clamp(fs(27), 22, 31) : clamp(fs(23), 20, 27);
    const bannerTitleStr = club.activeTable.openingTitle();
    const titleNode = makeText(bannerTitleStr, titleFont, 0xffe9a8, {
      bold: true,
      anchorX: 0.5,
      anchorY: 0.5,
      strokeColor: 0x1c0f06,
      strokeWidth: 3.4,
    });
    const maxTitleW = Math.max(160, usableW - 40);
    if (titleNode.width > maxTitleW) {
      titleNode.scale.set(maxTitleW / titleNode.width);
    }
    titleContainer.addChild(titleNode);

    // Single-line subtitle with refined gold diamonds & hairlines
    const subBaseY = centerY + Math.round(bandH * 0.24);
    const subContainer = new Container();
    subContainer.position.set(Math.round(W * 0.5), subBaseY);
    subContainer.alpha = 0;
    subContainer.eventMode = 'none';
    presentationLayer.addChild(subContainer);

    const subStr = club.activeTable.openingSubtitle();
    const subFont = isLandscape ? clamp(fs(13.5), 11.5, 15) : clamp(fs(12.5), 11, 14);
    const subText = makeText(subStr, subFont, BG_PALETTE.ivoryBright, {
      bold: true,
      anchorX: 0.5,
      anchorY: 0.5,
      strokeColor: 0x140b05,
      strokeWidth: 2.0,
    });
    const maxSubTextW = Math.max(150, usableW - 96);
    if (subText.width > maxSubTextW) {
      subText.scale.set(maxSubTextW / subText.width);
    }
    subContainer.addChild(subText);

    const halfTextW = subText.width * 0.5;
    const ornGap = 10;
    const diamondR = 3.2;
    const wingLen = isLandscape ? 32 : 18;
    const ornament = new Graphics();
    for (const dir of [-1, 1] as const) {
      const dx = dir * (halfTextW + ornGap + diamondR);
      ornament
        .moveTo(dx, -diamondR)
        .lineTo(dx + diamondR, 0)
        .lineTo(dx, diamondR)
        .lineTo(dx - diamondR, 0)
        .closePath()
        .fill({ color: BG_PALETTE.goldBright, alpha: 0.94 });
      const lineStart = dx + dir * (diamondR + 4);
      const lineEnd = lineStart + dir * wingLen;
      ornament
        .moveTo(lineStart, 0)
        .lineTo(lineEnd, 0)
        .stroke({ color: BG_PALETTE.bronzeLine, width: 1.1, alpha: 0.78 });
    }
    ornament.eventMode = 'none';
    subContainer.addChild(ornament);

    return {
      startedAt,
      durationMs,
      scrim,
      bandBg,
      topLine,
      botLine,
      sheenSpr,
      sheenStartX,
      sheenEndX,
      titleContainer,
      subContainer,
      subBaseY,
    };
  }

  function applyOpeningPresentationFrame(now: number): void {
    const st = club.openingAnim;
    if (!st) return;
    const p = clamp((now - st.startedAt) / Math.max(1, st.durationMs), 0, 1);

    if (p >= 1) {
      finishOpeningPresentation(now);
      return;
    }

    const simpleMode = club.pulseFps === 0;
    const inEnd = 0.22;
    const outStart = 0.78;

    if (p < inEnd) {
      const k = p / inEnd;
      const eOut = easeOutCubic(k);
      st.scrim.alpha = 0.34 * easeOutQuad(k);
      st.bandBg.scale.set(1, simpleMode ? 1 : 0.06 + 0.94 * eOut);
      st.bandBg.alpha = easeOutQuad(clamp(k * 1.2, 0, 1));
      st.topLine.scale.set(simpleMode ? 1 : eOut, 1);
      st.botLine.scale.set(simpleMode ? 1 : eOut, 1);
      st.topLine.alpha = easeOutQuad(k);
      st.botLine.alpha = easeOutQuad(k);
    } else if (p < outStart) {
      st.scrim.alpha = 0.34;
      st.bandBg.scale.set(1, 1);
      st.bandBg.alpha = 1;
      st.topLine.scale.set(1, 1);
      st.botLine.scale.set(1, 1);
      st.topLine.alpha = 1;
      st.botLine.alpha = 1;
    } else {
      const k = (p - outStart) / (1 - outStart);
      const eIn = easeInCubic(k);
      st.scrim.alpha = 0.34 * (1 - eIn);
      st.bandBg.scale.set(1, simpleMode ? 1 : Math.max(0.06, 1 - 0.9 * eIn));
      st.bandBg.alpha = 1 - eIn;
      st.topLine.scale.set(simpleMode ? 1 : Math.max(0.01, 1 - eIn), 1);
      st.botLine.scale.set(simpleMode ? 1 : Math.max(0.01, 1 - eIn), 1);
      st.topLine.alpha = 1 - eIn;
      st.botLine.alpha = 1 - eIn;
    }

    // Title entrance / settle / exit
    if (p < outStart) {
      const tk = clamp((p - 0.05) / 0.21, 0, 1);
      st.titleContainer.alpha = easeOutQuad(tk);
      const titleScale = simpleMode ? 1 : 1.22 - 0.22 * easeOutBack(tk, 1.1);
      st.titleContainer.scale.set(titleScale);

      const sk = clamp((p - 0.13) / 0.19, 0, 1);
      st.subContainer.alpha = easeOutQuad(sk);
      st.subContainer.y = st.subBaseY + (simpleMode ? 0 : Math.round(6 * (1 - easeOutCubic(sk))));
    } else {
      const k = (p - outStart) / (1 - outStart);
      const fade = 1 - easeOutQuad(k);
      st.titleContainer.alpha = fade;
      st.titleContainer.scale.set(1);
      st.subContainer.alpha = fade;
      st.subContainer.y = st.subBaseY;
    }

    // Diagonal champagne-gold sheen sweep during hold phase
    if (st.sheenSpr && !st.sheenSpr.destroyed) {
      const sp = (p - 0.24) / 0.5;
      if (sp >= 0 && sp <= 1) {
        const eased = easeOutQuad(sp);
        st.sheenSpr.x = st.sheenStartX + (st.sheenEndX - st.sheenStartX) * eased;
        const env = Math.sin(sp * Math.PI);
        st.sheenSpr.alpha = clamp(env * 1.15, 0, 1);
      } else {
        st.sheenSpr.alpha = 0;
      }
    }
  }

  function startOpeningPresentation(now: number): void {
    if (club.disposed || !hasActiveMatch()) return;
    const durationMs = club.speedMultiplier === 2 ? 950 : 1300;
    club.activeTable.board()?.startOpeningAnimation(club.speedMultiplier);
    opts.playSfx?.('matchStart');
    club.openingAnim = buildOpeningPresentationNodes(now, durationMs);
    applyOpeningPresentationFrame(now);
  }

  function finishOpeningPresentation(now: number): void {
    if (!club.openingAnim) return;
    club.openingAnim = null;
    clearPresentationLayer();
    for (const table of club.tables) table.board()?.stopOpeningAnimation();

    club.activeTable?.onOpeningFinished(now);
  }

  function buildVictoryCueNodes(
    startedAt: number,
    durationMs: number,
    lastTickAt: number,
    cue: VictoryCue,
  ): VictoryCueState | null {
    if (club.disposed || !hasActiveMatch()) return null;
    const { W, H, inset, usableW, isLandscape, sc } = computeLayoutMetrics();
    const { titleKey, winner } = cue;

    clearPresentationLayer();
    presentationLayer.eventMode = 'passive';

    const bannerTopBound = inset.top + 48;
    const clickLayer = new Graphics();
    clickLayer.rect(0, 0, W, H).fill({ color: 0x000000, alpha: 0.001 });
    clickLayer.eventMode = 'static';
    clickLayer.cursor = 'pointer';
    clickLayer.hitArea = new Rectangle(0, 0, W, H);
    clickLayer.on('pointertap', (ev: FederatedPointerEvent) => {
      ev.stopPropagation();
      finishVictoryCue(performance.now());
    });
    presentationLayer.addChild(clickLayer);

    const bw = clamp(isLandscape ? sc(344) : usableW - 32, 248, 396);
    const bh = isLandscape ? 64 : 60;
    const minY = bannerTopBound + Math.round(bh * 0.5) + 8;
    const maxY = Math.max(minY, H - inset.bottom - Math.round(bh * 0.5) - 56);
    const bannerBaseY = clamp(Math.round(H * 0.26), minY, maxY);

    const bannerRoot = new Container();
    bannerRoot.pivot.set(Math.round(bw * 0.5), Math.round(bh * 0.5));
    bannerRoot.position.set(Math.round(W * 0.5), bannerBaseY);
    bannerRoot.alpha = 0;
    bannerRoot.eventMode = 'none';
    presentationLayer.addChild(bannerRoot);

    const panel = makePanelTex(presentationDynamicTextures, bw, bh, {
      radius: 13,
      subCard: true,
      pad: 8,
      warmHighlight: true,
    });
    const panelSpr = new Sprite({ texture: panel.tex, roundPixels: true });
    panelSpr.position.set(-panel.pad, -panel.pad);
    panelSpr.eventMode = 'none';
    bannerRoot.addChild(panelSpr);

    let sheenSpr: Sprite | null = null;
    let sheenStartX = -100;
    let sheenEndX = bw + 100;
    if (club.pulseFps > 0) {
      const sheenMask = new Graphics();
      sheenMask.roundRect(2, 2, bw - 4, bh - 4, 11).fill({ color: 0xffffff });
      sheenMask.eventMode = 'none';
      bannerRoot.addChild(sheenMask);

      const sheenWrap = new Container();
      sheenWrap.mask = sheenMask;
      sheenWrap.eventMode = 'none';
      bannerRoot.addChild(sheenWrap);

      const sheenW = Math.round(bw * 0.34);
      const sheenTex = makeChampagneSheenTex(
        presentationDynamicTextures,
        sheenW,
        bh,
        0.46,
        'bg-victory-sheen',
      );
      sheenSpr = new Sprite({ texture: sheenTex, roundPixels: true });
      sheenSpr.width = sheenW;
      sheenSpr.height = bh;
      sheenSpr.alpha = 0;
      sheenSpr.eventMode = 'none';
      sheenStartX = -sheenW - 12;
      sheenEndX = bw + 12;
      sheenSpr.position.set(sheenStartX, 0);
      sheenWrap.addChild(sheenSpr);
    }

    // Team color badge + subtle trophy accent on the left; a draw has neither badge nor name
    const badgeR = 16;
    const badgeCx = 28;
    const badgeCy = Math.round(bh * 0.5);
    if (winner) {
      const badge = new Graphics();
      badge
        .circle(badgeCx, badgeCy, badgeR + 2)
        .fill({ color: BG_PALETTE.goldWarm, alpha: 0.25 })
        .circle(badgeCx, badgeCy, badgeR)
        .fill({ color: winner.style.main, alpha: 1 })
        .stroke({ color: BG_PALETTE.goldBright, width: 2.0, alpha: 0.96 });
      badge.eventMode = 'none';
      bannerRoot.addChild(badge);

      const trophyTex = opts.uiIcon('boardgame-trophy');
      if (trophyTex && !trophyTex.destroyed) {
        const tr = new Sprite({ texture: trophyTex, roundPixels: true });
        tr.width = 18;
        tr.height = 18;
        tr.position.set(badgeCx - 9, badgeCy - 9);
        tr.eventMode = 'none';
        bannerRoot.addChild(tr);
      } else {
        const innerDot = new Graphics();
        innerDot.circle(badgeCx, badgeCy, 5).fill({ color: winner.style.light, alpha: 0.95 });
        innerDot.eventMode = 'none';
        bannerRoot.addChild(innerDot);
      }
    }

    // Centered text stack in remaining area
    const textLeft = winner ? badgeCx + badgeR + 14 : 16;
    const textW = Math.max(120, bw - textLeft - 16);
    const textCenterX = textLeft + Math.round(textW * 0.5);

    const titleNode = makeText(
      t(titleKey),
      winner ? (isLandscape ? 19 : 17.5) : isLandscape ? 24 : 22,
      0xffe9a8,
      {
        bold: true,
        anchorX: 0.5,
        anchorY: 0.5,
        strokeColor: 0x1c0f06,
        strokeWidth: 2.6,
      },
    );
    if (titleNode.width > textW) titleNode.scale.set(textW / titleNode.width);
    titleNode.position.set(textCenterX, Math.round(bh * (winner ? 0.36 : 0.5)));
    bannerRoot.addChild(titleNode);

    if (winner) {
      const winnerNode = makeText(winner.name, isLandscape ? 13.5 : 12.5, BG_PALETTE.ivoryBright, {
        bold: true,
        anchorX: 0.5,
        anchorY: 0.5,
        strokeColor: 0x140b05,
        strokeWidth: 1.8,
      });
      if (winnerNode.width > textW) winnerNode.scale.set(textW / winnerNode.width);
      winnerNode.position.set(textCenterX, Math.round(bh * 0.72));
      bannerRoot.addChild(winnerNode);
    }

    return {
      startedAt,
      durationMs,
      lastTickAt,
      titleKey,
      winner,
      bannerRoot,
      bannerBaseY,
      sheenSpr,
      sheenStartX,
      sheenEndX,
    };
  }

  function applyVictoryCueFrame(now: number): void {
    const vc = club.victoryCue;
    if (!vc) return;
    vc.lastTickAt = now;
    const p = clamp((now - vc.startedAt) / Math.max(1, vc.durationMs), 0, 1);

    if (p >= 1) {
      finishVictoryCue(now);
      return;
    }

    const simpleMode = club.pulseFps === 0;
    if (p < 0.22) {
      const k = p / 0.22;
      vc.bannerRoot.alpha = easeOutQuad(k);
      const s = simpleMode ? 1 : 0.86 + 0.14 * easeOutBack(k, 1.35);
      vc.bannerRoot.scale.set(s);
      vc.bannerRoot.y = vc.bannerBaseY - (simpleMode ? 0 : Math.round(10 * (1 - easeOutCubic(k))));
    } else if (p < 0.82) {
      vc.bannerRoot.alpha = 1;
      vc.bannerRoot.scale.set(1);
      vc.bannerRoot.y = vc.bannerBaseY;
    } else {
      const k = (p - 0.82) / 0.18;
      vc.bannerRoot.alpha = 1 - easeInCubic(k);
      vc.bannerRoot.scale.set(1);
      vc.bannerRoot.y = vc.bannerBaseY - (simpleMode ? 0 : Math.round(6 * easeOutQuad(k)));
    }

    if (vc.sheenSpr && !vc.sheenSpr.destroyed) {
      const sp = (p - 0.16) / 0.6;
      if (sp >= 0 && sp <= 1) {
        vc.sheenSpr.x = vc.sheenStartX + (vc.sheenEndX - vc.sheenStartX) * easeOutQuad(sp);
        vc.sheenSpr.alpha = clamp(Math.sin(sp * Math.PI) * 1.15, 0, 1);
      } else {
        vc.sheenSpr.alpha = 0;
      }
    }
  }

  function startCue(cue: VictoryCue, now: number): void {
    if (club.disposed || !hasActiveMatch()) return;
    const durationMs = club.speedMultiplier === 2 ? 850 : 1150;
    club.victoryCue = buildVictoryCueNodes(now, durationMs, now, cue);
    applyVictoryCueFrame(now);
  }

  function startVictoryCue(
    winnerSeat: number,
    style: TeamVisualStyle,
    winnerName: string,
    now: number,
  ): void {
    startCue(
      {
        titleKey: 'boardgame.result.victoryBanner',
        winner: { seat: winnerSeat, style, name: winnerName },
      },
      now,
    );
  }

  /** The same banner without a winner; the final result opens after it all the same. */
  function startDrawCue(titleKey: string, now: number): void {
    startCue({ titleKey, winner: null }, now);
  }

  function finishVictoryCue(now: number): void {
    if (!club.victoryCue) return;
    club.victoryCue = null;
    clearPresentationLayer();
    // Keep 3D winner celebration hopping as background ambiance until returnToLobby / startNewMatch
    club.finalResultAnimStartAt = now;
    club.finalResultAnimSkipped = false;
    finalResultRevealedRanks.clear();
    openOverlay({ kind: 'finalResult' });
  }

  function rebuildPresentation(): void {
    if (club.disposed) return;
    const now = performance.now();
    if (club.openingAnim !== null) {
      const { startedAt, durationMs } = club.openingAnim;
      club.openingAnim = buildOpeningPresentationNodes(startedAt, durationMs);
      applyOpeningPresentationFrame(now);
    } else if (club.victoryCue !== null) {
      const { startedAt, durationMs, lastTickAt, titleKey, winner } = club.victoryCue;
      club.victoryCue = buildVictoryCueNodes(startedAt, durationMs, lastTickAt, {
        titleKey,
        winner: winner && {
          ...winner,
          name: club.activeTable?.seatName(winner.seat) ?? winner.name,
        },
      });
      applyVictoryCueFrame(now);
    } else {
      clearPresentationLayer();
    }
  }

  return {
    clearAllPresentations,
    applyOpeningPresentationFrame,
    startOpeningPresentation,
    finishOpeningPresentation,
    applyVictoryCueFrame,
    startVictoryCue,
    startDrawCue,
    finishVictoryCue,
    rebuildPresentation,
  };
}

export type BoardGamePresentation = ReturnType<typeof createTablePresentation>;
