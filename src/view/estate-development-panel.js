const ACTIONS = [
  { id: 'operations', kind: 'sweep', label: '经营扫地' },
  { id: 'field', kind: 'water', label: '田地浇水' },
  { id: 'livestock', kind: 'feed', label: '畜牧投喂' },
  { id: 'fish', kind: 'feed', label: '鱼塘投喂' },
  { id: 'fish', kind: 'fish', label: '鱼塘钓鱼' },
];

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

  dialog[data-estate-development-panel] button {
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
`;

export function mountEstateDevelopmentPanel({ document, playAction, grantTools, togglePreview, previewEnabled }) {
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

  const actions = createGroup('管理员动作');
  const actionButtons = ACTIONS.map(({ id, kind, label }) => {
    const button = createButton(label);
    button.addEventListener('click', () => run(() => playAction(id, kind), '', '当前无法播放该动作。', true));
    actions.controls.append(button);
    return button;
  });

  const tools = createGroup('开发存档与昼夜预览');
  const previewButton = createButton('切换到 60 秒一天');
  previewButton.addEventListener('click', () => run(togglePreview, '', '无法切换昼夜预览。'));

  const grantConfirmation = document.createElement('input');
  grantConfirmation.type = 'checkbox';
  grantConfirmation.addEventListener('change', updateControls);
  const grantConfirmationLabel = document.createElement('label');
  grantConfirmationLabel.append(grantConfirmation, '确认修改当前开发存档');

  const grantButton = createButton('解锁配方、升满改良并发放资源');
  grantButton.addEventListener('click', () => {
    if (!grantConfirmation.checked) return;
    grantConfirmation.checked = false;
    void run(grantTools, '开发存档已更新。', '无法更新开发存档。');
  });
  tools.controls.append(previewButton, grantConfirmationLabel, grantButton);

  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  dialog.append(header, actions.fieldset, tools.fieldset, status);

  let busy = false;
  let destroyed = false;
  let openSession = 0;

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
      return dialog.open;
    },
  };

  function createButton(label) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    return button;
  }

  function createGroup(label) {
    const fieldset = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = label;
    const controls = document.createElement('div');
    fieldset.append(legend, controls);
    return { fieldset, controls };
  }

  function close() {
    if (!dialog.open) return;
    grantConfirmation.checked = false;
    dialog.close();
  }

  function updateControls() {
    for (const button of actionButtons) button.disabled = busy;
    previewButton.disabled = busy;
    previewButton.textContent = previewEnabled() ? '切回现实时间' : '切换到 60 秒一天';
    grantConfirmation.disabled = busy;
    grantButton.disabled = busy || !grantConfirmation.checked;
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
