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
    // 用途：「不再提示」确认窗正文，{lesson} 为课名（正文区 256px，16px 字，居中多行）｜上限：每行全角 16／半角 29，最多 4 行
    body: '「{lesson}」 dersi bir daha önerilmeyecek. Emin misin?',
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
    // 用途：课 commerce 课名｜上限：全角 6／半角 12
    commerce: 'Ticaret',
    // 用途：课 house 课名｜上限：全角 6／半角 12
    house: 'Evler',
  },
  // 询问句（ask，以问句结尾）与引导句（lead，说去哪里），键为 talkKey；均显示在讲解者头顶气泡
  talk: {
    field: {
      // 用途：农业课询问句（农田女管理员莉芙）｜上限：全角 24；每行全角 17／半角 32，最多 4 行
      female: { ask: 'Tarla boş. Birlikte ekelim mi?',
        // 用途：农业课引导句（莉芙）｜上限：全角 24
        lead: 'Tarlaya gel, birlikte tohum seçelim.' },
      // 用途：农业课询问句（农田男管理员芮可）｜上限：全角 24
      male: { ask: 'Toprak boş kalır mı? Ekimi göstereyim mi?',
        // 用途：农业课引导句（芮可）｜上限：全角 24
        lead: 'Tarlaya gidip bakalım, ne eksek?' },
      // 用途：农业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Boş tarla bulundu. Ekim dersi açılsın mı?',
        // 用途：农业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Tarla. İşaretleri izle.' },
    },
    processing: {
      // 用途：料坊课询问句（料坊女管理员芮塔）｜上限：全角 24
      female: { ask: 'Malzeme tam, tezgâh boş! Başlayalım mı?',
        // 用途：料坊课引导句（芮塔）｜上限：全角 24
        lead: 'Oyalanma, peşimden işlemehaneye!' },
      // 用途：料坊课询问句（料坊男管理员柯斐）｜上限：全角 24
      male: { ask: 'Malzeme hazır. Bir parti yapalım mı?',
        // 用途：料坊课引导句（柯斐）｜上限：全角 24
        lead: 'İşlemehaneye gel, adım adım bakalım.' },
      // 用途：料坊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'İşlemehane hazır. Üretim dersi açılsın mı?',
        // 用途：料坊课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: İşlemehane. İşaretleri izle.' },
    },
    research: {
      // 用途：研究课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: '100 Araştırma Puanı! Bir kez deneyelim mi?',
        // 用途：研究课引导句（芙缇）｜上限：全角 24
        lead: 'Hadi 「Araştırma」ya! Ne öğreneceğiz acaba?' },
      // 用途：研究课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'Araştırma Puanı yeter. Anlatayım mı?',
        // 用途：研究课引导句（伊珞）｜上限：全角 24
        lead: '「Araştırma」ya gel, sonuca bakalım.' },
      // 用途：研究课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: '100 Araştırma Puanı. Ders açılsın mı?',
        // 用途：研究课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Araştırma. İşaretleri izle.' },
    },
    refining: {
      // 用途：工房课询问句（工房女管理员塞菈）｜上限：全角 24
      female: { ask: 'Malzeme hazır. Mamul yapmayı göstereyim mi?',
        // 用途：工房课引导句（塞菈）｜上限：全角 24
        lead: 'Atölyeye gel, önce ellerini temizle.' },
      // 用途：工房课询问句（工房男管理员诺铎）｜上限：全角 24
      male: { ask: 'Malzeme tam! İşin sırrını öğrenir misin?',
        // 用途：工房课引导句（诺铎）｜上限：全角 24
        lead: 'Atölyeye gel, tarif seçmeyi göstereyim.' },
      // 用途：工房课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Atölye hazır. Üretim dersi açılsın mı?',
        // 用途：工房课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Atölye. İşaretleri izle.' },
    },
    ordersAccept: {
      // 用途：订单课询问句，目标为「接受」（订单女管理员茜梨）｜上限：全角 24
      female: { ask: 'Sipariş geldi! Almayı öğreteyim mi bari?',
        // 用途：订单课引导句，目标为「接受」（茜梨）｜上限：全角 24
        lead: 'Hıh, peşimden gel. Siparişler bu tarafta.' },
      // 用途：订单课询问句，目标为「接受」（订单男管理员奥林）｜上限：全角 24
      male: { ask: 'Yeni sipariş var. Birlikte alalım mı?',
        // 用途：订单课引导句，目标为「接受」（奥林）｜上限：全角 24
        lead: 'Siparişler sayfasında isteğe bakalım.' },
      // 用途：订单课询问句，目标为「接受」（夜班机器人）｜上限：全角 24
      robot: { ask: 'Yeni sipariş. Kabul dersi açılsın mı?',
        // 用途：订单课引导句，目标为「接受」（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Siparişler. İşaretleri izle.' },
    },
    ordersDeliver: {
      // 用途：订单课询问句，目标为「立即交付」或「交付」（茜梨）｜上限：全角 24
      female: { ask: 'İki kez saydım! Teslimi göstereyim mi?',
        // 用途：订单课引导句，目标为交付（茜梨）｜上限：全角 24
        lead: 'Hadi Siparişler sayfasına! Bekletme!' },
      // 用途：订单课询问句，目标为「立即交付」或「交付」（奥林）｜上限：全角 24
      male: { ask: 'Mal hazır. Birlikte teslim edelim mi?',
        // 用途：订单课引导句，目标为交付（奥林）｜上限：全角 24
        lead: 'Siparişler sayfasında bir daha bakalım.' },
      // 用途：订单课询问句，目标为交付（夜班机器人）｜上限：全角 24
      robot: { ask: 'Sipariş hazır. Teslim dersi açılsın mı?',
        // 用途：订单课引导句，目标为交付（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Siparişler. İşaretleri izle.' },
    },
    upgrade: {
      // 用途：升级课询问句（莉芙）｜上限：全角 24
      female: { ask: 'Altın yeterli. Bir tarla yükseltelim mi?',
        // 用途：升级课引导句（莉芙）｜上限：全角 24
        lead: 'Tarlaya gel, hangisi yükselir göstereyim.' },
      // 用途：升级课询问句（芮可）｜上限：全角 24
      male: { ask: 'Bol hasat için yükseltelim mi?',
        // 用途：升级课引导句（芮可）｜上限：全角 24
        lead: 'Tarlaya gel, masrafa değer mi bakalım.' },
      // 用途：升级课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Altın tam. Tarla yükseltme dersi açılsın mı?',
        // 用途：升级课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Tarla. İşaretleri izle.' },
    },
    livestock: {
      // 用途：畜牧课询问句（畜牧女管理员米绒）｜上限：全角 24
      female: { ask: 'Yaşasın! İlk minikleri birlikte seçelim mi?',
        // 用途：畜牧课引导句（米绒）｜上限：全角 24
        lead: 'Hayvancılığa koş! Yuva kuralım!' },
      // 用途：畜牧课询问句（畜牧男管理员塔珀）｜上限：全角 24
      male: { ask: 'Hayvan bakabiliriz, bir tür seçelim mi?',
        // 用途：畜牧课引导句（塔珀）｜上限：全角 24
        lead: 'Yavaş yavaş Hayvancılık tarafına geçelim.' },
      // 用途：畜牧课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Hayvancılık hazır. Ders açılsın mı?',
        // 用途：畜牧课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Hayvancılık. İşaretleri izle.' },
    },
    fish: {
      // 用途：渔业课询问句（渔场女管理员缇澜）｜上限：全角 24
      female: { ask: 'İlk havuzda birlikte balık besleyelim mi?',
        // 用途：渔业课引导句（缇澜）｜上限：全角 24
        lead: 'Hadi bakalım, arkamdan Balıkçılık tarafına!' },
      // 用途：渔业课询问句（渔场男管理员泊恩）｜上限：全角 24
      male: { ask: 'Balık yetiştirip havuz sahibi olalım mı?',
        // 用途：渔业课引导句（泊恩）｜上限：全角 24
        lead: 'Havuza gel, işin sırrını anlatayım.' },
      // 用途：渔业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Balıkçılık hazır. Ders açılsın mı?',
        // 用途：渔业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Balıkçılık. İşaretleri izle.' },
    },
    mine: {
      // 用途：矿业课询问句（矿洞女管理员诺珥）｜上限：全角 24
      female: { ask: '…Maden açabiliriz. Birlikte bakalım mı?',
        // 用途：矿业课引导句（诺珥）｜上限：全角 24
        lead: '…Maden tarafına gel, yolu göstereyim.' },
      // 用途：矿业课询问句（矿洞男管理员赛穆）｜上限：全角 24
      male: { ask: 'Kazabiliriz. Cevher seçmeyi anlatayım mı?',
        // 用途：矿业课引导句（赛穆）｜上限：全角 24
        lead: 'Madene gel, önce tünele bakalım.' },
      // 用途：矿业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Maden hazır. Kazı dersi açılsın mı?',
        // 用途：矿业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Maden. İşaretleri izle.' },
    },
    capsule: {
      // 用途：时空胶囊课询问句（任务女管理员露斐）｜上限：全角 24
      female: { ask: 'Zaman Kapsülüyle hatları hızlandıralım mı?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（露斐）｜上限：固定部分全角 24 减类别名
        lead: 'Önce {place} tarafına uğrayalım.' },
      // 用途：时空胶囊课询问句（任务男管理员维诺）｜上限：全角 24
      male: { ask: 'Zaman Kapsülü yeter. Anlatayım mı?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（维诺）｜上限：固定部分全角 24 减类别名
        lead: 'Önce {place} tarafına geçelim.' },
      // 用途：时空胶囊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: '100 Zaman Kapsülü. Hızlandırma dersi?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（夜班机器人）｜上限：固定部分全角 24 减类别名
        lead: 'Hedef: {place}. İşaretleri izle.' },
    },
    expeditionStart: {
      // 用途：远征课询问句，目标为出发（行脚商女管理员赛琳）｜上限：全角 24
      female: { ask: 'Banliyö pazarı için yük tam! Çıkalım mı?',
        // 用途：远征课引导句，目标为出发（赛琳）｜上限：全角 24
        lead: 'Tezgâhıma gel, yükleyip çıkalım!' },
      // 用途：远征课询问句，目标为出发（行脚商男管理员洛缇）｜上限：全角 24
      male: { ask: 'Malı sefere yollayıp Altın kazanalım mı?',
        // 用途：远征课引导句，目标为出发（洛缇）｜上限：全角 24
        lead: 'Tezgâhımın yanında arabayı yükleyelim.' },
      // 用途：远征课询问句，目标为出发（夜班机器人）｜上限：全角 24
      robot: { ask: 'Banliyö pazarı: Yük yeterli. Sefer dersi?',
        // 用途：远征课引导句，目标为出发（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Gezgin Tüccar. İşaretleri izle.' },
    },
    expeditionClaim: {
      // 用途：远征课询问句，目标为领取（赛琳）｜上限：全角 24
      female: { ask: 'Kervan döndü! Kazancını almaya gidelim mi?',
        // 用途：远征课引导句，目标为领取（赛琳）｜上限：全角 24
        lead: 'Kazancın tezgâhımda, değdi bu sefere!' },
      // 用途：远征课询问句，目标为领取（洛缇）｜上限：全角 24
      male: { ask: 'Kervan döndü, kazancı sayalım mı?',
        // 用途：远征课引导句，目标为领取（洛缇）｜上限：全角 24
        lead: 'Tezgâha gel, parayı birlikte sayalım.' },
      // 用途：远征课询问句，目标为领取（夜班机器人）｜上限：全角 24
      robot: { ask: 'Kervan döndü. Tahsilat dersi açılsın mı?',
        // 用途：远征课引导句，目标为领取（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Gezgin Tüccar. İşaretleri izle.' },
    },
    merchantTrade: {
      // 用途：行脚商买卖课询问句（赛琳）｜上限：全角 24
      female: { ask: 'Aradığım mal depoda! Anlaşalım mı?',
        // 用途：行脚商买卖课引导句（赛琳）｜上限：全角 24
        lead: 'Tezgâha gel, alış fiyatımı söyleyeyim!' },
      // 用途：行脚商买卖课询问句（洛缇）｜上限：全角 24
      male: { ask: 'Aradığım mal sende. Bana biraz satar mısın?',
        // 用途：行脚商买卖课引导句（洛缇）｜上限：全角 24
        lead: 'Tezgâhta hesaplayalım, zararın olmasın.' },
      // 用途：行脚商买卖课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Aranan mal stokta. Satış dersi açılsın mı?',
        // 用途：行脚商买卖课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Gezgin Tüccar. İşaretleri izle.' },
    },
    market: {
      // 用途：市场行情课询问句（仓库女管理员薇珀）｜上限：全角 24
      female: { ask: 'Fiyat arttı! Yüksekten satalım mı?',
        // 用途：市场行情课引导句（薇珀）｜上限：全角 24
        lead: 'Depoya gel, hangisi arttı göstereyim.' },
      // 用途：市场行情课询问句（仓库男管理员米昂）｜上限：全角 24
      male: { ask: 'Şey… Fiyat arttı. Birlikte satalım mı?',
        // 用途：市场行情课引导句（米昂）｜上限：全角 24
        lead: 'Depoya gel, o malın yerini biliyorum.' },
      // 用途：市场行情课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Değer artışı var. Piyasa dersi açılsın mı?',
        // 用途：市场行情课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Depo. İşaretleri izle.' },
    },
    tech: {
      // 用途：经营改良课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: 'İleri Araştırma Puanı tam! İyileştirelim mi?',
        // 用途：经营改良课引导句（芙缇）｜上限：全角 24
        lead: '「Araştırma」ya gel! Hadi 「İyileştirmeler」e!' },
      // 用途：经营改良课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'İleri Araştırma Puanı tam. Bakalım mı?',
        // 用途：经营改良课引导句（伊珞）｜上限：全角 24
        lead: '「Araştırma」da 「İyileştirmeler」e bakalım.' },
      // 用途：经营改良课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'İleri Araştırma Puanı tam. Yükseltme dersi?',
        // 用途：经营改良课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Araştırma. İşaretleri izle.' },
    },
    sellFarm: {
      // 用途：出售庄园课询问句（庄园女管理员瑟菈）｜上限：全角 24
      female: { ask: 'İleri Araştırma Puanı var. Satışa bakalım mı?',
        // 用途：出售庄园课引导句（瑟菈）｜上限：全角 24
        lead: '「Yönetim」de teklife bakalım lütfen.' },
      // 用途：出售庄园课询问句（庄园男管理员斐洛）｜上限：全角 24
      male: { ask: 'Satsak İleri Araştırma Puanı var! Bakalım mı?',
        // 用途：出售庄园课引导句（斐洛）｜上限：全角 24
        lead: 'Hadi 「Yönetim」de yeni turu konuşalım!' },
      // 用途：出售庄园课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Çiftlik satışı: İleri Araştırma Puanı. Ders?',
        // 用途：出售庄园课引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Yönetim. İşaretleri izle.' },
    },
    commerceBuild: {
      // 用途：商业课（建店）询问句（商业女管理员蜜可）｜上限：全角 24
      female: { ask: 'Çın çın! 「Ham Madde Pazarı」 açabiliriz, birlikte kuralım mı?',
        // 用途：商业课（建店）引导句（蜜可）｜上限：全角 24
        lead: 'Hadi 「Ticaret」 sayfasına! Önce 「Ham Madde Pazarı」 açalım!' },
      // 用途：商业课（建店）询问句（商业男管理员克洛）｜上限：全角 24
      male: { ask: 'Dükkan açabiliriz. 「Ham Madde Pazarı」 kurulumunu göstereyim mi?',
        // 用途：商业课（建店）引导句（克洛）｜上限：全角 24
        lead: '「Ticaret」 sayfasına gel, önce 「Ham Madde Pazarı」 kuralım.' },
      // 用途：商业课（建店）询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Dükkan inşası hazır. Ticaret dersi açılsın mı?',
        // 用途：商业课（建店）引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Ticaret. İşaretleri izle.' },
    },
    commerceRestock: {
      // 用途：商业课（补货）询问句（蜜可）｜上限：全角 24
      female: { ask: 'Raflar satışa hazır! Birlikte dolduralım mı?',
        // 用途：商业课（补货）引导句（蜜可）｜上限：全角 24
        lead: '「Ticaret」 sayfasına gel, rafları dolduralım!' },
      // 用途：商业课（补货）询问句（克洛）｜上限：全角 24
      male: { ask: 'Dükkan için uygun ürün var. İkmal yapalım mı?',
        // 用途：商业课（补货）引导句（克洛）｜上限：全角 24
        lead: '「Ticaret」 sayfasında rafları dolduralım.' },
      // 用途：商业课（补货）询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'İkmal için ürün hazır. Ticaret dersi açılsın mı?',
        // 用途：商业课（补货）引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Ticaret. İşaretleri izle.' },
    },
    houseBuy: {
      // 用途：房屋课购屋阶段询问句（建造女管理员妮娅）｜上限：全角 24
      female: { ask: 'Hıh, ilk evini kurmak istiyor musun? Büyü çemberini açayım mı?',
        // 用途：房屋课购屋阶段引导句（妮娅）｜上限：全角 24
        lead: '「İnşa et」 aç, 「Evler」 sekmesinden 「Stüdyo ev」 seç!' },
      // 用途：房屋课购屋阶段询问句（建造男管理员赫曼）｜上限：全角 24
      male: { ask: 'Kendi yuvanı kurma vakti geldi. İlk evini birlikte seçelim mi?',
        // 用途：房屋课购屋阶段引导句（赫曼）｜上限：全角 24
        lead: '「İnşa et」 altında 「Evler」 sekmesine geçip 「Stüdyo ev」 seçelim.' },
      // 用途：房屋课购屋阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'İlk ev inşası hazır. Ev kurulum dersi açılsın mı?',
        // 用途：房屋课购屋阶段引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: İnşa et. İşaretleri izle.' },
    },
    houseEnter: {
      // 用途：房屋课进屋阶段询问句（妮娅）｜上限：全角 24
      female: { ask: 'Yeni evin dikildi bile! İçeri girip dekor büyüsüne bakalım mı?',
        // 用途：房屋课进屋阶段引导句（妮娅）｜上限：全角 24
        lead: 'Haritada 「Stüdyo ev」 üzerine dokun, sonra 「Gir」 de!' },
      // 用途：房屋课进屋阶段询问句（赫曼）｜上限：全角 24
      male: { ask: 'Evin sapasağlam kuruldu. İçeri girip yavaş yavaş döşeyelim mi?',
        // 用途：房屋课进屋阶段引导句（赫曼）｜上限：全角 24
        lead: 'Haritada 「Stüdyo ev」 üstüne dokunup 「Gir」 seç.' },
      // 用途：房屋课进屋阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Ev yerleştirildi. Eve giriş rehberi açılsın mı?',
        // 用途：房屋课进屋阶段引导句（夜班机器人）｜上限：全角 24
        lead: 'Stüdyo ev seç, ardından Gir.' },
    },
    houseInterior: {
      // 用途：房屋课室内装修阶段询问句（妮娅）｜上限：全角 24
      female: { ask: 'İçerideyiz! Endişelendiğimden değil de, dekore ederken yardım ister misin?',
        // 用途：房屋课室内装修阶段引导句（妮娅）｜上限：全角 24
        lead: '「Dekore et」 aç, burayı harika bir yuvaya çevirelim!' },
      // 用途：房屋课室内装修阶段询问句（赫曼）｜上限：全角 24
      male: { ask: 'İçerisi ne kadar ferah. Birlikte döşeyip mobilyaları dizelim mi?',
        // 用途：房屋课室内装修阶段引导句（赫曼）｜上限：全角 24
        lead: '「Dekore et」 aç, adım adım ve telaşsızca düzenleyelim.' },
      // 用途：房屋课室内装修阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'İç mekana girildi. Dekorasyon dersi açılsın mı?',
        // 用途：房屋课室内装修阶段引导句（夜班机器人）｜上限：全角 24
        lead: 'Hedef: Dekore et. İşaretleri izle.' },
    },
  },
  // 小气泡台词，键为岗位 ID → female／male → tipKey；robot 为夜班机器人一套，含全部 tipKey。
  // building 为地图段目标建筑亮圈旁台词，其余为页面段各环亮圈旁台词。
  // 上限（全部叶子相同）：固定部分全角 12，代入名称后最多 2 行（小气泡 14px 字，最大宽 240 逻辑像素含头像）。
  tips: {
    field: {
      female: {
        // 用途：地图段田地建筑旁小气泡（莉芙），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına gel.',
        // 用途：田地页点开空产线一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        open: 'Bu tarlayı açalım.',
        // 用途：产线详情安排按钮一环（莉芙），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Buradan 「{action}」 de.',
        // 用途：选择弹窗「全部」筛选一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Önce 「Tümü」ne dönelim.',
        // 用途：选择网格中目标品项一环（莉芙），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Önce 「{item}」 ekelim.',
        // 用途：改动排产确认窗「改吧」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Eminsen 「Değiştir」 de.',
        // 用途：购买产线按钮一环（莉芙），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Şimdi 「{buy}」 diyelim.',
        // 用途：购买确认窗「选择位置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        pick: 'Sonra 「Yer seç」 de.',
        // 用途：地图摆放面板「确认放置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        place: 'Seçip 「Yerleştir」 de.',
        // 用途：产线详情「升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Burada 「Yükselt」 de.',
        // 用途：升级确认窗「确认升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Yine 「Yükselt」 de.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（莉芙），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '「{item}」 ekildi! {time} sonra depoya girer.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（莉芙），{item} 品项名｜上限：固定部分全角 22，最多 4 行
        doneAssignWait: '「{item}」 seçtik! Şimdi ekimi bekleyelim.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneBuy: 'Tarla hazır! Şimdi tohum seçelim.',
        // 用途：田地产线「确认升级」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Tarla yükseldi! Her hasat daha bol olacak.',
      },
      male: {
        // 用途：地图段田地建筑旁小气泡（芮可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} yazısına dokun.',
        // 用途：田地页点开空产线一环（芮可）｜上限：固定部分全角 12，最多 2 行
        open: 'Şu tarlayı aç bakalım.',
        // 用途：安排按钮一环（芮可），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Hadi 「{action}」 de.',
        // 用途：选择弹窗「全部」筛选一环（芮可）｜上限：固定部分全角 12，最多 2 行
        filterAll: '「Tümü」ne dönüp bak.',
        // 用途：目标品项一环（芮可），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Buraya 「{item}」 ekelim.',
        // 用途：改动排产确认窗「改吧」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'İyi bak, 「Değiştir」 de.',
        // 用途：购买产线按钮一环（芮可），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: '「{buy}」 de, fiyata bak.',
        // 用途：「选择位置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        pick: 'Sonra 「Yer seç」 de.',
        // 用途：「确认放置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        place: 'Tamamdır, 「Yerleştir」!',
        // 用途：「升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        upgrade: '「Yükselt」ten fiyata bak.',
        // 用途：「确认升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Uygunsa 「Yükselt」 de.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（芮可），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Ektin! 「{item}」 {time} sonra depoda.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Tohum seçtik! Sırada ekim var.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneBuy: 'Tarla hazır! Boş kalmasın, ekelim!',
        // 用途：田地产线「确认升级」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Değdi! Her hasat artık daha bereketli.',
      },
    },
    processing: {
      female: {
        // 用途：地图段料坊建筑旁小气泡（芮塔），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} seç, başlayalım!',
        // 用途：料坊页点开空工位一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        open: 'Aç şu tezgâhı hadi!',
        // 用途：安排按钮一环（芮塔），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Çabuk 「{action}」 de!',
        // 用途：选择弹窗「全部」筛选一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        filterAll: '「Tümü」ne dön, ara!',
        // 用途：目标配方一环（芮塔），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 seç, hadi!',
        // 用途：改动排产确认窗「改吧」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Eminsen 「Değiştir」!',
        // 用途：购买工位按钮一环（芮塔），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Hadi 「{buy}」 de!',
        // 用途：「选择位置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        pick: 'Şimdi 「Yer seç」!',
        // 用途：「确认放置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        place: 'Tamamdır, 「Yerleştir」!',
        // 用途：「升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Çabuk 「Yükselt」 de!',
        // 用途：「确认升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Yine 「Yükselt」 de!',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（芮塔），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Bravo! 「{item}」 {time} sonra hazır. Malzeme varsa sürer!',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Tarif seçildi! Malzeme tamamsa iş başlar!',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneBuy: 'Tezgâh hazır! Hadi tarif seç!',
        // 用途：料坊工位「确认升级」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ne hız! Sonraki parti daha büyük olacak!',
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
        confirmPlan: 'Düşün, 「Değiştir」 de.',
        // 用途：购买工位按钮一环（柯斐），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Hadi 「{buy}」 diyelim.',
        // 用途：「选择位置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        pick: 'Sırada 「Yer seç」 var.',
        // 用途：「确认放置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        place: 'Şimdi 「Yerleştir」 de.',
        // 用途：「升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Buradan 「Yükselt」 de.',
        // 用途：「确认升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Sonra 「Yükselt」 de.',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（柯斐），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Oldu! 「{item}」 {time} sonra hazır, malzeme varsa sürer.',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Tarif seçildi. Malzeme yetince iş başlar.',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneBuy: 'Tezgâh hazır, şimdi tarif seçelim.',
        // 用途：料坊工位「确认升级」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Tezgâh yükseldi! Sonraki parti büyüyecek.',
      },
    },
    refining: {
      female: {
        // 用途：地图段工房建筑旁小气泡（塞菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına gir.',
        // 用途：工房页点开空工位一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        open: 'Önce bu tezgâhı aç.',
        // 用途：安排按钮一环（塞菈），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Burada 「{action}」 de.',
        // 用途：选择弹窗「全部」筛选一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Önce 「Tümü」ne geçelim.',
        // 用途：目标配方一环（塞菈），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 seçelim.',
        // 用途：改动排产确认窗「改吧」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Eminsen 「Değiştir」 de.',
        // 用途：购买工位按钮一环（塞菈），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Şimdi 「{buy}」 de.',
        // 用途：「选择位置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        pick: 'Ardından 「Yer seç」.',
        // 用途：「确认放置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        place: 'Seçtiysen 「Yerleştir」.',
        // 用途：「升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        upgrade: '「Yükselt」ten fiyata bak.',
        // 用途：「确认升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Yine 「Yükselt」 de.',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（塞菈），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'İyi! 「{item}」 {time} sonra hazır. Malzeme varsa sürer.',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Tarif seçtin. Malzeme yetince iş başlar.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneBuy: 'Tezgâh hazır. Tarifi seç, malzeme ayır.',
        // 用途：工房工位「确认升级」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneUpgrade: 'İyi. Sonraki partide üretim artacak.',
      },
      male: {
        // 用途：地图段工房建筑旁小气泡（诺铎），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına gel.',
        // 用途：工房页点开空工位一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        open: 'Tezgâhı aç, iyi bak.',
        // 用途：安排按钮一环（诺铎），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Hadi bakalım, 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        filterAll: '「Tümü」nde tarif ara.',
        // 用途：目标配方一环（诺铎），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 yapalım bakalım.',
        // 用途：改动排产确认窗「改吧」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Kararlıysan 「Değiştir」!',
        // 用途：购买工位按钮一环（诺铎），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Hadi 「{buy}」 de.',
        // 用途：「选择位置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        pick: 'Şimdi 「Yer seç」 de.',
        // 用途：「确认放置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        place: 'Şimdi 「Yerleştir」!',
        // 用途：「升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Hadi 「Yükselt」 de.',
        // 用途：「确认升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'İyi bak, 「Yükselt」 de!',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（诺铎），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Bravo! 「{item}」 {time} sonra hazır. Malzeme varsa devam!',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneAssignWait: 'İyi tarif! Malzeme gelince başlarız.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneBuy: 'Tezgâh kuruldu! Bir tarif seç bakalım.',
        // 用途：工房工位「确认升级」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneUpgrade: 'İyi! Sonraki parti büyür, bol malzeme ayır.',
      },
    },
    livestock: {
      female: {
        // 用途：地图段畜牧建筑旁小气泡（米绒），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Hadi {building} tarafına!',
        // 用途：畜牧页点开空养殖场一环（米绒）｜上限：固定部分全角 12，最多 2 行
        open: 'Ağılı açıp bakalım!',
        // 用途：安排按钮一环（米绒），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Hadi 「{action}」 de!',
        // 用途：选择弹窗「全部」筛选一环（米绒）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Önce 「Tümü」ne dön!',
        // 用途：目标牲畜一环（米绒），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 yetiştirelim!',
        // 用途：改动排产确认窗「改吧」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'İstersen 「Değiştir」!',
        // 用途：购买养殖场按钮一环（米绒），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Hadi 「{buy}」 de!',
        // 用途：「选择位置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        pick: 'Şimdi 「Yer seç」!',
        // 用途：「确认放置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        place: 'Hadi 「Yerleştir」!',
        // 用途：「升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Hadi 「Yükselt」 de!',
        // 用途：「确认升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Yine 「Yükselt」 de!',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（米绒），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Harika! 「{item}」 yetişiyor. {time} sonra ürün var!',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Türü seçtik! Miniklere beraber bakalım!',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneBuy: 'Ağıl hazır! Minikleri getirelim!',
        // 用途：养殖场「确认升级」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ağıl yükseldi! Her parti daha bereketli!',
      },
      male: {
        // 用途：地图段畜牧建筑旁小气泡（塔珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına geçelim.',
        // 用途：畜牧页点开空养殖场一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        open: 'Ağılı açalım.',
        // 用途：安排按钮一环（塔珀），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: '「{action}」 desen yeter.',
        // 用途：选择弹窗「全部」筛选一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: '「Tümü」ne dönmen yeter.',
        // 用途：目标牲畜一环（塔珀），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 yetiştirelim.',
        // 用途：改动排产确认窗「改吧」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'İstersen 「Değiştir」.',
        // 用途：购买养殖场按钮一环（塔珀），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: '「{buy}」 desen yeter.',
        // 用途：「选择位置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        pick: 'Sonra 「Yer seç」 de.',
        // 用途：「确认放置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        place: 'Güzel, 「Yerleştir」 de.',
        // 用途：「升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        upgrade: '「Yükselt」 de bakalım.',
        // 用途：「确认升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Uygunsa 「Yükselt」 de.',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（塔珀），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Oldu! 「{item}」 yetişiyor. {time} sonra ürün gelir.',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Türü seçtik, bundan sonrası bende.',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneBuy: 'Ağıl hazır, bir hayvan seçelim.',
        // 用途：养殖场「确认升级」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Ağıl yükseldi. Her parti daha bol olur.',
      },
    },
    fish: {
      female: {
        // 用途：地图段鱼塘建筑旁小气泡（缇澜），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Hadi {building} tarafına!',
        // 用途：鱼塘页点开空鱼塘一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        open: 'Aç şu havuzu hemen!',
        // 用途：安排按钮一环（缇澜），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Hadi, 「{action}」!',
        // 用途：选择弹窗「全部」筛选一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Çabuk 「Tümü」ne dön!',
        // 用途：目标鱼种一环（缇澜），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 olsun, hadi!',
        // 用途：改动排产确认窗「改吧」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'İstersen 「Değiştir」!',
        // 用途：购买鱼塘按钮一环（缇澜），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Hadi 「{buy}」 de!',
        // 用途：「选择位置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        pick: 'Şimdi 「Yer seç」!',
        // 用途：「确认放置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        place: 'Hadi 「Yerleştir」!',
        // 用途：「升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Hadi 「Yükselt」 de!',
        // 用途：「确认升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Son kez 「Yükselt」 de!',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（缇澜），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Süper! 「{item}」 suda! {time} sonra ağı çekerim!',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Türü seçtik! İş bende!',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneBuy: 'Havuz hazır! Balıkları getirelim!',
        // 用途：鱼塘「确认升级」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Havuz yükseldi! Ağlar daha dolu gelecek!',
      },
      male: {
        // 用途：地图段鱼塘建筑旁小气泡（泊恩），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına gel!',
        // 用途：鱼塘页点开空鱼塘一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        open: 'Şu havuzu açalım.',
        // 用途：安排按钮一环（泊恩），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Hadi bakalım, 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Önce 「Tümü」ne dönelim.',
        // 用途：目标鱼种一环（泊恩），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '「{item}」 seçelim.',
        // 用途：改动排产确认窗「改吧」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Düşün, 「Değiştir」 de.',
        // 用途：购买鱼塘按钮一环（泊恩），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Hadi 「{buy}」 diyelim.',
        // 用途：「选择位置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        pick: 'Şimdi 「Yer seç」 de.',
        // 用途：「确认放置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        place: 'Seçtiysen 「Yerleştir」.',
        // 用途：「升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Hadi 「Yükselt」 de.',
        // 用途：「确认升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Değerse 「Yükselt」 de.',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（泊恩），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '「{item}」 suda! {time} sonra ağı ben çekerim!',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Türü seçtik, ben bakarım. Rahat ol.',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneBuy: 'Havuz hazır, kiracılarını seçelim!',
        // 用途：鱼塘「确认升级」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Değdi! Havuz artık bol balık verir.',
      },
    },
    mine: {
      female: {
        // 用途：地图段矿洞建筑旁小气泡（诺珥），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına geç.',
        // 用途：矿洞页点开空矿洞一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        open: 'Madeni açalım.',
        // 用途：安排按钮一环（诺珥），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: '「{action}」 dersen olur.',
        // 用途：选择弹窗「全部」筛选一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Önce 「Tümü」ne dönelim.',
        // 用途：目标矿种一环（诺珥），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '…「{item}」 seçelim.',
        // 用途：改动排产确认窗「改吧」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '…Eminsen 「Değiştir」.',
        // 用途：购买矿洞按钮一环（诺珥），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: '「{buy}」 diyelim.',
        // 用途：「选择位置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        pick: 'Sonra 「Yer seç」 de.',
        // 用途：「确认放置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        place: '…Şimdi 「Yerleştir」.',
        // 用途：「升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        upgrade: '…Buradan 「Yükselt」.',
        // 用途：「确认升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '…「Yükselt」 diyelim.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（诺珥），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Kazı başladı. {time} sonra 「{item}」 depoya girer.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneAssignWait: '…Cevher seçildi. Kazıyı bekleyelim.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneBuy: 'Maden hazır. Cevher seçebilirsin.',
        // 用途：矿洞「确认升级」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Maden yükseldi. Daha çok cevher çıkar.',
      },
      male: {
        // 用途：地图段矿洞建筑旁小气泡（赛穆），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına girelim.',
        // 用途：矿洞页点开空矿洞一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        open: 'Önce madeni aç.',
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
        place: 'Seçtiysen 「Yerleştir」.',
        // 用途：「升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        upgrade: '「Yükselt」ten fiyata bak.',
        // 用途：「确认升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Bakıp 「Yükselt」 de.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（赛穆），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '「{item}」 kazısı başladı. {time} sonra depoda.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Cevher seçildi. Kazıya hazırlanalım.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneBuy: 'Maden hazır. İnmeden cevheri seç.',
        // 用途：矿洞「确认升级」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Maden yükseldi. Her parti daha verimli.',
      },
    },
    orders: {
      female: {
        // 用途：地图段订单中心建筑旁小气泡（茜梨），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Hadi {building} tarafına!',
        // 用途：目标订单卡（打开订单详情）一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        openOrder: 'Aç şu siparişi hadi!',
        // 用途：订单卡「立即交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliverNow: '「Hemen Teslim Et」 de!',
        // 用途：订单卡「交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliver: 'Mal tam, 「Teslim Et」!',
        // 用途：订单卡「接受」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        accept: 'Hadi 「Kabul Et」 de!',
        // 用途：订单「接受」成功后的收尾句（茜梨）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: 'Hızlı aldın! Mal hazırken teslimi unutma!',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（茜梨）｜上限：全角 22，最多 4 行
        doneDeliver: 'Hızlı teslim ettin! Ödeme de geldi.',
      },
      male: {
        // 用途：地图段订单中心建筑旁小气泡（奥林），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına gel.',
        // 用途：目标订单卡（打开订单详情）一环（奥林）｜上限：固定部分全角 12，最多 2 行
        openOrder: 'Bu siparişi açalım.',
        // 用途：订单卡「立即交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliverNow: '「Hemen Teslim Et」 de.',
        // 用途：订单卡「交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliver: '「Teslim Et」 diyelim.',
        // 用途：订单卡「接受」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        accept: 'Eminsen 「Kabul Et」 de.',
        // 用途：订单「接受」成功后的收尾句（奥林）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: 'Siparişi aldın. Hazır olunca teslim et.',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（奥林）｜上限：全角 22，最多 4 行
        doneDeliver: 'Teslim ettin. Ödemen hesabına geçti.',
      },
    },
    tasks: {
      female: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（露斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına geç.',
        // 用途：生产页页脚「加速」一环（露斐）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Alttan 「Hızlandır」 de.',
        // 用途：加速弹窗「加速」确认一环（露斐）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Adet seç, 「Hızlandır」.',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（露斐）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: 'Aferin! Bu türde tüm hatlar ilerledi!',
      },
      male: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（维诺），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Önce {building} seçelim.',
        // 用途：生产页页脚「加速」一环（维诺）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Altta 「Hızlandır」 var.',
        // 用途：加速弹窗「加速」确认一环（维诺）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Sayıya bak, 「Hızlandır」.',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（维诺）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: 'Kapsül bu türde tüm hatları ilerletti.',
      },
    },
    merchant: {
      female: {
        // 用途：地图段行脚商建筑旁小气泡（赛琳），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına gel!',
        // 用途：行脚商「远征」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: 'Önce 「Sefer」e bir bak!',
        // 用途：「近郊集市」路线一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        route: '「Banliyö pazarı」nı seç!',
        // 用途：「一键装货」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        autoLoad: '「Otomatik yükle」 de!',
        // 用途：「出发」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        start: 'Yük tam, 「Yola çık」!',
        // 用途：出发确认弹窗确认按钮一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        startConfirm: '「Onayla」 de, çıkalım!',
        // 用途：「领取奖励」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        claim: 'Hadi 「Ödülleri al」!',
        // 用途：行脚商「卖出」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabSell: '「Sat」 tarafına geç!',
        // 用途：卖出数量进度条一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        amount: 'Kaydırıp adedi seç!',
        // 用途：求购品「选择数量」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: '「Miktar Seç」e dokun!',
        // 用途：「确认卖出」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        confirmSell: 'Fiyatı görüp dokun!',
        // 用途：远征出发确认成功后的收尾句（赛琳），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: 'Kervan yolda! {time} sonra döner, paranı al!',
        // 用途：远征「领取奖励」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneClaim: 'Para cepte! Değdi, değil mi?',
        // 用途：行脚商「确认卖出」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneSell: 'Anlaştık! Mal bende, Altın sende!',
      },
      male: {
        // 用途：地图段行脚商建筑旁小气泡（洛缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına buyur.',
        // 用途：行脚商「远征」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: 'Önce 「Sefer」e geçelim.',
        // 用途：「近郊集市」路线一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        route: '「Banliyö pazarı」nı seç.',
        // 用途：「一键装货」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        autoLoad: '「Otomatik yükle」 de.',
        // 用途：「出发」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        start: 'Şimdi 「Yola çık」 de.',
        // 用途：出发确认弹窗确认按钮一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        startConfirm: '「Onayla」 de, çıkalım.',
        // 用途：「领取奖励」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        claim: '「Ödülleri al」, sayalım!',
        // 用途：行脚商「卖出」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabSell: '「Sat」a geçelim.',
        // 用途：卖出数量进度条一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        amount: 'Kaydırıp adedi seç.',
        // 用途：求购品「选择数量」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: '「Miktar Seç」ten ayarla.',
        // 用途：「确认卖出」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        confirmSell: 'Fiyat uyarsa dokun.',
        // 用途：远征出发确认成功后的收尾句（洛缇），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: 'Kervan çıktı. {time} sonra döner, paranı al.',
        // 用途：远征「领取奖励」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneClaim: 'Ödeme geldi! Say bakalım, kazanç ne?',
        // 用途：行脚商「确认卖出」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneSell: 'Anlaştık. Malı aldım, Altını say bakalım!',
      },
    },
    warehouse: {
      female: {
        // 用途：地图段仓库建筑旁小气泡（薇珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına gel.',
        // 用途：仓库「市场行情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        market: 'Önce 「Piyasa」ya bak.',
        // 用途：行情弹窗关闭按钮一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        closeMarket: 'Baktıysan kapat.',
        // 用途：行情弹窗「涨价」页签一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        tabRising: '「Yükselen」e geç.',
        // 用途：行情弹窗今日涨价板目标物品卡片一环（薇珀），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
        marketItem: '「{item}」 kartına bir bak!',
        // 用途：仓库「全部」筛选一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: '「Tümü」ne geç bakalım.',
        // 用途：目标物品「出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        sell: 'İşte bu, 「Sat」 de!',
        // 用途：出售弹窗数量进度条一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        amount: 'Kaydırıp adedi seç.',
        // 用途：「确认出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        confirmSale: '「Satışı Onayla」 de!',
        // 用途：仓库物品「详情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        detail: 'Önce 「Ayrıntılar」ı aç.',
        // 用途：物品详情「留存数量」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        reserve: '「Saklanan Stok」u aç.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（薇珀）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: 'Sattın! Altınlar kasada.',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（薇珀）｜上限：全角 22，最多 4 行
        doneReserve: 'Alan açıldı! Adedi girip 「Kaydet」 de.',
      },
      male: {
        // 用途：地图段仓库建筑旁小气泡（米昂），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına gel.',
        // 用途：仓库「市场行情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        market: '「Piyasa」ya bakalım.',
        // 用途：行情弹窗关闭按钮一环（米昂）｜上限：固定部分全角 12，最多 2 行
        closeMarket: 'Baktıysan kapat.',
        // 用途：行情弹窗「涨价」页签一环（米昂）｜上限：固定部分全角 12，最多 2 行
        tabRising: '「Yükselen」e bakalım.',
        // 用途：行情弹窗今日涨价板目标物品卡片一环（米昂），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
        marketItem: '「{item}」 kartına basalım.',
        // 用途：仓库「全部」筛选一环（米昂）｜上限：固定部分全角 12，最多 2 行
        filterAll: '「Tümü」ne geçelim.',
        // 用途：目标物品「出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        sell: 'Şimdi 「Sat」 diyelim.',
        // 用途：出售弹窗数量进度条一环（米昂）｜上限：固定部分全角 12，最多 2 行
        amount: 'Kaydırıp adedi seç.',
        // 用途：「确认出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        confirmSale: '「Satışı Onayla」 de.',
        // 用途：仓库物品「详情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        detail: '「Ayrıntılar」ı açalım.',
        // 用途：物品详情「留存数量」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        reserve: '「Saklanan Stok」u aç.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（米昂）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: 'Mal satıldı, Altın hesabına geçti.',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（米昂）｜上限：全角 22，最多 4 行
        doneReserve: 'Alan açık. Pozitif sayı girip 「Kaydet」 de.',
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
        filterReady: '「Hazır」ı işaretle!',
        // 用途：「代管时长」节点一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        node: 'Önce 「Vardiya Süresi」!',
        // 用途：经营改良确认窗「确认升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        confirmTech: 'Hadi 「Yükselt」 de!',
        // 用途：经营改良「确认升级」成功后的收尾句（芙缇）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: 'Süre uzadı! Ödül 15 İleri Araştırma Puanı!',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（芙缇）｜上限：全角 22，最多 4 行
        doneDraw: 'Sonuç çıktı! Puan yetince yine deneyelim!',
      },
      male: {
        // 用途：地图段研发楼建筑旁小气泡（伊珞），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına bakalım.',
        // 用途：研究页「研究」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabResearch: 'Önce 「Araştırma」ya geç.',
        // 用途：研究页「研究一次」按钮一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        drawOne: 'Hım, 「Bir Kez Araştır」.',
        // 用途：研究页「经营改良」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabTech: '「İyileştirmeler」e geç.',
        // 用途：研究树工具栏「可升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        filterReady: '「Hazır」 ile süzelim.',
        // 用途：「代管时长」节点一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        node: '「Vardiya Süresi」ni seç.',
        // 用途：经营改良确认窗「确认升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        confirmTech: 'Fiyata bak, 「Yükselt」.',
        // 用途：经营改良「确认升级」成功后的收尾句（伊珞）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: 'Süre uzadı. 15 İleri Araştırma Puanı aldın.',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（伊珞）｜上限：全角 22，最多 4 行
        doneDraw: 'Not aldım. Puan yetince devam ederiz.',
      },
    },
    estate: {
      female: {
        // 用途：地图段经营楼建筑旁小气泡（瑟菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına gel.',
        // 用途：经营页「出售庄园」入口一环（瑟菈）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: '「Çiftliği Sat」a bakalım.',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（瑟菈）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: 'Teklif burada. İncele, sonra karar ver.',
      },
      male: {
        // 用途：地图段经营楼建筑旁小气泡（斐洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Hadi {building} tarafına!',
        // 用途：经营页「出售庄园」入口一环（斐洛）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: 'Bak, 「Çiftliği Sat」!',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（斐洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: 'Teklif hazır! Ne kalacak, bak da karar ver!',
      },
    },
    commerce: {
      female: {
        // 用途：地图段商业楼建筑旁小气泡（蜜可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Hadi {building} tarafına!',
        // 用途：商业页未建商店卡「前往建造」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceBuild: 'Hadi, 「İnşa Et」 de!',
        // 用途：地图摆放商店「确认放置」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commercePlace: 'Yeri seç, 「Yerleştir」 de!',
        // 用途：商店放置成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceBuild: 'Dükkan kuruldu! Şimdi rafları doldurup satışa geçelim!',
        // 用途：商业页已建商店卡「查看商店」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceOpen: '「Dükkanı Gör」 de!',
        // 用途：商店详情「一键补货」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceRestock: 'Şimdi 「Hızlı İkmal」 de!',
        // 用途：商店补货成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceRestock: 'Harika iş! Artık rahatça bekle: dükkan her dakika en pahalı ürünleri otomatik satıp kazandırır!',
        // 用途：商店详情库存或营销升级「升级」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceUpgrade: 'Buradan 「Yükselt」 de!',
        // 用途：商店升级成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceUpgrade: 'Dükkan yükseldi! Artık daha çok mal alır ya da hızlı satar!',
      },
      male: {
        // 用途：地图段商业楼建筑旁小气泡（克洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '{building} tarafına geçelim.',
        // 用途：商业页未建商店卡「前往建造」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceBuild: '「İnşa Et」 düğmesine bas.',
        // 用途：地图摆放商店「确认放置」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commercePlace: 'Yeri belirleyip 「Yerleştir」 de.',
        // 用途：商店放置成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceBuild: 'Dükkan kuruldu. Şimdi ikmal yapıp satışı başlatabilirsin.',
        // 用途：商业页已建商店卡「查看商店」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceOpen: '「Dükkanı Gör」 de.',
        // 用途：商店详情「一键补货」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceRestock: '「Hızlı İkmal」 düğmesine bas.',
        // 用途：商店补货成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceRestock: 'Çok iyi iş. Artık sakince bekle: dükkan her dakika en pahalı ürünleri otomatik satıp gelir getirir.',
        // 用途：商店详情库存或营销升级「升级」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceUpgrade: '「Yükselt」 düğmesine bas.',
        // 用途：商店升级成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceUpgrade: 'Dükkan yükseldi. Kapasite ya da satış hızı artık daha yüksek.',
      },
    },
    construction: {
      female: {
        // 用途：大地图「建造」按钮一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        openBuild: '「İnşa et」 aç!',
        // 用途：建造弹窗「房屋」页签一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tabHouse: '「Evler」 sekmesine geç!',
        // 用途：建造弹窗「独栋单间」卡片一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        pickCabin: '「Stüdyo ev」 seç!',
        // 用途：地图摆放房屋「确认放置」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        placeCabin: 'Harika yer! 「Yerleştir」!',
        // 用途：大地图点击已摆放房屋一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tapCabin: '「Stüdyo ev」 üstüne dokun!',
        // 用途：屋顶气泡「进入」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        enterCabin: '「Gir」 düğmesine bas!',
        // 用途：室内「装修」按钮一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        openDecorate: '「Dekore et」 aç!',
        // 用途：室内装修分类页签一环（妮娅），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
        tabDecor: '「{tab}」 sekmesine geç!',
        // 用途：室内地板／墙面／门材质选择一环（妮娅），{item} 为材质名｜上限：固定部分全角 12，代入后最多 2 行
        pickSurface: '「{item}」 seç bakalım!',
        // 用途：室内点击目标房间预览材质一环（妮娅），{room} 为房名｜上限：固定部分全角 12，代入后最多 2 行
        tapRoom: '「{room}」 odasına dokun!',
        // 用途：室内点击内门预览门样式一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tapDoor: 'İç kapıya dokun!',
        // 用途：室内材质与内门「确认」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        confirmSurface: 'Tamamdır! 「Onayla」!',
        // 用途：室内选择家具卡片一环（妮娅），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
        pickFurniture: '「{item}」 alalım!',
        // 用途：室内家具「旋转」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        rotateFurniture: '「Döndür」 ile yön ver!',
        // 用途：室内家具「确认」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        confirmFurniture: 'Cuk oturdu! 「Onayla」!',
        // 用途：购屋放好后告知 2,200 铂金币装修金到账并引导进屋（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterEnter: 'Hıh, milimi milimine oturdu! Dekorasyon için 2.200 platin sikke hesabına geçti—「Stüdyo ev」 üstüne dokunup hemen gir!',
        // 用途：首次进屋欢迎，说明 2,200 铂金币正好配齐硬装与刚需家具，先换内饰（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWelcome: 'Yeni evine hoş geldin! 2.200 platin sikke iç kaplama ve temel mobilyalar için tam yetiyor. Hadi önce zemin, duvar ve kapıyı yenileyelim!',
        // 用途：硬装完成短赞，转场布置卫浴间（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWashroom: 'Bak sen, malzeme zevkin bayağı iyiymiş! Şimdi önce 「Banyo WC」 bölümünü dizelim!',
        // 用途：卫浴完成短赞，转场布置单间（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterStudio: '「Banyo WC」 pırıl pırıl oldu! Sıra 「Stüdyo」 alanını yaşam mobilyalarıyla doldurmakta!',
        // 用途：结课夸奖第 1 句（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse1: 'İnanılmaz olmuş! Renk uyumu, alan paylaşımı, mobilyalar ve sıcacık ışık—senin zevkin gerçekten birinci sınıf!',
        // 用途：结课夸奖第 2 句（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse2: '1.000 platin sikke ödülünü kaptın, tebrikler! İleride ışık ve mobilyaları dilediğin gibi değiştir ya da daha büyük villalar ekle!',
      },
      male: {
        // 用途：大地图「建造」按钮一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        openBuild: '「İnşa et」 düğmesine bas.',
        // 用途：建造弹窗「房屋」页签一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tabHouse: '「Evler」 sekmesini aç.',
        // 用途：建造弹窗「独栋单间」卡片一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        pickCabin: '「Stüdyo ev」 seçelim.',
        // 用途：地图摆放房屋「确认放置」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        placeCabin: 'Güzel yer—「Yerleştir」.',
        // 用途：大地图点击已摆放房屋一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tapCabin: '「Stüdyo ev」 üstüne dokun.',
        // 用途：屋顶气泡「进入」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        enterCabin: '「Gir」 ile içeri geçelim.',
        // 用途：室内「装修」按钮一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        openDecorate: '「Dekore et」 açalım.',
        // 用途：室内装修分类页签一环（赫曼），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
        tabDecor: '「{tab}」 sekmesini aç.',
        // 用途：室内地板／墙面／门材质选择一环（赫曼），{item} 为材质名｜上限：固定部分全角 12，代入后最多 2 行
        pickSurface: '「{item}」 seçelim.',
        // 用途：室内点击目标房间预览材质一环（赫曼），{room} 为房名｜上限：固定部分全角 12，代入后最多 2 行
        tapRoom: '「{room}」 odasına dokun.',
        // 用途：室内点击内门预览门样式一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tapDoor: 'İç kapıya dokun.',
        // 用途：室内材质与内门「确认」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        confirmSurface: 'İçine sindiyse 「Onayla」.',
        // 用途：室内选择家具卡片一环（赫曼），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
        pickFurniture: '「{item}」 seçelim.',
        // 用途：室内家具「旋转」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        rotateFurniture: '「Döndür」 ile çevir.',
        // 用途：室内家具「确认」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        confirmFurniture: 'Çok güzel—「Onayla」.',
        // 用途：购屋放好后告知 2,200 铂金币装修金到账并引导进屋（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterEnter: 'Evin ne güzel oturdu. Dekorasyon için 2.200 platin sikke hesabına geçti, gel içeri girip bakalım.',
        // 用途：首次进屋欢迎，说明 2,200 铂金币正好配齐硬装与刚需家具，先换内饰（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWelcome: 'Yeni yuvana hoş geldin. 2.200 platin sikke kaplamalar ve temel mobilyalar için tam yetiyor. Önce zemin, duvar ve kapıyla başlayalım.',
        // 用途：硬装完成短赞，转场布置卫浴间（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWashroom: 'Kaplamalar birbiriyle çok uyumlu oldu. Şimdi yavaş yavaş 「Banyo WC」 bölümünü düzenleyelim.',
        // 用途：卫浴完成短赞，转场布置单间（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterStudio: '「Banyo WC」 tertemiz ve sıcacık görünüyor. Şimdi 「Stüdyo」 bölümünü döşemeye geçelim.',
        // 用途：结课夸奖第 1 句（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse1: 'Ne kadar huzurlu bir yuva oldu. Renk uyumu, oda düzeni, mobilyalar ve sıcacık ışık—gerçekten çok zarif bir zevkin var.',
        // 用途：结课夸奖第 2 句（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse2: '1.000 platin sikke ödülün kutlu olsun. Bundan sonra ışıkları ve mobilyaları istediğin zaman değiştirebilir ya da daha büyük villalar alabilirsin.',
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
      confirmPlan: 'İncele, 「Değiştir」 de.',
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
      // 用途：行情弹窗「涨价」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabRising: 'Bas: 「Yükselen」.',
      // 用途：行情弹窗今日涨价板目标物品卡片一环（夜班机器人），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
      marketItem: 'Bas: 「{item}」.',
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
      confirmTech: 'Bas: 「Yükselt」.',
      // 用途：经营页「出售庄园」入口一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sellFarmEntry: 'Bas: 「Çiftliği Sat」.',
      // 用途：安排生产成功且目标产线已开批的收尾句（夜班机器人），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，最多 4 行
      doneAssign: '「{item}」 seçildi. {time} sonra otomatik depolanır.',
      // 用途：安排生产成功但目标产线未开批（材料不足等待）的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAssignWait: 'Plan tamam. Parti başlatılmadı.',
      // 用途：单独购买任务「确认放置」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneBuy: 'Hat kuruldu. Sonraki adım: üretim.',
      // 用途：产线「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneUpgrade: 'Yükseltildi. Sonraki partilerde verim artar.',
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
      doneReserve: '0’dan çok gir. 「Kaydet」.',
      // 用途：经营改良「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneTech: 'Vardiya uzadı. Ödül 15 İleri Araştırma Puanı.',
      // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDraw: 'Araştırma sonucu kaydedildi.',
      // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSellFarmEntry: 'Teklif gösterildi. İncele, satışa karar ver.',
      // 用途：商业页未建商店卡「前往建造」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceBuild: 'Bas: 「İnşa Et」.',
      // 用途：地图摆放商店「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commercePlace: 'Bas: 「Yerleştir」.',
      // 用途：商店放置成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceBuild: 'Dükkan kuruldu. Sonraki adım: ikmal yap.',
      // 用途：商业页已建商店卡「查看商店」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceOpen: 'Bas: 「Dükkanı Gör」.',
      // 用途：商店详情「一键补货」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceRestock: 'Bas: 「Hızlı İkmal」.',
      // 用途：商店补货成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceRestock: 'İkmal tamam. Ek işlem gerekmez. Dükkan her dakika en pahalı ürünü otomatik satar; geliri bekle.',
      // 用途：商店详情库存或营销升级「升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceUpgrade: 'Bas: 「Yükselt」.',
      // 用途：商店升级成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceUpgrade: 'Yükseltme tamam. Dükkan performansı arttı.',
      // 用途：大地图「建造」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openBuild: 'Bas: 「İnşa et」.',
      // 用途：建造弹窗「房屋」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabHouse: 'Bas: 「Evler」.',
      // 用途：建造弹窗「独栋单间」卡片一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      pickCabin: 'Seç: 「Stüdyo ev」.',
      // 用途：地图摆放房屋「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      placeCabin: 'Bas: 「Yerleştir」.',
      // 用途：大地图点击已摆放房屋一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tapCabin: 'Dokun: 「Stüdyo ev」.',
      // 用途：屋顶气泡「进入」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      enterCabin: 'Bas: 「Gir」.',
      // 用途：室内「装修」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openDecorate: 'Bas: 「Dekore et」.',
      // 用途：室内装修分类页签一环（夜班机器人），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
      tabDecor: 'Aç: 「{tab}」.',
      // 用途：室内地板／墙面／门材质选择一环（夜班机器人），{item} 为材质名｜上限：固定部分全角 12，代入后最多 2 行
      pickSurface: 'Seç: 「{item}」.',
      // 用途：室内点击目标房间预览材质一环（夜班机器人），{room} 为房名｜上限：固定部分全角 12，代入后最多 2 行
      tapRoom: 'Dokun: 「{room}」.',
      // 用途：室内点击内门预览门样式一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tapDoor: 'İç kapıya dokun.',
      // 用途：室内材质与内门「确认」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSurface: 'Bas: 「Onayla」.',
      // 用途：室内选择家具卡片一环（夜班机器人），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
      pickFurniture: 'Seç: 「{item}」.',
      // 用途：室内家具「旋转」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      rotateFurniture: 'Bas: 「Döndür」.',
      // 用途：室内家具「确认」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmFurniture: 'Bas: 「Onayla」.',
      // 用途：购屋放好后告知 2,200 铂金币装修金到账并引导进屋（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterEnter: 'Ev yerleştirildi. Dekorasyon için 2.200 platin sikke aktarıldı. 「Stüdyo ev」 seç ve 「Gir」 bas.',
      // 用途：首次进屋欢迎，说明 2,200 铂金币正好配齐硬装与刚需家具，先换内饰（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterWelcome: 'İç mekana girildi. 2.200 platin sikke kaplama ve temel mobilyalar için yeterlidir. Önce zemin, duvar ve kapıyı değiştir.',
      // 用途：硬装完成短赞，转场布置卫浴间（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterWashroom: 'Kaplamalar tamamlandı. Sonraki adım: 「Banyo WC」 yerleşimi.',
      // 用途：卫浴完成短赞，转场布置单间（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterStudio: '「Banyo WC」 tamamlandı. Sonraki adım: 「Stüdyo」 mobilya yerleşimi.',
      // 用途：结课夸奖第 1 句（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      doneHouse1: 'Dekorasyon tamamlandı. Renk dengesi, alan bölümü, mobilya ve sıcak aydınlatma ideal düzeyde.',
      // 用途：结课夸奖第 2 句（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      doneHouse2: '1.000 platin sikke ödül hesaba geçti. Işık ve mobilyaları dilediğinde düzenle veya daha büyük villalar ekle.',
    },
  },
};
