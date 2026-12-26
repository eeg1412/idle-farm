// Template scene: open the settings page and shoot it before and after turning the device.
export default async function (ui) {
  await ui.open('#/settings')
  await ui.shot('settings')
  await ui.rotate()
  await ui.shot('settings-rotated')
}
