import type {
  HouseTest, HouseTestGroup, HouseTestItem, HouseTestMode, HouseTestReason, HouseTestStatus,
} from '../harbor/interior/house-test.ts';
import type { VisitRole } from '../harbor/interior/visit.ts';

export type HouseDevelopmentPanel = {
  readonly isOpen: boolean;
  open(): void;
  close(): void;
  // Call once a frame while open.
  refresh(): void;
  contains(target: EventTarget | null): boolean;
  destroy(): void;
};

export type HouseDevelopmentPanelOptions = {
  document: Document;
  test: HouseTest;
  guests: () => readonly { readonly role: VisitRole; readonly label: string }[];
  furnitureName: (id: string) => string;
  // Opened or closed.
  onToggle: () => void;
};

const groupLabels: Record<HouseTestMode, Partial<Record<HouseTestGroup, string>>> = {
  alone: {
    use: '使用', device: '坐沙发看电视、听音乐', sleep: '睡觉', meal: '做饭与用餐',
  },
  guest: {
    pair: '一起使用', company: '客人使用，庄园主陪同', device: '一起看电视、听音乐',
    sofaTalk: '沙发聊天', tableTalk: '餐桌聊天', meal: '两人份做饭与用餐',
  },
};

const reasonLabels: Record<HouseTestReason, string> = {
  welcome: '等待迎宾结束',
  talking: '等待机器人对话结束',
  coming: '等待客人进门',
  leaving: '等待客人离开',
  vacant: '房屋未达入住条件',
  guestAwake: '客人在时不睡觉',
  noGuest: '客人没有来',
  noSofa: '同房间没有沙发',
  noCounter: '没有灶台',
  noTable: '没有餐桌',
  gone: '家具已不在屋内',
  blocked: '走不到',
  interrupted: '途中中断',
};

const PANEL_STYLES = `
  dialog[data-house-development-panel][open] {
    box-sizing: border-box;
    position: fixed;
    z-index: 1;
    inset: auto auto calc(8px + env(safe-area-inset-bottom)) calc(8px + env(safe-area-inset-left));
    margin: 0;
    width: fit-content;
    max-width: min(560px, calc(100% - 16px - env(safe-area-inset-left) - env(safe-area-inset-right)));
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    padding: 6px;
    border: 1px solid #8d7758;
    border-radius: 12px;
    color: #2d2216;
    background: #fff8e9;
    color-scheme: light;
    font: 16px/1.45 system-ui, sans-serif;
    touch-action: manipulation;
  }

  dialog[data-house-development-panel] :is(button, select) {
    box-sizing: border-box;
    min-width: 48px;
    max-width: 100%;
    min-height: 44px;
    padding: 4px 8px;
    border: 1px solid #8d7758;
    border-radius: 6px;
    color: inherit;
    background: #f5e6ca;
    font: inherit;
    text-align: start;
  }

  dialog[data-house-development-panel] select[data-furniture] {
    flex: 1 1 180px;
    min-width: 0;
  }

  dialog[data-house-development-panel] select[data-guest] {
    flex: 1 1 130px;
    min-width: 0;
  }

  dialog[data-house-development-panel] :is(button, select):disabled {
    opacity: 0.55;
  }

  dialog[data-house-development-panel] :focus-visible {
    outline: 2px solid #3f5d42;
    outline-offset: 2px;
  }

  dialog[data-house-development-panel] [role="status"] {
    margin: 0;
    padding: 0 4px;
  }

  dialog[data-house-development-panel] [role="status"]:empty {
    display: none;
  }
`;

export function mountHouseDevelopmentPanel({
  document, test, guests, furnitureName, onToggle,
}: HouseDevelopmentPanelOptions): HouseDevelopmentPanel {
  const style = document.createElement('style');
  style.textContent = PANEL_STYLES;

  const dialog = document.createElement('dialog');
  dialog.dataset.houseDevelopmentPanel = '';
  dialog.setAttribute('aria-label', '室内测试');

  const mode = createSelect('使用方式');
  addOptions(mode, [['alone', '单独'], ['guest', '和客人一起']]);
  const furniture = createSelect('家具');
  furniture.dataset.furniture = '';
  const replay = createButton('播放');
  const guest = createSelect('访客');
  guest.dataset.guest = '';
  const call = createButton('客人来访');
  const dismiss = createButton('客人离开');
  const exit = createButton('退出');
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  dialog.append(mode, furniture, replay, guest, call, dismiss, exit, status);

  let items: readonly HouseTestItem[] = [];
  let shownStatus: HouseTestStatus | undefined;

  mode.addEventListener('change', listFurniture);
  furniture.addEventListener('change', play);
  replay.addEventListener('click', play);
  call.addEventListener('click', () => test.callGuest(chosenGuest()));
  dismiss.addEventListener('click', () => test.dismissGuest());
  exit.addEventListener('click', close);
  for (const type of ['keydown', 'keyup', 'keypress']) {
    dialog.addEventListener(type, (event) => event.stopPropagation());
  }

  document.head.append(style);
  document.body.append(dialog);

  return {
    get isOpen() {
      return dialog.open;
    },
    open() {
      if (dialog.open) return;
      listFurniture();
      listGuests();
      refresh();
      dialog.show();
      furniture.focus({ preventScroll: true });
      onToggle();
    },
    close,
    refresh,
    contains: (target) => dialog.contains(target as Node | null),
    destroy() {
      close();
      dialog.remove();
      style.remove();
    },
  };

  function createButton(label: string): HTMLButtonElement {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    return button;
  }

  function createSelect(label: string): HTMLSelectElement {
    const select = document.createElement('select');
    select.setAttribute('aria-label', label);
    return select;
  }

  function addOptions(parent: HTMLElement, entries: readonly (readonly [string, string])[]): void {
    for (const [value, text] of entries) {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = text;
      parent.append(option);
    }
  }

  function currentMode(): HouseTestMode {
    return mode.value === 'guest' ? 'guest' : 'alone';
  }

  function chosenGuest(): VisitRole | null {
    return guest.value ? guest.value as VisitRole : null;
  }

  function listGuests(): void {
    const chosen = guest.value;
    guest.replaceChildren();
    addOptions(guest, [['', '随机访客'], ...guests().map(({ role, label }) => [role, label] as const)]);
    guest.value = chosen;
    if (guest.selectedIndex < 0) guest.value = '';
  }

  function listFurniture(): void {
    items = test.items(currentMode());
    furniture.replaceChildren();
    addOptions(furniture, [['', items.length > 0 ? '选择家具' : '没有可测试的家具']]);
    const labels = groupLabels[currentMode()];
    for (const group of Object.keys(labels) as HouseTestGroup[]) {
      const members = items.filter((item) => item.group === group);
      if (members.length === 0) continue;
      const optgroup = document.createElement('optgroup');
      optgroup.label = labels[group]!;
      addOptions(optgroup, members.map((item) => {
        const alike = members.filter(({ id }) => id === item.id);
        const number = alike.length > 1 ? ` ${alike.indexOf(item) + 1}` : '';
        return [String(items.indexOf(item)), furnitureName(item.id) + number] as const;
      }));
      furniture.append(optgroup);
    }
    furniture.disabled = items.length === 0;
    replay.disabled = true;
  }

  function play(): void {
    const item = furniture.value === '' ? undefined : items[Number(furniture.value)];
    replay.disabled = !item;
    if (item) test.play(item, currentMode(), chosenGuest());
  }

  function statusText({ state, reason, slot }: HouseTestStatus): string {
    if (state === 'idle') return '';
    if (state === 'done') return '已完成';
    if (state === 'starting') return '准备中';
    if (state === 'running') return slot === null ? '进行中' : `进行中 · 位置 ${slot + 1}`;
    return reason ? reasonLabels[reason] : '';
  }

  function refresh(): void {
    const stage = test.guestStage;
    call.disabled = stage !== 'away';
    dismiss.disabled = stage !== 'here';
    guest.disabled = stage !== 'away';
    if (test.status === shownStatus) return;
    shownStatus = test.status;
    status.textContent = statusText(shownStatus);
  }

  function close(): void {
    if (!dialog.open) return;
    dialog.close();
    test.stop();
    onToggle();
  }
}
