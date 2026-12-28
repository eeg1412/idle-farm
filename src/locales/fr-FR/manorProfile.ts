// 法国标准法语，覆盖 fr。庄园主资料与造型设定界面（src/view/manor-profile-modal.ts）词条。
// 覆盖：默认庄园主与庄园名称、设定页标题与按钮、姓名编辑提示、2D/3D 视图与表情切换、配件分类页签及外观标签。
// 上限按 320 逻辑像素竖屏计算：全角 = 容器宽 ÷ 字号，半角 = 容器宽 ÷（字号 × 0.55），均向下取整。
export default {
  // 用途：庄园资料设定与编辑弹窗绿底标题（标题区宽 230px，20px 字）｜上限：全角 11／半角 20
  title: 'Profil du manoir',
  // 用途：庄园信息详情弹窗绿底标题（标题区宽 230px，20px 字）｜上限：全角 11／半角 20
  detailTitle: 'Infos du manoir',
  // 用途：庄园信息详情弹窗底部编辑资料按钮（按钮宽 248px，17px 字）｜上限：全角 14／半角 26
  editProfile: 'Modifier le profil',
  // 用途：庄园信息详情名牌副标题，{name} 为庄园主名（宽 168px，14px 字）｜上限：全角 12／半角 21
  ownerLine: 'Propriétaire · {name}',
  // 用途：庄园信息详情周目徽标，{run} 为当前周目序号（宽 88px，12px 字）｜上限：全角 7／半角 13
  runBadge: 'Cycle {run}',
  // 庄园信息详情 2×2 进度卡标题（320px 竖屏卡片宽约 130px，右侧文字区约 86px，12–13px 字）
  stats: {
    // 用途：进度卡「图鉴解锁」标题（宽 86px，12–13px 字）｜上限：全角 6／半角 12
    catalog: 'Catalogue',
    // 用途：进度卡「经营改良」标题（宽 86px，12–13px 字）｜上限：全角 6／半角 12
    tech: 'Améliorations',
    // 用途：进度卡「成就达成」标题（宽 86px，12–13px 字）｜上限：全角 6／半角 12
    achievements: 'Succès',
    // 用途：进度卡「运营产线」标题（宽 86px，12–13px 字）｜上限：全角 6／半角 12
    lines: 'Lignes',
  },
  // 用途：新玩家与旧档未自定义时的默认庄园主称呼（无国籍特色，上限权重 20）｜上限：全角 10／半角 20
  defaultOwnerName: 'Rilo',
  // 用途：新玩家与旧档未自定义时的默认庄园名称（上限权重 20）｜上限：全角 10／半角 20
  defaultEstateName: 'Manoir au repos',
  // 用途：庄园主名称行标签（标签宽 68px，14px 字）｜上限：全角 4／半角 8
  ownerNameLabel: 'Nom',
  // 用途：庄园名称行标签（标签宽 68px，14px 字）｜上限：全角 4／半角 8
  estateNameLabel: 'Manoir',
  // 用途：修改庄园主名称输入框标题（弹窗宽 256px，20px 字）｜上限：全角 12／半角 23
  editOwnerTitle: 'Nom du propriétaire',
  // 用途：修改庄园名称输入框标题（弹窗宽 256px，20px 字）｜上限：全角 12／半角 23
  editEstateTitle: 'Nom du manoir',
  // 用途：庄园主名称输入框占位提示（输入框宽 240px，15px 字）｜上限：全角 16／半角 29
  ownerNamePlaceholder: 'Entrez votre nom',
  // 用途：庄园名称输入框占位提示（输入框宽 240px，15px 字）｜上限：全角 16／半角 29
  estateNamePlaceholder: 'Entrez le nom du manoir',
  // 用途：名称输入为空时的浮动红字校验提示（宽 220px，14px 字）｜上限：全角 15／半角 28
  nameEmpty: 'Le nom ne peut être vide',
  // 用途：初次设定底部主确认按钮（按钮宽 248px，17px 字）｜上限：全角 14／半角 26
  confirmFirst: 'Valider et commencer',
  // 用途：二次编辑底部保存按钮（按钮宽 248px，17px 字）｜上限：全角 14／半角 26
  confirmEdit: 'Enregistrer',
  // 用途：竖屏庄园编辑页右上角保存按钮（按钮宽 68px，15px 字）｜上限：全角 4／半角 8
  saveShort: 'Enregistrer',
  // 用途：二次编辑保存成功后的 Toast 提示（宽 226px，15px 字）｜上限：全角 15／半角 27
  savedToast: 'Profil du manoir enregistré',
  // 用途：保存失败时的提示（宽 226px，15px 字）｜上限：全角 15／半角 27
  saveFailed: 'Échec. Veuillez réessayer.',
  // 用途：预览模式切换按钮，2D 像素立绘（胶囊单段宽 48px，13px 字）｜上限：全角 3／半角 6
  mode2d: '2D',
  // 用途：预览模式切换按钮，3D 积木风格人仔（胶囊单段宽 48px，13px 字）｜上限：全角 3／半角 6
  mode3d: '3D',
  // 用途：横屏预览模式切换按钮，2D 与 3D 双视图（胶囊单段宽 62px，13px 字）｜上限：全角 4／半角 8
  modeBoth: 'Double',
  // 用途：3D 预览加载中的占位说明（舞台宽 160px，13px 字）｜上限：全角 12／半角 22
  loading3d: 'Chargement 3D…',
  // 用途：随机搭配按钮（按钮宽 76px，13px 字）｜上限：全角 5／半角 9
  random: 'Aléatoire',
  // 用途：不戴头饰卡片文字（卡片宽 66px，13px 字）｜上限：全角 4／半角 8
  none: 'Aucun',
  // 用途：体型 A 选择卡名称（卡片宽 110px，14px 字）｜上限：全角 7／半角 14
  bodyA: 'Stature haute',
  // 用途：体型 B 选择卡名称（卡片宽 110px，14px 字）｜上限：全角 7／半角 14
  bodyB: 'Stature fine',
  // 表情试看按钮（4 个并排，单格宽约 54px，12px 字，超出自动缩字）
  expressions: {
    // 用途：表情按钮「微笑」｜上限：全角 4／半角 8
    smile: 'Sourire',
    // 用途：表情按钮「高兴」｜上限：全角 4／半角 8
    happy: 'Joie',
    // 用途：表情按钮「不高兴」｜上限：全角 4／半角 8
    unhappy: 'Maussade',
    // 用途：表情按钮「生气」｜上限：全角 4／半角 8
    angry: 'Colère',
  },
  // 7 个外观部位分类页签（320px 竖屏单行 7 格，每格宽约 41px，12px 字，超出自动缩字）
  tabs: {
    // 用途：外观页签「体型」｜上限：全角 3／半角 6
    body: 'Corps',
    // 用途：外观页签「肤色」｜上限：全角 3／半角 6
    skin: 'Peau',
    // 用途：外观页签「面部」｜上限：全角 3／半角 6
    eyes: 'Visage',
    // 用途：外观页签「发型」｜上限：全角 3／半角 6
    hair: 'Cheveux',
    // 用途：外观页签「服装」｜上限：全角 3／半角 6
    outfit: 'Tenue',
    // 用途：外观页签「鞋子」｜上限：全角 3／半角 6
    shoes: 'Souliers',
    // 用途：外观页签「头饰」｜上限：全角 3／半角 6
    headwear: 'Coiffe',
  },
  // 5 档肤色名称（卡片底部标签，宽 66px，12px 字）
  skins: {
    // 用途：肤色名 porcelain｜上限：全角 5／半角 9
    porcelain: 'Ivoire',
    // 用途：肤色名 peach｜上限：全角 5／半角 9
    peach: 'Pêche',
    // 用途：肤色名 wheat｜上限：全角 5／半角 9
    wheat: 'Blé',
    // 用途：肤色名 caramel｜上限：全角 5／半角 9
    caramel: 'Caramel',
    // 用途：肤色名 cocoa｜上限：全角 5／半角 9
    cocoa: 'Cacao',
  },
};
