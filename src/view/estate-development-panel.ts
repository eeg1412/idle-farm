import { addresses, type TownSite } from '../harbor/addresses.ts';

const signalLabels: Record<TownSite | 'commerce', string> = {
  research: '研发', operations: '经营', warehouse: '仓库', merchant: '行脚商',
  processing: '料坊', tasks: '任务', orders: '订单中心', refining: '工房',
  livestock: '畜牧', field: '田地', fish: '鱼塘', mine: '矿洞', commerce: '商业管理',
  construction: '建造管理', entertainment: '娱乐管理', house: '房屋管理',
};

const inspectionSites: TownSite[] = ['field', 'livestock', 'fish', 'mine', 'processing', 'refining'];

const PANEL_STYLES = `
  html:has(dialog[data-estate-development-panel][open]) {
    overflow: hidden;
  }

  dialog[data-estate-development-panel] {
    box-sizing: border-box;
    width: min(360px, calc(100% - 24px));
    max-height: calc(100% - 24px);
    max-height: calc(100dvh - 24px);
    overflow: auto;
    overscroll-behavior: contain;
    padding: 20px;
    border: 1px solid #8d7758;
    border-radius: 12px;
    color: #2d2216;
    background: #fff8e9;
    font: 16px/1.45 system-ui, sans-serif;
  }

  dialog[data-estate-development-panel]::backdrop {
    background: rgb(0 0 0 / 65%);
  }

  dialog[data-estate-development-panel] header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  dialog[data-estate-development-panel] h2 {
    margin: 0;
    font-size: 20px;
  }

  dialog[data-estate-development-panel] fieldset {
    min-width: 0;
    margin: 14px 0 0;
    padding: 10px;
    border: 1px solid #c8b89e;
    border-radius: 8px;
  }

  dialog[data-estate-development-panel] fieldset > div {
    display: grid;
    gap: 6px;
  }

  dialog[data-estate-development-panel] :is(button, select) {
    min-width: 48px;
    min-height: 48px;
    padding: 6px 10px;
    border: 1px solid #8d7758;
    border-radius: 6px;
    color: inherit;
    background: #f5e6ca;
    font: inherit;
    text-align: start;
  }

  dialog[data-estate-development-panel] button:disabled {
    opacity: 0.55;
  }

  dialog[data-estate-development-panel] :focus-visible {
    outline: 2px solid #3f5d42;
    outline-offset: 2px;
  }

  dialog[data-estate-development-panel] label {
    display: flex;
    align-items: center;
    gap: 6px;
    min-height: 48px;
  }

  dialog[data-estate-development-panel] [role="status"] {
    margin: 10px 0 0;
  }

  dialog[data-estate-development-panel] [role="status"]:empty {
    margin: 0;
  }

  dialog[data-estate-development-panel]:is([data-roof-signal], [data-inspection])[open] {
    position: fixed;
    z-index: 1;
    inset: auto auto calc(8px + env(safe-area-inset-bottom)) calc(8px + env(safe-area-inset-left));
    margin: 0;
    width: fit-content;
    max-width: calc(100% - 16px - env(safe-area-inset-left) - env(safe-area-inset-right));
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 6px;
    color-scheme: light;
    touch-action: manipulation;
  }

  dialog[data-estate-development-panel]:is([data-roof-signal], [data-inspection]) :is(button, select) {
    padding: 4px 8px;
  }

  dialog[data-estate-development-panel][data-inspection] [role="status"] {
    align-self: center;
    margin: 0;
  }

  dialog[data-estate-development-panel][data-inspection] [role="status"]:empty {
    display: none;
  }

  dialog[data-estate-development-panel] button[aria-pressed="true"] {
    background: #3f5d42;
    color: white;
  }
`;

export function mountEstateDevelopmentPanel({
  document, grantTools, resetAllWishes, togglePreview, previewEnabled, setRoofSignalPreview, setInspectionPreview,
  exportCrashLog, copyCrashLog,
}) {
  const style = document.createElement('style');
  style.textContent = PANEL_STYLES;

  const dialog = document.createElement('dialog');
  dialog.dataset.estateDevelopmentPanel = '';
  dialog.setAttribute('aria-labelledby', 'estate-development-panel-heading');

  const header = document.createElement('header');
  const heading = document.createElement('h2');
  heading.id = 'estate-development-panel-heading';
  heading.textContent = '开发工具';
  const closeButton = createButton('关闭');
  closeButton.autofocus = true;
  closeButton.addEventListener('click', close);
  header.append(heading, closeButton);

  const tools = createGroup('开发存档与昼夜预览');
  const previewButton = createButton('切换到 60 秒一天');
  previewButton.addEventListener('click', () => run(togglePreview, '', '无法切换昼夜预览。'));

  const saveConfirmation = document.createElement('input');
  saveConfirmation.type = 'checkbox';
  saveConfirmation.addEventListener('change', updateControls);
  const saveConfirmationLabel = document.createElement('label');
  saveConfirmationLabel.append(saveConfirmation, '确认修改当前开发存档');
  const saveButtons = [
    createSaveButton('解锁配方、升满改良并发放资源', grantTools, '开发存档已更新。', '无法更新开发存档。'),
    createSaveButton('重置心愿（全员）', resetAllWishes, '全员今日心愿已重置。', '无法重置全员心愿。'),
  ];
  const signalButton = createButton('屋顶灯珠测试');
  signalButton.addEventListener('click', startSignalTest);
  const inspectionButton = createButton('视察动作');
  inspectionButton.addEventListener('click', startInspection);
  const logButtons = [
    createLogButton('导出崩溃日志', exportCrashLog, '日志已导出。', '无法导出日志。'),
    createLogButton('复制崩溃日志', copyCrashLog, '日志已复制。', '无法复制日志。'),
  ];
  tools.controls.append(previewButton, signalButton, inspectionButton, ...logButtons, saveConfirmationLabel, ...saveButtons);

  const target = createSelect('测试建筑', [['all', '全部'], ...addresses.map(([site]) => [site, signalLabels[site]])]);
  const post = createSelect('视察岗位', inspectionSites.map(site => [site, signalLabels[site]]));
  const replay = createButton('重播');
  post.addEventListener('change', playInspection);
  replay.addEventListener('click', playInspection);
  const raise = createButton('升起');
  const lower = createButton('降下');
  const exit = createButton('退出');
  target.addEventListener('change', () => applySignal(raised));
  raise.addEventListener('click', () => applySignal(true));
  lower.addEventListener('click', () => applySignal(false));
  exit.addEventListener('click', close);

  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  dialog.append(header, tools.fieldset, status);

  let busy = false;
  let destroyed = false;
  let openSession = 0;
  let toolbar: 'roofSignal' | 'inspection' | undefined;
  let raised = true;

  // A close event from the modal → non-modal switch can arrive after show().
  dialog.addEventListener('close', () => { if (!dialog.open) close(); });
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });
  for (const type of ['keydown', 'keyup', 'keypress']) {
    dialog.addEventListener(type, (event) => event.stopPropagation());
  }

  document.head.append(style);
  document.body.append(dialog);

  return {
    open() {
      if (destroyed || dialog.open) return;
      openSession += 1;
      status.textContent = '';
      updateControls();
      dialog.showModal();
    },
    close,
    destroy() {
      close();
      destroyed = true;
      dialog.remove();
      style.remove();
    },
    get isOpen() {
      return dialog.open || !!toolbar;
    },
    get testingSignal() {
      return toolbar === 'roofSignal';
    },
    get testingInspection() {
      return toolbar === 'inspection';
    },
  };

  function createButton(label) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    return button;
  }

  function createSaveButton(label, action, successMessage, errorMessage) {
    const button = createButton(label);
    button.addEventListener('click', () => {
      if (busy || !saveConfirmation.checked) return;
      saveConfirmation.checked = false;
      void run(action, successMessage, errorMessage);
    });
    return button;
  }

  function createLogButton(label, action, successMessage, errorMessage) {
    const button = createButton(label);
    button.addEventListener('click', () => run(action, successMessage, errorMessage));
    return button;
  }

  function createSelect(label, entries) {
    const select = document.createElement('select');
    select.setAttribute('aria-label', label);
    for (const [value, text] of entries) {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = text;
      select.append(option);
    }
    return select;
  }

  function createGroup(label) {
    const fieldset = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = label;
    const controls = document.createElement('div');
    fieldset.append(legend, controls);
    return { fieldset, controls };
  }

  function showToolbar(mode: 'roofSignal' | 'inspection', label, select, ...controls) {
    // Switch to a non-modal dialog so the map keeps receiving pan and zoom gestures.
    saveConfirmation.checked = false;
    dialog.close();
    toolbar = mode;
    dialog.dataset[mode] = '';
    dialog.removeAttribute('aria-labelledby');
    dialog.setAttribute('aria-label', label);
    dialog.replaceChildren(select, ...controls);
    dialog.show();
    select.focus({ preventScroll: true });
    document.addEventListener('keydown', escapeToolbar, true);
  }

  function startSignalTest() {
    if (busy || !dialog.open || toolbar) return;
    target.value = 'all';
    showToolbar('roofSignal', signalButton.textContent, target, raise, lower, exit);
    applySignal(true);
  }

  function startInspection() {
    if (busy || !dialog.open || toolbar) return;
    post.value = 'field';
    status.textContent = '';
    showToolbar('inspection', inspectionButton.textContent, post, replay, exit, status);
    playInspection();
  }

  function playInspection() {
    if (toolbar !== 'inspection' || !dialog.open || busy) return;
    const result = setInspectionPreview(post.value);
    status.textContent = result === 'sample' ? '临时空产线' : result === 'unavailable' ? '编辑中或无空位' : '';
  }

  function escapeToolbar(event) {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    close();
  }

  function applySignal(next) {
    if (toolbar !== 'roofSignal' || !dialog.open || busy) return;
    if (setRoofSignalPreview(target.value, next) === false) return close();
    raised = next;
    raise.setAttribute('aria-pressed', String(raised));
    lower.setAttribute('aria-pressed', String(!raised));
  }

  function close() {
    saveConfirmation.checked = false;
    if (dialog.open) dialog.close();
    if (!toolbar) return;
    const mode = toolbar;
    toolbar = undefined;
    document.removeEventListener('keydown', escapeToolbar, true);
    if (mode === 'roofSignal') setRoofSignalPreview(null, false);
    else setInspectionPreview(null);
    delete dialog.dataset[mode];
    dialog.removeAttribute('aria-label');
    dialog.setAttribute('aria-labelledby', heading.id);
    dialog.replaceChildren(header, tools.fieldset, status);
  }

  function updateControls() {
    previewButton.disabled = busy;
    signalButton.disabled = busy;
    inspectionButton.disabled = busy;
    for (const button of logButtons) button.disabled = busy;
    previewButton.textContent = previewEnabled() ? '切回现实时间' : '切换到 60 秒一天';
    saveConfirmation.disabled = busy;
    for (const button of saveButtons) button.disabled = busy || !saveConfirmation.checked;
  }

  async function run(action, successMessage, errorMessage, closeOnSuccess = false) {
    if (busy || !dialog.open) return;
    const session = openSession;
    busy = true;
    status.textContent = closeOnSuccess ? '正在准备动画…' : '';
    updateControls();

    let accepted = false;
    try {
      const result = await action();
      accepted = closeOnSuccess ? result === true : result !== false;
    } catch (error) {
      console.error('Estate development action failed', error);
    } finally {
      busy = false;
    }

    if (!dialog.open) return;
    updateControls();
    if (session !== openSession) return;
    if (accepted && closeOnSuccess) {
      close();
      return;
    }
    status.textContent = accepted ? successMessage : errorMessage;
  }
}
