// scripts/ui-scenes/manor-profile-icons.mjs
// 审查庄园资料修改面板全部 7 个分类页签的缩略图、按钮图标及布局清晰度
export default async function (ui) {
  await ui.open('#/farm');
  await ui.wait(450);

  // 点击左上角庄园信息块打开庄园资料修改面板
  await ui.tap(36, 36);
  await ui.wait(450);
  await ui.shot('01-outfit');

  const tabs = [
    ['02-body', 'manorProfile.tabs.body'],
    ['03-skin', 'manorProfile.tabs.skin'],
    ['04-eyes', 'manorProfile.tabs.eyes'],
    ['05-hair', 'manorProfile.tabs.hair'],
    ['06-shoes', 'manorProfile.tabs.shoes'],
    ['07-headwear', 'manorProfile.tabs.headwear'],
  ];
  for (const [shotName, key] of tabs) {
    const label = await ui.t(key);
    await ui.tapText(label, { exact: true, nth: -1 });
    await ui.wait(300);
    await ui.shot(shotName);
  }
}
