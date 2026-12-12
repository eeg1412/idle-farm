// 法国标准法语，覆盖 fr。
// 大地图与布局编辑器词条：src/view/estate-map.js（建筑门牌、任务指引气泡、模型状态）与
// src/view/estate-editor.js（#/estate-layout 庄园摆放编辑器）。
// 上限按 320 逻辑像素竖屏计算：全角 = 容器宽 ÷ 字号，半角 = 容器宽 ÷（字号 × 0.55），均向下取整。
// 门牌：牌宽约 72px，文字区约 61px，13px 字 → 全角 4／半角 8（超出时单行缩小）。
export default {
  sites: {
    // 用途：大地图经营建筑门牌｜上限：全角 4／半角 8
    operations: "Gestion",
    // 用途：大地图任务建筑门牌｜上限：全角 4／半角 8
    tasks: "Tâches",
    // 用途：大地图畜牧建筑门牌｜上限：全角 4／半角 8
    livestock: "Élevage",
    // 用途：大地图田地建筑门牌｜上限：全角 4／半角 8
    field: "Champs",
    // 用途：大地图鱼塘建筑门牌｜上限：全角 4／半角 8
    fish: "Pisciculture",
    // 用途：大地图矿洞建筑门牌｜上限：全角 4／半角 8
    mine: "Mines",
    // 用途：大地图料坊建筑门牌｜上限：全角 4／半角 8
    processing: "Préparation",
    // 用途：大地图工房建筑门牌｜上限：全角 4／半角 8
    refining: "Fabrication",
    // 用途：大地图研发建筑门牌｜上限：全角 4／半角 8
    research: "Recherche",
    // 用途：大地图仓库建筑门牌｜上限：全角 4／半角 8
    warehouse: "Entrepôt",
    // 用途：大地图行脚商摊车门牌｜上限：全角 4／半角 8
    merchant: "Marchand",
    // 用途：大地图订单中心建筑门牌｜上限：全角 4／半角 8
    orders: "Commandes",
  },
  // 用途：任务建筑上方的新手任务指引气泡，name 为任务名称（文字区约 116px，12px 字，单行缩小）｜上限：全角 9／半角 17（含任务名）
  guideTask: "Tâche · {name}",
  // 用途：大地图行脚商上方气泡，远征已装货未出发时显示（文字区约 116px，12px 字，单行缩小）｜上限：全角 9／半角 17
  merchantCart: "Chargé, pas parti !",
  status: {
    // 用途：建筑 3D 模型加载中，显示在建筑位置，name 为门牌名（约 120px，13px 字）｜上限：全角 9／半角 16（含门牌名）
    modelLoading: "Chargement du modèle {name}",
    // 用途：建筑 3D 模型加载失败，显示在建筑位置（约 120px，13px 字）｜上限：全角 9／半角 16（含门牌名）
    modelFailed: "Modèle {name} indisponible",
    // 用途：建筑动件加载失败，显示在建筑位置（约 120px，13px 字）｜上限：全角 9／半角 16（含门牌名）
    motionFailed: "Animation {name} indisponible",
    // 用途：建筑旁管理员模型加载失败，显示在建筑位置（约 120px，13px 字）｜上限：全角 9／半角 16（含门牌名）
    managerFailed: "Gestionnaire {name} indisponible",
    // 用途：设备不支持 WebGL2 时显示在建筑位置（约 120px，13px 字）｜上限：全角 9／半角 16
    unsupported: "Manoir 3D indisponible sur cet appareil",
  },
  mapWish: {
    // 用途：大地图心愿台词中多个心愿物品之间的分隔符（台词的 {item} 为「行内图标 + 物品名」以此连接）｜上限：全角 1／半角 2
    itemSeparator: ", ",
  },
  surprise: {
    // 用途：大地图拾遗的时空胶囊奖励飘字（文字区 296px，14px 字，单行缩小）｜上限：全角 21／半角 38（含数量）
    capsules: 'Capsules temporelles +{count}',
    // 用途：大地图拾遗的普通研发点奖励飘字（文字区 296px，14px 字，单行缩小）｜上限：全角 21／半角 38（含数量）
    research: 'Points de recherche ordinaires +{count}',
    // 用途：大地图拾遗的产线快进奖励飘字，物品名与秒数在图标右侧（文字区 276px，14px 字，单行缩小）｜上限：全角 19／半角 35（含物品名与秒数）
    progress: 'Accéléré : {itemName} +{seconds} s',
  },
  editor: {
    // 用途：编辑器左上标题（标题区约 132px，18px 字）｜上限：全角 7／半角 13
    title: "Plan du manoir",
    // 用途：编辑器右上返回按钮（按钮文字区约 62px，14px 字，单行缩小）｜上限：全角 4／半角 8
    backToMap: "Retour à la carte",
    // 用途：编辑器右上导出按钮（按钮文字区约 82px，14px 字）｜上限：全角 5／半角 10
    exportJson: "Exporter le JSON",
    // 用途：编辑器提示行，导出完成（提示区约 244px，13px 字）｜上限：全角 18／半角 34
    exported: "Fichier du plan créé",
    // 用途：编辑器提示行默认操作说明（提示区约 244px，13px 字）｜上限：全角 18／半角 34
    hint: "Glissez un bâtiment pour le déplacer ou le sol pour faire défiler.",
    // 用途：编辑器提示行，部分素材加载失败（提示区约 244px，13px 字）｜上限：全角 18／半角 34
    assetsFailed: "Certains éléments de la carte sont indisponibles",
    // 用途：编辑器提示行，浏览器草稿未保存（提示区约 244px，13px 字）｜上限：全角 18／半角 34
    draftUnsaved: "Brouillon non enregistré. Export JSON disponible.",
    // 用途：编辑器底部选择按钮，已选中建筑，name 为门牌名（按钮文字区约 159px，14px 字）｜上限：全角 11／半角 20（含门牌名）
    selected: "{name} ›",
    // 用途：编辑器底部选择按钮，未选中建筑（按钮文字区约 159px，14px 字）｜上限：全角 11／半角 20
    choose: "Choisir ›",
    // 用途：编辑器缩放数值位置在未选中建筑时的占位（约 43px，12px 字）｜上限：全角 3／半角 6
    scale: "Échelle",
    // 用途：编辑器底部撤销按钮（按钮文字区约 141px，14px 字）｜上限：全角 10／半角 18
    undo: "Annuler",
    // 用途：编辑器底部恢复默认按钮（按钮文字区约 141px，14px 字）｜上限：全角 10／半角 18
    reset: "Réinitialiser",
    // 用途：编辑器视图切换按钮，切到放大（按钮文字区约 44px，14px 字）｜上限：全角 3／半角 5
    zoomIn: "Agrandir",
    // 用途：编辑器视图切换按钮，切到全图（按钮文字区约 44px，14px 字）｜上限：全角 3／半角 5
    fitAll: "Vue globale",
    // 用途：编辑器预览用的任务指引气泡任务名样例（文字区约 116px，12px 字，与 guideTask 合计）｜上限：全角 6／半角 12
    sampleGuideTask: "Première récolte",
  },
};
