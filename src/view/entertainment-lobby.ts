import { Container, Sprite, type Texture } from '../gl-ui/index.ts';
import {
  ENTERTAINMENT_PALETTE,
  createDynamicCanvasTex,
  createTextureButton,
  makeText,
  type ButtonTexTriplet,
  type EntertainmentViewport,
  type ScrollContainerHandle,
  type TextureButtonOptions,
} from './entertainment-ui.ts';

// Lobby sizing, header bar and option rows shared by the Mahjong Parlor and the Board Game Club.
// Both lobbies read every size from here so they always match; each one draws its own cards.

const LOBBY_IVORY = 0xf7ebd6;
const LOBBY_INK_ON_GOLD = 0x1e1308;

export type EntertainmentLobbyLayout = ReturnType<typeof computeEntertainmentLobbyLayout>;

export function computeEntertainmentLobbyLayout(viewport: EntertainmentViewport) {
  const W = viewport.width;
  const H = viewport.height;
  const { inset } = viewport;
  const usableW = Math.max(300, W - inset.left - inset.right);
  const usableH = Math.max(420, H - inset.top - inset.bottom);
  const isLandscape = W >= 720 && W > H;
  const contentW = isLandscape
    ? Math.min(1180, Math.round(usableW * 0.86))
    : Math.min(540, usableW - 18);
  const scale = isLandscape
    ? Math.max(0.95, Math.min(1.42, Math.min(contentW / 860, (usableH - 64) / 560)))
    : Math.max(0.88, Math.min(1.18, usableW / 390));
  const lsc = (v: number): number => Math.max(1, Math.round(v * scale));
  const lfs = (v: number): number => Math.max(10, Math.round(v * scale * 10) / 10);

  // Room kept around panels so their drop shadows are not clipped by the scroll area.
  const panelPad = 12;
  const headerH = lsc(56);
  const bodyTop = inset.top + headerH;
  const scrollW = Math.min(usableW, contentW + panelPad * 2);
  const innerW = Math.min(contentW, scrollW - panelPad * 2);
  const optionTrayPad = 4;
  const optionLabelH = lsc(25);
  const optionBtnH = lsc(42);
  const optionTrayH = optionBtnH + optionTrayPad * 2;

  return {
    W,
    H,
    inset,
    usableW,
    isLandscape,
    lsc,
    lfs,
    headerH,
    bodyTop,
    bodyAvailH: Math.max(200, H - bodyTop - inset.bottom),
    scrollX: Math.round(inset.left + (usableW - scrollW) * 0.5),
    scrollW,
    innerW,
    panelX: Math.round((scrollW - innerW) * 0.5),
    /** Options and opponents sit side by side instead of stacking. */
    wide: innerW >= lsc(560),
    sizes: {
      panelPad,
      panelPadX: lsc(18),
      panelRadius: lsc(14),
      cardRadius: lsc(12),
      sectionGap: lsc(10),
      optionTopPad: lsc(9),
      optionLabelH,
      optionLabelFont: lfs(16.5),
      optionTrayPad,
      optionTrayH,
      optionTrayR: lsc(11),
      optionBlockH: optionLabelH + optionTrayH,
      optionColGap: lsc(18),
      optionRowGap: lsc(10),
      optionBtnH,
      optionBtnR: lsc(9),
      optionBtnGap: lsc(8),
      optionFont: lfs(17.5),
      opponentHeaderH: lsc(44),
      opponentTitleFont: lfs(17),
      opponentCardGap: lsc(14),
      opponentPanelBottom: lsc(12),
      randomBtnW: lsc(132),
      randomBtnH: lsc(34),
      randomBtnR: lsc(9),
      randomIcon: lsc(17),
      randomFont: lfs(14),
      // Side-by-side opponent card
      cardAvatar: lsc(94),
      cardNameFont: lfs(20),
      cardChangeInset: lsc(13),
      cardChangeH: lsc(40),
      cardChangeR: lsc(9),
      cardChangeBottom: lsc(9),
      cardChangeFont: lfs(15.5),
      // Stacked opponent row
      rowH: lsc(104),
      rowGap: lsc(10),
      rowAvatar: lsc(70),
      rowNameFont: lfs(18),
      rowChangeW: lsc(74),
      rowChangeH: lsc(40),
      rowChangeR: lsc(9),
      rowChangeFont: lfs(14),
      startW: Math.min(lsc(368), innerW),
      startH: lsc(56),
      startFont: lfs(21),
    },
  };
}

/** Width of one option block when `columns` of them share a panel row. */
export function lobbyOptionBlockWidth(layout: EntertainmentLobbyLayout, columns: number): number {
  const { panelPadX, optionColGap } = layout.sizes;
  return Math.floor(
    (layout.innerW - panelPadX * 2 - optionColGap * (columns - 1)) / columns,
  );
}

export function lobbyOptionButtonWidth(layout: EntertainmentLobbyLayout, blockW: number): number {
  const { optionTrayPad, optionBtnGap } = layout.sizes;
  return Math.floor((blockW - optionTrayPad * 2 - optionBtnGap) * 0.5);
}

export function createLobbyButton(
  layout: EntertainmentLobbyLayout,
  opts: TextureButtonOptions,
): Container {
  return createTextureButton({
    ...opts,
    iconGap: layout.lsc(6),
    labelReserve: layout.lsc(18),
    minLabelWidth: 24,
    disabledTextColor: opts.disabledTextColor ?? 0xa59e92,
    contentShiftY: (opts.pad ?? 0) > 0 ? 0 : -1,
    pressShiftY: 1.5,
    disabledAlpha: 0.72,
  });
}

/** Full-width walnut bar with the exit button, the building's sign and title, and the statistics and rules buttons. */
export function buildLobbyHeader(
  layer: Container,
  layout: EntertainmentLobbyLayout,
  opts: {
    bucket: Texture[];
    makeButtonTextures: (w: number, h: number, r: number) => ButtonTexTriplet;
    title: string;
    signIcon?: Texture;
    exitLabel: string;
    exitIcon?: Texture;
    onExit: () => void;
    statsLabel: string;
    statsIcon?: Texture;
    onStats: () => void;
    rulesLabel: string;
    rulesIcon?: Texture;
    onRules: () => void;
    markDirty: () => void;
  },
): void {
  const { W, inset, usableW, headerH, bodyTop, lsc, lfs } = layout;
  const headerY = inset.top;

  const barTex = createDynamicCanvasTex(
    opts.bucket,
    16,
    bodyTop + 8,
    'entertainment-lobby-header',
    (ctx, w) => {
      const grad = ctx.createLinearGradient(0, 0, 0, bodyTop);
      grad.addColorStop(0, 'rgba(38, 28, 21, 0.96)');
      grad.addColorStop(0.65, 'rgba(29, 21, 15, 0.96)');
      grad.addColorStop(1, 'rgba(23, 16, 11, 0.98)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, bodyTop);

      // Soft bottom drop shadow
      const shGrad = ctx.createLinearGradient(0, bodyTop, 0, bodyTop + 8);
      shGrad.addColorStop(0, 'rgba(0, 0, 0, 0.48)');
      shGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = shGrad;
      ctx.fillRect(0, bodyTop, w, 8);

      // Antique bronze lower trim
      ctx.fillStyle = '#a8844c';
      ctx.fillRect(0, bodyTop - 1.6, w, 1.6);
    },
  );
  const barSpr = new Sprite({ texture: barTex, roundPixels: true });
  barSpr.width = W;
  barSpr.height = bodyTop + 8;
  barSpr.eventMode = 'none';
  layer.addChild(barSpr);

  const narrow = usableW < 460;
  const btnW = narrow ? lsc(96) : lsc(132);
  const btnH = lsc(40);
  const sidePad = lsc(14);
  const btnY = headerY + Math.round((headerH - btnH) * 0.5);
  const btnGap = lsc(8);
  // The title is centered, so the wider side is kept free on both sides of it.
  const titleRoom = (sideW: number): number => usableW - (sideW + sidePad) * 2 - lsc(24);
  // Without room for two labelled buttons, the right pair shows icons and spans the exit button's width.
  const labelled = titleRoom(btnW * 2 + btnGap) >= lsc(170);
  const pairBtnW = labelled ? btnW : Math.floor((btnW - btnGap) * 0.5);
  const pairW = pairBtnW * 2 + btnGap;
  const textures = opts.makeButtonTextures(btnW, btnH, lsc(10));
  const pairTextures = labelled ? textures : opts.makeButtonTextures(pairBtnW, btnH, lsc(10));
  const addSideButton = (
    x: number,
    label: string,
    icon: Texture | undefined,
    onTap: () => void,
    paired = false,
  ) => {
    const iconOnly = paired && !labelled && Boolean(icon && !icon.destroyed);
    const btn = createLobbyButton(layout, {
      width: paired ? pairBtnW : btnW,
      height: btnH,
      textures: paired ? pairTextures : textures,
      label: iconOnly ? undefined : label,
      icon,
      iconSize: iconOnly ? lsc(24) : lsc(18),
      fontSize: lfs(narrow ? 13 : 15),
      textColor: LOBBY_IVORY,
      onTap,
      markDirty: opts.markDirty,
    });
    btn.position.set(x, btnY);
    layer.addChild(btn);
  };
  addSideButton(inset.left + sidePad, opts.exitLabel, opts.exitIcon, opts.onExit);
  const pairX = W - inset.right - sidePad - pairW;
  addSideButton(pairX, opts.statsLabel, opts.statsIcon, opts.onStats, true);
  addSideButton(pairX + pairBtnW + btnGap, opts.rulesLabel, opts.rulesIcon, opts.onRules, true);

  const titleGroup = new Container();
  titleGroup.eventMode = 'none';
  const signSize = lsc(30);
  let titleX = 0;
  if (opts.signIcon && !opts.signIcon.destroyed && usableW >= 360) {
    const signSpr = new Sprite({ texture: opts.signIcon, roundPixels: true });
    signSpr.width = signSize;
    signSpr.height = signSize;
    titleGroup.addChild(signSpr);
    titleX = signSize + lsc(8);
  }
  const titleText = makeText(opts.title, lfs(narrow ? 18 : 22), ENTERTAINMENT_PALETTE.goldBright, {
    bold: true,
    strokeColor: 0x140c06,
    strokeWidth: 2.6,
  });
  const maxTitleW = Math.max(80, titleRoom(Math.max(btnW, pairW)) - titleX);
  if (titleText.width > maxTitleW) titleText.scale.set(maxTitleW / titleText.width);
  const rowH = Math.max(signSize, Math.ceil(titleText.height));
  titleText.position.set(titleX, Math.round((rowH - titleText.height) * 0.5));
  titleGroup.addChild(titleText);
  titleGroup.position.set(
    Math.round(inset.left + (usableW - titleX - titleText.width) * 0.5),
    headerY + Math.round((headerH - rowH) * 0.5),
  );
  layer.addChild(titleGroup);
}

export type LobbyOptionChoice = { label: string; active: boolean; onTap: () => void };

/** A section label above a recessed tray holding two mutually exclusive buttons. */
export function buildLobbyOption(
  parent: Container,
  layout: EntertainmentLobbyLayout,
  opts: {
    x: number;
    y: number;
    label: string;
    buttonWidth: number;
    trayTexture: Texture;
    activeTextures: ButtonTexTriplet;
    idleTextures: ButtonTexTriplet;
    choices: readonly [LobbyOptionChoice, LobbyOptionChoice];
    markDirty: () => void;
  },
): void {
  const { sizes } = layout;
  const labelNode = makeText(opts.label, sizes.optionLabelFont, 0xeddcc0, { bold: true });
  labelNode.position.set(opts.x + 2, opts.y);
  parent.addChild(labelNode);

  const trayY = opts.y + sizes.optionLabelH;
  const traySpr = new Sprite({ texture: opts.trayTexture, roundPixels: true });
  traySpr.position.set(opts.x, trayY);
  traySpr.eventMode = 'none';
  parent.addChild(traySpr);

  opts.choices.forEach((choice, idx) => {
    const btn = createLobbyButton(layout, {
      width: opts.buttonWidth,
      height: sizes.optionBtnH,
      textures: choice.active ? opts.activeTextures : opts.idleTextures,
      label: choice.label,
      fontSize: sizes.optionFont,
      textColor: choice.active ? LOBBY_INK_ON_GOLD : LOBBY_IVORY,
      onTap: choice.onTap,
      markDirty: opts.markDirty,
    });
    btn.position.set(
      opts.x + sizes.optionTrayPad + idx * (opts.buttonWidth + sizes.optionBtnGap),
      trayY + sizes.optionTrayPad,
    );
    parent.addChild(btn);
  });
}

/** Sets the scroll range and moves short content slightly down from the header. */
export function settleLobbyScroll(
  layout: EntertainmentLobbyLayout,
  scroll: ScrollContainerHandle,
  contentH: number,
): void {
  const { bodyTop, bodyAvailH, lsc } = layout;
  scroll.setContentHeight(contentH);
  if (contentH >= bodyAvailH) return;
  const extraY = Math.min(lsc(22), Math.round((bodyAvailH - contentH) * 0.34));
  if (extraY > 0) scroll.root.y = bodyTop + extraY;
}
