// The fixed-layout editor is retired: the estate map is a tile grid and players move every
// building in game (long press, drag, 「确定」). The old #/estate-layout link opens the map instead;
// entry.js reloads into the game when the hash leaves the editor route.
export async function startEstateEditor() {
  window.location.replace(`${window.location.pathname}${window.location.search}#/farm`);
}
