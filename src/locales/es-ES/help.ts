// Español de España para todas las variantes de español (es).
export default {
  format: {
    // 用途：引导句中的工位序号短语，{index} 为序号，{place} 为设施名，如「第2个料坊位」｜上限：全角 8／半角 14
    slot: '{place} {index}',
  },
  // 用途：引导句中的设施名称，按设施种类 C 田地／L 畜牧／F 鱼塘／M 矿洞／I 料坊／P 工房｜上限：全角 4／半角 8
  places: { C: 'Campo', L: 'Granja', F: 'Estanque', M: 'Mina', I: 'Puesto de procesado', P: 'Puesto de fabricación' },
  // 用途：引导句中引用的购置按钮名称，须与各生产页购置按钮文字一致｜上限：全角 6／半角 12
  purchases: { C: 'Comprar', L: 'Comprar granja', F: 'Comprar estanque', M: 'Comprar mina', I: 'Añadir puesto de procesado', P: 'Añadir puesto de fabricación' },
  // 用途：扩建引导中的扩建对象（田地、料坊、工房）｜上限：全角 6／半角 12
  additions: { C: 'un campo', I: 'un puesto de procesado', P: 'un puesto de fabricación' },
  // 用途：引导句中引用的空位排产按钮名称，须与各生产页按钮文字一致｜上限：全角 5／半角 10
  assignments: { C: 'Sembrar', L: 'Empezar cría', F: 'Empezar cría', M: 'Extraer', I: 'Elegir receta', P: 'Elegir receta' },
  // 用途：引导句中引用的更换排产按钮名称，须与各生产页按钮文字一致｜上限：全角 5／半角 10
  replacements: { C: 'Cambiar cultivo', L: 'Cambiar especie', F: 'Cambiar especie', M: 'Cambiar mineral', I: 'Cambiar receta', P: 'Cambiar receta' },
  buttons: {
    // 用途：引导句中引用的「批量管理」按钮名称，须与生产页按钮文字一致｜上限：全角 5／半角 10
    batchManage: 'Gestionar lotes',
    // 用途：工位缺料提示中引用的「查看来源」按钮名称，须与工位按钮文字一致｜上限：全角 5／半角 10
    viewSource: 'Ver origen',
    // 用途：工位闲置提示中引用的「选择配方」按钮名称，须与工位按钮文字一致｜上限：全角 5／半角 10
    chooseRecipe: 'Elegir receta',
  },
  emphasis: {
    // 用途：买卖未开放提示中额外标红的词，须与行脚商页买入／卖出条件卡标题（merchant.gate.title）一致｜上限：全角 6／半角 12
    merchantConditions: "Requisitos de comercio",
  },
  // 用途：田地／畜牧／鱼塘／矿洞页尚无设施时提示中额外标红的词（未出现在正文中的词不显示）｜上限：每项全角 6／半角 12
  facilityEmphasis: {
    field: ['Comprar', 'Sembrar semillas', 'Sembrar', 'Añadir un campo'],
    livestock: ['Comprar granja', 'Elegir un animal', 'Animal adecuado', 'Construir una granja', 'Añadir una granja'],
    fish: ['Comprar estanque', 'Elegir un pez', 'Especie de pez', 'Construir un estanque', 'Añadir un estanque'],
    mine: ['Comprar mina', 'Elegir mineral', 'Mineral', 'Comprar una mina', 'Preparar una mina'],
  },
  // 排产、购置、升级引导。robot 为夜班代工机器人（男女共用）；其余按角色与性别。
  // 缺少的条目由代码按固定规则回退（addMore 用本角色 buy，其他用 tasks 同性别），各语言保持与简体中文相同的键集合。
  production: {
    robot: {
      // 用途：机器人·尚无生产位置时的购置引导（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buy: 'Pulsa 「{purchase}」 y 「Elegir zona」. Selecciona el lugar y pulsa 「Colocar」.',
      // 用途：机器人·任务需要再建一座设施时的购置引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buyMore: 'Instalación adicional requerida. Pulsa 「{purchase}」, 「Elegir zona」 y 「Colocar」.',
      // 用途：机器人·任务需要再添田地或工位时的扩建引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      addMore: 'Añade {what}. Pulsa 「{purchase}」, 「Elegir zona」 y 「Colocar」.',
      // 用途：机器人·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      funds: 'Faltan fondos. Ve a Almacén, pulsa 「Vender」 y luego vuelve a 「{purchase}」.',
      // 用途：机器人·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeFunds: 'Faltan fondos. Ve a Almacén, pulsa 「Vender」 y luego vuelve a 「Gestionar lotes」.',
      // 用途：机器人·空位排产引导（指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: 'En {slot} pulsa 「{button}」 y selecciona 「{name}」.',
      // 用途：机器人·空位排产引导（页面情境提示，未指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      emptyUnnamed: '{slot} sin asignar. Pulsa 「{button}」 y elige una variedad.',
      // 用途：机器人·目标品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
      locked: '「{name}」 no está desbloqueado. Pulsa 「Investigar una vez」 en Investigación y vuelve cuando salga.',
      // 用途：机器人·目标品种生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: 'Lote de 「{name}」 en curso. Al finalizar irá al almacén.',
      // 用途：机器人·目标品种已排产待开工｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: 'Producción de 「{name}」 programada. Al finalizar irá al almacén.',
      // 用途：机器人·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: 'En {slot} falta 「{item}」 para 「{name}」. Pulsa 「Ver origen」.',
      // 用途：机器人·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missingUnnamed: 'En {slot} no hay suficiente 「{item}」. Pulsa 「Ver origen」.',
      // 用途：机器人·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: '{slot} está en espera. Pulsa 「Elegir receta」 para asignar la producción.',
      // 用途：机器人·升级任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgrade: 'Objetivo: {place} de nivel {target}. En 「Gestionar lotes」, elige uno y pulsa 「Mejorar」 y 「Confirmar」.',
      // 用途：机器人·有设施可升级时的提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeReady: 'Mejora disponible para {place}. Selecciona en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
    },
    tasks: {
      female: {
        // 用途：任务管理员露斐·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Pulsa 「{purchase}」, luego 「Elegir zona」 y 「Colocar」.',
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '¡Otra más! Pulsa 「{purchase}」, 「Elegir zona」 y 「Colocar」.',
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: '¡Añade {what}! Pulsa 「{purchase}」, 「Elegir zona」 y 「Colocar」.',
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: '¿Sin monedas? Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'En {slot} pulsa 「{button}」 y elige 「{name}」.',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¿Falta 「{name}」? Prueba 「Investigar una vez」 en Investigación.',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '¡Ya empezamos con 「{name}」! Al acabar irá al almacén.',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ya elegiste 「{name}」. La producción irá al almacén.',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'En {slot} falta 「{item}」 para 「{name}」. Mira 「Ver origen」.',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'En {slot} falta 「{item}」. ¿Miramos en 「Ver origen」?',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '¡{place} al {target}! En 「Gestionar lotes」 pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Elige {place} en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Pulsa 「{purchase}」 y 「Elegir zona」. Revisa y pulsa 「Colocar」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '¿Otra más? Pulsa 「{purchase}」, 「Elegir zona」 y 「Colocar」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Añade {what}. Pulsa 「{purchase}」, 「Elegir zona」 y 「Colocar」.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltan monedas. Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Usa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'En {slot} pulsa 「{button}」 y selecciona 「{name}」.',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Para 「{name}」, pulsa 「Investigar una vez」 en Investigación.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ya producimos 「{name}」. Al acabar irá al almacén.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ya programaste 「{name}」. Al acabar irá al almacén.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'En {slot} falta 「{item}」 para 「{name}」. Consulta 「Ver origen」.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'En {slot} falta 「{item}」. Pulsa 「Ver origen」 para localizarlo.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} al nivel {target}. En 「Gestionar lotes」 pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'En 「Gestionar lotes」 elige {place}, pulsa 「Mejorar」 y 「Confirmar」.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '¿Otro campo? Pulsa 「{purchase}」, 「Elegir zona」 y 「Colocar」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Si falta dinero, pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: '¿No llega? Usa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'En {slot} pulsa 「{button}」. ¿Sembramos 「{name}」?',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¿Sin 「{name}」? Prueba 「Investigar una vez」 en Investigación.',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ya crece 「{name}」. La cosecha irá al almacén al madurar.',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ya elegimos 「{name}」. La cosecha irá al almacén.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '¿Campo al {target}? En 「Gestionar lotes」 pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'En 「Gestionar lotes」 elige un campo y pulsa 「Mejorar」 y 「Confirmar」.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Pulsa 「{purchase}」 y 「Elegir zona」. Mira antes de 「Colocar」.',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Si no llega, pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: '¿No da para mejorar? Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'En {slot} dale a 「{button}」 y siembra 「{name}」.',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Para sembrar 「{name}」, prueba 「Investigar una vez」 en Investigación.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ya crece 「{name}」. La cosecha irá sola al almacén.',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Elegiste 「{name}」. La cosecha irá sola al almacén.',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Campo al {target}. En 「Gestionar lotes」 elige, pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'En 「Gestionar lotes」 pulsa 「Mejorar」. Revisa el coste antes de 「Confirmar」.',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '¡Dale a 「{purchase}」, a 「Elegir zona」 y a 「Colocar」!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '¡Otra granja! Dale a 「{purchase}」, 「Elegir zona」 y 「Colocar」.',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: '¡Faltan monedas! Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: '¡Usa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」!',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¡En {slot} pulsa 「{button}」 y criemos 「{name}」!',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¿Quieres criar 「{name}」? ¡Prueba 「Investigar una vez」 en Investigación!',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '¡Ya criamos 「{name}」! La producción irá al almacén.',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '¡Ya elegimos 「{name}」! Los cuidados corren de mi cuenta.',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '¡Granja al {target}! En 「Gestionar lotes」 pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Elige una granja en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Dale a 「{purchase}」 y 「Elegir zona」. ¿Aquí? Pulsa 「Colocar」.',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '¿Otra granja? Dale a 「{purchase}」, 「Elegir zona」 y 「Colocar」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Sin prisa. Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Pulsa 「Vender」 en Almacén. Luego vuelve a 「Gestionar lotes」.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'En {slot} iría bien 「{name}」. Dale a 「{button}」 y elige.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Para criar 「{name}」, prueba 「Investigar una vez」 en Investigación.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ya criamos 「{name}」. La producción irá sola al almacén.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Yo me encargo de cuidar de 「{name}」. Tú espera sin prisa.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Granja al {target}. En 「Gestionar lotes」 pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'En 「Gestionar lotes」 elige granja y pulsa 「Mejorar」 y 「Confirmar」.',
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '¡Pulsa 「{purchase}」, 「Elegir zona」 y 「Colocar」! ¡Yo me encargo!',
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '¡Otro estanque! Dale a 「{purchase}」, 「Elegir zona」 y 「Colocar」.',
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: '¿Sin monedas? ¡Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」!',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: '¡Pulsa 「Vender」 en Almacén! Luego vuelve a 「Gestionar lotes」.',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¡En {slot} pulsa 「{button}」 y elige 「{name}」! ¡Al agua!',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¿Falta 「{name}」? ¡Pulsa 「Investigar una vez」 en Investigación!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '¡Ya crío 「{name}」! Al crecer, los peces irán al almacén.',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '¡Has elegido 「{name}」! Yo me ocupo hasta que toque recoger la red.',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '¡Estanque al {target}! En 「Gestionar lotes」 pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '¡Elige estanque en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Dale a 「{purchase}」 y 「Elegir zona」. Elige y pulsa 「Colocar」.',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '¡Otro! Pulsa 「{purchase}」, 「Elegir zona」 y 「Colocar」.',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: '¿Bolsillo seco? Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: '¿No da para mejorar? Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¿Criamos 「{name}」 en {slot}? Pulsa 「{button}」 y elige.',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¿No pica 「{name}」? Prueba 「Investigar una vez」 en Investigación.',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Dale tiempo a 「{name}」. Los peces irán solos al almacén.',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ya elegiste 「{name}」. Déjame a mí sacar la red.',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Estanque al {target}. En 「Gestionar lotes」 pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'En 「Gestionar lotes」 elige estanque y pulsa 「Mejorar」 y 「Confirmar」.',
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '…Pulsa 「{purchase}」, luego 「Elegir zona」 y 「Colocar」.',
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '…¿Otra mina? Pulsa 「{purchase}」, 「Elegir zona」 y 「Colocar」.',
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: '…Faltan monedas. Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Pulsa 「Vender」 en Almacén… Luego ve a 「Gestionar lotes」.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'En {slot} pulsa 「{button}」… Elige 「{name}」.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '…Falta 「{name}」. Prueba 「Investigar una vez」 en Investigación.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ya extraemos 「{name}」. Al acabar irá al almacén.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '…Ya elegiste 「{name}」. Tras la extracción irá al almacén.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Mina al {target}. En 「Gestionar lotes」 pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Elige mina en 「Gestionar lotes」. Pulsa 「Mejorar」 y 「Confirmar」.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Pulsa 「{purchase}」 y 「Elegir zona」. Revisa y pulsa 「Colocar」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Para otra, pulsa 「{purchase}」, 「Elegir zona」 y 「Colocar」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltan monedas. Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Usa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'En {slot} pulsa 「{button}」 y elige 「{name}」.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Para extraer 「{name}」, prueba 「Investigar una vez」 en Investigación.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Sacamos 「{name}」 a buen ritmo. Al acabar irá al almacén.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Extraeremos 「{name}」. Al acabar irá al almacén.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Mina al nivel {target}. En 「Gestionar lotes」 pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'En 「Gestionar lotes」 elige mina y pulsa 「Mejorar」. Revisa el coste antes de 「Confirmar」.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '¡Otro puesto! Pulsa 「{purchase}」, 「Elegir zona」 y 「Colocar」.',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: '¡Sin monedas! Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: '¡A vender! Pulsa 「Vender」 en Almacén y ve a 「Gestionar lotes」.',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'En {slot} pulsa 「{button}」 y elige 「{name}」. ¡Venga!',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¡Falta 「{name}」! En Investigación dale a 「Investigar una vez」.',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '¡Ya hacemos 「{name}」! Al acabar irá al almacén.',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '¡Ya está! Con material hacemos 「{name}」 y va al almacén.',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '¡En {slot} falta 「{item}」 para 「{name}」! Pulsa 「Ver origen」.',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '¡En {slot} falta 「{item}」! Pulsa 「Ver origen」 y en cuanto llegue, ¡al lío!',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¡Pon a trabajar {slot}! Pulsa 「Elegir receta」.',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '¡{place} al {target}! En 「Gestionar lotes」 pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '¡Elige {place} en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」!',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Pulsa 「{purchase}」, 「Elegir zona」 y después 「Colocar」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Si falta dinero, pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Usa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Hagamos 「{name}」 en {slot}. Pulsa 「{button}」 y elige.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¿Falta la receta de 「{name}」? Prueba 「Investigar una vez」 en Investigación.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ya hacemos 「{name}」. Al acabar irá al almacén.',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Con material haremos 「{name}」. El lote irá al almacén.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'En {slot} falta 「{item}」 para 「{name}」. ¿Miramos en 「Ver origen」?',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'En {slot} falta 「{item}」. Veamos dónde buscar en 「Ver origen」.',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'En {slot} pulsa 「Elegir receta」. Luego veremos el material.',
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} al {target}. En 「Gestionar lotes」 pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Elige {place} en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Añade un puesto. Pulsa 「{purchase}」, 「Elegir zona」 y 「Colocar」.',
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltan monedas. Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Para hacer 「{name}」 en {slot}, elige receta en 「{button}」.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Falta la receta de 「{name}」. Prueba 「Investigar una vez」 en Investigación.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Hago 「{name}」. ¡No lo manches! Luego irá al almacén.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Con material haremos 「{name}」. El lote irá al almacén.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{item}」 en {slot}. Mira 「Ver origen」 antes de nada.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} tiene la mesa libre. Pulsa 「Elegir receta」.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} al nivel {target}. En 「Gestionar lotes」 pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'En 「Gestionar lotes」 elige {place}, pulsa 「Mejorar」 y 「Confirmar」.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '¡Pulsa 「{purchase}」 y 「Elegir zona」! Decide y pulsa 「Colocar」.',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: '¿No te llega? Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Dale a 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¿Quieres hacer 「{name}」? En {slot} pulsa 「{button}」 y elige.',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¿Sin receta de 「{name}」? Pulsa 「Investigar una vez」 en Investigación.',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Calma, 「{name}」 sigue en marcha. Al acabar irá al almacén.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'En cuanto haya material haremos 「{name}」. Irá al almacén.',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'En {slot} falta 「{item}」. Pulsa 「Ver origen」. ¡Con material, a trabajar!',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¿Qué oficio te enseño? En {slot} pulsa 「Elegir receta」.',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Sube {place} al {target}. En 「Gestionar lotes」 pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '¡En 「Gestionar lotes」 elige {place} y pulsa 「Mejorar」 y 「Confirmar」!',
      },
    },
  },
  // 研究引导分句：按顺序拼接 here／go／away（所在页面）、lack／points（普通研发点不足时），各为完整句。
  // {what} 为 targets 中的解锁对象类别；研究抽取有随机性，分句只说「有机会解锁」，不点名具体项目。
  // 西班牙语：targets 采用不带冠词的复数名词，可直接接在 desbloquear／hay／sin 之后。
  research: {
    // 用途：研究引导分句与无品种购置提示中的解锁对象类别，按 L 牲畜／F 鱼／M 矿／IL 畜牧加工／IF 水产加工／IM 矿业加工／
    // mixed 多来源商品／product 商品｜上限：每项全角 8／半角 15
    targets: {
      L: 'razas de ganado', F: 'tipos de peces', M: 'minerales', IL: 'recetas ganaderas', IF: 'recetas acuícolas', IM: 'recetas mineras',
      mixed: 'recetas mixtas', product: 'recetas de producto',
    },
    robot: {
      // 用途：机器人·在研究页时的研究操作分句｜上限：单句建议全角 30 以内（管理员气泡）
      here: 'Pulsa 「Investigar una vez」. Posible desbloqueo de {what}.',
      // 用途：机器人·在其他页时的研究操作分句｜上限：单句建议全角 33 以内（管理员气泡）
      away: 'En Investigación, 「Investigar una vez」 puede desbloquear {what}.',
      // 用途：机器人·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      points: 'Puntos básicos de investigación insuficientes. Completa tareas o entrega pedidos.',
    },
    female: {
      // 用途：女管理员·在研究页时的研究操作分句｜上限：单句建议全角 26 以内（管理员气泡）
      here: '¡Prueba 「Investigar una vez」! Quizá consigas {what}.',
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Pulsa 「Investigar una vez」. ¡Quizá consigas {what}!',
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Prueba en 「Investigación」. ¡Quizá consigas {what}!',
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Faltan puntos básicos. Haz tareas o entrega pedidos.',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: 'Prueba 「Investigar una vez」. Podrían salir {what}.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Pulsa 「Investigar una vez」. Quizá desbloquees {what}.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Prueba en 「Investigación」. Quizá desbloquees {what}.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Faltan puntos básicos. Completa tareas o entrega pedidos.',
    },
  },
  // 新手任务引导，按任务 ID。robot、female、male 为通用版本（female／male 由任务管理员等未专设台词的角色使用）；
  // roles.<角色> 为该角色专设台词，缺少的条目回退到同性别通用版本。
  // orderWaiting 三种形态：无后续任务、Next 接下一项引导、Go 先说前往的页面再接引导。
  // recipeNext、collectLocked、processingLocked、mixedLocked、purchaseLocked 之后接研究引导分句；breadLack 之后接普通研发点不足分句。
  // purchaseLocked：养殖场／鱼塘／矿洞所属类别尚无已解锁品种、不能购置时，{what} 为解锁对象类别（见 research.targets），{purchase} 为购置按钮名。
  tasks: {
    robot: {
      // 用途：机器人·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "En la ficha del pedido aceptado, pulsa 「Plan de pedido」 y 「Confirmar」.",
      // 用途：机器人·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "「Desafío」 con stock suficiente. Pulsa 「Entregar」 o, sin aceptar, 「Entregar ya」.",
      // 用途：机器人·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Expedición bloqueada. Materias primas o procesadas producidas este ciclo, {count} de 10 tipos.",
      // 用途：机器人·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Selecciona ruta, pulsa 「Carga automática」 y 「Partir」. Al regreso pulsa 「Cobrar recompensas」.",
      // 用途：机器人·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Comercio bloqueado. Consulta 「Requisitos de comercio」 en 「Comprar」.",
      // 用途：机器人·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "En 「Comprar」 pulsa 「Confirmar compra」 o en 「Vender」 pulsa 「Confirmar venta」.",
      // 用途：机器人·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Precios bloqueados. Valor de producción necesario en esta ronda: {value}.",
      // 用途：机器人·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "En 「Precios」 vende un artículo de la pestaña 「Suben」.",
      // 用途：机器人·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Selecciona personaje y pulsa 「Dar regalo」. Elige el regalo y pulsa 「Confirmar regalo」.",
      // 用途：机器人·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Regalo disponible. Abre la ficha correspondiente y pulsa 「Recoger」.",
      // 用途：机器人·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Sin regalos pendientes. Consulta al día siguiente de regalar.",
      // 用途：机器人·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Menos de 100 cápsulas espaciotemporales. Fuentes: regalos de vuelta, cajas de globos y tareas.",
      // 用途：机器人·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Durante la producción pulsa 「Acelerar」 abajo. Elige la cantidad y pulsa 「Acelerar」.",
      // 用途：机器人·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Aparecen cajas de globos al azar en el Mapa. Toca para recogerlas.",
      // 用途：机器人·「解锁乡村面包」任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Pulsa 「Investigar una vez」 para desbloquear 「Bolsa de pan rústico」.',
      // 用途：机器人·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Con stock suficiente pulsa 「Entregar ya」. Si falta, pulsa 「Aceptar」 y, al reunirlo, 「Entregar」.',
      // 用途：机器人·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'La cuenta atrás aún no ha empezado. Fabrica un lote y deja que llegue al almacén.',
      // 用途：机器人·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Sin pedidos. Consulta en {minutes} min.',
      // 用途：机器人·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Consulta los pedidos en {minutes} min. {next}',
      // 用途：机器人·等待下一单，先说前往页面再接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Consulta en {minutes} min. Ve a 「{place}」. {next}',
      // 用途：机器人·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Hay un pedido listo. Ábrelo y pulsa 「Entregar」.',
      // 用途：机器人·已接订单尚缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Faltan {left} u. de 「{item}」. Reúnelas y pulsa 「Entregar」.',
      // 用途：机器人·面包配方暂不能解锁｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadLack: 'Aún no se puede desbloquear 「{name}」.',
      // 用途：机器人·面包配方研究所需普通研发点不足时追加的分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLackPoints: 'Puntos básicos de investigación insuficientes. Completa tareas o entrega pedidos.',
      // 用途：机器人·首次出售任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Pulsa 「Vender」, selecciona cantidad y pulsa 「Confirmar venta」.',
      // 用途：机器人·解锁甘蔗任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Pulsa 「Investigar una vez」. Tras 「Bolsa de pan rústico」 se desbloquea 「Caña de azúcar」.',
      // 用途：机器人·首次换种任务（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Desbloquea 「Caña de azúcar」 en 「Investigación」. Vuelve a Campos y pulsa 「Sembrar」 o 「Cambiar cultivo」.',
      // 用途：机器人·设置留存数量任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Abre los detalles de un artículo, elige 「Stock mínimo」, indica una cantidad mayor que 0 y pulsa 「Guardar」.',
      // 用途：机器人·解锁3种商品配方任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Objetivo de 3 recetas de producto. Pulsa 「Investigar una vez」. Solo cuentan recetas de producto nuevas.',
      // 用途：机器人·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Faltan recetas de productos.',
      // 用途：机器人·图鉴20种任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Desbloquea veinte artículos del Catálogo. Pulsa 「Investigar una vez」 en Investigación. Los artículos nuevos se registran solos.',
      // 用途：机器人·分支品种未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Aún no hay variedades desbloqueadas en {branch}.',
      // 用途：机器人·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Aún no hay recetas de procesado desbloqueadas en {branch}.',
      // 用途：机器人·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Aún no hay recetas de productos mixtos.',
      // 用途：机器人·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Aún no hay {what}. 「{purchase}」 no disponible.',
      // 用途：机器人·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Valor producido acumulado insuficiente. Continúa la producción.',
      // 用途：机器人·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Revisa ganancias y reinicios. Para vender, pulsa 「Vender finca」 y 「Confirmar venta」.',
      // 用途：机器人·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Completa primero las tareas iniciales en 「Tareas」.',
      // 用途：机器人·首次经营改良任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'En 「Mejoras」, elige una pendiente y pulsa 「Confirmar」 cuando tengas puntos avanzados de investigación.',
      // 用途：机器人·升级代管时长任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'En 「Mejoras」, elige 「Tiempo de gestión」 y pulsa 「Confirmar」 cuando tengas puntos avanzados de investigación.',
      // 用途：机器人·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Faltan puntos avanzados de investigación. Gánalos en 「Vender finca」 y elige una de las 「Mejoras」. Pulsa 「Confirmar」.',
      // 用途：机器人·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Faltan puntos avanzados de investigación. Gánalos en 「Vender finca」, abre 「Mejoras」 y elige 「Tiempo de gestión」. Pulsa 「Confirmar」.',
      // 用途：机器人·任务卡送到仓库赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
      earn: 'Faltan monedas. Elige existencias y pulsa 「Vender」. Cuando tengas suficiente, vuelve a 「{place}」 y pulsa 「{button}」.',
      // 用途：机器人·仓库页金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
      earnDone: 'Ya tienes suficientes monedas. Vuelve a 「{place}」 y pulsa 「{button}」.',
      // 用途：机器人·研究页该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
      researchDone: 'Objetivo desbloqueado. Vuelve a 「{place}」 y asigna la producción.',
      // 用途：机器人·研究页该购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      researchDonePurchase: 'Variedad desbloqueada. Vuelve a 「{place}」 y pulsa 「{purchase}」.',
    },
    female: {
      // 用途：女管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Tras aceptar, revisa 「Plan de pedido」 y pulsa 「Confirmar」.",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "¿「Desafío」 listo? Si aceptaste, 「Entregar」. Si no, 「Entregar ya」.",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "¿Expedición? Produce 10 tipos de materias primas o procesadas. Llevas {count} este ciclo.",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "En 「Expedición」 elige ruta, pulsa 「Carga automática」 y 「Partir」. Al volver, 「Cobrar recompensas」.",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Aún no hay trato. Mira 「Requisitos de comercio」 en 「Comprar」.",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "En 「Comprar」 pulsa 「Confirmar compra」 o en 「Vender」, 「Confirmar venta」.",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Con {value} de producción este ciclo verás 「Precios」 en Almacén.",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "En 「Precios」 de Almacén, vende algo que tengas de 「Suben」.",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Elige a quién 「Dar regalo」. Elige qué y pulsa 「Confirmar regalo」.",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "¡Hay regalo! Abre su ficha y pulsa 「Recoger」.",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Tras regalar, mira al día siguiente si tienes un regalo.",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "¿Sin 100 cápsulas? Prueba con regalos, globos y tareas.",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "En marcha, usa 「Acelerar」, elige cuánto y pulsa 「Acelerar」.",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "¡Si ves una caja en globo en el Mapa, tócala!",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Pulsa 「Investigar una vez」 para aprender 「Bolsa de pan rústico」.',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: '¿Todo listo? 「Entregar ya」. Si no, 「Aceptar」 y al reunirlo, 「Entregar」.',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Haz un lote en Fabricación. Mira Pedidos cuando llegue al almacén.',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Mira si hay pedidos nuevos en {minutes} min.',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Mira Pedidos en {minutes} min. {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Mira Pedidos en {minutes} min. Ve a 「{place}」. {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: '¡Ya está todo reunido! Abre ese pedido y dale a 「Entregar」.',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Faltan {left} de 「{item}」. Reúne todo y pulsa 「Entregar」.',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Aún no podemos desbloquear 「{name}」.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Pulsa 「Vender」, elige cuánto y pulsa 「Confirmar venta」.',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Pulsa 「Investigar una vez」. Tras 「Bolsa de pan rústico」 va 「Caña de azúcar」.',
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Desbloquea 「Caña de azúcar」 en 「Investigación」. En Campos, pulsa 「Cambiar cultivo」 o 「Sembrar」.',
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'En detalles pon más de 0 en 「Stock mínimo」 y pulsa 「Guardar」.',
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: '¡A por 3 recetas de producto! Prueba 「Investigar una vez」.',
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Aún no tenemos 3 recetas de producto.',
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'En 「Investigación」 pulsa 「Investigar una vez」. ¡A por 20!',
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Aún faltan variedades de {branch}.',
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Nos falta una receta de procesado de {branch}.',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Todavía no tenemos recetas de productos mixtos.',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Sin {what} todavía no podemos usar 「{purchase}」.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'La tarea pide más valor producido. ¡Sigamos produciendo!',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Mira qué ganas y qué se reinicia. ¿Vendes? Pulsa 「Vender finca」 y 「Confirmar venta」.',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Antes de vender, acaba la serie inicial en 「Tareas」.',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'En 「Mejoras」 elige una sin completar. Con puntos avanzados, pulsa 「Confirmar」.',
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'En 「Mejoras」 elige 「Tiempo de gestión」. Con puntos avanzados, pulsa 「Confirmar」.',
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: '「Vender finca」 da puntos avanzados. ¡Elige una mejora en 「Mejoras」!',
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: '「Vender finca」 da puntos avanzados. Sube 「Tiempo de gestión」 en 「Mejoras」.',
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Tras aceptar, revisa las líneas en 「Plan de pedido」. Pulsa 「Confirmar」.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "¿「Desafío」 listo? Si lo aceptaste, 「Entregar」. Si no, 「Entregar ya」.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Para la expedición produce 10 tipos de materias primas o procesadas este ciclo. Llevas {count}.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Elige ruta, pulsa 「Carga automática」 y 「Partir」. Al volver, 「Cobrar recompensas」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Revisa 「Requisitos de comercio」 en 「Comprar」 antes de operar.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Haz un trato. Pulsa 「Confirmar compra」 o 「Confirmar venta」.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Con {value} de producción este ciclo, Almacén mostrará 「Precios」.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "En Almacén abre 「Precios」 y vende algo de 「Suben」 que tengas.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Elige a alguien y pulsa 「Dar regalo」. Escoge y pulsa 「Confirmar regalo」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Hay un regalo pendiente. Abre su ficha y pulsa 「Recoger」.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Al día siguiente de regalar, mira si te han dejado algo.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "¿Faltan cápsulas para 100? Busca en regalos y cajas en globo.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Con la línea activa, pulsa 「Acelerar」, elige cuánto y repite 「Acelerar」.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Si ves una caja en globo en el Mapa, tócala para recogerla.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Pulsa 「Investigar una vez」 para aprender 「Bolsa de pan rústico」.',
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: '¿Tienes todo? 「Entregar ya」. Si no, 「Aceptar」 y al reunirlo, 「Entregar」.',
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Haz un lote en Fabricación. Al llegar al almacén, mira Pedidos.',
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'En {minutes} min veremos si hay pedidos nuevos.',
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Revisa Pedidos en {minutes} min. {next}',
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Revisa Pedidos en {minutes} min. Ve a 「{place}」. {next}',
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Abre el pedido y pulsa 「Entregar」. Ya tienes todo.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Faltan {left} de 「{item}」. Al reunir todo pulsa 「Entregar」.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Aún no podemos desbloquear 「{name}」.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Pulsa 「Vender」, revisa la cantidad y pulsa 「Confirmar venta」.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Pulsa 「Investigar una vez」. Tras 「Bolsa de pan rústico」 viene 「Caña de azúcar」.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Desbloquea 「Caña de azúcar」 en 「Investigación」. En Campos, pulsa 「Sembrar」 o 「Cambiar cultivo」.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'En detalles, pon más de 0 en 「Stock mínimo」 y pulsa 「Guardar」.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Para reunir 3 recetas de producto, pulsa 「Investigar una vez」.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Aún no hay 3 recetas de producto.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Desbloquea 20 artículos en 「Investigación」 para el catálogo.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Aún no hay variedades de {branch}.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Todavía faltan recetas de procesado de {branch}.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Aún no contamos con recetas de productos mixtos.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Sin {what} todavía no es posible usar 「{purchase}」.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'La tarea exige más valor producido. Sigamos produciendo.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Revisa ganancias y reinicios. Si decides vender, pulsa 「Vender finca」 y 「Confirmar venta」.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Antes de vender, completa la serie inicial en 「Tareas」.',
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Elige una opción sin completar en 「Mejoras」. Con puntos avanzados, pulsa 「Confirmar」.',
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Elige 「Tiempo de gestión」 en 「Mejoras」. Si hay puntos avanzados, pulsa 「Confirmar」.',
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: '「Vender finca」 da puntos avanzados. Reúne los necesarios y elige en 「Mejoras」.',
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: '「Vender finca」 da puntos avanzados. En 「Mejoras」 sube 「Tiempo de gestión」.',
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: '¿Cómo se hace 「Bolsa de pan rústico」? ¡Pulsa 「Investigar una vez」!',
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: '¡Pulsa 「Investigar una vez」! Tras 「Bolsa de pan rústico」 desbloqueas 「Caña de azúcar」.',
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: '¡A por 3 recetas de producto! ¿Probamos 「Investigar una vez」?',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: '¿Probamos un efecto? ¡Elige en 「Mejoras」 y pulsa 「Confirmar」!',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: '¿Más tiempo? Elige 「Tiempo de gestión」 en 「Mejoras」 y pulsa 「Confirmar」.',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: '¡Vaya! Aún no podemos desbloquear 「{name}」.',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: '¡Aún no hay 3 recetas de producto!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '¿Aún no hemos desbloqueado variedades de {branch}?',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: '¡Nos falta una receta de procesado de {branch}!',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: '¡Aún no hay recetas de productos mixtos!',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '¡Sin {what} no podemos darle a 「{purchase}」 todavía!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '¡「Vender finca」 da puntos avanzados para subir 「Mejoras」!',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: '¡「Vender finca」 da puntos avanzados para subir 「Tiempo de gestión」!',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: '¡Ya salió! Vuelve a 「{place}」 y empieza a producir.',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: '¡Variedad nueva! En 「{place}」 pulsa 「{purchase}」 y busca sitio.',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Para aprender 「Bolsa de pan rústico」, pulsa 「Investigar una vez」.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: '「Caña de azúcar」 sigue a 「Bolsa de pan rústico」. Prueba 「Investigar una vez」.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Faltan recetas para llegar a 3. Pulsa 「Investigar una vez」.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Revisa efecto y coste en 「Mejoras」. Elige y pulsa 「Confirmar」.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'En 「Mejoras」 elige 「Tiempo de gestión」. Mira el coste y pulsa 「Confirmar」.',
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Aún no se puede desbloquear 「{name}」.',
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Aún no reunimos las 3 recetas de producto.',
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Aún faltan variedades de {branch}.',
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Aún nos falta una receta de procesado de {branch}.',
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'De momento no tenemos recetas de productos mixtos.',
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sin {what} aún no podemos pulsar 「{purchase}」.',
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '「Vender finca」 da puntos avanzados. Cuando basten, elige en 「Mejoras」.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: '「Vender finca」 da puntos avanzados. En 「Mejoras」 sube 「Tiempo de gestión」.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Ya lo desbloqueaste. Vuelve a 「{place}」 a producir.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Ya salió la variedad. Vuelve a 「{place}」 y pulsa 「{purchase}」.',
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Pulsa 「Vender」, revisa cuánto y pulsa 「Confirmar venta」. ¡Los pedidos también cuentan!',
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: '¡En detalles pon más de 0 en 「Stock mínimo」 y pulsa 「Guardar」!',
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Pulsa 「Vender」. ¿Ya te llega? En 「{place}」 pulsa 「{button}」.',
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: '¡Clic! Ya te llega. Vuelve a 「{place}」 y pulsa 「{button}」.',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Pulsa 「Vender」, elige cuánto y pulsa 「Confirmar venta」. Entregar pedidos también cuenta.',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'En detalles, pon más de 0 en 「Stock mínimo」 y pulsa 「Guardar」.',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Pulsa 「Vender」. Al reunir el dinero, vuelve a 「{place}」 y pulsa 「{button}」.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Ya hay monedas suficientes… En 「{place}」 pulsa 「{button}」.',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Aún no hay 20 artículos. Prueba 「Investigar una vez」 en 「Investigación」.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'La tarea pide más valor producido. Produzcamos un poco más.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Mira qué ganas y qué se reinicia antes de pulsar 「Vender finca」 y 「Confirmar venta」.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Para vender, completa la serie inicial en 「Tareas」.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: '¡A por 20 artículos! Prueba 「Investigar una vez」 en 「Investigación」.',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: '¡La tarea pide más valor producido! Sigamos un poco más.',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: '¿Y el próximo ciclo? Mira qué ganas y qué se reinicia antes de 「Vender finca」 y 「Confirmar venta」.',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: '¡Qué prisa! Acaba la serie inicial de 「Tareas」 y hablamos.',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: '¿Todo listo? ¡「Entregar ya」! Si no, pulsa 「Aceptar」, reúne todo y dale a 「Entregar」.',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: '¡Aquí no saldrá el pedido! Fabrica un lote y vuelve cuando esté en el almacén.',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: '¡No te quedes ahí! Mira si hay pedidos en {minutes} min.',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: '¡No esperes ahí! Mira Pedidos en {minutes} min. {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: 'Mira Pedidos en {minutes} min. ¡Ve a 「{place}」! {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: '¡Ya conté por ti! Faltan {left} de 「{item}」. ¿Lo recordarás?',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: '¡Ya conté y está todo! ¿A qué esperas? ¡Dale a 「Entregar」!',
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Si tienes todo, pulsa 「Entregar ya」. Si no, 「Aceptar」 y cuando esté, 「Entregar」.',
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Solo hay trigo. Desbloquea 「Caña de azúcar」 en 「Investigación」. Vuelve a 「Sembrar」 o 「Cambiar cultivo」.',
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Desbloquea 「Caña de azúcar」 en 「Investigación」. Sin trigo pulsa 「Sembrar」, con trigo 「Cambiar cultivo」.',
        },
      },
      livestock: {
        female: {
          // 用途：米绒·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '¡Primero tenemos que desbloquear algún animalito!',
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '¡Sin una raza desbloqueada no podemos comprar la granja!',
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Todavía no hemos desbloqueado ninguna raza.',
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sin una raza desbloqueada, la granja tendrá que esperar.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '¡Aún no tenemos ninguna especie de pez desbloqueada!',
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '¡Sin desbloquear peces no podemos comprar un estanque!',
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Sin especies desbloqueadas, aquí no pica nada.',
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sin peces, el estanque tendrá que esperar.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '…Primero necesitamos desbloquear algún mineral.',
          // 用途：诺珥·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '…Sin desbloquear un mineral no podemos comprar la mina.',
        },
        male: {
          // 用途：赛穆·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Antes de abrir la mina falta desbloquear un mineral.',
          // 用途：赛穆·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Para comprar una mina, falta desbloquear un mineral.',
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: '¡Todavía nos faltan recetas de procesado de {branch}!' },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: 'Aún no sabemos procesar materiales de {branch}.' },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: 'Para fabricar un producto mixto antes necesitamos su receta.' },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: 'Aún no sabemos fabricar productos mixtos.' },
      },
    },
  },
  // 任务页引导前缀：{place} 为任务所在页面，{text} 为引导正文。
  destination: {
    // 用途：机器人·任务页引导开头说明操作位置｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Lugar: 「{place}」. {text}',
    // 用途：女管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    female: 'Ve a 「{place}」. {text}',
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: 'Vamos a 「{place}」. {text}',
  },
  mixedProduct: {
    // 用途：复合商品任务引导开头标明任务标题（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    context: 'Tarea 「{task}」. {text}',
    // 用途：复合商品尚未排产时提示相应工位和按钮（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    notScheduled: 'Aún falta programar 「{name}」. Pulsa 「{button}」 en {slot}.',
  },
  // 工位升级任务中本类工位已达标、需升级另一类工位时的提示。
  otherStation: {
    // 用途：机器人·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Este tipo de puesto ya tiene el nivel. Ve al otro y pulsa 「Mejorar」 y 「Confirmar」.',
    tasks: {
      // 用途：露斐（及未专设台词的女管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Este tipo ya cumple. En el otro pulsa 「Mejorar」 y 「Confirmar」.',
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'El otro tipo aún no cumple. Pulsa 「Mejorar」 y revisa el coste antes de 「Confirmar」.',
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '¡Listo! En Fabricación pulsa 「Mejorar」 y 「Confirmar」.',
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Ahora en Fabricación pulsa 「Mejorar」 y mira el coste antes de 「Confirmar」.',
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'En Procesado pulsa 「Mejorar」 y revisa el coste antes de 「Confirmar」.',
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Le toca a Procesado. Pulsa 「Mejorar」 y 「Confirmar」.',
    },
  },
  // 研究页「研究」页签与经营改良提示；qualityAll 在可研究多次时追加在 quality 之后，{name} 为经营改良名称。
  researchHelp: {
    robot: {
      // 用途：机器人·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Tienes puntos básicos de investigación suficientes. Pulsa 「Investigar una vez」.',
      // 用途：机器人·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Para varias, pulsa 「Investigar todo」.',
      // 用途：机器人·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Ya puedes subir 「{name}」 en 「Mejoras」. Revisa el efecto y el precio y pulsa 「Confirmar」.',
    },
    female: {
      // 用途：芙缇·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: '¡Ya hay puntos básicos! ¿Probamos 「Investigar una vez」?',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'O pulsa 「Investigar todo」.',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '¡Sube 「{name}」 en 「Mejoras」! Mira el efecto y pulsa 「Confirmar」.',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Hay puntos básicos para 「Investigar una vez」.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Para más intentos, pulsa 「Investigar todo」.',
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Ya puedes subir 「{name}」 en 「Mejoras」. Mira el coste y pulsa 「Confirmar」.',
    },
  },
  // 庄园管理员在角色管理、成就、统计、出售庄园历史、图鉴、出售庄园、设置页的页面介绍。
  introductions: {
    robot: {
      // 用途：机器人·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Registro cargado. Consulta los logros ganados y pendientes.",
      // 用途：机器人·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Lista cargada. Consulta la afinidad y los deseos, haz regalos o cambia de personaje.',
      // 用途：机器人·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Estadísticas disponibles. Consulta la producción, el valor de existencias y los ingresos totales.',
      // 用途：机器人·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Historial cargado. Consulta la fecha y el valor producido en cada venta.',
      // 用途：机器人·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Catálogo cargado. Consulta materiales, procedencia, usos y requisitos.',
      // 用途：机器人·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Traspaso preparado. Revisa los puntos avanzados de investigación previstos y el estado de la nueva finca.',
      // 用途：机器人·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Ajustes cargados. Puedes ajustar el sonido y gestionar partidas.',
      // 用途：机器人·商业页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      commerce: 'Resumen comercial cargado. Usa 「Reponer ya」 o mejora 「Stock」 y 「Marketing」 de cada tienda.',
      // 用途：机器人·娱乐页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      entertainment: 'Resumen de ocio cargado. Consulta los ingresos o pulsa 「Entrar」 para ir a un local.',
      // 用途：机器人·房屋页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      house: 'Resumen de casas cargado. Consulta el tope de cápsulas diario o pulsa 「Entrar」.',
    },
    female: {
      // 用途：女管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Aquí ves tus logros y lo que te falta para el siguiente.",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Mira Afinidad y Deseo de hoy. Puedes Dar regalo o Cambiar.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Aquí ves Producción, Valor de existencias e Ingresos totales.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Aquí tienes la Fecha y el Valor producido de cada venta.',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Mira Materiales, Procedencia y Usos. En las fichas pendientes verás los Requisitos.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Revisa Puntos avanzados de investigación y Nueva finca.',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Puedes ajustar el Sonido y gestionar tu Partida con calma.',
      // 用途：蜜可·商业页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      commerce: '¡Pulsa 「Reponer ya」 para llenar baldas y mejora 「Stock」 y 「Marketing」!',
      // 用途：罗莎·娱乐页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      entertainment: 'Anoto los ingresos de cada local. Pulsa 「Entrar」 y ven a jugar conmigo.',
      // 用途：琪珂·房屋页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      house: '¡Aquí están tus casas y el tope de cápsulas diario! Pulsa 「Entrar」 y te abro.',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "¡Mira tus logros! ¿A por cuál vamos ahora?",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: '¡Aquí tienes Afinidad y Deseo de hoy! ¿Dar regalo o Cambiar?',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: '¿Vemos Producción, Valor de existencias e Ingresos totales?',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: '¿Hacemos memoria? ¡Aquí van Fecha y Valor producido por venta!',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: '¡Mira Materiales, Procedencia y Usos! Abre las fichas pendientes para ver Requisitos.',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: '¿Vemos Puntos avanzados de investigación y Nueva finca?',
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: '¿Ajustas el Sonido o vienes a importar o exportar la Partida?',
      // 用途：克洛·商业页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      commerce: 'Cuentas listas. Pulsa 「Reponer ya」 para surtir y mejora 「Stock」 y 「Marketing」.',
      // 用途：卢西·娱乐页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      entertainment: 'Todos los ingresos están aquí, al céntimo. Pulsa 「Entrar」 si quieres jugar.',
      // 用途：诺恩·房屋页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      house: 'Aquí tienes tus casas y el tope de cápsulas diario. Pulsa 「Entrar」 para verlas.',
    },
  },
  // 用途：页面介绍中额外标红的关键词，须与对应介绍正文中的写法一致（未出现的词不显示）｜上限：每项全角 6／半角 12
  introductionEmphasis: {
    // 用途：成就页介绍额外标红词（管理员气泡）｜上限：每项全角 6／半角 12
    achievements: [],
    managers: ['Afinidad', 'Deseo de hoy', 'Dar regalo', 'Cambiar'],
    settings: ['Sonido', 'Partida'],
    statistics: ['Producción', 'Valor de existencias', 'Ingresos totales'],
    saleHistory: ['Fecha', 'Valor producido'],
    codex: ['Materiales', 'Procedencia', 'Usos', 'Requisitos'],
    farmSale: ['Puntos avanzados de investigación', 'Nueva finca'],
    commerce: ['Reponer ya', 'Stock', 'Marketing'],
    entertainment: ['ingresos'],
    house: ['tope de cápsulas'],
  },
  // 田地、畜牧、鱼塘、矿洞页存在空位时的页面情境提示，{slot} 为空位，{button} 为排产按钮。
  context: {
    field: {
      // 用途：莉芙·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '¿Sembramos en {slot}? Pulsa 「{button}」 y elige semillas.',
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '¡{slot} sin usar! Pulsa 「{button}」 y siembra.',
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '¡Hay sitio en {slot}! Dale a 「{button}」 y elige raza.',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'En {slot} queda sitio. Pulsa 「{button}」 y elige raza.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '¡{slot} libre! Elige pez en 「{button}」. ¡Yo lo cuido!',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'En {slot} faltan los peces. Dale a 「{button}」 y elige especie.',
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'En {slot} aún no se extrae nada… Elige mineral en 「{button}」.',
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'En {slot} pulsa 「{button}」 y elige mineral para empezar.',
    },
  },
  // 产线详情横幅的本线提示：详情只指当前这一条产线，句中不写序号。{button} 为排产按钮，{item} 为缺少的物品名。
  lineDetail: {
    robot: {
      // 用途：机器人·产线详情·本线空置待排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: 'Línea actual sin asignar. Pulsa 「{button}」 y elige una variedad.',
      // 用途：机器人·产线详情·本线工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: '「{item}」 insuficiente en la línea. Pulsa 「Ver origen」.',
      // 用途：机器人·产线详情·本线工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: 'La línea actual está en espera. Pulsa 「Elegir receta」 para asignar la producción.',
    },
    context: {
      field: {
        // 用途：莉芙·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: '¿Sembramos aquí? Pulsa 「{button}」 y elige cultivo.',
        // 用途：芮可·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: '¡Qué pena de campo vacío! Pulsa 「{button}」 y siembra.',
      },
      livestock: {
        // 用途：米绒·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: '¡Granja libre! Pulsa 「{button}」 y elige tu raza favorita.',
        // 用途：塔珀·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'La granja está libre. Dale a 「{button}」 y elige raza.',
      },
      fish: {
        // 用途：缇澜·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: '¡Estanque libre! Pulsa 「{button}」 y elige pez. ¡Yo me encargo!',
        // 用途：泊恩·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: '¡Los peces no han fichado! Pulsa 「{button}」 y elige especie.',
      },
      mine: {
        // 用途：诺珥·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: '…La mina está libre. Elige un mineral en 「{button}」.',
        // 用途：赛穆·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Aún no extraemos nada. Elige un mineral en 「{button}」.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '¡Falta 「{item}」! Pulsa 「Ver origen」. ¡Con material, al lío!',
        // 用途：芮塔·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¡Puesto libre! Pulsa 「Elegir receta」 y a trabajar.',
      },
      male: {
        // 用途：柯斐·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{item}」. Pulsa 「Ver origen」 para saber dónde buscar.',
        // 用途：柯斐·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¿Qué hacemos? Pulsa 「Elegir receta」 y preparemos el material.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{item}」. Mira 「Ver origen」 antes de preparar el material.',
        // 用途：塞菈·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'La mesa está libre. Pulsa 「Elegir receta」.',
      },
      male: {
        // 用途：诺铎·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{item}」. Pulsa 「Ver origen」. ¡Con material, a trabajar!',
        // 用途：诺铎·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¿Qué quieres aprender? Pulsa 「Elegir receta」.',
      },
    },
  },
  // 夜班代工机器人在各角色页面的情境提示。
  robotCharacter: {
    // 用途：机器人·尚无田地／养殖场／鱼塘／矿洞时的购置提示，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchase: 'Pulsa 「{purchase}」 y 「Elegir zona」. Selecciona el lugar y pulsa 「Colocar」.',
    // 用途：机器人·尚无养殖场／鱼塘／矿洞且该类无已解锁品种时的提示，{what} 为解锁对象类别（见 research.targets）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchaseLocked: 'No se detectan {what} disponibles. Ve a Investigación y pulsa varias veces 「Investigar una vez」. Posibilidad de desbloqueo.',
    // 用途：机器人·仓库页某物品今日售价下调，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    warehouseDown: 'Hoy ha bajado el precio de 「{name}」 en Almacén. Pulsa 「Vender」 para ver la cantidad y el precio.',
    // 用途：机器人·仓库页某物品今日售价上调｜上限：多行，单段建议全角 33 以内（管理员气泡）
    warehouseUp: 'Hoy ha subido el precio de 「{name}」 en Almacén. Pulsa 「Vender」 para ver la cantidad y el precio.',
    // 用途：机器人·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
    research: 'Tienes puntos básicos de investigación suficientes. En 「Investigación」, pulsa 「Investigar una vez」.',
    // 用途：机器人·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    merchant: "El comercio aún no está disponible. Consulta qué falta en 「Requisitos de comercio」.",
    // 用途：机器人·远征页签未开放（行脚商页「远征」页签，指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    merchantExpedition: "Las expediciones aún no están disponibles. Consulta qué falta en 「Requisitos de expedición」.",
    orders: {
      // 用途：机器人·订单中心有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: 'Hay un pedido listo. Ábrelo y pulsa 「Entregar」.',
      // 用途：机器人·订单中心有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      pending: 'Pedido sin aceptar. Con stock suficiente pulsa 「Entregar ya」. Si falta, pulsa 「Aceptar」.',
      // 用途：机器人·订单中心无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      none: 'No hay pedidos. Los nuevos aparecerán aquí.',
    },
    commerce: {
      // 用途：机器人·商业页尚无已建商店｜上限：多行，单段建议全角 33 以内（管理员气泡）
      noShop: 'No se detectan tiendas abiertas. Pulsa 「Ir a construir」 y levanta una en el mapa.',
      // 用途：机器人·商业页有空仓商店可补货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      restock: 'Hay tiendas vacías y stock en Almacén. Pulsa 「Reponer todas」.',
    },
    entertainment: {
      // 用途：机器人·娱乐页尚无已建娱乐建筑｜上限：多行，单段建议全角 33 以内（管理员气泡）
      noBuilding: 'No se detectan locales de ocio. Pulsa 「Ir a construir」, elige uno y colócalo.',
      // 用途：机器人·娱乐页娱乐建筑营业中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: 'Locales de ocio activos con cobro horario. Pulsa 「Entrar」 para jugar.',
    },
    house: {
      // 用途：机器人·房屋页尚无已摆放房屋｜上限：多行，单段建议全角 33 以内（管理员气泡）
      noHouse: 'No se detectan casas. Pulsa 「Ir a construir」, elige una casa y colócala.',
      // 用途：机器人·房屋页有房屋未合格｜上限：多行，单段建议全角 33 以内（管理员气泡）
      unqualified: 'Casa incompleta detectada. Pulsa 「Entrar」 para completar los requisitos.',
      // 用途：机器人·房屋页房屋都已合格，仍有房间没布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
      unfurnished: 'Salas sin amueblar detectadas. Basta 2 muebles distintos por sala; lámparas no suman.',
      // 用途：机器人·房屋页全部房屋都已布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: 'Todas las salas amuebladas. Sin tareas pendientes.',
    },
  },
  // 「全部产线」弹窗管理员横幅的情境提示（help）。none：六类合计没有产线；idle：有空闲产线且「智能排产」可用；
  // plan 用于「智能排产」弹窗、upgrade 用于「产线升级」弹窗。
  // 「」内文字与 harbor.build、production.manage.autoPlan、production.autoPlan.confirm、production.common.upgrade 逐字一致。
  lineOverview: {
    robot: {
      // 用途：夜班代工机器人·全部产线·六类合计没有产线，引导到大地图建造｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      none: 'No se detectan líneas. Pulsa 「Construir」 en el mapa y coloca una.',
      // 用途：夜班代工机器人·全部产线·有空闲产线，count 为六类空闲产线合计（传入前已缩写，可能为 1）｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      idle: 'Líneas vacías: {count}. Pulsa 「Plan auto」 para asignar producción.',
      // 用途：夜班代工机器人·「智能排产」弹窗，引导选范围、看改动后执行｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      plan: 'Elige el alcance. Revisa los cambios y pulsa 「Ejecutar」.',
      // 用途：夜班代工机器人·「产线升级」弹窗，引导用进度条定投入金币后升级｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      upgrade: 'Ajusta las monedas con la barra deslizante y pulsa 「Mejorar」.',
    },
    female: {
      // 用途：瑟菈·全部产线·六类合计没有产线，引导到大地图建造｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      none: 'Aún no tenemos líneas. Toca 「Construir」 en el mapa, por favor.',
      // 用途：瑟菈·全部产线·有空闲产线，count 为六类空闲产线合计（传入前已缩写，可能为 1）｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      idle: 'Veo {count} de nuestras líneas en reposo. Prueba con 「Plan auto」.',
      // 用途：瑟菈·「智能排产」弹窗，引导选范围、看改动后执行｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      plan: 'Elige con calma el alcance, mira los cambios y pulsa 「Ejecutar」.',
      // 用途：瑟菈·「产线升级」弹窗，引导用进度条定投入金币后升级｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      upgrade: 'Desliza la barra, decide cuántas monedas usar y pulsa 「Mejorar」.',
    },
    male: {
      // 用途：斐洛·全部产线·六类合计没有产线，引导到大地图建造｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      none: '¡Nos falta la primera línea! Dale a 「Construir」 en el mapa.',
      // 用途：斐洛·全部产线·有空闲产线，count 为六类空闲产线合计（传入前已缩写，可能为 1）｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      idle: '¡Ey, {count} de nuestras líneas sin faena! ¿Le damos a 「Plan auto」?',
      // 用途：斐洛·「智能排产」弹窗，引导选范围、看改动后执行｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      plan: '¡Venga, elige el alcance! Si te gustan los cambios, ¡「Ejecutar」!',
      // 用途：斐洛·「产线升级」弹窗，引导用进度条定投入金币后升级｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      upgrade: '¿Cuántas monedas ponemos? ¡Desliza la barra y dale a 「Mejorar」!',
    },
  },
  // 「存档管理」弹窗的庄园管理员横幅。「」内文字与 cloudSave.action、cloudSave.code.title、management.settings.export 逐字一致。
  saveManager: {
    robot: {
      // 用途：夜班代工机器人·存档管理·云存档未开启，引导开启或输入已有同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      off: 'Nube desactivada. Pulsa 「Activar nube」 o, si tienes código, 「Usar código」.',
      // 用途：夜班代工机器人·存档管理·在本机关闭过云存档，引导重新开启接回原存档｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      paused: 'Nube desactivada en este dispositivo. 「Activar nube」 recupera la misma partida.',
      // 用途：夜班代工机器人·存档管理·云存档已开启，提醒抄下同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      linked: 'Nube activa. Anota el 「Código de nube」 para usarlo en otro dispositivo.',
      // 用途：夜班代工机器人·存档管理·云存档出错，{button} 为分区内主按钮的文字，说明本机进度仍在｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      failed: 'Error en la nube. Pulsa 「{button}」. El progreso local está intacto.',
      // 用途：夜班代工机器人·存档管理·不支持云存档的版本，引导导出备份｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      local: 'Antes de cambiar de dispositivo o borrar el navegador: 「Exportar partida」.',
    },
    female: {
      // 用途：瑟菈·存档管理·云存档未开启，引导开启或输入已有同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      off: 'Pulsa 「Activar nube」 y podrás seguir en otro dispositivo. ¿Tienes código? 「Usar código」.',
      // 用途：瑟菈·存档管理·在本机关闭过云存档，引导重新开启接回原存档｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      paused: 'La nube está apagada en este dispositivo. 「Activar nube」 recupera tu partida.',
      // 用途：瑟菈·存档管理·云存档已开启，提醒抄下同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      linked: 'La finca se guarda sola en la nube. No olvides anotar tu 「Código de nube」.',
      // 用途：瑟菈·存档管理·云存档出错，{button} 为分区内主按钮的文字，说明本机进度仍在｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      failed: 'La nube ha tenido un problema. Pulsa 「{button}」, tu progreso de aquí sigue a salvo.',
      // 用途：瑟菈·存档管理·不支持云存档的版本，引导导出备份｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      local: 'Antes de cambiar de dispositivo o borrar el navegador, pulsa 「Exportar partida」.',
    },
    male: {
      // 用途：斐洛·存档管理·云存档未开启，引导开启或输入已有同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      off: '¡Ey, dale a 「Activar nube」 y juega en cualquier sitio! ¿Tienes código? ¡「Usar código」!',
      // 用途：斐洛·存档管理·在本机关闭过云存档，引导重新开启接回原存档｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      paused: '¡La nube está apagada aquí! Dale a 「Activar nube」 y tu partida vuelve al momento.',
      // 用途：斐洛·存档管理·云存档已开启，提醒抄下同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      linked: '¡La nube lo guarda todo sola! Apunta el 「Código de nube」 para el próximo dispositivo.',
      // 用途：斐洛·存档管理·云存档出错，{button} 为分区内主按钮的文字，说明本机进度仍在｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      failed: '¡Vaya, falla la nube! Prueba con 「{button}」. ¡Tu progreso de aquí sigue a salvo!',
      // 用途：斐洛·存档管理·不支持云存档的版本，引导导出备份｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      local: '¿Cambias de dispositivo o borras el navegador? ¡Antes, 「Exportar partida」!',
    },
  },
  // 各角色在自己页面的情境提示（help）。none：尚无设施；locked：尚无设施且该类无已解锁品种；empty：有空位；
  // missing：工位缺料（{name} 为材料）；idle：工位闲置。
  character: {
    tasks: {
      // 用途：露斐·下一项任务提示，{name} 为任务名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { next: '¡Ahora toca 「{name}」! Vamos cerrando esta y luego seguimos.' },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: 'La siguiente es 「{name}」. Repasemos los detalles.' },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: 'Revisa en 「Vender finca」 los puntos avanzados previstos.' },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: '¿Otro ciclo? ¡Mira los puntos avanzados en 「Vender finca」!' },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¡Corral vacío! Pulsa 「Empezar cría」 y elige una raza.',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '¡Pulsa 「Comprar granja」, luego 「Elegir zona」 y 「Colocar」!',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¡Falta una raza! Prueba en Investigación, a ver si sale.',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Granja libre. Pulsa 「Empezar cría」 y elige raza.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Pulsa 「Comprar granja」, 「Elegir zona」 y luego 「Colocar」.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Sin razas no podemos criar. Prueba en Investigación.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Pulsa 「Sembrar」 y elige un cultivo para el campo libre.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Pulsa 「Comprar」, después 「Elegir zona」 y 「Colocar」.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¡Que no quede vacío! Pulsa 「Sembrar」 y elige semilla.',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Dale a 「Comprar」, 「Elegir zona」 y, si te gusta, 「Colocar」.',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '…La mina sigue vacía. Pulsa 「Extraer」 y elige un mineral.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '…Pulsa 「Comprar mina」, 「Elegir zona」 y 「Colocar」.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '…Aún no hay minerales. Prueba en Investigación.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Mina lista. Pulsa 「Extraer」 y elige un mineral.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Pulsa 「Comprar mina」 y 「Elegir zona」. Revisa y pulsa 「Colocar」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Sin minerales no hay mina. Prueba en 「Investigación」.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¡Pulsa 「Empezar cría」 y elige pez! ¡Al agua!',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '¡Dale a 「Comprar estanque」, 「Elegir zona」 y 「Colocar」!',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¡Faltan peces! Prueba en 「Investigación」. ¡Luego me encargo!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Faltan peces. Pulsa 「Empezar cría」 y elige especie.',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Pulsa 「Comprar estanque」 y 「Elegir zona」. Luego 「Colocar」.',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¿Sin peces? Prueba suerte en 「Investigación」.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '¡Falta 「{name}」! Pulsa 「Ver origen」. ¡Con material, al lío!',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¡Puesto libre! Dale a 「Elegir receta」 y a trabajar.',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{name}」. Pulsa 「Ver origen」 para buscar material.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Pulsa 「Elegir receta」 y avanzaremos paso a paso.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{name}」. Consulta 「Ver origen」 antes de preparar material.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Puesto libre. Pulsa 「Elegir receta」 y prepara el material.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{name}」. Pulsa 「Ver origen」 y ¡a trabajar en cuanto llegue!',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¿Qué quieres aprender? Pulsa 「Elegir receta」 y empezamos.',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: '「{name}」 bajó. Pulsa 「Vender」 y revisa cantidad e importe.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '¡Sube el precio de 「{name}」! Pulsa 「Vender」 y elige cantidad.',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Bajó 「{name}」… Mira la cantidad y el importe en 「Vender」.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: 'Ha subido el precio de 「{name}」… ¿Pulsamos 「Vender」?',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: '¡Ya hay puntos! En 「Investigación」 pulsa 「Investigar una vez」.' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'Hay puntos para 「Investigar una vez」 en 「Investigación」.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "¡Aún no hay trato! Mira qué falta en 「Requisitos de comercio」.",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Mira 「Requisitos de expedición」. ¡Produce este ciclo 10 tipos de materias primas o procesadas!",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "Aún no hay trato. Mira 「Requisitos de comercio」 y hablamos.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "¿Partimos? Mira qué falta en 「Requisitos de expedición」.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '¡Ya conté todo! ¿A qué esperas? ¡Dale a 「Entregar」!',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: '¡Hay pedido! ¿Todo listo? 「Entregar ya」. Si no, 「Aceptar」.',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '¡No te plantes aquí! Pondré los pedidos en cuanto lleguen.',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Todo listo. Pulsa 「Entregar」 y cumpliremos lo prometido.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Mira la cantidad. Si basta, 「Entregar ya」. Si no, 「Aceptar」.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Aún no hay pedidos. Verás aquí los nuevos en cuanto lleguen.',
      },
    },
    commerce: {
      female: {
        // 用途：蜜可·尚无已建商店｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noShop: '¡Aún no hay tiendas! Pulsa 「Ir a construir」 y saldré a tocar la campanilla.',
        // 用途：蜜可·有空仓商店可补货｜上限：多行，单段建议全角 33 以内（管理员气泡）
        restock: '¡Tilín, tilín! Una tienda se vació. ¡Pulsa 「Reponer todas」 ya!',
      },
      male: {
        // 用途：克洛·尚无已建商店｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noShop: 'No hay tiendas en la calle. Pulsa 「Ir a construir」 para monetizar las visitas.',
        // 用途：克洛·有空仓商店可补货｜上限：多行，单段建议全角 33 以内（管理员气泡）
        restock: 'Una tienda se ha quedado sin stock. Pulsa 「Reponer todas」 para no perder ventas.',
      },
    },
    entertainment: {
      female: {
        // 用途：罗莎·尚无已建娱乐建筑｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noBuilding: 'Aún no hay ningún local de ocio. Pulsa 「Ir a construir」 y retendré a los clientes.',
        // 用途：罗莎·娱乐建筑营业中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Nadie quiere marcharse… Pulsa 「Entrar」 y juega una partida conmigo, anda.',
      },
      male: {
        // 用途：卢西·尚无已建娱乐建筑｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noBuilding: 'Sin local, no tengo dónde barajar. Pulsa 「Ir a construir」 y abramos el primero.',
        // 用途：卢西·娱乐建筑营业中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Todas las mesas están llenas. Pulsa 「Entrar」; prometo no mirar tus cartas.',
      },
    },
    house: {
      female: {
        // 用途：琪珂·尚无已摆放房屋｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noHouse: '¿Aún sin casa? ¡Pulsa 「Ir a construir」, elige una y te doy las llaves!',
        // 用途：琪珂·有房屋未合格｜上限：多行，单段建议全角 33 以内（管理员气泡）
        unqualified: '¡Hay una casa incompleta! Pulsa 「Entrar」 y añade lo que falta.',
        // 用途：琪珂·房屋都已合格，仍有房间没布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
        unfurnished: '¡Quedan salas vacías! Pon 2 muebles distintos que te gusten; lámparas no suman.',
        // 用途：琪珂·全部房屋都已布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '¡Todas las salas amuebladas! ¡Je, je, me esconderé en el armario a esperarte!',
      },
      male: {
        // 用途：诺恩·尚无已摆放房屋｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noHouse: 'Aún no tienes casas y mis llaves sobran. Pulsa 「Ir a construir」 y elige una.',
        // 用途：诺恩·有房屋未合格｜上限：多行，单段建议全角 33 以内（管理员气泡）
        unqualified: 'Hay una casa incompleta. Pulsa 「Entrar」 y añade lo que falta; espero fuera.',
        // 用途：诺恩·房屋都已合格，仍有房间没布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
        unfurnished: 'Quedan salas sin amueblar. Bastan 2 muebles distintos por sala; lámparas no suman.',
        // 用途：诺恩·全部房屋都已布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Todas las salas amuebladas y sin nada que objetar. Disfruta de tu casa.',
      },
    },
  },
};
