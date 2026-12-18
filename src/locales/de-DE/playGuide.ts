// 玩法引导（src/view/play-guide-text.ts）的全部文字：询问按钮、「不再提示」确认窗、课名、
// 各课询问句与引导句、地图段与页面段亮圈旁的小气泡台词。式样见 docs/tasks/2026-12-17-guided-play.md §9、§15.3。
// 讲解者为课的引导岗位的当班角色：游戏时钟 06:00–22:00 为该岗位当前外观的管理员（female／male 两版），
// 22:00–06:00 为夜班代工机器人，机器人只有 robot 一套，男女外观共用。
// talk：询问句、引导句显示在讲解者头顶气泡：320 逻辑像素竖屏下气泡文字区 268px，15px 字，每行全角 17／半角 32，最多 4 行；
// 每句上限全角 24。「」括起的词显示为红色强调。
// tips：小气泡显示在亮圈旁：14px 字，最大宽 240 逻辑像素（含左侧头像），最多 2 行；固定部分上限全角 12，
// 代入名称后不超过 2 行（每行容纳字数取决于头像宽与内边距，由 src/view/onboarding-overlay.ts 实现，待确认）。
// 占位符：{action} 安排按钮文字、{item} 品项名、{buy} 购买按钮文字、{building} 建筑名（沿用导航页名）、
// {place} 胶囊加速类别名（沿用 production.capsuleCategory）、{lesson} 课名（lessonNames）。
export default {
  ask: {
    // 用途：询问气泡台词下方左键，同意教学（两键并排，高 44、间距 8，每键宽 =（气泡宽 − 28）÷ 2；320 竖屏下每键约 130px，文字区约 122px，15px 字 compactLabel，单行，超宽等比缩小）｜上限：全角 8／半角 14（按 122 ÷ 15、122 ÷ 8.25 推算，未验证）
    teach: 'Zeig es mir',
    // 用途：询问气泡台词下方右键，拒绝教学并打开「不再提示」确认窗（尺寸同左键）｜上限：全角 8／半角 14（推算依据同左键，未验证）
    skip: 'Nein, danke',
  },
  decline: {
    // 用途：「不再提示」居中确认窗标题（src/view/center-confirm.ts，卡宽 288px，标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    title: 'Nicht mehr fragen',
    // 用途：「不再提示」确认窗正文，{lesson} 为课名（正文区 256px，16px 字，居中多行）｜上限：每行全角 16／半角 29，单段全角 32 以内
    body: 'Anleitung zu 「{lesson}」 nie mehr anbieten?',
    // 左键「取消」沿用 common.cancel，不在本分类重复收录
    // 用途：「不再提示」确认窗右键，写入不再提示（按钮宽 122px，文字区 106px，16px 字，最多 2 行）｜上限：全角 6／半角 12
    confirm: 'Nie wieder',
  },
  // 课名，键为课 ID；代入确认窗正文 {lesson}
  lessonNames: {
    // 用途：课 field 课名｜上限：全角 6／半角 12
    field: 'Ackerbau',
    // 用途：课 processing 课名｜上限：全角 6／半角 12
    processing: 'Verarbeitung',
    // 用途：课 research 课名｜上限：全角 6／半角 12
    research: 'Forschung',
    // 用途：课 refining 课名｜上限：全角 6／半角 12
    refining: 'Fertigung',
    // 用途：课 orders 课名｜上限：全角 6／半角 12
    orders: 'Aufträge',
    // 用途：课 upgrade 课名｜上限：全角 6／半角 12
    upgrade: 'Ausbau',
    // 用途：课 livestock 课名｜上限：全角 6／半角 12
    livestock: 'Tierhaltung',
    // 用途：课 fish 课名｜上限：全角 6／半角 12
    fish: 'Fischzucht',
    // 用途：课 mine 课名｜上限：全角 6／半角 12
    mine: 'Bergbau',
    // 用途：课 capsule 课名｜上限：全角 6／半角 12
    capsule: 'Zeitkapseln',
    // 用途：课 expedition 课名｜上限：全角 6／半角 12
    expedition: 'Handelszug',
    // 用途：课 merchantTrade 课名｜上限：全角 6／半角 12
    merchantTrade: 'Wanderhandel',
    // 用途：课 market 课名｜上限：全角 6／半角 12
    market: 'Marktpreise',
    // 用途：课 tech 课名｜上限：全角 6／半角 12
    tech: 'Verbesserungen',
    // 用途：课 sellFarm 课名｜上限：全角 6／半角 12
    sellFarm: 'Gutverkauf',
  },
  // 询问句（ask，以问句结尾）与引导句（lead，说去哪里），键为 talkKey；均显示在讲解者头顶气泡
  talk: {
    field: {
      // 用途：农业课询问句（农田女管理员莉芙）｜上限：全角 24；每行全角 17／半角 32，最多 4 行
      female: { ask: 'Ein Feld ist frei. Willst du säen lernen?',
        // 用途：农业课引导句（莉芙）｜上限：全角 24
        lead: 'Komm aufs Feld. Wir säen zusammen.' },
      // 用途：农业课询问句（农田男管理员芮可）｜上限：全角 24
      male: { ask: 'Leeres Feld. Verschwendung! Säen lernen?',
        // 用途：农业课引导句（芮可）｜上限：全角 24
        lead: 'Folge mir aufs Feld.' },
      // 用途：农业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Feld frei. Anleitung zur Aussaat laden?',
        // 用途：农业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Ziel: Felder. Markierung folgen.' },
    },
    processing: {
      // 用途：料坊课询问句（料坊女管理员芮塔）｜上限：全角 24
      female: { ask: 'Platz frei, Material da. Soll ich es zeigen?',
        // 用途：料坊课引导句（芮塔）｜上限：全角 24
        lead: 'Los, zur Verarbeitung!' },
      // 用途：料坊课询问句（料坊男管理员柯斐）｜上限：全角 24
      male: { ask: 'Alles da. Soll ich die Verarbeitung zeigen?',
        // 用途：料坊课引导句（柯斐）｜上限：全角 24
        lead: 'Zur Verarbeitung. Schritt für Schritt.' },
      // 用途：料坊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Platz frei, Material da. Anleitung laden?',
        // 用途：料坊课引导句（夜班机器人）｜上限：全角 24
        lead: 'Ziel: Verarbeitung. Markierung folgen.' },
    },
    research: {
      // 用途：研究课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: "100 Forschungspunkte! Soll ich's zeigen?",
        // 用途：研究课引导句（芙缇）｜上限：全角 24
        lead: "Zur Forschung! Probier's gleich einmal!" },
      // 用途：研究课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'Forschungspunkte reichen. Schritte erklären?',
        // 用途：研究课引导句（伊珞）｜上限：全角 24
        lead: 'Zur Forschung, ich erkläre es dir.' },
      // 用途：研究课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: '100 Forschungspunkte. Anleitung laden?',
        // 用途：研究课引导句（夜班机器人）｜上限：全角 24
        lead: 'Ziel: Forschung. Markierung folgen.' },
    },
    refining: {
      // 用途：工房课询问句（工房女管理员塞菈）｜上限：全角 24
      female: { ask: 'Material da. Soll ich die Fertigung zeigen?',
        // 用途：工房课引导句（塞菈）｜上限：全角 24
        lead: 'Zur Fertigung. Erst die Hände säubern.' },
      // 用途：工房课询问句（工房男管理员诺铎）｜上限：全角 24
      male: { ask: 'Alles da. Willst du lernen, Waren zu fertigen?',
        // 用途：工房课引导句（诺铎）｜上限：全角 24
        lead: 'Zur Fertigung. Ich zeig dir mein Handwerk.' },
      // 用途：工房课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Fertigung bereit. Anleitung laden?',
        // 用途：工房课引导句（夜班机器人）｜上限：全角 24
        lead: 'Ziel: Fertigung. Markierung folgen.' },
    },
    ordersAccept: {
      // 用途：订单课询问句，目标为「接受」（订单女管理员茜梨）｜上限：全角 24
      female: { ask: 'He, neuer Auftrag! Hilfe beim Annehmen?',
        // 用途：订单课引导句，目标为「接受」（茜梨）｜上限：全角 24
        lead: 'Bleib dicht hinter mir. Hier sind die Aufträge.' },
      // 用途：订单课询问句，目标为「接受」（订单男管理员奥林）｜上限：全角 24
      male: { ask: 'Neuer Auftrag. Soll ich die Annahme zeigen?',
        // 用途：订单课引导句，目标为「接受」（奥林）｜上限：全角 24
        lead: 'Komm mit, hier geht es zu den Aufträgen.' },
      // 用途：订单课询问句，目标为「接受」（夜班机器人）｜上限：全角 24
      robot: { ask: 'Neuer Auftrag. Anleitung zur Annahme laden?',
        // 用途：订单课引导句，目标为「接受」（夜班机器人）｜上限：全角 24
        lead: 'Ziel: Aufträge. Markierung folgen.' },
    },
    ordersDeliver: {
      // 用途：订单课询问句，目标为「立即交付」或「交付」（茜梨）｜上限：全角 24
      female: { ask: 'Ware da! Soll ich zeigen, wie du lieferst?',
        // 用途：订单课引导句，目标为交付（茜梨）｜上限：全角 24
        lead: 'Bleib dicht hinter mir. Hier sind die Aufträge.' },
      // 用途：订单课询问句，目标为「立即交付」或「交付」（奥林）｜上限：全角 24
      male: { ask: 'Alles da. Soll ich die Lieferung erklären?',
        // 用途：订单课引导句，目标为交付（奥林）｜上限：全角 24
        lead: 'Komm mit, hier geht es zu den Aufträgen.' },
      // 用途：订单课询问句，目标为交付（夜班机器人）｜上限：全角 24
      robot: { ask: 'Ware bereit. Lieferanleitung laden?',
        // 用途：订单课引导句，目标为交付（夜班机器人）｜上限：全角 24
        lead: 'Ziel: Aufträge. Markierung folgen.' },
    },
    upgrade: {
      // 用途：升级课询问句（莉芙）｜上限：全角 24
      female: { ask: 'Genug gespart. Soll ich den Ausbau zeigen?',
        // 用途：升级课引导句（莉芙）｜上限：全角 24
        lead: 'Komm, wir fangen mit diesem Feld an.' },
      // 用途：升级课询问句（芮可）｜上限：全角 24
      male: { ask: 'Geld reicht. Soll ich den Feldausbau zeigen?',
        // 用途：升级课引导句（芮可）｜上限：全角 24
        lead: 'Folge mir aufs Feld.' },
      // 用途：升级课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Goldmünzen reichen. Feldausbau erklären?',
        // 用途：升级课引导句（夜班机器人）｜上限：全角 24
        lead: 'Ziel: Felder. Markierung folgen.' },
    },
    livestock: {
      // 用途：畜牧课询问句（畜牧女管理员米绒）｜上限：全角 24
      female: { ask: 'Endlich Tiere! Soll ich die Aufzucht zeigen?',
        // 用途：畜牧课引导句（米绒）｜上限：全角 24
        lead: 'Schnell, komm zur Tierhaltung!' },
      // 用途：畜牧课询问句（畜牧男管理员塔珀）｜上限：全角 24
      male: { ask: "Jetzt kannst du Tiere halten. Soll ich's zeigen?",
        // 用途：畜牧课引导句（塔珀）｜上限：全角 24
        lead: 'In aller Ruhe, komm mit zur Tierhaltung.' },
      // 用途：畜牧课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Tierhaltung möglich. Anleitung laden?',
        // 用途：畜牧课引导句（夜班机器人）｜上限：全角 24
        lead: 'Ziel: Tierhaltung. Markierung folgen.' },
    },
    fish: {
      // 用途：渔业课询问句（渔场女管理员缇澜）｜上限：全角 24
      female: { ask: 'Fischzucht geht los! Soll ich dir helfen?',
        // 用途：渔业课引导句（缇澜）｜上限：全角 24
        lead: 'Komm mit zu den Fischteichen!' },
      // 用途：渔业课询问句（渔场男管理员泊恩）｜上限：全角 24
      male: { ask: 'Die Fische warten. Hilfe am ersten Teich?',
        // 用途：渔业课引导句（泊恩）｜上限：全角 24
        lead: 'Komm, wir reden am Fischteich.' },
      // 用途：渔业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Fischzucht möglich. Anleitung laden?',
        // 用途：渔业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Ziel: Fischteiche. Markierung folgen.' },
    },
    mine: {
      // 用途：矿业课询问句（矿洞女管理员诺珥）｜上限：全角 24
      female: { ask: '… Bergbau möglich. Soll ich es zeigen?',
        // 用途：矿业课引导句（诺珥）｜上限：全角 24
        lead: 'Zum Bergwerk.' },
      // 用途：矿业课询问句（矿洞男管理员赛穆）｜上限：全角 24
      male: { ask: 'Bergbau ist freigegeben. Soll ich das erste Bergwerk zeigen?',
        // 用途：矿业课引导句（赛穆）｜上限：全角 24
        lead: 'Zum Bergwerk. Schritt für Schritt.' },
      // 用途：矿业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Bergbau möglich. Anleitung laden?',
        // 用途：矿业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Ziel: Bergwerke. Markierung folgen.' },
    },
    capsule: {
      // 用途：时空胶囊课询问句（任务女管理员露斐）｜上限：全角 24
      female: { ask: 'Zeitkapseln da! Hilfe beim Vorspulen?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（露斐）｜上限：固定部分全角 24 减类别名
        lead: 'Komm, zuerst hierhin: {place}.' },
      // 用途：时空胶囊课询问句（任务男管理员维诺）｜上限：全角 24
      male: { ask: 'Genug Zeitkapseln. Vorspulen erklären?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（维诺）｜上限：固定部分全角 24 减类别名
        lead: 'Ziel ist {place}. Folge mir bitte.' },
      // 用途：时空胶囊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: '100 Zeitkapseln. Vorspulen erklären?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（夜班机器人）｜上限：固定部分全角 24 减类别名
        lead: 'Ziel: {place}. Markierung folgen.' },
    },
    expeditionStart: {
      // 用途：远征课询问句，目标为出发（行脚商女管理员赛琳）｜上限：全角 24
      female: { ask: 'Genug für den Vorstadtmarkt! Hilfe nötig?',
        // 用途：远征课引导句，目标为出发（赛琳）｜上限：全角 24
        lead: 'Komm, wir laden auf und fahren los.' },
      // 用途：远征课询问句，目标为出发（行脚商男管理员洛缇）｜上限：全角 24
      male: { ask: 'Ware hat keine Beine. Handelszug erklären?',
        // 用途：远征课引导句，目标为出发（洛缇）｜上限：全角 24
        lead: 'Komm mit, wir laden bei mir auf.' },
      // 用途：远征课询问句，目标为出发（夜班机器人）｜上限：全角 24
      robot: { ask: 'Vorstadtmarkt bereit. Handelszug erklären?',
        // 用途：远征课引导句，目标为出发（夜班机器人）｜上限：全角 24
        lead: 'Ziel: Wanderhändler. Markierung folgen.' },
    },
    expeditionClaim: {
      // 用途：远征课询问句，目标为领取（赛琳）｜上限：全角 24
      female: { ask: 'Karawane zurück! Hilfe beim Kassieren?',
        // 用途：远征课引导句，目标为领取（赛琳）｜上限：全角 24
        lead: 'Hol den Erlös bei mir ab.' },
      // 用途：远征课询问句，目标为领取（洛缇）｜上限：全角 24
      male: { ask: 'Alle heil zurück. Hilfe beim Kassieren?',
        // 用途：远征课引导句，目标为领取（洛缇）｜上限：全角 24
        lead: 'Komm mit, wir zählen Geld.' },
      // 用途：远征课询问句，目标为领取（夜班机器人）｜上限：全角 24
      robot: { ask: 'Karawane zurück. Abholung erklären?',
        // 用途：远征课引导句，目标为领取（夜班机器人）｜上限：全角 24
        lead: 'Ziel: Wanderhändler. Markierung folgen.' },
    },
    merchantTrade: {
      // 用途：行脚商买卖课询问句（赛琳）｜上限：全角 24
      female: { ask: "Ich kaufe Ware aus deinem Lager! Soll ich's zeigen?",
        // 用途：行脚商买卖课引导句（赛琳）｜上限：全角 24
        lead: 'Komm her und verkauf mir die Ware.' },
      // 用途：行脚商买卖课询问句（洛缇）｜上限：全角 24
      male: { ask: 'Du hast, was ich suche. Verkauf erklären?',
        // 用途：行脚商买卖课引导句（洛缇）｜上限：全角 24
        lead: 'Komm, wir reden über den Preis.' },
      // 用途：行脚商买卖课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Gesuchte Ware auf Lager. Verkauf erklären?',
        // 用途：行脚商买卖课引导句（夜班机器人）｜上限：全角 24
        lead: 'Ziel: Wanderhändler. Markierung folgen.' },
    },
    market: {
      // 用途：市场行情课询问句（仓库女管理员薇珀）｜上限：全角 24
      female: { ask: 'Preise rauf! Soll ich den Verkauf zeigen?',
        // 用途：市场行情课引导句（薇珀）｜上限：全角 24
        lead: 'Komm ins Lager, ich zeig dir die Ware.' },
      // 用途：市场行情课询问句（仓库男管理员米昂）｜上限：全角 24
      male: { ask: 'Äh … die Preise steigen. Hilfe beim Verkauf?',
        // 用途：市场行情课引导句（米昂）｜上限：全角 24
        lead: 'Bitte … hier entlang zum Lager.' },
      // 用途：市场行情课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Preise gestiegen. Marktpreise erklären?',
        // 用途：市场行情课引导句（夜班机器人）｜上限：全角 24
        lead: 'Ziel: Lager. Markierung folgen.' },
    },
    tech: {
      // 用途：经营改良课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: "Premium-Forschungspunkte! Soll ich's zeigen?",
        // 用途：经营改良课引导句（芙缇）｜上限：全角 24
        lead: 'Schnell zur Forschung! Ich kann kaum warten!' },
      // 用途：经营改良课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'Premium-Forschungspunkte reichen. Schritte erklären?',
        // 用途：经营改良课引导句（伊珞）｜上限：全角 24
        lead: 'Zur Forschung. Schritt für Schritt.' },
      // 用途：经营改良课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Premium-Forschungspunkte erreicht. Anleitung laden?',
        // 用途：经营改良课引导句（夜班机器人）｜上限：全角 24
        lead: 'Ziel: Forschung. Markierung folgen.' },
    },
    sellFarm: {
      // 用途：出售庄园课询问句（庄园女管理员瑟菈）｜上限：全角 24
      female: { ask: "Gutverkauf bringt Premium-Forschungspunkte. Darf ich's zeigen?",
        // 用途：出售庄园课引导句（瑟菈）｜上限：全角 24
        lead: 'Folge mir bitte zur Verwaltung.' },
      // 用途：出售庄园课询问句（庄园男管理员斐洛）｜上限：全角 24
      male: { ask: 'Gut gegen Premium-Forschungspunkte. Gucken?',
        // 用途：出售庄园课引导句（斐洛）｜上限：全角 24
        lead: 'Komm, wir reden in Ruhe in der Verwaltung.' },
      // 用途：出售庄园课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Gut gegen Premium-Forschungspunkte. Infos?',
        // 用途：出售庄园课引导句（夜班机器人）｜上限：全角 24
        lead: 'Ziel: Verwaltung. Markierung folgen.' },
    },
  },
  // 小气泡台词，键为岗位 ID → female／male → tipKey；robot 为夜班机器人一套，含全部 tipKey。
  // building 为地图段目标建筑亮圈旁台词，其余为页面段各环亮圈旁台词。
  // 上限（全部叶子相同）：固定部分全角 12，代入名称后最多 2 行（小气泡 14px 字，最大宽 240 逻辑像素含头像）。
  tips: {
    field: {
      female: {
        // 用途：地图段田地建筑旁小气泡（莉芙），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Tipp auf {building}.',
        // 用途：田地页点开空产线一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        open: 'Tipp auf dieses Feld.',
        // 用途：产线详情安排按钮一环（莉芙），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Hier auf 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Erst zurück auf 「Alles」.',
        // 用途：选择网格中目标品项一环（莉芙），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Säe erst 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Kein Problem, 「Ändern」.',
        // 用途：购买产线按钮一环（莉芙），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Tipp auf 「{buy}」.',
        // 用途：购买确认窗「选择位置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        pick: 'Dann 「Ort wählen」.',
        // 用途：地图摆放面板「确认放置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        place: 'Passt. 「Platzieren」.',
        // 用途：产线详情「升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Nun 「Ausbauen」.',
        // 用途：升级确认窗「确认升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Ausbau bestätigen」.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（莉芙），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Gesät! 「{item}」 ist in {time} reif, dann ins Lager.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（莉芙），{item} 品项名｜上限：固定部分全角 22，最多 4 行
        doneAssignWait: '「{item}」 startet, sobald Material da ist.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneBuy: 'Das neue Feld ist bereit. Jetzt säen!',
        // 用途：田地产线「确认升级」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ausgebaut. Das Feld trägt nun mehr.',
      },
      male: {
        // 用途：地图段田地建筑旁小气泡（芮可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Tipp auf {building}.',
        // 用途：田地页点开空产线一环（芮可）｜上限：固定部分全角 12，最多 2 行
        open: 'Öffne dieses Feld.',
        // 用途：安排按钮一环（芮可），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Tipp auf 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（芮可）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Zurück auf 「Alles」.',
        // 用途：目标品项一环（芮可），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Säe 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Tipp auf 「Ändern」.',
        // 用途：购买产线按钮一环（芮可），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Tipp auf 「{buy}」.',
        // 用途：「选择位置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        pick: '「Ort wählen」.',
        // 用途：「确认放置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        place: 'Hier 「Platzieren」.',
        // 用途：「升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        upgrade: '「Ausbauen」.',
        // 用途：「确认升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Ausbau bestätigen」.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（芮可），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Drin. 「{item}」 in {time}, dann ab ins Lager.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Eingeplant. Kommt Material, geht es los.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneBuy: 'Feld gekauft. Lass es nicht brach. Säen!',
        // 用途：田地产线「确认升级」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Geld gut angelegt. Jetzt mehr pro Ernte.',
      },
    },
    processing: {
      female: {
        // 用途：地图段料坊建筑旁小气泡（芮塔），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Los, tipp auf {building}!',
        // 用途：料坊页点开空工位一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        open: 'Mach auf!',
        // 用途：安排按钮一环（芮塔），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Los, 「{action}」!',
        // 用途：选择弹窗「全部」筛选一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Los, auf 「Alles」!',
        // 用途：目标配方一环（芮塔），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Wähl 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Los, 「Ändern」!',
        // 用途：购买工位按钮一环（芮塔），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Tipp auf 「{buy}」.',
        // 用途：「选择位置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        pick: '「Ort wählen」.',
        // 用途：「确认放置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        place: 'Gut. 「Platzieren」.',
        // 用途：「升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Tipp auf 「Ausbauen」.',
        // 用途：「确认升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Ausbau bestätigen」!',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（芮塔），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Los! 「{item}」 in {time}. Material da? Weiter!',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Eingeplant. Material da, sofort Start.',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneBuy: 'Neuer Platz da. Schnell Arbeit drauf!',
        // 用途：料坊工位「确认升级」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ausgebaut. Mehr Ertrag.',
      },
      male: {
        // 用途：地图段料坊建筑旁小气泡（柯斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Tipp auf {building}.',
        // 用途：料坊页点开空工位一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        open: 'Öffne erst den Platz.',
        // 用途：安排按钮一环（柯斐），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Dann auf 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Schau erst unter 「Alles」.',
        // 用途：目标配方一环（柯斐），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Nimm ruhig 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Tipp ruhig auf 「Ändern」.',
        // 用途：购买工位按钮一环（柯斐），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Tipp auf 「{buy}」.',
        // 用途：「选择位置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        pick: 'Nun 「Ort wählen」.',
        // 用途：「确认放置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        place: 'Hier 「Platzieren」.',
        // 用途：「升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Nun 「Ausbauen」.',
        // 用途：「确认升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Ausbau bestätigen」.',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（柯斐），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Gut. 「{item}」 in {time}, dann weiter mit Material.',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Rezept steht. Mit Material startet es.',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneBuy: 'Platz steht. Wähl nun ein Rezept dafür.',
        // 用途：料坊工位「确认升级」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ausgebaut. Jetzt etwas mehr pro Charge.',
      },
    },
    refining: {
      female: {
        // 用途：地图段工房建筑旁小气泡（塞菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Tipp auf {building}.',
        // 用途：工房页点开空工位一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        open: 'Öffne diesen Platz.',
        // 用途：安排按钮一环（塞菈），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Tipp auf 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Zurück auf 「Alles」.',
        // 用途：目标配方一环（塞菈），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Wähle 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Tipp auf 「Ändern」.',
        // 用途：购买工位按钮一环（塞菈），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Tipp auf 「{buy}」.',
        // 用途：「选择位置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        pick: '「Ort wählen」.',
        // 用途：「确认放置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        place: 'Sauber. 「Platzieren」.',
        // 用途：「升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Tipp auf 「Ausbauen」.',
        // 用途：「确认升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Ausbau bestätigen」.',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（塞菈），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Gestartet. 「{item}」 in {time}, mit Material weiter.',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Rezept gewählt. Start, sobald alles da.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneBuy: 'Platz sauber gewischt. Wähl ein Rezept.',
        // 用途：工房工位「确认升级」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ausgebaut. Ab jetzt größere Chargen.',
      },
      male: {
        // 用途：地图段工房建筑旁小气泡（诺铎），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Komm, tipp auf {building}.',
        // 用途：工房页点开空工位一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        open: 'Öffnen und hinsehen.',
        // 用途：安排按钮一环（诺铎），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Tipp auf 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Auf 「Alles」, für den Überblick.',
        // 用途：目标配方一环（诺铎），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Fertige 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '「Ändern」, ohne Zögern.',
        // 用途：购买工位按钮一环（诺铎），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Tipp auf 「{buy}」.',
        // 用途：「选择位置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        pick: '「Ort wählen」.',
        // 用途：「确认放置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        place: 'Hier 「Platzieren」.',
        // 用途：「升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Tipp auf 「Ausbauen」.',
        // 用途：「确认升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Ausbau bestätigen」!',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（诺铎），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Sauber. 「{item}」 in {time}, mit Material nonstop.',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Rezept fest. Mit Material legen wir los.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneBuy: 'Neuer Platz. Handwerk braucht Raum. Ran!',
        // 用途：工房工位「确认升级」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ausgebaut. Guter Platz, gute Arbeit.',
      },
    },
    livestock: {
      female: {
        // 用途：地图段畜牧建筑旁小气泡（米绒），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Tipp auf {building}!',
        // 用途：畜牧页点开空养殖场一环（米绒）｜上限：固定部分全角 12，最多 2 行
        open: 'Mach auf, schau mal!',
        // 用途：安排按钮一环（米绒），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Tipp auf 「{action}」!',
        // 用途：选择弹窗「全部」筛选一环（米绒）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Zurück auf 「Alles」!',
        // 用途：目标牲畜一环（米绒），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Nimm 「{item}」!',
        // 用途：改动排产确认窗「改吧」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Tipp auf 「Ändern」!',
        // 用途：购买养殖场按钮一环（米绒），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Tipp auf 「{buy}」!',
        // 用途：「选择位置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        pick: 'Dann 「Ort wählen」!',
        // 用途：「确认放置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        place: 'Hier 「Platzieren」!',
        // 用途：「升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Tipp auf 「Ausbauen」!',
        // 用途：「确认升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Ausbau bestätigen」!',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（米绒），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Juhu, eingeplant! Ernte 「{item}」 in {time}!',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Eingeplant! Alles da, und es geht los!',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneBuy: 'Neuer Stall! Schnell Tierchen rein!',
        // 用途：养殖场「确认升级」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ausgebaut! Mehr Platz, mehr Ertrag!',
      },
      male: {
        // 用途：地图段畜牧建筑旁小气泡（塔珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Tipp ruhig auf {building}.',
        // 用途：畜牧页点开空养殖场一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        open: 'Schau mal rein.',
        // 用途：安排按钮一环（塔珀），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Einfach 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Einfach zurück auf 「Alles」.',
        // 用途：目标牲畜一环（塔珀），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Nimm doch 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Einfach 「Ändern」.',
        // 用途：购买养殖场按钮一环（塔珀），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Tipp auf 「{buy}」.',
        // 用途：「选择位置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        pick: '「Ort wählen」.',
        // 用途：「确认放置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        place: 'Passt. 「Platzieren」.',
        // 用途：「升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Nun 「Ausbauen」.',
        // 用途：「确认升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Ausbau bestätigen」.',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（塔珀），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Gut, eingeplant. 「{item}」 in {time}. Keine Eile.',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Eingeplant. Es startet allein. Abwarten.',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneBuy: 'Stall steht. Such dir einfach Tiere aus.',
        // 用途：养殖场「确认升级」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Fertig. Mehr Platz, etwas mehr Ertrag.',
      },
    },
    fish: {
      female: {
        // 用途：地图段鱼塘建筑旁小气泡（缇澜），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Los, tipp auf {building}!',
        // 用途：鱼塘页点开空鱼塘一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        open: 'Mach auf!',
        // 用途：安排按钮一环（缇澜），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Schnell, 「{action}」!',
        // 用途：选择弹窗「全部」筛选一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Zurück auf 「Alles」, schnell!',
        // 用途：目标鱼种一环（缇澜），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Nimm 「{item}」!',
        // 用途：改动排产确认窗「改吧」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '「Ändern」, los!',
        // 用途：购买鱼塘按钮一环（缇澜），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Tipp auf 「{buy}」!',
        // 用途：「选择位置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        pick: '「Ort wählen」!',
        // 用途：「确认放置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        place: 'Passt! 「Platzieren」!',
        // 用途：「升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Tipp auf 「Ausbauen」!',
        // 用途：「确认升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Ausbau bestätigen」!',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（缇澜），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Drin! Fang 「{item}」 in {time}. Wer ist schneller?',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Eingeplant! Alles da? Dann Vollgas!',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneBuy: 'Neuer Teich! Brut rein, bloß nicht leer!',
        // 用途：鱼塘「确认升级」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ausgebaut! Den Ertrag schlägt keiner!',
      },
      male: {
        // 用途：地图段鱼塘建筑旁小气泡（泊恩），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'An Bord! Tipp auf {building}.',
        // 用途：鱼塘页点开空鱼塘一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        open: 'Mach auf, schau aufs Wasser.',
        // 用途：安排按钮一环（泊恩），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Tipp auf 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Erst zurück auf 「Alles」.',
        // 用途：目标鱼种一环（泊恩），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Nimm 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '「Ändern」, halb so wild.',
        // 用途：购买鱼塘按钮一环（泊恩），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Tipp auf 「{buy}」.',
        // 用途：「选择位置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        pick: 'Los, 「Ort wählen」.',
        // 用途：「确认放置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        place: 'Passt. 「Platzieren」.',
        // 用途：「升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Tipp auf 「Ausbauen」.',
        // 用途：「确认升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Ausbau bestätigen」.',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（泊恩），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Brut ist drin. 「{item}」 in {time}. Nicht sabbern.',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Geplant. Alles da, dann los. Trink was.',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneBuy: 'Teich fertig, Mieter fehlen. Brut rein.',
        // 用途：鱼塘「确认升级」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ausgebaut. Noble Bleibe, stolze Fische.',
      },
    },
    mine: {
      female: {
        // 用途：地图段矿洞建筑旁小气泡（诺珥），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Tipp auf {building}.',
        // 用途：矿洞页点开空矿洞一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        open: 'Öffnen.',
        // 用途：安排按钮一环（诺珥），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Tipp auf 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        filterAll: '「Alles」.',
        // 用途：目标矿种一环（诺珥），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Nimm 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '… 「Ändern」.',
        // 用途：购买矿洞按钮一环（诺珥），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Tipp auf 「{buy}」.',
        // 用途：「选择位置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        pick: '「Ort wählen」.',
        // 用途：「确认放置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        place: '… 「Platzieren」.',
        // 用途：「升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        upgrade: '「Ausbauen」.',
        // 用途：「确认升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Ausbau bestätigen」.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（诺珥），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '… Gestartet. In {time}: 「{item}」.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneAssignWait: '… Eingeplant. Alles da, dann Start.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneBuy: '… Bergwerk, fertig. Abbau einplanen.',
        // 用途：矿洞「确认升级」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneUpgrade: '… Ausgebaut. Mehr Ertrag.',
      },
      male: {
        // 用途：地图段矿洞建筑旁小气泡（赛穆），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Tipp auf {building}.',
        // 用途：矿洞页点开空矿洞一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        open: 'Erst Details öffnen.',
        // 用途：安排按钮一环（赛穆），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Tipp auf 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Wechsle zu 「Alles」.',
        // 用途：目标矿种一环（赛穆），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Wähle 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Prüfen, dann 「Ändern」.',
        // 用途：购买矿洞按钮一环（赛穆），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Tipp auf 「{buy}」.',
        // 用途：「选择位置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        pick: '「Ort wählen」.',
        // 用途：「确认放置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        place: 'Korrekt. 「Platzieren」.',
        // 用途：「升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Tipp auf 「Ausbauen」.',
        // 用途：「确认升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Ausbau bestätigen」.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（赛穆），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Abbau läuft. 「{item}」 in {time}, dann ins Lager.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Eingeplant. Startet selbst, wenn bereit.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneBuy: 'Gebaut. Lampen, Gleise ok. Abbau frei.',
        // 用途：矿洞「确认升级」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ausgebaut. Ertrag ist gestiegen.',
      },
    },
    orders: {
      female: {
        // 用途：地图段订单中心建筑旁小气泡（茜梨），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Los, tipp auf {building}.',
        // 用途：目标订单卡（打开订单详情）一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        openOrder: 'Mach ihn auf, los!',
        // 用途：订单卡「立即交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliverNow: 'Los, 「Jetzt liefern」!',
        // 用途：订单卡「交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliver: '「Liefern」, aber fix!',
        // 用途：订单卡「接受」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        accept: '「Annehmen」. Liefern, wenn komplett!',
        // 用途：订单「接受」成功后的收尾句（茜梨）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: 'Angenommen. Bring alles. Trödel nicht!',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（茜梨）｜上限：全角 22，最多 4 行
        doneDeliver: 'Geliefert. Hmpf, flott genug. Dein Lohn.',
      },
      male: {
        // 用途：地图段订单中心建筑旁小气泡（奥林），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Tipp auf {building}.',
        // 用途：目标订单卡（打开订单详情）一环（奥林）｜上限：固定部分全角 12，最多 2 行
        openOrder: 'Öffne den Auftrag.',
        // 用途：订单卡「立即交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliverNow: 'Ware da. 「Jetzt liefern」.',
        // 用途：订单卡「交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliver: 'Dann auf 「Liefern」.',
        // 用途：订单卡「接受」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        accept: '「Annehmen」, später liefern.',
        // 用途：订单「接受」成功后的收尾句（奥林）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: 'Angenommen. Ich warte, bis alles da ist.',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（奥林）｜上限：全角 22，最多 4 行
        doneDeliver: 'Geliefert, Wort gehalten. Lohn ist da.',
      },
    },
    tasks: {
      female: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（露斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Tipp auf {building}.',
        // 用途：生产页页脚「加速」一环（露斐）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Unten 「Vorspulen」.',
        // 用途：加速弹窗「加速」确认一环（露斐）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Jetzt 「Vorspulen」.',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（露斐）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: 'Vorgespult! Ein gutes Stück weiter.',
      },
      male: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（维诺），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bitte auf {building} tippen.',
        // 用途：生产页页脚「加速」一环（维诺）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Unten 「Vorspulen」.',
        // 用途：加速弹窗「加速」确认一环（维诺）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Geprüft? 「Vorspulen」.',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（维诺）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: 'Erledigt. Die Produktion ist vorgerückt.',
      },
    },
    merchant: {
      female: {
        // 用途：地图段行脚商建筑旁小气泡（赛琳），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Tipp auf {building}.',
        // 用途：行脚商「远征」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: 'Erst 「Handelszug」.',
        // 用途：「近郊集市」路线一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        route: 'Wähl 「Vorstadtmarkt」.',
        // 用途：「一键装货」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        autoLoad: '「Automatisch laden」.',
        // 用途：「出发」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        start: 'Los, 「Aufbrechen」!',
        // 用途：出发确认弹窗确认按钮一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        startConfirm: 'Bestätige und los!',
        // 用途：「领取奖励」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        claim: '「Belohnungen abholen」.',
        // 用途：行脚商「卖出」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabSell: 'Zu 「Verkaufen」.',
        // 用途：卖出数量进度条一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        amount: 'Regle die Menge.',
        // 用途：求购品「选择数量」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: 'Tipp auf 「Menge wählen」.',
        // 用途：「确认卖出」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        confirmSell: '「Verkauf bestätigen」!',
        // 用途：远征出发确认成功后的收尾句（赛琳），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: 'Abfahrt! Zurück in {time}, jede Münze bezahlt.',
        // 用途：远征「领取奖励」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneClaim: 'Erlös da! So läuft eine gute Fahrt.',
        // 用途：行脚商「确认卖出」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneSell: 'Gekauft! Fair. Mehr Ware? Komm zu mir.',
      },
      male: {
        // 用途：地图段行脚商建筑旁小气泡（洛缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Hier! Tipp auf {building}.',
        // 用途：行脚商「远征」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: 'Öffne 「Handelszug」.',
        // 用途：「近郊集市」路线一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        route: 'Erst 「Vorstadtmarkt」.',
        // 用途：「一键装货」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        autoLoad: '「Automatisch laden」.',
        // 用途：「出发」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        start: 'Gut. 「Aufbrechen」.',
        // 用途：出发确认弹窗确认按钮一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        startConfirm: 'Bestätige die Abfahrt.',
        // 用途：「领取奖励」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        claim: '「Belohnungen abholen」.',
        // 用途：行脚商「卖出」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabSell: 'Zu 「Verkaufen」.',
        // 用途：卖出数量进度条一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        amount: 'Regle die Menge.',
        // 用途：求购品「选择数量」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: 'Nun 「Menge wählen」.',
        // 用途：「确认卖出」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        confirmSell: '「Verkauf bestätigen」.',
        // 用途：远征出发确认成功后的收尾句（洛缇），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: 'Unterwegs. Zurück in {time}, ohne Trödeln.',
        // 用途：远征「领取奖励」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneClaim: 'Erlös da. Fehlt eine Münze, zahl ich.',
        // 用途：行脚商「确认卖出」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneSell: 'Abgemacht. Gern wieder.',
      },
    },
    warehouse: {
      female: {
        // 用途：地图段仓库建筑旁小气泡（薇珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Tipp auf {building}.',
        // 用途：仓库「市场行情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        market: 'Erst 「Marktpreise」.',
        // 用途：行情弹窗关闭按钮一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        closeMarket: 'Dann schließen.',
        // 用途：仓库「全部」筛选一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Auf 「Alles」 wechseln.',
        // 用途：目标物品「出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        sell: 'Genau das: 「Verkaufen」.',
        // 用途：出售弹窗数量进度条一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        amount: 'Wähl die Menge.',
        // 用途：「确认出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        confirmSale: '「Verkauf bestätigen」.',
        // 用途：仓库物品「详情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        detail: 'Erst 「Details」.',
        // 用途：物品详情「留存数量」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        reserve: 'Hier 「Mindestbestand」.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（薇珀）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: 'Verkauft, verbucht. Goldmünzen sind da.',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（薇珀）｜上限：全角 22，最多 4 行
        doneReserve: 'Hier eintragen, was bleibt – unverkauft.',
      },
      male: {
        // 用途：地图段仓库建筑旁小气泡（米昂），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'B-bitte auf {building} tippen.',
        // 用途：仓库「市场行情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        market: 'E-erst 「Marktpreise」.',
        // 用途：行情弹窗关闭按钮一环（米昂）｜上限：固定部分全角 12，最多 2 行
        closeMarket: 'Dann … schließen.',
        // 用途：仓库「全部」筛选一环（米昂）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'A-auf 「Alles」.',
        // 用途：目标物品「出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        sell: 'Äh … 「Verkaufen」.',
        // 用途：出售弹窗数量进度条一环（米昂）｜上限：固定部分全角 12，最多 2 行
        amount: 'W-wähl die Menge.',
        // 用途：「确认出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        confirmSale: '「Verkauf bestätigen」 …',
        // 用途：仓库物品「详情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        detail: 'B-bitte 「Details」.',
        // 用途：物品详情「留存数量」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        reserve: 'Da … 「Mindestbestand」.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（米昂）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: 'V-verkauft … Goldmünzen sind da.',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（米昂）｜上限：全角 22，最多 4 行
        doneReserve: 'Äh … hier eintragen, wie viel bleibt.',
      },
    },
    research: {
      female: {
        // 用途：地图段研发楼建筑旁小气泡（芙缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Los, tipp auf {building}!',
        // 用途：研究页「研究」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabResearch: 'Zu 「Forschung」!',
        // 用途：研究页「研究一次」按钮一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        drawOne: 'Tipp auf 「Einmal forschen」!',
        // 用途：研究页「经营改良」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabTech: 'Zu 「Verbesserungen」!',
        // 用途：研究树工具栏「可升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        filterReady: '「Ausbau」 ankreuzen!',
        // 用途：「代管时长」节点一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        node: 'Erst 「Vertretungsdauer」!',
        // 用途：经营改良确认窗「确认升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        confirmTech: '「Ausbau bestätigen」, Punkte zurück!',
        // 用途：经营改良「确认升级」成功后的收尾句（芙缇）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: 'Es wirkt! Wie genau? Ich will es sehen!',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（芙缇）｜上限：全角 22，最多 4 行
        doneDraw: 'Ergebnis da! Genug Punkte? Dann nochmal!',
      },
      male: {
        // 用途：地图段研发楼建筑旁小气泡（伊珞），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Tipp auf {building}.',
        // 用途：研究页「研究」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabResearch: 'Öffne 「Forschung」.',
        // 用途：研究页「研究一次」按钮一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        drawOne: 'Tipp auf 「Einmal forschen」.',
        // 用途：研究页「经营改良」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabTech: 'Zu 「Verbesserungen」.',
        // 用途：研究树工具栏「可升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        filterReady: '「Ausbau」 ankreuzen.',
        // 用途：「代管时长」节点一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        node: '「Vertretungsdauer」.',
        // 用途：经营改良确认窗「确认升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        confirmTech: '「Ausbau bestätigen」. Erstattet.',
        // 用途：经营改良「确认升级」成功后的收尾句（伊珞）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: 'Aktiviert. Die Wirkung zeigen die Daten.',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（伊珞）｜上限：全角 22，最多 4 行
        doneDraw: 'Notiert. Neue Punkte, neue Forschung.',
      },
    },
    estate: {
      female: {
        // 用途：地图段经营楼建筑旁小气泡（瑟菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Bitte auf {building} tippen.',
        // 用途：经营页「出售庄园」入口一环（瑟菈）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: 'Hier den Erlös prüfen.',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（瑟菈）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: 'Der Erlös steht hier. Bitte gut abwägen.',
      },
      male: {
        // 用途：地图段经营楼建筑旁小气泡（斐洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Komm, tipp auf {building}.',
        // 用途：经营页「出售庄园」入口一环（斐洛）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: 'Prüf das Angebot.',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（斐洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: 'Hier das Angebot. Verkaufen? Erst reden!',
      },
    },
    // 夜班机器人一套，全部岗位共用；merchant 与 warehouse 的 amount 同键同文
    robot: {
      // 用途：地图段目标建筑旁小气泡（夜班机器人），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
      building: '{building} antippen.',
      // 用途：生产页点开产线一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      open: 'Linie öffnen.',
      // 用途：安排按钮一环（夜班机器人），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
      assign: '「{action}」 antippen.',
      // 用途：目标品项一环（夜班机器人），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
      choice: '「{item}」 wählen.',
      // 用途：改动排产确认窗「改吧」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmPlan: '「Ändern」 antippen.',
      // 用途：购买产线按钮一环（夜班机器人），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
      buy: '「{buy}」 antippen.',
      // 用途：「选择位置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      pick: '「Ort wählen」.',
      // 用途：「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      place: '「Platzieren」 antippen.',
      // 用途：产线「升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      upgrade: '「Ausbauen」 antippen.',
      // 用途：产线升级「确认升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmUpgrade: '「Ausbau bestätigen」.',
      // 用途：目标订单卡（打开订单详情）一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openOrder: 'Auftrag öffnen.',
      // 用途：订单卡「立即交付」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      deliverNow: '「Jetzt liefern」.',
      // 用途：订单卡「交付」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      deliver: '「Liefern」 antippen.',
      // 用途：订单卡「接受」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      accept: '「Annehmen」 antippen.',
      // 用途：生产页页脚「加速」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      accelerate: '「Vorspulen」 antippen.',
      // 用途：加速弹窗「加速」确认一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmAccelerate: '「Vorspulen」 antippen.',
      // 用途：行脚商「远征」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabExpedition: '「Handelszug」 antippen.',
      // 用途：「近郊集市」路线一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      route: '「Vorstadtmarkt」.',
      // 用途：「一键装货」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      autoLoad: '「Automatisch laden」.',
      // 用途：「出发」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      start: '「Aufbrechen」 antippen.',
      // 用途：出发确认弹窗确认按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      startConfirm: 'Aufbruch bestätigen.',
      // 用途：「领取奖励」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      claim: '「Belohnungen abholen」.',
      // 用途：行脚商「卖出」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabSell: '「Verkaufen」 antippen.',
      // 用途：行脚商卖出与仓库出售的数量进度条一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      amount: 'Menge per Regler.',
      // 用途：行脚商求购品「选择数量」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      chooseAmount: '「Menge wählen」.',
      // 用途：「确认卖出」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSell: '「Verkauf bestätigen」.',
      // 用途：仓库「市场行情」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      market: '「Marktpreise」.',
      // 用途：行情弹窗关闭按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      closeMarket: 'Marktpreise schließen.',
      // 用途：仓库「全部」筛选一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      filterAll: '「Alles」 antippen.',
      // 用途：目标物品「出售」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sell: '「Verkaufen」 antippen.',
      // 用途：「确认出售」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSale: '「Verkauf bestätigen」.',
      // 用途：仓库物品「详情」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      detail: '「Details」 antippen.',
      // 用途：物品详情「留存数量」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      reserve: '「Mindestbestand」.',
      // 用途：研究页「研究」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabResearch: '「Forschung」 antippen.',
      // 用途：研究页「研究一次」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      drawOne: '「Einmal forschen」 antippen.',
      // 用途：研究页「经营改良」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabTech: '「Verbesserungen」.',
      // 用途：研究树工具栏「可升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      filterReady: '「Ausbau」 ankreuzen.',
      // 用途：「代管时长」节点一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      node: '「Vertretungsdauer」.',
      // 用途：经营改良确认窗「确认升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmTech: '「Ausbau bestätigen」. Erstattet.',
      // 用途：经营页「出售庄园」入口一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sellFarmEntry: '「Gut verkaufen」.',
      // 以下为收尾句（夜班机器人），显示在讲解者头顶气泡；上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
      // 用途：安排生产成功且目标产线已开批的收尾句（夜班机器人），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，最多 4 行
      doneAssign: 'Gestartet. 「{item}」 in {time}. Auto-Einlagerung.',
      // 用途：安排生产成功但目标产线未开批（材料不足等待）的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAssignWait: 'Eingeplant. Autostart bei Material.',
      // 用途：单独购买任务「确认放置」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneBuy: 'Linie gebaut. Weiter: Produktion planen.',
      // 用途：产线「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneUpgrade: 'Ausbau abgeschlossen. Ertrag erhöht.',
      // 用途：订单「接受」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAccept: 'Angenommen. Liefern, wenn komplett.',
      // 用途：订单「立即交付」或「交付」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDeliver: 'Geliefert. Lohn gutgeschrieben.',
      // 用途：胶囊加速弹窗「加速」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAccelerate: 'Vorgespult. Produktion vorgerückt.',
      // 用途：远征出发确认成功后的收尾句（夜班机器人），{time} 商队剩余时间｜上限：固定部分全角 22，最多 4 行
      doneStart: 'Handelszug unterwegs. Rückkehr in {time}.',
      // 用途：远征「领取奖励」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneClaim: 'Erlös gutgeschrieben.',
      // 用途：行脚商「确认卖出」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSell: 'Handel abgeschlossen.',
      // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSale: 'Verkauft. Goldmünzen gutgeschrieben.',
      // 用途：点开「留存数量」后在留存面板上方说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneReserve: 'Mindestbestand eingeben.',
      // 用途：经营改良「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneTech: 'Verbesserung aktiv.',
      // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDraw: 'Forschungsergebnis gespeichert.',
      // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSellFarmEntry: 'Angebot sichtbar. Prüfen, entscheiden.',
    },
  },
};
