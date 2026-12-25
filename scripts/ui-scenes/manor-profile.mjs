// scripts/ui-scenes/manor-profile.mjs
// 完整单账号真实链路：新玩家欢迎 -> 强制初次设定（2D/3D/头饰/高兴表情/改名/转屏）-> 阶段③任务教程 -> 任务页完成引导 -> 常态大地图左上角庄园信息块 -> 二次编辑 -> 抽屉展开隐藏切换
export default async function (ui) {
  const cx = Math.round(ui.view.width / 2);
  const cy = Math.round(ui.view.height / 2);

  // 1. 新玩家完整引导入口（intro: true => manorProfile.completed === false）
  await ui.open('', { intro: true });
  await ui.wait(450);
  await ui.shot('01-welcome');

  // 2. 推进阶段①欢迎对白直至弹出不可跳过的初次设定「庄园资料」界面
  const confirmFirstLabel = await ui.t('manorProfile.confirmFirst');
  for (let i = 0; i < 8; i += 1) {
    const visibleTexts = await ui.texts();
    if (visibleTexts.some((item) => item.text === confirmFirstLabel)) break;
    await ui.tap(cx, cy);
    await ui.wait(260);
  }
  await ui.wait(500);
  await ui.shot('02-first-setup');

  // 3. 切「头饰」页签与「高兴」表情（舞台同时展示 2D 立绘与右下角迷你 3D 小人）
  const headwearTab = await ui.t('manorProfile.tabs.headwear');
  const happyExpr = await ui.t('manorProfile.expressions.happy');
  await ui.tapText(headwearTab, { exact: true, nth: -1 });
  await ui.wait(250);
  await ui.tapText(happyExpr, { exact: true, nth: -1 });
  await ui.wait(450);
  await ui.shot('03-setup-3d-headwear');

  // 4. 点击修改庄园主名，验证 centerInput 叠在最上层，随后取消回到设定页
  const ownerDefault = await ui.t('manorProfile.defaultOwnerName');
  await ui.tapText(ownerDefault, { exact: true, nth: -1 });
  await ui.wait(280);
  await ui.shot('04-edit-name');
  const cancelLabel = await ui.t('common.cancel');
  await ui.tapText(cancelLabel, { exact: true, nth: -1 });
  await ui.wait(260);

  // 5. 运行中横竖屏切换检查
  await ui.rotate();
  await ui.wait(450);
  await ui.shot('05-setup-rotated');
  await ui.rotate();
  await ui.wait(350);

  // 6. 确认初次设定 -> 无缝进入改写后的阶段③任务管理员引导教程
  await ui.tapText(confirmFirstLabel, { exact: true, nth: -1 });
  await ui.wait(650);
  await ui.shot('06-post-setup-intro');

  // 7. 推进阶段③对白并进入任务页结束开场引导，回到无遮挡常态大地图
  for (let i = 0; i < 8; i += 1) {
    await ui.tap(cx, cy);
    await ui.wait(240);
  }
  await ui.open('#/tasks');
  await ui.wait(450);
  for (let i = 0; i < 10; i += 1) {
    await ui.tap(cx, cy);
    await ui.wait(240);
  }
  await ui.open('#/farm');
  await ui.wait(500);
  // 若回到首页自动弹出首堂播种玩法引导询问，点「不用了」->「不再提示」以完整展示无遮挡的常态大地图与左上角庄园信息块
  const skipGuide = await ui.t('playGuide.ask.skip');
  const declineConfirm = await ui.t('playGuide.decline.confirm');
  const mapTexts = await ui.texts();
  if (mapTexts.some((item) => item.text === skipGuide)) {
    await ui.tapText(skipGuide, { exact: true, nth: -1 });
    await ui.wait(280);
    await ui.tapText(declineConfirm, { exact: true, nth: -1 });
    await ui.wait(450);
  }
  await ui.shot('07-hud-map');

  // 8. 点击左上角庄园信息块打开二次编辑模式（带右上角关闭按钮 × 与「保存资料」）
  await ui.tap(36, 36);
  await ui.wait(450);
  await ui.shot('08-reopen-edit');

  // 9. 打开功能抽屉（仓库页）：确认抽屉展开时庄园信息块隐藏并恢复现行金币/胶囊栏
  await ui.open('#/warehouse');
  await ui.wait(450);
  await ui.shot('09-drawer-hud');
}
