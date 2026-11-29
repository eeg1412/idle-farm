import { productionLineCard, productionLineTitle } from './production-pages.js';

// Opens one production line's card from the estate map. The card, its choose / upgrade / clear
// actions and nested dialogs are the management page's own, drawn inside this dialog.
// ctx.dialog(title, draw) is the canvas UI dialog opener (setDialog); draw receives the dialog layout.
export function openProductionLineCard(ctx, { kind, index }) {
  ctx.dialog(productionLineTitle(kind, index), (dlg) => productionLineCard(dlg, kind, index));
}
