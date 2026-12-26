// Manor Profile Detail & Edit modal review: verifies dynamic completion progress bar colors
// (100% gold vs <100% green) and half-sized 3D minifigure anchored to the 2D portrait's bottom-right.

export default async function (ui) {
  await ui.open('#/settings');
  await ui.grant();
  await ui.open('');
  await ui.wait(450);

  // Open Manor Profile Detail modal from top-left Manor Info HUD
  await ui.tap(36, 36);
  await ui.wait(650);
  await ui.settle();
  await ui.shot('01-detail');

  // Switch to Edit mode and verify 3D minifigure placement & scale in edit stage
  const editLabel = await ui.t('manorProfile.editProfile');
  await ui.tapText(editLabel, { nth: -1 });
  await ui.wait(650);
  await ui.settle();
  await ui.shot('02-edit');

  // Verify live orientation switch in edit mode
  await ui.rotate();
  await ui.wait(550);
  await ui.settle();
  await ui.shot('03-edit-rotated');
}
