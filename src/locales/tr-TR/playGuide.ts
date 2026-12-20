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
    teach: 'Bana öğret',
    // 用途：询问气泡台词下方右键，拒绝教学并打开「不再提示」确认窗（尺寸同左键）｜上限：全角 8／半角 14（推算依据同左键，未验证）
    skip: 'Gerek yok',
  },
  decline: {
    // 用途：「不再提示」居中确认窗标题（src/view/center-confirm.ts，卡宽 288px，标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    title: 'Tekrar sorma',
    // 用途：「不再提示」确认窗正文，{lesson} 为课名（正文区 256px，16px 字，居中多行）｜上限：每行全角 16／半角 29，单段全角 32 以内
    body: '「{lesson}」 dersi bir daha önerilmesin mi?',
    // 左键「取消」沿用 common.cancel，不在本分类重复收录
    // 用途：「不再提示」确认窗右键，写入不再提示（按钮宽 122px，文字区 106px，16px 字，最多 2 行）｜上限：全角 6／半角 12
    confirm: 'Tekrar sorma',
  },
  // 课名，键为课 ID；代入确认窗正文 {lesson}
  lessonNames: {
    // 用途：课 field 课名｜上限：全角 6／半角 12
    field: 'Tarım',
    // 用途：课 processing 课名｜上限：全角 6／半角 12
    processing: 'İşlemehane',
    // 用途：课 research 课名｜上限：全角 6／半角 12
    research: 'Araştırma',
    // 用途：课 refining 课名｜上限：全角 6／半角 12
    refining: 'Atölye',
    // 用途：课 orders 课名｜上限：全角 6／半角 12
    orders: 'Siparişler',
    // 用途：课 upgrade 课名｜上限：全角 6／半角 12
    upgrade: 'Yükseltme',
    // 用途：课 livestock 课名｜上限：全角 6／半角 12
    livestock: 'Hayvancılık',
    // 用途：课 fish 课名｜上限：全角 6／半角 12
    fish: 'Balıkçılık',
    // 用途：课 mine 课名｜上限：全角 6／半角 12
    mine: 'Madencilik',
    // 用途：课 capsule 课名｜上限：全角 6／半角 12
    capsule: 'Zaman Kapsülü',
    // 用途：课 expedition 课名｜上限：全角 6／半角 12
    expedition: 'Sefer',
    // 用途：课 merchantTrade 课名｜上限：全角 6／半角 12
    merchantTrade: 'Alım Satım',
    // 用途：课 market 课名｜上限：全角 6／半角 12
    market: 'Piyasa',
    // 用途：课 tech 课名｜上限：全角 6／半角 12
    tech: 'İyileştirmeler',
    // 用途：课 sellFarm 课名｜上限：全角 6／半角 12
    sellFarm: 'Çiftliği Sat',
  },
  // 询问句（ask，以问句结尾）与引导句（lead，说去哪里），键为 talkKey；均显示在讲解者头顶气泡
  talk: {
    field: {
      // 用途：农业课询问句（农田女管理员莉芙）｜上限：全角 24；每行全角 17／半角 32，最多 4 行
      female: { ask: 'Bak, tarla hâlâ boş duruyor; ilk ekimi birlikte yapalım mı?',
        // 用途：农业课引导句（莉芙）｜上限：全角 24
        lead: 'Tarlaya geçelim, acele etmeden birlikte hallederiz.' },
      // 用途：农业课询问句（农田男管理员芮可）｜上限：全角 24
      male: { ask: 'Güzelim toprak boş durur mu ya, nasıl ekilir göstereyim mi?',
        // 用途：农业课引导句（芮可）｜上限：全角 24
        lead: 'Hadi gel, tarlaya şöyle bir bakalım.' },
      // 用途：农业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Boş tarla bulundu. Ekim dersi açılsın mı?',
        // 用途：农业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Tarla. İşaretleri izle.' },
    },
    processing: {
      // 用途：料坊课询问句（料坊女管理员芮塔）｜上限：全角 24
      female: { ask: 'Tezgâh boş, malzeme tam; hadi şipşak başlatmayı göstereyim mi?',
        // 用途：料坊课引导句（芮塔）｜上限：全角 24
        lead: 'Oyalanma, peşimden işlemehaneye!' },
      // 用途：料坊课询问句（料坊男管理员柯斐）｜上限：全角 24
      male: { ask: 'Malzemeler hazır olmuş bile, tezgâhı birlikte açalım mı?',
        // 用途：料坊课引导句（柯斐）｜上限：全角 24
        lead: 'İşlemehaneye gel, acele etmeden adım adım bakalım.' },
      // 用途：料坊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'İşlemehane hazır. Üretim dersi açılsın mı?',
        // 用途：料坊课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: İşlemehane. İşaretleri izle.' },
    },
    research: {
      // 用途：研究课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: 'Vay, 100 Araştırma Puanı olmuş! Birlikte bir araştıralım mı?',
        // 用途：研究课引导句（芙缇）｜上限：全角 24
        lead: 'Koş Araştırma tarafına, ne çıkacak çok merak ediyorum!' },
      // 用途：研究课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'Hım, bir araştırmaya puan yetiyor; işin inceliğini anlatayım mı?',
        // 用途：研究课引导句（伊珞）｜上限：全角 24
        lead: 'Araştırma tarafına gel de etraflıca anlatayım.' },
      // 用途：研究课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: '100 Araştırma Puanı. Ders açılsın mı?',
        // 用途：研究课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Araştırma. İşaretleri izle.' },
    },
    refining: {
      // 用途：工房课询问句（工房女管理员塞菈）｜上限：全角 24
      female: { ask: 'Mamul yapacak malzeme tam; atölye usulünü görmek ister misin?',
        // 用途：工房课引导句（塞菈）｜上限：全角 24
        lead: 'Atölyeye gel, yalnız girmeden ellerini bir temizle.' },
      // 用途：工房课询问句（工房男管理员诺铎）｜上限：全角 24
      male: { ask: 'Malzeme hazır olmuş; ne dersin, biraz hakiki ustalık öğrenelim mi?',
        // 用途：工房课引导句（诺铎）｜上限：全角 24
        lead: 'Atölyeye gel bakalım, bugün sana birkaç sağlam numara göstereyim.' },
      // 用途：工房课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Atölye hazır. Üretim dersi açılsın mı?',
        // 用途：工房课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Atölye. İşaretleri izle.' },
    },
    ordersAccept: {
      // 用途：订单课询问句，目标为「接受」（订单女管理员茜梨）｜上限：全角 24
      female: { ask: 'Hey, yeni sipariş gelmiş! Bilmiyorsan mecburen göstereyim mi?',
        // 用途：订单课引导句，目标为「接受」（茜梨）｜上限：全角 24
        lead: 'Hıh, arkamdan gel bakalım; Siparişler bu tarafta.' },
      // 用途：订单课询问句，目标为「接受」（订单男管理员奥林）｜上限：全角 24
      male: { ask: 'Yeni bir sipariş düşmüş de, istersen ilkini birlikte alalım mı?',
        // 用途：订单课引导句，目标为「接受」（奥林）｜上限：全角 24
        lead: 'Acele etme, benimle Siparişler tarafına geçelim.' },
      // 用途：订单课询问句，目标为「接受」（夜班机器人）｜上限：全角 24
      robot: { ask: 'Yeni sipariş. Kabul dersi açılsın mı?',
        // 用途：订单课引导句，目标为「接受」（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Siparişler. İşaretleri izle.' },
    },
    ordersDeliver: {
      // 用途：订单课询问句，目标为「立即交付」或「交付」（茜梨）｜上限：全角 24
      female: { ask: 'Hey, o siparişin malları tamam olmuş; hâlâ teslim etmeyecek misin?',
        // 用途：订单课引导句，目标为交付（茜梨）｜上限：全角 24
        lead: 'Hadi hadi, Siparişler hemen şurada zaten.' },
      // 用途：订单课询问句，目标为「立即交付」或「交付」（奥林）｜上限：全角 24
      male: { ask: 'Bir siparişin malları toplanmış, birlikte gidip teslim edelim mi?',
        // 用途：订单课引导句，目标为交付（奥林）｜上限：全角 24
        lead: 'Siparişler tarafına gidelim, rahatça teslim ederiz.' },
      // 用途：订单课询问句，目标为交付（夜班机器人）｜上限：全角 24
      robot: { ask: 'Sipariş hazır. Teslim dersi açılsın mı?',
        // 用途：订单课引导句，目标为交付（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Siparişler. İşaretleri izle.' },
    },
    upgrade: {
      // 用途：升级课询问句（莉芙）｜上限：全角 24
      female: { ask: 'Altının birikmiş bile, şu tarlayı birlikte yükseltelim mi?',
        // 用途：升级课引导句（莉芙）｜上限：全角 24
        lead: 'Tarlaya gel bakalım, önce bu parçayı yükseltelim.' },
      // 用途：升级课询问句（芮可）｜上限：全角 24
      male: { ask: 'Elin bollaşmışken tarlayı yükseltelim derim, göstereyim mi?',
        // 用途：升级课引导句（芮可）｜上限：全角 24
        lead: 'Benimle tarlaya gel, bu masrafa valla değer.' },
      // 用途：升级课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Altın tam. Tarla yükseltme dersi açılsın mı?',
        // 用途：升级课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Tarla. İşaretleri izle.' },
    },
    livestock: {
      // 用途：畜牧课询问句（畜牧女管理员米绒）｜上限：全角 24
      female: { ask: 'Ay, artık minikler yetiştirebiliriz! İlk sürüyü beraber kuralım mı?',
        // 用途：畜牧课引导句（米绒）｜上限：全角 24
        lead: 'Hihi, koş hemen Hayvancılık tarafına!' },
      // 用途：畜牧课询问句（畜牧男管理员塔珀）｜上限：全角 24
      male: { ask: 'Artık hayvan bakabiliyoruz ya, ilk sürüyü beraber ayarlayalım mı?',
        // 用途：畜牧课引导句（塔珀）｜上限：全角 24
        lead: 'Acele yok, yavaş yavaş Hayvancılık tarafına geçelim.' },
      // 用途：畜牧课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Hayvancılık hazır. Ders açılsın mı?',
        // 用途：畜牧课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Hayvancılık. İşaretleri izle.' },
    },
    fish: {
      // 用途：渔业课询问句（渔场女管理员缇澜）｜上限：全角 24
      female: { ask: 'Hey, balıkçılık vakti! İlk havuzun açılışını benden öğrenir misin?',
        // 用途：渔业课引导句（缇澜）｜上限：全角 24
        lead: 'Hadi bakalım, arkamdan Balıkçılık tarafına!' },
      // 用途：渔业课询问句（渔场男管理员泊恩）｜上限：全角 24
      male: { ask: 'Oo, yavrular suya atlamak için sabırsız; bir havuz kuralım mı?',
        // 用途：渔业课引导句（泊恩）｜上限：全角 24
        lead: 'Gel bakalım, Balıkçılık kıyısında laflayalım.' },
      // 用途：渔业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Balıkçılık hazır. Ders açılsın mı?',
        // 用途：渔业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Balıkçılık. İşaretleri izle.' },
    },
    mine: {
      // 用途：矿业课询问句（矿洞女管理员诺珥）｜上限：全角 24
      female: { ask: '…Şey, artık maden açabiliyoruz; seninle gidip bakayım mı?',
        // 用途：矿业课引导句（诺珥）｜上限：全角 24
        lead: '…Maden tarafına gel, yolu göstereyim.' },
      // 用途：矿业课询问句（矿洞男管理员赛穆）｜上限：全角 24
      male: { ask: 'Maden açmaya her şey hazır; ilk işi sağlama alalım mı?',
        // 用途：矿业课引导句（赛穆）｜上限：全角 24
        lead: 'Benimle Maden tarafına gel, adım adım gidelim.' },
      // 用途：矿业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Maden hazır. Kazı dersi açılsın mı?',
        // 用途：矿业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Maden. İşaretleri izle.' },
    },
    capsule: {
      // 用途：时空胶囊课询问句（任务女管理员露斐）｜上限：全角 24
      female: { ask: 'Biriken Zaman Kapsülleri hattı hızlandırır ya, bir deneyelim mi?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（露斐）｜上限：固定部分全角 24 减类别名
        lead: 'Hadi gel, önce {place} tarafına bir uğrayalım.' },
      // 用途：时空胶囊课询问句（任务男管理员维诺）｜上限：全角 24
      male: { ask: 'Zaman Kapsülü birikmiş; nasıl kullanıldığını sırayla göstereyim mi?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（维诺）｜上限：固定部分全角 24 减类别名
        lead: 'Önce {place} tarafına geçelim, adım adım yaparız.' },
      // 用途：时空胶囊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: '100 Zaman Kapsülü. Hızlandırma dersi?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（夜班机器人）｜上限：固定部分全角 24 减类别名
        lead: 'Hedef: {place}. İşaretleri izle.' },
    },
    expeditionStart: {
      // 用途：远征课询问句，目标为出发（行脚商女管理员赛琳）｜上限：全角 24
      female: { ask: 'Hey, Banliyö pazarı için malın tam olmuş! İlk seferi çıkaralım mı?',
        // 用途：远征课引导句，目标为出发（赛琳）｜上限：全角 24
        lead: 'Tezgâhıma gel bakalım, arabayı yükleyip çıkalım!' },
      // 用途：远征课询问句，目标为出发（行脚商男管理员洛缇）｜上限：全角 24
      male: { ask: 'Oo, depoda duran mal kendi kendine para etmez ya; sefer yapalım mı?',
        // 用途：远征课引导句，目标为出发（洛缇）｜上限：全角 24
        lead: 'Acele etme, yanıma gel de arabayı yükleyelim.' },
      // 用途：远征课询问句，目标为出发（夜班机器人）｜上限：全角 24
      robot: { ask: 'Banliyö pazarı: Yük yeterli. Sefer dersi?',
        // 用途：远征课引导句，目标为出发（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Gezgin Tüccar. İşaretleri izle.' },
    },
    expeditionClaim: {
      // 用途：远征课询问句，目标为领取（赛琳）｜上限：全角 24
      female: { ask: 'Haha, kervan dolu dolu dönmüş! Hadi paranı nasıl alırsın göstereyim mi?',
        // 用途：远征课引导句，目标为领取（赛琳）｜上限：全角 24
        lead: 'Koş yanıma, kazancını al bakalım!' },
      // 用途：远征课询问句，目标为领取（洛缇）｜上限：全角 24
      male: { ask: 'Oo, kervan sağ salim gelmiş bile; ödülleri beraber toplayalım mı?',
        // 用途：远征课引导句，目标为领取（洛缇）｜上限：全角 24
        lead: 'Gel bakalım yanıma, paraları sayalım.' },
      // 用途：远征课询问句，目标为领取（夜班机器人）｜上限：全角 24
      robot: { ask: 'Kervan döndü. Tahsilat dersi açılsın mı?',
        // 用途：远征课引导句，目标为领取（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Gezgin Tüccar. İşaretleri izle.' },
    },
    merchantTrade: {
      // 用途：行脚商买卖课询问句（赛琳）｜上限：全角 24
      female: { ask: 'Hey, tam aradığım mal depondaymış! Bana nasıl satarsın göstereyim mi?',
        // 用途：行脚商买卖课引导句（赛琳）｜上限：全角 24
        lead: 'Gel yanıma, fiyatım harbi gönlünü açacak!' },
      // 用途：行脚商买卖课询问句（洛缇）｜上限：全角 24
      male: { ask: 'Bak, aradığım mal sende varmış; şöyle bir ticaret deneyelim mi?',
        // 用途：行脚商买卖课引导句（洛缇）｜上限：全角 24
        lead: 'Buyur yanıma otur, yavaş yavaş fiyat konuşalım.' },
      // 用途：行脚商买卖课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Aranan mal stokta. Satış dersi açılsın mı?',
        // 用途：行脚商买卖课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Gezgin Tüccar. İşaretleri izle.' },
    },
    market: {
      // 用途：市场行情课询问句（仓库女管理员薇珀）｜上限：全角 24
      female: { ask: 'Oo, bugün birkaç ürün fırlamış; yüksekten nasıl satılır göstereyim mi?',
        // 用途：市场行情课引导句（薇珀）｜上限：全角 24
        lead: 'Depoya gel de en kârlıları sana göstereyim.' },
      // 用途：市场行情课询问句（仓库男管理员米昂）｜上限：全角 24
      male: { ask: 'Şey… Bugün fiyatı artan mallar var da, satışı beraber yapalım mı?',
        // 用途：市场行情课引导句（米昂）｜上限：全角 24
        lead: 'Mm… Rica etsem depoya gelir misin?' },
      // 用途：市场行情课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Değer artışı var. Piyasa dersi açılsın mı?',
        // 用途：市场行情课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Depo. İşaretleri izle.' },
    },
    tech: {
      // 用途：经营改良课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: 'Vay, İleri Araştırma Puanı gelmiş! Bir iyileştirme deneyelim mi?',
        // 用途：经营改良课引导句（芙缇）｜上限：全角 24
        lead: 'Koş Araştırma tarafına, etkisini görmeye sabırsızlanıyorum!' },
      // 用途：经营改良课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'Eh, bir iyileştirmeye puan yetiyor; istersen sana anlatayım mı?',
        // 用途：经营改良课引导句（伊珞）｜上限：全角 24
        lead: 'Araştırma tarafına gel, adım adım inceleyelim.' },
      // 用途：经营改良课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'İleri Araştırma Puanı tam. Yükseltme dersi?',
        // 用途：经营改良课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Araştırma. İşaretleri izle.' },
    },
    sellFarm: {
      // 用途：出售庄园课询问句（庄园女管理员瑟菈）｜上限：全角 24
      female: { ask: 'Çiftliği devredince İleri Araştırma Puanı alabilirsin; beraber bakalım mı?',
        // 用途：出售庄园课引导句（瑟菈）｜上限：全角 24
        lead: 'Acele etme, benimle Yönetim tarafına geçelim.' },
      // 用途：出售庄园课询问句（庄园男管理员斐洛）｜上限：全角 24
      male: { ask: 'Oo, bu turu satınca İleri Araştırma Puanı geliyor; bir göz atalım mı?',
        // 用途：出售庄园课引导句（斐洛）｜上限：全角 24
        lead: 'Gel gel, Yönetim tarafında etraflıca konuşalım!' },
      // 用途：出售庄园课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Çiftlik satışı: İleri Araştırma Puanı. Ders?',
        // 用途：出售庄园课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Yönetim. İşaretleri izle.' },
    },
  },
  // 小气泡台词，键为岗位 ID → female／male → tipKey；robot 为夜班机器人一套，含全部 tipKey。
  // building 为地图段目标建筑亮圈旁台词，其余为页面段各环亮圈旁台词。
  // 上限（全部叶子相同）：固定部分全角 12，代入名称后最多 2 行（小气泡 14px 字，最大宽 240 逻辑像素含头像）。
  tips: {
    field: {
      female: {
        // 用途：地图段田地建筑旁小气泡（莉芙），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Önce {building} tarafına girelim.',
        // 用途：田地页点开空产线一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        open: 'Bu tarlayı açalım bakalım.',
        // 用途：产线详情安排按钮一环（莉芙），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Buradan 「{action}」 de.',
        // 用途：选择弹窗「全部」筛选一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Önce 「Tümü」ne dönelim.',
        // 用途：选择网格中目标品项一环（莉芙），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Önce 「{item}」 ekelim.',
        // 用途：改动排产确认窗「改吧」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Sorun değil, 「Değiştir」 de.',
        // 用途：购买产线按钮一环（莉芙），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Şimdi 「{buy}」 diyelim.',
        // 用途：购买确认窗「选择位置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        pick: 'Sonra 「Yer seç」 de.',
        // 用途：地图摆放面板「确认放置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        place: 'Güzel yer, 「Yerleştir」.',
        // 用途：产线详情「升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Burada 「Yükselt」 de.',
        // 用途：升级确认窗「确认升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Hıhı, şimdi 「Yükselt」.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（莉芙），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Ne güzel ektin! 「{item}」 {time} sonra hazır, kendiliğinden depoya gider.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（莉芙），{item} 品项名｜上限：固定部分全角 22，最多 4 行
        doneAssignWait: '「{item}」 güzelce sıraya alındı, malzeme gelince kendi başlar.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneBuy: 'Yeni tarlamız hazır, ne de ferah! Şimdi tohum ekelim.',
        // 用途：田地产线「确认升级」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Yükselttik bile! Artık bu tarladan her hasatta daha çok gelir.',
      },
      male: {
        // 用途：地图段田地建筑旁小气泡（芮可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Hadi {building} tarafına gir.',
        // 用途：田地页点开空产线一环（芮可）｜上限：固定部分全角 12，最多 2 行
        open: 'Şu tarlayı aç bakalım.',
        // 用途：安排按钮一环（芮可），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Hadi 「{action}」 de.',
        // 用途：选择弹窗「全部」筛选一环（芮可）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Önce 「Tümü」ne dön ya.',
        // 用途：目标品项一环（芮可），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 ekelim işte.',
        // 用途：改动排产确认窗「改吧」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Merak etme, 「Değiştir」.',
        // 用途：购买产线按钮一环（芮可），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Hadi 「{buy}」 de.',
        // 用途：「选择位置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        pick: 'Şimdi 「Yer seç」 de.',
        // 用途：「确认放置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        place: 'Tamamdır, 「Yerleştir」!',
        // 用途：「升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Hadi 「Yükselt」 de.',
        // 用途：「确认升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'İşte böyle, 「Yükselt」.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（芮可），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Eline sağlık! 「{item}」 {time} sonra biçilir, doğrudan depoya gider.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Sıraya girdi bile, malzeme gelince kendi kendine başlar.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneBuy: 'Yeni tarla tamam, sakın boş bırakma ha, hemen ekelim!',
        // 用途：田地产线「确认升级」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Valla parasına değdi! Bundan sonra her hasat daha bereketli.',
      },
    },
    processing: {
      female: {
        // 用途：地图段料坊建筑旁小气泡（芮塔），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Çabuk {building} aç, hadi!',
        // 用途：料坊页点开空工位一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        open: 'Aç şu tezgâhı hadi!',
        // 用途：安排按钮一环（芮塔），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Çabuk 「{action}」 de!',
        // 用途：选择弹窗「全部」筛选一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Hemen 「Tümü」ne dön!',
        // 用途：目标配方一环（芮塔），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 seç, hadi!',
        // 用途：改动排产确认窗「改吧」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Oyalanma, 「Değiştir」!',
        // 用途：购买工位按钮一环（芮塔），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Hadi 「{buy}」 de!',
        // 用途：「选择位置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        pick: 'Şimdi 「Yer seç」!',
        // 用途：「确认放置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        place: 'Tamamdır, 「Yerleştir」!',
        // 用途：「升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Çabuk 「Yükselt」 de!',
        // 用途：「确认升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Yükselt」, şipşak!',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（芮塔），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Harika iş! 「{item}」 {time} sonra çıkar, malzeme varsa durmadan sürer!',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Sıraya girdi bile! Malzeme gelir gelmez tam gaz başlar!',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneBuy: 'Yeni tezgâh kuruldu! Boş durmasın, hemen iş verelim!',
        // 用途：料坊工位「确认升级」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Yükselttik, elin ne çabuk! Artık her partide çok daha fazla çıkar!',
      },
      male: {
        // 用途：地图段料坊建筑旁小气泡（柯斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına geçelim.',
        // 用途：料坊页点开空工位一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        open: 'Önce bu tezgâhı açalım.',
        // 用途：安排按钮一环（柯斐），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Şimdi 「{action}」 diyelim.',
        // 用途：选择弹窗「全部」筛选一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Önce 「Tümü」ne dönelim.',
        // 用途：目标配方一环（柯斐），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 seçmen yeter.',
        // 用途：改动排产确认窗「改吧」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '「Değiştir」 de, sorun olmaz.',
        // 用途：购买工位按钮一环（柯斐），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Hadi 「{buy}」 diyelim.',
        // 用途：「选择位置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        pick: 'Sırada 「Yer seç」 var.',
        // 用途：「确认放置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        place: 'Güzel, 「Yerleştir」 diyelim.',
        // 用途：「升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Buradan 「Yükselt」 de.',
        // 用途：「确认升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Son olarak 「Yükselt」 de.',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（柯斐），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Çok güzel oldu! 「{item}」 {time} sonra hazır, malzeme oldukça devam eder.',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Tarif belirlendi; malzeme tamamlanınca kendiliğinden başlar.',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneBuy: 'Yeni tezgâh güzelce kuruldu, şimdi bir tarif seçelim.',
        // 用途：料坊工位「确认升级」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Yükselttik, harika oldu! Artık her partide daha çok üretir.',
      },
    },
    refining: {
      female: {
        // 用途：地图段工房建筑旁小气泡（塞菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına gir bakalım.',
        // 用途：工房页点开空工位一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        open: 'Önce bu tezgâhı aç.',
        // 用途：安排按钮一环（塞菈），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Burada 「{action}」 de.',
        // 用途：选择弹窗「全部」筛选一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Önce 「Tümü」ne geçelim.',
        // 用途：目标配方一环（塞菈），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 seçelim.',
        // 用途：改动排产确认窗「改吧」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '「Değiştir」 demen yeter.',
        // 用途：购买工位按钮一环（塞菈），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Şimdi 「{buy}」 de.',
        // 用途：「选择位置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        pick: 'Ardından 「Yer seç」.',
        // 用途：「确认放置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        place: 'Tertemiz, 「Yerleştir」.',
        // 用途：「升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Buradan 「Yükselt」 de.',
        // 用途：「确认升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Yükselt」 de, tamamdır.',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（塞菈），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Fena değilmiş! 「{item}」 {time} sonra biter, malzeme varsa devam eder.',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Tarif tamam, malzemeler hazır olunca kendi kendine başlar.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneBuy: 'Yeni tezgâh pırıl pırıl oldu, fena değil! Hadi bir tarif seç.',
        // 用途：工房工位「确认升级」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Yükseldi, ne derli toplu oldu! Artık her partide daha bol çıkar.',
      },
      male: {
        // 用途：地图段工房建筑旁小气泡（诺铎），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Gel {building} tarafına girelim.',
        // 用途：工房页点开空工位一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        open: 'Aç şunu, iyi bak ha.',
        // 用途：安排按钮一环（诺铎），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Hadi bakalım, 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        filterAll: '「Tümü」ne dön, hepsi görünsün.',
        // 用途：目标配方一环（诺铎），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 yapalım bakalım.',
        // 用途：改动排产确认窗「改吧」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Net ol ya, 「Değiştir」!',
        // 用途：购买工位按钮一环（诺铎），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Hadi 「{buy}」 de.',
        // 用途：「选择位置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        pick: 'Şimdi 「Yer seç」 de.',
        // 用途：「确认放置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        place: 'İşte burası, 「Yerleştir」!',
        // 用途：「升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Hadi 「Yükselt」 de.',
        // 用途：「确认升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Yükselt」, işte böyle!',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（诺铎），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'İşte şimdi oldu! 「{item}」 {time} sonra çıkar, malzeme oldukça durmaz.',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Tarif tamam, malzemeler geldi mi hemen işe koyulur.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneBuy: 'Yeni tezgâh hazır! Zanaat yer ister, hadi iş ver bakalım.',
        // 用途：工房工位「确认升级」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Haha, sağlam yükselttin! Tezgâh güçlüyse iş de şahane çıkar.',
      },
    },
    livestock: {
      female: {
        // 用途：地图段畜牧建筑旁小气泡（米绒），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Hadi {building} tarafına!',
        // 用途：畜牧页点开空养殖场一环（米绒）｜上限：固定部分全角 12，最多 2 行
        open: 'Aç da bir bakalım!',
        // 用途：安排按钮一环（米绒），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Hadi 「{action}」 de!',
        // 用途：选择弹窗「全部」筛选一环（米绒）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Önce 「Tümü」ne dön!',
        // 用途：目标牲畜一环（米绒），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 seçelim ya!',
        // 用途：改动排产确认窗「改吧」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '「Değiştir」 de yeter!',
        // 用途：购买养殖场按钮一环（米绒），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Hadi 「{buy}」 de!',
        // 用途：「选择位置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        pick: 'Şimdi 「Yer seç」!',
        // 用途：「确认放置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        place: 'İşte buraya, 「Yerleştir」!',
        // 用途：「升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Hadi 「Yükselt」 de!',
        // 用途：「确认升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Yükselt」, yaşasın!',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（米绒），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Ay, harika! {time} sonra 「{item}」 ürünleri gelmeye başlar!',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Hihi, sıraya aldık! Her şey tamam olunca hemen başlar!',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneBuy: 'Ay, yeni ağıl kuruldu! Hemen minikleri getirelim!',
        // 用途：养殖场「确认升级」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Yaşasın, yükseldi! Minikler daha rahat, ürün de bollaşır!',
      },
      male: {
        // 用途：地图段畜牧建筑旁小气泡（塔珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına geçelim.',
        // 用途：畜牧页点开空养殖场一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        open: 'Aç da bir göz atalım.',
        // 用途：安排按钮一环（塔珀），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: '「{action}」 desen yeter.',
        // 用途：选择弹窗「全部」筛选一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: '「Tümü」ne dönmen yeter.',
        // 用途：目标牲畜一环（塔珀），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 bakalım işte.',
        // 用途：改动排产确认窗「改吧」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '「Değiştir」 de, olur gider.',
        // 用途：购买养殖场按钮一环（塔珀），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: '「{buy}」 desen yeter.',
        // 用途：「选择位置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        pick: 'Sonra 「Yer seç」 de.',
        // 用途：「确认放置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        place: 'Güzel yer ya, 「Yerleştir」.',
        // 用途：「升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        upgrade: '「Yükselt」 de bakalım.',
        // 用途：「确认升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Yükselt」, acele yok.',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（塔珀），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Tamamdır, ayarladık! 「{item}」 {time} sonra hazır, rahatça bekleriz.',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Sıraya girdi bile; vakti gelince kendi başlar, acele yok.',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneBuy: 'Yeni ağıl ferah oldu valla, şimdi bir hayvan seçelim.',
        // 用途：养殖场「确认升级」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Yükselttik, ne rahat oldu! Ağıl büyüdü, verim de artar.',
      },
    },
    fish: {
      female: {
        // 用途：地图段鱼塘建筑旁小气泡（缇澜），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Hadi {building} tarafına, koş!',
        // 用途：鱼塘页点开空鱼塘一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        open: 'Aç şu havuzu hemen!',
        // 用途：安排按钮一环（缇澜），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Hadi, 「{action}」!',
        // 用途：选择弹窗「全部」筛选一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Çabuk 「Tümü」ne dön!',
        // 用途：目标鱼种一环（缇澜），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 olsun, hadi!',
        // 用途：改动排产确认窗「改吧」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Bas 「Değiştir」, ileri!',
        // 用途：购买鱼塘按钮一环（缇澜），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Hadi 「{buy}」 de!',
        // 用途：「选择位置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        pick: 'Şimdi 「Yer seç」!',
        // 用途：「确认放置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        place: 'Harika nokta, 「Yerleştir」!',
        // 用途：「升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Hadi 「Yükselt」 de!',
        // 用途：「确认升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Yükselt」, şahane!',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（缇澜），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Hey, bıraktık suya! 「{item}」 {time} sonra hazır, bakalım kim hızlı!',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Sıraya girdi! Her şey tamam oldu mu hemen başlıyoruz, geri kalmak yok!',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneBuy: 'Yeni havuz açıldı! Hemen balık atalım da boş kalmasın!',
        // 用途：鱼塘「确认升级」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Haha, yükseldi bile! Bu havuzun verimini kimse geçemez!',
      },
      male: {
        // 用途：地图段鱼塘建筑旁小气泡（泊恩），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} aç da tekneye atla!',
        // 用途：鱼塘页点开空鱼塘一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        open: 'Aç da suya bir bakalım.',
        // 用途：安排按钮一环（泊恩），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Hadi bakalım, 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Önce 「Tümü」ne dönelim.',
        // 用途：目标鱼种一环（泊恩），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 bakalım valla.',
        // 用途：改动排产确认窗「改吧」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '「Değiştir」 de, dert etme.',
        // 用途：购买鱼塘按钮一环（泊恩），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Hadi 「{buy}」 diyelim.',
        // 用途：「选择位置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        pick: 'Şimdi 「Yer seç」 de.',
        // 用途：「确认放置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        place: 'Uğurlu yer ha, 「Yerleştir」.',
        // 用途：「升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Hadi 「Yükselt」 de.',
        // 用途：「确认升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Yükselt」, sağlam iş!',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（泊恩），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Oo, yavrular suya indi! 「{item}」 {time} sonra çıkar, ağzın sulanmasın ha.',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Sıraya girdi bile; malzemeler gelince başlar, sen bir çay iç.',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneBuy: 'Yeni havuz hazır, bir tek kiracısı eksik; hadi yavru bırakalım!',
        // 用途：鱼塘「确认升级」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Yükselttik! Havuz genişleyince balıklar bile havalara girdi.',
      },
    },
    mine: {
      female: {
        // 用途：地图段矿洞建筑旁小气泡（诺珥），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '…{building} tarafına girelim.',
        // 用途：矿洞页点开空矿洞一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        open: '…Burayı açalım.',
        // 用途：安排按钮一环（诺珥），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: '「{action}」 dersen olur.',
        // 用途：选择弹窗「全部」筛选一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Önce 「Tümü」ne dönelim.',
        // 用途：目标矿种一环（诺珥），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '…「{item}」 seçelim.',
        // 用途：改动排产确认窗「改吧」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Hıhı, 「Değiştir」 yeterli.',
        // 用途：购买矿洞按钮一环（诺珥），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: '「{buy}」 diyelim.',
        // 用途：「选择位置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        pick: 'Sonra 「Yer seç」 de.',
        // 用途：「确认放置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        place: '…Şimdi 「Yerleştir」.',
        // 用途：「升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        upgrade: '…Buradan 「Yükselt」.',
        // 用途：「确认升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Hıhı, 「Yükselt」 diyelim.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（诺珥），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '…Güzel, kazı başladı bile. {time} sonra 「{item}」 çıkar.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneAssignWait: '…Sıraya girdi. Her şey tamam olunca kendiliğinden başlar.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneBuy: '…Yeni maden hazır oldu, artık kazıyı başlatabiliriz.',
        // 用途：矿洞「确认升级」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneUpgrade: '…Yükseldi, ne güzel. Bundan sonra daha çok cevher çıkar.',
      },
      male: {
        // 用途：地图段矿洞建筑旁小气泡（赛穆），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına girelim.',
        // 用途：矿洞页点开空矿洞一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        open: 'Önce açıp bir bakalım.',
        // 用途：安排按钮一环（赛穆），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Buradan 「{action}」 de.',
        // 用途：选择弹窗「全部」筛选一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Önce 「Tümü」ne geçelim.',
        // 用途：目标矿种一环（赛穆），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 seçelim.',
        // 用途：改动排产确认窗「改吧」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Eminsen 「Değiştir」 de.',
        // 用途：购买矿洞按钮一环（赛穆），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Şimdi 「{buy}」 de.',
        // 用途：「选择位置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        pick: 'Sonra 「Yer seç」 de.',
        // 用途：「确认放置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        place: 'Sağlam yer, 「Yerleştir」.',
        // 用途：「升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Şimdi 「Yükselt」 de.',
        // 用途：「确认升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Tamamdır, 「Yükselt」.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（赛穆），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Tamam, kazı sağlam başladı. 「{item}」 {time} sonra çıkıp depoya gider.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Sıraya alındı; koşullar tamam olunca kendi başlar, merak etme.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneBuy: 'Yeni maden sağlam kuruldu; lamba da ray da tamam, kazıyı ayarlayalım.',
        // 用途：矿洞「确认升级」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Güzel yükselttin! Artık her partide epey fazla cevher çıkar.',
      },
    },
    orders: {
      female: {
        // 用途：地图段订单中心建筑旁小气泡（茜梨），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Hadi {building} aç, oyalanma!',
        // 用途：目标订单卡（打开订单详情）一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        openOrder: 'Aç şu siparişi hadi!',
        // 用途：订单卡「立即交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliverNow: 'Tamam, 「Hemen Teslim Et」!',
        // 用途：订单卡「交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliver: 'Mallar tam, 「Teslim Et」!',
        // 用途：订单卡「接受」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        accept: 'Önce 「Kabul Et」, bakma!',
        // 用途：订单「接受」成功后的收尾句（茜梨）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: 'Aldın işte! Mallar hazır olunca hemen getir, sakın bekletme!',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（茜梨）｜上限：全角 22，最多 4 行
        doneDeliver: 'Teslim ettin! Hıh, bu sefer epey hızlıydın, paranı iyi tut.',
      },
      male: {
        // 用途：地图段订单中心建筑旁小气泡（奥林），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına dokun.',
        // 用途：目标订单卡（打开订单详情）一环（奥林）｜上限：固定部分全角 12，最多 2 行
        openOrder: 'Önce bu siparişi açalım.',
        // 用途：订单卡「立即交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliverNow: 'Stok tam, 「Hemen Teslim Et」.',
        // 用途：订单卡「交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliver: 'Hazır, 「Teslim Et」 diyelim.',
        // 用途：订单卡「接受」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        accept: 'Önce 「Kabul Et」, acele yok.',
        // 用途：订单「接受」成功后的收尾句（奥林）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: 'Kabul ettin, merak etme; mallar tamam olunca getirirsin, beklerim.',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（奥林）｜上限：全角 22，最多 4 行
        doneDeliver: 'Teslim tamam, söz tutmak ne güzel! Ödemen hesabına geçti.',
      },
    },
    tasks: {
      female: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（露斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına girelim.',
        // 用途：生产页页脚「加速」一环（露斐）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Alttan 「Hızlandır」 de.',
        // 用途：加速弹窗「加速」确认一环（露斐）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: '「Hızlandır」 deyince uçar!',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（露斐）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: 'Harikasın, şipşak halloldu! Üretim epey öne geçti bile.',
      },
      male: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（维诺），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Önce {building} tarafına.',
        // 用途：生产页页脚「加速」一环（维诺）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Altta 「Hızlandır」 var.',
        // 用途：加速弹窗「加速」确认一环（维诺）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Evet, 「Hızlandır」 yeterli.',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（维诺）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: 'Çok temiz oldu! Hatların ilerleyişi epey öne alındı.',
      },
    },
    merchant: {
      female: {
        // 用途：地图段行脚商建筑旁小气泡（赛琳），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} aç da beni bul!',
        // 用途：行脚商「远征」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: 'Önce 「Sefer」e bir bak!',
        // 用途：「近郊集市」路线一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        route: '「Banliyö pazarı」nı seç!',
        // 用途：「一键装货」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        autoLoad: '「Otomatik yükle」, ne kolay!',
        // 用途：「出发」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        start: 'Yük tam, 「Yola çık」!',
        // 用途：出发确认弹窗确认按钮一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        startConfirm: 'Onayla, hemen çıkalım!',
        // 用途：「领取奖励」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        claim: 'Hadi 「Ödülleri al」!',
        // 用途：行脚商「卖出」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabSell: '「Sat」 tarafına geç!',
        // 用途：卖出数量进度条一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        amount: 'Kaydırıp adedi seç!',
        // 用途：求购品「选择数量」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: '「Miktar Seç」e dokun!',
        // 用途：「确认卖出」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        confirmSell: '「Satışı Onayla」, şahane!',
        // 用途：远征出发确认成功后的收尾句（赛琳），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: 'Yola çıktık! {time} sonra tam vaktinde dönerim, kuruşu kuruşuna!',
        // 用途：远征「领取奖励」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneClaim: 'Haha, paralar cepte! Bir sefer ancak bu kadar ferah olur!',
        // 用途：行脚商「确认卖出」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneSell: 'Anlaştık! Fiyat harbi adil, elinde mal oldukça yine uğra!',
      },
      male: {
        // 用途：地图段行脚商建筑旁小气泡（洛缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} aç, buradayım.',
        // 用途：行脚商「远征」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: 'Önce 「Sefer」e geçelim.',
        // 用途：「近郊集市」路线一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        route: 'Önce 「Banliyö pazarı」 olsun.',
        // 用途：「一键装货」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        autoLoad: '「Otomatik yükle」, bana bırak.',
        // 用途：「出发」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        start: 'Tamam, 「Yola çık」 diyelim.',
        // 用途：出发确认弹窗确认按钮一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        startConfirm: 'Onayla, yola koyulalım.',
        // 用途：「领取奖励」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        claim: '「Ödülleri al」, sayalım!',
        // 用途：行脚商「卖出」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabSell: '「Sat」 sekmesine geçelim.',
        // 用途：卖出数量进度条一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        amount: 'Yavaşça kaydır, seç.',
        // 用途：求购品「选择数量」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: '「Miktar Seç」ten ayarla.',
        // 用途：「确认卖出」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        confirmSell: '「Satışı Onayla」, tamamdır!',
        // 用途：远征出发确认成功后的收尾句（洛缇），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: 'Kervan yola koyuldu bile! {time} sonra döner, yolda oyalanmaz.',
        // 用途：远征「领取奖励」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneClaim: 'Paran elinde! İyice say, tek kuruş eksik çıkarsa benden.',
        // 用途：行脚商「确认卖出」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneSell: 'Haha, anlaştık! Seninle alışveriş keyifli, yine beklerim.',
      },
    },
    warehouse: {
      female: {
        // 用途：地图段仓库建筑旁小气泡（薇珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına gel.',
        // 用途：仓库「市场行情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        market: 'Önce 「Piyasa」ya bir bak.',
        // 用途：行情弹窗关闭按钮一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        closeMarket: 'Anladıysan kapat bakalım.',
        // 用途：仓库「全部」筛选一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: '「Tümü」ne geç bakalım.',
        // 用途：目标物品「出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        sell: 'İşte bu, 「Sat」 de!',
        // 用途：出售弹窗数量进度条一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        amount: 'Kaç adet satacaksın, seç.',
        // 用途：「确认出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        confirmSale: '「Satışı Onayla」, tık tamam!',
        // 用途：仓库物品「详情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        detail: 'Önce 「Ayrıntılar」ı aç.',
        // 用途：物品详情「留存数量」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        reserve: 'Buradan 「Saklanan Stok」.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（薇珀）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: 'Güzel sattın! Hesabı deftere işledim, Altınlar kasada.',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（薇珀）｜上限：全角 22，最多 4 行
        doneReserve: 'Doğru yer! Kaç adet kalsın buraya yaz, onlar satılmaz.',
      },
      male: {
        // 用途：地图段仓库建筑旁小气泡（米昂），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Şey, {building} tarafına.',
        // 用途：仓库「市场行情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        market: 'Önce 「Piyasa」ya bakalım.',
        // 用途：行情弹窗关闭按钮一环（米昂）｜上限：固定部分全角 12，最多 2 行
        closeMarket: 'Baktıysan kapatabilirsin.',
        // 用途：仓库「全部」筛选一环（米昂）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Mm, 「Tümü」ne geçelim.',
        // 用途：目标物品「出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        sell: 'İşte bu, 「Sat」 diyebilirsin.',
        // 用途：出售弹窗数量进度条一环（米昂）｜上限：固定部分全角 12，最多 2 行
        amount: 'Buradan miktarı seç.',
        // 用途：「确认出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        confirmSale: '「Satışı Onayla」 yeterli.',
        // 用途：仓库物品「详情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        detail: 'Önce 「Ayrıntılar」a dokun.',
        // 用途：物品详情「留存数量」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        reserve: 'Buradan 「Saklanan Stok」.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（米昂）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: 'Mm, güzelce satıldı! Altınlar hesabına geçti, merak etme.',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（米昂）｜上限：全角 22，最多 4 行
        doneReserve: 'Doğru yer! Kalsın istediğin adedi buraya yaz, ayrılanlar satılmaz.',
      },
    },
    research: {
      female: {
        // 用途：地图段研发楼建筑旁小气泡（芙缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Koş {building} tarafına!',
        // 用途：研究页「研究」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabResearch: 'Hemen 「Araştırma」yı aç!',
        // 用途：研究页「研究一次」按钮一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        drawOne: 'Hadi 「Bir Kez Araştır」!',
        // 用途：研究页「经营改良」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabTech: '「İyileştirmeler」e geç!',
        // 用途：研究树工具栏「可升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        filterReady: '「Hazır」ı aç, ne rahat!',
        // 用途：「代管时长」节点一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        node: 'Önce 「Vardiya Süresi」!',
        // 用途：经营改良确认窗「确认升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        confirmTech: '「Yükselt」! Görevi bitirince puanlarını geri alırsın!',
        // 用途：经营改良「确认升级」成功后的收尾句（芙缇）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: 'Vay, iyileştirme devrede! Nasıl etki edecek, çok heyecanlıyım!',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（芙缇）｜上限：全角 22，最多 4 行
        doneDraw: 'Ay, sonuç çıktı bile! Puan birikince bir daha deneyelim!',
      },
      male: {
        // 用途：地图段研发楼建筑旁小气泡（伊珞），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına bakalım.',
        // 用途：研究页「研究」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabResearch: 'Önce 「Araştırma」ya geç.',
        // 用途：研究页「研究一次」按钮一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        drawOne: 'Hım, 「Bir Kez Araştır」.',
        // 用途：研究页「经营改良」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabTech: '「İyileştirmeler」e bakalım.',
        // 用途：研究树工具栏「可升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        filterReady: '「Hazır」 ile süzelim.',
        // 用途：「代管时长」节点一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        node: 'Önce 「Vardiya Süresi」ne bak.',
        // 用途：经营改良确认窗「确认升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        confirmTech: '「Yükselt」, görev iade eder.',
        // 用途：经营改良「确认升级」成功后的收尾句（伊珞）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: 'Eh, iyileştirme devrede! Etkisini verilerden takip ederiz.',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（伊珞）｜上限：全角 22，最多 4 行
        doneDraw: 'Hım, sonucu kaydettim. Puan birikince devam ederiz.',
      },
    },
    estate: {
      female: {
        // 用途：地图段经营楼建筑旁小气泡（瑟菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Lütfen {building} tarafına.',
        // 用途：经营页「出售庄园」入口一环（瑟菈）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: '「Çiftliği Sat」a bir bakalım.',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（瑟菈）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: 'Açıldı, alacakların burada; lütfen iyice düşünüp karar ver.',
      },
      male: {
        // 用途：地图段经营楼建筑旁小气泡（斐洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Hadi {building} tarafına!',
        // 用途：经营页「出售庄园」入口一环（斐洛）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: 'Hadi 「Çiftliği Sat」a bakalım!',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（斐洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: 'Bak, teklif ortada! Satmadan önce bana mutlaka danış ha!',
      },
    },
    // 夜班机器人一套，全部岗位共用；merchant 与 warehouse 的 amount 同键同文
    robot: {
      // 用途：地图段目标建筑旁小气泡（夜班机器人），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
      building: 'Bas: {building}.',
      // 用途：生产页点开产线一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      open: 'Üretim hattını aç.',
      // 用途：安排按钮一环（夜班机器人），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
      assign: 'Bas: 「{action}」.',
      // 用途：目标品项一环（夜班机器人），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
      choice: 'Seç: 「{item}」.',
      // 用途：改动排产确认窗「改吧」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmPlan: 'Bas: 「Değiştir」.',
      // 用途：购买产线按钮一环（夜班机器人），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
      buy: 'Bas: 「{buy}」.',
      // 用途：「选择位置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      pick: 'Bas: 「Yer seç」.',
      // 用途：「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      place: 'Bas: 「Yerleştir」.',
      // 用途：产线「升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      upgrade: 'Bas: 「Yükselt」.',
      // 用途：产线升级「确认升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmUpgrade: 'Bas: 「Yükselt」.',
      // 用途：目标订单卡（打开订单详情）一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openOrder: 'Siparişi aç.',
      // 用途：订单卡「立即交付」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      deliverNow: 'Bas: 「Hemen Teslim Et」.',
      // 用途：订单卡「交付」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      deliver: 'Bas: 「Teslim Et」.',
      // 用途：订单卡「接受」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      accept: 'Bas: 「Kabul Et」.',
      // 用途：生产页页脚「加速」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      accelerate: 'Bas: 「Hızlandır」.',
      // 用途：加速弹窗「加速」确认一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmAccelerate: 'Bas: 「Hızlandır」.',
      // 用途：行脚商「远征」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabExpedition: 'Bas: 「Sefer」.',
      // 用途：「近郊集市」路线一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      route: 'Seç: 「Banliyö pazarı」.',
      // 用途：「一键装货」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      autoLoad: 'Bas: 「Otomatik yükle」.',
      // 用途：「出发」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      start: 'Bas: 「Yola çık」.',
      // 用途：出发确认弹窗确认按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      startConfirm: 'Çıkışı onayla.',
      // 用途：「领取奖励」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      claim: 'Bas: 「Ödülleri al」.',
      // 用途：行脚商「卖出」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabSell: 'Bas: 「Sat」.',
      // 用途：行脚商卖出与仓库出售的数量进度条一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      amount: 'Kaydırıp miktar seç.',
      // 用途：行脚商求购品「选择数量」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      chooseAmount: 'Bas: 「Miktar Seç」.',
      // 用途：「确认卖出」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSell: 'Bas: 「Satışı Onayla」.',
      // 用途：仓库「市场行情」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      market: 'Bas: 「Piyasa」.',
      // 用途：行情弹窗关闭按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      closeMarket: 'Piyasayı kapat.',
      // 用途：仓库「全部」筛选一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      filterAll: 'Bas: 「Tümü」.',
      // 用途：目标物品「出售」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sell: 'Bas: 「Sat」.',
      // 用途：「确认出售」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSale: 'Bas: 「Satışı Onayla」.',
      // 用途：仓库物品「详情」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      detail: 'Bas: 「Ayrıntılar」.',
      // 用途：物品详情「留存数量」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      reserve: 'Bas: 「Saklanan Stok」.',
      // 用途：研究页「研究」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabResearch: 'Aç: 「Araştırma」.',
      // 用途：研究页「研究一次」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      drawOne: 'Bas: 「Bir Kez Araştır」.',
      // 用途：研究页「经营改良」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabTech: 'Aç: 「İyileştirmeler」.',
      // 用途：研究树工具栏「可升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      filterReady: 'İşaretle: 「Hazır」.',
      // 用途：「代管时长」节点一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      node: 'Bas: 「Vardiya Süresi」.',
      // 用途：经营改良确认窗「确认升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmTech: '「Yükselt」. Puan görevle iade.',
      // 用途：经营页「出售庄园」入口一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sellFarmEntry: 'Bas: 「Çiftliği Sat」.',
      // 用途：安排生产成功且目标产线已开批的收尾句（夜班机器人），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，最多 4 行
      doneAssign: 'Üretim başladı. 「{item}」: {time} sonra. Hedef: Depo.',
      // 用途：安排生产成功但目标产线未开批（材料不足等待）的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAssignWait: 'Sırada. Malzeme tamamsa otomatik başlar.',
      // 用途：单独购买任务「确认放置」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneBuy: 'Hat kuruldu. Sonraki adım: üretim.',
      // 用途：产线「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneUpgrade: 'Yükseltme tamam. Üretim arttı.',
      // 用途：订单「接受」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAccept: 'Sipariş kabul edildi. Topla, teslim et.',
      // 用途：订单「立即交付」或「交付」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDeliver: 'Teslimat tamam. Ödeme hesaba geçti.',
      // 用途：胶囊加速弹窗「加速」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAccelerate: 'Hızlandırma tamam. Hat ileri sarıldı.',
      // 用途：远征出发确认成功后的收尾句（夜班机器人），{time} 商队剩余时间｜上限：固定部分全角 22，最多 4 行
      doneStart: 'Kervan yola çıktı. Dönüş: {time} sonra.',
      // 用途：远征「领取奖励」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneClaim: 'Ödüller hesaba geçti.',
      // 用途：行脚商「确认卖出」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSell: 'Satış tamam.',
      // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSale: 'Satış tamam. Altın hesaba geçti.',
      // 用途：点开「留存数量」后在留存面板上方说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneReserve: 'Saklanacak adedi gir.',
      // 用途：经营改良「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneTech: 'İyileştirme uygulandı.',
      // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDraw: 'Araştırma sonucu kaydedildi.',
      // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSellFarmEntry: 'Teklif gösterildi. Karar öncesi incele.',
    },
  },
};
