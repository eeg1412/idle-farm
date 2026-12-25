// scripts/ui-scenes/manor-hud.mjs
// 审查已完成初次设定后的常态大地图左上角庄园信息块、点击打开二次编辑（含关闭按钮）及抽屉展开隐藏切换
export default async function (ui) {
  await ui.open('#/farm');
  await ui.wait(450);
  await ui.shot('01-hud-map');

  // 点击左上角庄园信息块头像打开二次编辑
  await ui.tap(36, 36);
  await ui.wait(450);
  await ui.shot('02-reopen-edit');

  // 打开仓库抽屉验证庄园信息块隐藏、恢复现行金币/胶囊显示块
  await ui.open('#/warehouse');
  await ui.wait(450);
  await ui.shot('03-drawer-hud');
}
