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
      buy: 'Falta un lugar para producir. Pulsa 「{purchase}」, revisa el precio y pulsa 「Confirmar compra」.',
      // 用途：机器人·任务需要再建一座设施时的购置引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buyMore: 'El objetivo requiere otra instalación. Pulsa 「{purchase}」, revisa el precio y pulsa 「Confirmar compra」.',
      // 用途：机器人·任务需要再添田地或工位时的扩建引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      addMore: 'Debes añadir {what}. Pulsa 「{purchase}」, revisa el precio y pulsa 「Confirmar compra」.',
      // 用途：机器人·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      funds: 'Faltan fondos. Ve a Almacén, pulsa 「Vender」 y luego vuelve a 「{purchase}」.',
      // 用途：机器人·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeFunds: 'Faltan fondos. Ve a Almacén, pulsa 「Vender」 y luego vuelve a 「Gestionar lotes」.',
      // 用途：机器人·空位排产引导（指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: '{slot} sin asignar. Pulsa 「{button}」 y selecciona 「{name}」.',
      // 用途：机器人·空位排产引导（页面情境提示，未指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      emptyUnnamed: '{slot} sin asignar. Pulsa 「{button}」 y elige una variedad.',
      // 用途：机器人·目标品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
      locked: '「{name}」 no está desbloqueado. Pulsa 「Investigar una vez」 en Investigación y vuelve cuando salga.',
      // 用途：机器人·目标品种生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: '「{name}」 en producción. Al acabar el tiempo, irá al almacén y contará para la tarea.',
      // 用途：机器人·目标品种已排产待开工｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: '「{name}」 asignado. Con los materiales listos, empezará y se almacenará automáticamente.',
      // 用途：机器人·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: 'A {slot} le falta 「{item}」. Pulsa 「Ver origen」 y consíguelo para iniciar 「{name}」.',
      // 用途：机器人·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missingUnnamed: 'A {slot} le falta 「{item}」. Pulsa 「Ver origen」 y consíguelo para iniciar el lote.',
      // 用途：机器人·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: '{slot} está en espera. Pulsa 「Elegir receta」 para asignar la producción.',
      // 用途：机器人·升级任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgrade: 'Objetivo: {place} de nivel {target}. En 「Gestionar lotes」, elige uno y pulsa 「Mejorar」 y 「Confirmar」.',
      // 用途：机器人·有设施可升级时的提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeReady: '{place} admite mejoras. Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
    },
    tasks: {
      female: {
        // 用途：任务管理员露斐·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Primero hace falta un sitio donde producir. Pulsa 「{purchase}」 y, si te cuadra el precio, 「Confirmar compra」.',
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '¡Venga, montemos otra! Pulsa 「{purchase}」 y, si ves bien el precio, 「Confirmar compra」.',
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Vamos a añadir {what}. Dale a 「{purchase}」 y, si te cuadra el precio, 「Confirmar compra」.',
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Aún faltan unas monedas, sin agobios. Pásate por Almacén a pulsar 「Vender」 y vuelve a 「{purchase}」.',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Faltan monedas para mejorar, tranqui. Pásate por Almacén a pulsar 「Vender」 y vuelve a 「Gestionar lotes」.',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'En {slot} viene de maravilla. Pulsa 「{button}」 y elige 「{name}」.',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Todavía no tenemos 「{name}」. Pásate por Investigación, pulsa 「Investigar una vez」 y vuelve cuando salga.',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ya está en marcha 「{name}」. En cuanto acabe el tiempo y entre en el almacén, te contará.',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ya quedó 「{name}」 preparado. En cuanto haya material, arranca y entra solo al almacén.',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'A {slot} le falta 「{item}」. Pulsa 「Ver origen」 para buscarlo; con todo listo arranca 「{name}」.',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'A {slot} le falta 「{item}」. Pulsa 「Ver origen」 para buscarlo; en cuanto llegue, arranca el lote.',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Toca subir {place} al nivel {target}. Márcalo en 「Gestionar lotes」 y dale a 「Mejorar」 y 「Confirmar」.',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '¡Ya puedes mejorar {place}! Entra en 「Gestionar lotes」, dale a 「Todo」, 「Mejorar」 y 「Confirmar」.',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bueno, primero necesitamos dónde producir. Pulsa 「{purchase}」, revisa el coste y dale a 「Confirmar compra」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Conviene añadir otra instalación. Pulsa 「{purchase}」 y, si el precio cuadra, 「Confirmar compra」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Añadamos {what}. Pulsa 「{purchase}」 y, si el precio está bien, 「Confirmar compra」.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltan algunas monedas para comprar. Pásate por Almacén a pulsar 「Vender」 y luego vuelve a 「{purchase}」.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Todavía no llega para mejorar. Vende algo en Almacén con 「Vender」 y regresa a 「Gestionar lotes」.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Poner 「{name}」 en {slot} queda muy ordenado. Pulsa 「{button}」 y selecciónalo.',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Por cierto, aún falta desbloquear 「{name}」. Pulsa 「Investigar una vez」 en Investigación y vuelve luego.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 ya está en marcha. Cuenta al entrar en el almacén, así que basta esperar a que acabe.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ya está listo. Con el material completo arrancará y se guardará solo, sin preocupaciones.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'En {slot} aún falta 「{item}」. Pulsa 「Ver origen」 para reponerlo y arrancará 「{name}」.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'En {slot} aún falta 「{item}」. Pulsa 「Ver origen」 para conseguirlo y el lote arrancará solo.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Necesitamos {place} de nivel {target}. Selecciónalo en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ya se puede mejorar {place}. En 「Gestionar lotes」, pulsa 「Todo」, 「Mejorar」 y 「Confirmar」 de una vez.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Con otro campo podremos plantar más brotes. Pulsa 「{purchase}」, mira el coste y dale a 「Confirmar compra」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Todavía faltan unas monedas para el campo. Vende algo en Almacén con 「Vender」 y vuelve a 「{purchase}」.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Aún faltan monedas para mejorar. Pásate por Almacén con 「Vender」 y luego vuelve a 「Gestionar lotes」.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Mira, la tierra de {slot} está libre. Pulsa 「{button}」 y sembremos 「{name}」.',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Aún no tenemos semillas de 「{name}」. Pásate por Investigación y pulsa 「Investigar una vez」, ¡a ver si salen!',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 va creciendo poco a poco. Cuando acabe el contador, entrará solo al almacén.',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ya quedó elegido 「{name}」. En cuanto esté todo, arrancará solo y se recogerá al madurar.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Hace falta un campo de nivel {target}. Márcalo en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Hay campos listos para mejorar y dar más cosecha. Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Añadamos un campo, anda. Pulsa 「{purchase}」, fíjate bien en el gasto y dale a 「Confirmar compra」.',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Si no llega, no te apures: vende algo en Almacén con 「Vender」 y vuelve a 「{purchase}」.',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Sin monedas no se mejora. Vende algo en Almacén con 「Vender」 y vuelve luego a 「Gestionar lotes」.',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¡Qué desperdicio ver {slot} vacío! Pulsa 「{button}」 y planta 「{name}」 cuanto antes.',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'No tenemos semillas de 「{name}」 todavía. Dale a 「Investigar una vez」 en Investigación y ya lo sembramos.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Deja crecer 「{name}」 tranquilo, no lo toques. Cuando acabe el tiempo entra solo al almacén.',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ya está puesto. Con el material arranca solo y la cosecha va al almacén, qué cómodo.',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Toca subir un campo al nivel {target}. Elige uno en 「Gestionar lotes」 y dale a 「Mejorar」 y 「Confirmar」.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '¡Ya puedes mejorar los campos y sacar más grano! Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '¡Vamos a añadir una granja! Pulsa 「{purchase}」 y 「Confirmar compra」, ¡y a elegir animalitos!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '¡Monta otra granja para tener más peques! Pulsa 「{purchase}」 y luego 「Confirmar compra」.',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: '¡Uy, nos faltan unas monedas! Corre a Almacén a pulsar 「Vender」 y vuelve a 「{purchase}」.',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: '¡Uy, nos falta un poco para mejorar! Pásate por Almacén con 「Vender」 y vuelve a 「Gestionar lotes」.',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¡Anda, {slot} está vacío! Pulsa 「{button}」 y trae ya a 「{name}」.',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¿Quieres criar 「{name}」? ¡Pásate por Investigación y dale a 「Investigar una vez」, a ver si nos toca!',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '¡Jeje, mira cómo come 「{name}」! En cuanto acabe el contador, irá todo solo al almacén.',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '¡Ya quedó 「{name}」 listo! Con el material arranca solo y lo producido entra al almacén.',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '¡Necesitamos una granja de nivel {target}! Márcala en 「Gestionar lotes」 y dale a 「Mejorar」 y 「Confirmar」.',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '¡Ya puedes mejorar las granjas! Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」, ¡todas a la vez!',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Primero levantemos una granja para que estén a gusto. Pulsa 「{purchase}」 y, si cuadra, 「Confirmar compra」.',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Con otra granja estarán más anchos, hombre. Pulsa 「{purchase}」 y, si lo ves bien, 「Confirmar compra」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltan unas monedas, tranquilo. Vende algo en Almacén con 「Vender」 y luego vuelve a 「{purchase}」.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Falta un poco para mejorar, sin agobios. Dale a 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ya que {slot} está libre, 「{name}」 vendría genial. Pulsa 「{button}」 y elígelo, venga.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Todavía no tenemos 「{name}」. Pulsa 「Investigar una vez」 en Investigación y ya lo criamos cuando salga.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ahí va creciendo 「{name}」, poco a poco. En cuanto acabe el contador entrará solo al almacén.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ya quedó 「{name}」 puesto. Arranca solo con el material y va al almacén, qué tranquilidad.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Nos hace falta una granja de nivel {target}. Elígela en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ya se pueden mejorar las granjas. Cuando puedas, pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '¡Eh, compra un estanque y déjame los peces a mí! Pulsa 「{purchase}」 y luego 「Confirmar compra」.',
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '¡Dame otro estanque y verás qué bien lo llevo! Pulsa 「{purchase}」 y 「Confirmar compra」.',
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: '¿Faltan monedas? ¡Pues a vender! Dale a 「Vender」 en Almacén y vuelve corriendo a 「{purchase}」.',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: '¿No llega para mejorar? ¡A vender género! Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¡En {slot} metemos 「{name}」! Pulsa 「{button}」, elígelo y ¡al agua!',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Todavía no tenemos 「{name}」. ¡Dale a 「Investigar una vez」 en Investigación y en cuanto salga me encargo yo!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '¡「{name}」 está creciendo bajo mi vigilancia! Al acabar el contador entra directo al almacén.',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '¡「{name}」 ya está en fila! Con el material arranca al momento y entra solo al almacén.',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '¡A por un estanque de nivel {target}! Márcalo en 「Gestionar lotes」 y dale a 「Mejorar」 y 「Confirmar」.',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '¡Ja, ya podemos mejorar los estanques! Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」, ¡del tirón!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Sin estanque, a ver dónde metemos los peces. Pulsa 「{purchase}」 y, si el precio te convence, 「Confirmar compra」.',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'En uno solo van como sardinas en lata. Pulsa 「{purchase}」 y, si cuadra, 「Confirmar compra」.',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: '¡Oye, tu cartera tiene menos fondo que el estanque! Dale a 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'De momento la cartera no da para mejorar. Pulsa 「Vender」 en Almacén y regresa a 「Gestionar lotes」.',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'En {slot} se oye hasta el eco, hombre. Pulsa 「{button}」 y suelta ahí 「{name}」.',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Aún no tenemos 「{name}」, y ni con caña pica solo. Prueba 「Investigar una vez」 en Investigación.',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 va creciendo; aunque le metamos prisa no nada más rápido. Luego entra solo al almacén.',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ya está listo. Con el material arranca y se guarda solo, sin que echemos la red.',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Toca un estanque de nivel {target}. Entra en 「Gestionar lotes」, elígelo y pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '¡Qué bien, ya se pueden mejorar los estanques! Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '…Mmm, primero necesitamos comprar una mina. Pulsa 「{purchase}」 y luego 「Confirmar compra」.',
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '…Abramos otra mina, mejor. Pulsa 「{purchase}」 y después 「Confirmar compra」.',
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Aún nos faltan monedas… Pásate por Almacén a pulsar 「Vender」 y vuelve a 「{purchase}」.',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'No llegan las monedas para mejorar… Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} sigue vacío… Pulsa 「{button}」 y elige 「{name}」.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Todavía no hemos desbloqueado 「{name}」… Prueba 「Investigar una vez」 en Investigación.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ya están extrayendo 「{name}」; cuando acabe el contador entrará solo al almacén.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ya ha quedado asignado. Cuando esté todo listo, arrancará y se guardará solo.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Necesitamos una mina de nivel {target}… Elígela en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ya se pueden mejorar las minas… Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Sin mina no hay forma de bajar a picar. Pulsa 「{purchase}」, comprueba el coste y dale a 「Confirmar compra」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Abramos otra mina con cabeza. Pulsa 「{purchase}」, revisa bien el precio y dale a 「Confirmar compra」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltan monedas, no forcemos. Vende algo en Almacén con 「Vender」 y vuelve luego a 「{purchase}」.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Todavía falta un poco para mejorar, sin prisas. Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Pongamos la extracción en {slot}. Pulsa 「{button}」 y selecciona 「{name}」.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Aún no podemos sacar 「{name}」. Dale a 「Investigar una vez」 en Investigación y vuelve cuando salga.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 sale a buen ritmo, déjalo seguir. Al acabar el contador va directo al almacén.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ya quedó fijado. Con el material listo arranca y se almacena solo, puedes estar tranquilo.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Hace falta una mina de nivel {target}. En 「Gestionar lotes」, elígela, pulsa 「Mejorar」, mira el precio y 「Confirmar」.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ya puedes mejorar las minas y sacar más. Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」, revisa y 「Confirmar」.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '¡Nos falta un puesto! Pulsa 「{purchase}」 y 「Confirmar compra」, ¡y a dar caña!',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: '¡Faltan monedas! Corre a Almacén a darle a 「Vender」 y vuelve a 「{purchase}」.',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: '¡Falta dinero para mejorar! Pásate por Almacén con 「Vender」 y vuelve a 「Gestionar lotes」.',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¡「{name}」 encaja perfecto en {slot}! Pulsa 「{button}」 y elígelo, ¡venga!',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¡Todavía falta 「{name}」! Venga, a Investigación y dale a 「Investigar una vez」.',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 ya está en marcha; en cuanto acabe el contador entra directo al almacén.',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '¡Hecho, 「{name}」 asignado! En cuanto llegue el material arranca y se guarda solo.',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '¡{slot} se ha quedado sin 「{item}」 para 「{name}」! Dale a 「Ver origen」 y repónlo ya.',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '¡{slot} está parado porque falta 「{item}」! Pulsa 「Ver origen」 para reponerlo ya.',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¡{slot} está mano sobre mano! Pulsa 「Elegir receta」 y ponlo a producir.',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '¡Toca subir {place} al nivel {target}! Márcalo en 「Gestionar lotes」 y dale a 「Mejorar」 y 「Confirmar」.',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '¡Ya puedes mejorar {place}! Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」, ¡del tirón!',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Para llevar otro lote a la vez hace falta un puesto nuevo. Pulsa 「{purchase}」 y, si te cuadra, 「Confirmar compra」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Aún faltan monedas, sin prisas. Pásate por Almacén con 「Vender」 y vuelve luego a 「{purchase}」.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Todavía falta un poco para mejorar, sin agobios. Vende algo en Almacén con 「Vender」 y vuelve a 「Gestionar lotes」.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Empecemos haciendo 「{name}」 en {slot}. Pulsa 「{button}」, búscalo en la lista y listo.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Aún no sabemos la receta de 「{name}」. Pulsa 「Investigar una vez」 en Investigación y luego la preparamos.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ya se está preparando 「{name}」; lleva su rato, pero al acabar el contador entrará solo al almacén.',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ya dejaste elegido 「{name}」. En cuanto llegue el material arrancará solo y se guardará al terminar.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'A {slot} aún le falta 「{item}」. Pulsa 「Ver origen」 para ver de dónde sale y arrancará 「{name}」.',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'A {slot} le falta 「{item}」. Pulsa 「Ver origen」 para localizarlo; en cuanto llegue, arranca el lote.',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¿Qué te apetece preparar en {slot}? Pulsa 「Elegir receta」 y luego vamos viendo el material.',
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'La tarea pide {place} de nivel {target}. Márcalo en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ya puedes mejorar {place} para sacar más por lote. Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Añadamos otro puesto de fabricación. Pulsa 「{purchase}」, mira bien la cifra y dale a 「Confirmar compra」.',
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Todavía no alcanzan las monedas. Vende algo en Almacén con 「Vender」 y vuelve a 「{purchase}」.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'No llegan las monedas para mejorar. Pásate por Almacén con 「Vender」 y vuelve a 「Gestionar lotes」.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Acabo de dejar {slot} impecable, ideal para 「{name}」. Pulsa 「{button}」 y elígelo.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Aún no tenemos la receta de 「{name}」. Pásate por Investigación y pulsa 「Investigar una vez」.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 está en proceso, ni lo manches. Al acabar el contador irá directo al almacén.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ya quedó fijado. En cuanto llegue el material arrancará y se guardará solo.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'En {slot} nos falta 「{item}」. Pulsa 「Ver origen」 para reponerlo y poder arrancar.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'La mesa de {slot} está libre. Pulsa 「Elegir receta」 y decide qué fabricamos.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Toca subir {place} al nivel {target}. En 「Gestionar lotes」, elígelo, pulsa 「Mejorar」, revisa y 「Confirmar」.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ya puedes mejorar {place}. Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」, mira el precio y 「Confirmar」.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Si quieres llevar otro lote, toca añadir puesto. Pulsa 「{purchase}」, mira el coste y 「Confirmar compra」.',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Si no llega la bolsa, vende primero. Dale a 「Vender」 en Almacén y luego vuelve a 「{purchase}」.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Sin monedas no se mejora, hombre. Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¿「{name}」? Buen oficio, yo te enseño. En {slot}, pulsa 「{button}」 y búscalo en la lista.',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Todavía no tenemos la receta de 「{name}」. Pulsa 「Investigar una vez」 en Investigación y luego la hacemos.',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'A 「{name}」 le falta su punto, ten paciencia. Al acabar el contador irá directo al almacén.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ya está elegido; con esta receta no falla. En cuanto haya material arranca y se guarda solo.',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'A {slot} le falta 「{item}」 todavía. Pulsa 「Ver origen」 para conseguirlo y arrancamos ya.',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¿Qué oficio te apetece aprender? {slot} está libre; pulsa 「Elegir receta」 y elegimos.',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Toca un {place} de nivel {target}. Márcalo en 「Gestionar lotes」 y dale a 「Mejorar」 y 「Confirmar」.',
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '¡Ja, ya se puede mejorar {place}! Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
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
      here: 'En 「Investigación」, pulsa varias veces 「Investigar una vez」. Posibilidad de desbloquear {what}.',
      // 用途：机器人·在其他页时的研究操作分句｜上限：单句建议全角 33 以内（管理员气泡）
      away: 'Ve a Investigación y pulsa varias veces 「Investigar una vez」. Posibilidad de desbloquear {what}.',
      // 用途：机器人·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      points: 'Faltan puntos básicos de investigación. Entrega pedidos primero.',
    },
    female: {
      // 用途：女管理员·在研究页时的研究操作分句｜上限：单句建议全角 26 以内（管理员气泡）
      here: 'Dale aquí varias veces a 「Investigar una vez」, que igual desbloqueas {what}.',
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Dale varias veces a 「Investigar una vez」, que igual desbloqueas {what}.',
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Pásate por Investigación e investiga varias veces; puede que desbloquees {what}.',
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Aún faltan puntos básicos de investigación; entrega antes algún pedido.',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: 'Pulsa varias veces 「Investigar una vez」; puede que desbloquees {what}.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Pulsa varias veces 「Investigar una vez」; con suerte desbloqueas {what}.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Pásate por Investigación e investiga varias veces; con suerte desbloqueas {what}.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Faltan puntos básicos de investigación; entrega primero algún pedido.',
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
      firstChallenge: "Acepta un 「Desafío」. Con el pedido listo, pulsa 「Entregar」.",
      // 用途：机器人·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Expedición bloqueada. Materias primas e intermedios producidos: {count} de 10 tipos.",
      // 用途：机器人·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Pulsa 「Carga automática」, elige ruta y pulsa 「Partir」. Al volver, 「Cobrar recompensas」.",
      // 用途：机器人·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Comercio bloqueado. Consulta 「Requisitos de comercio」 en 「Comprar」.",
      // 用途：机器人·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "En 「Comprar」 pulsa 「Confirmar compra」 o en 「Vender」 pulsa 「Confirmar venta」.",
      // 用途：机器人·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Precios bloqueados. Valor de producción necesario en esta ronda: {value}.",
      // 用途：机器人·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "En 「Precios」 vende un artículo de la pestaña 「Suben」.",
      // 用途：机器人·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Elige un personaje en 「Personal」. Pulsa 「Dar regalo」 y después 「Confirmar regalo」.",
      // 用途：机器人·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Regalo disponible. Abre la ficha en 「Personal」 y pulsa 「Recoger」.",
      // 用途：机器人·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Los regalos de vuelta llegan al día siguiente. Haz uno primero.",
      // 用途：机器人·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Menos de 100 cápsulas espaciotemporales. Fuentes: regalos de vuelta, cajas de globos y tareas.",
      // 用途：机器人·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Durante la producción pulsa 「Acelerar」 abajo. Elige la cantidad y pulsa 「Acelerar」.",
      // 用途：机器人·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Aparecen cajas de globos al azar en el Mapa. Toca para recogerlas.",
      // 用途：机器人·「解锁乡村面包」任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Desbloquea la receta de 「Bolsa de pan rústico」. Pulsa 「Investigar una vez」 en 「Investigación」.',
      // 用途：机器人·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Elige un pedido y pulsa 「Aceptar」. Cuando tengas existencias, pulsa 「Entregar」.',
      // 用途：机器人·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'La cuenta atrás aún no ha empezado. Fabrica un lote y deja que llegue al almacén.',
      // 用途：机器人·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Próximo pedido en unos {minutes} min.',
      // 用途：机器人·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Próximo pedido en unos {minutes} min. {next}',
      // 用途：机器人·等待下一单，先说前往页面再接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Próximo pedido en unos {minutes} min. Ve a 「{place}」. {next}',
      // 用途：机器人·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Hay un pedido listo. Ábrelo y pulsa 「Entregar」.',
      // 用途：机器人·已接订单尚缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Faltan {left} u. de 「{item}」. Reúnelas y pulsa 「Entregar」.',
      // 用途：机器人·面包配方暂不能解锁｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadLack: 'Aún no se puede desbloquear 「{name}」.',
      // 用途：机器人·面包配方研究所需普通研发点不足时追加的分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLackPoints: 'Faltan puntos básicos de investigación. Entrega pedidos primero.',
      // 用途：机器人·首次出售任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'En Almacén, pulsa 「Vender」, elige una cantidad y pulsa 「Confirmar venta」. También puedes pulsar 「Entregar」 en Pedidos si ya tienes existencias.',
      // 用途：机器人·解锁甘蔗任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Desbloquea 「Caña de azúcar」. Pulsa 「Investigar una vez」 en 「Investigación」.',
      // 用途：机器人·首次换种任务（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Por ahora solo puedes cultivar trigo. Desbloquea 「Caña de azúcar」 con 「Investigar una vez」 en Investigación y elígela en Campos con 「Cambiar cultivo」.',
      // 用途：机器人·设置留存数量任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Abre los detalles de un artículo, elige 「Stock mínimo」, indica una cantidad mayor que 0 y pulsa 「Guardar」.',
      // 用途：机器人·解锁3种商品配方任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Desbloquea tres recetas de productos. Pulsa 「Investigar una vez」 en 「Investigación」. Cada receta de producto nueva cuenta.',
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
      newFarmGate: 'Sigue produciendo hasta alcanzar el valor requerido. En 「Vender finca」, revisa los ingresos y qué se reinicia. Pulsa 「Confirmar venta」.',
      // 用途：机器人·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Ya puedes vender. En 「Vender finca」, revisa los ingresos y qué se reinicia. Pulsa 「Confirmar venta」.',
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
      orderPlan: "En la ficha del pedido aceptado dale a 「Plan de pedido」 y 「Confirmar」, y las líneas se pondrán a ello.",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "En cuanto salga un 「Desafío」 en Pedidos, acéptalo; cuando reúnas todo, dale a 「Entregar」.",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Las expediciones piden producir 10 tipos de materias o intermedios; ya llevas {count}.",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "En 「Expedición」 dale a 「Carga automática」, elige ruta y 「Partir」; al volver, 「Cobrar recompensas」.",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "El Mercader aún no abre comercio; mira en 「Comprar」 los dos 「Requisitos de comercio」.",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Te vale tanto elegir algo en 「Comprar」 y 「Confirmar compra」 como darle a 「Confirmar venta」 en 「Vender」.",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "「Precios」 abre en el Almacén al llegar a {value} producido en esta ronda; sigue así.",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Abre 「Precios」 en el Almacén, entra en 「Suben」 y vende algo de lo que tengas.",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Entra en 「Personal」, elige a alguien, pulsa 「Dar regalo」 y luego 「Confirmar regalo」.",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "¡Tienes un regalo de vuelta! Abre su ficha en 「Personal」 y dale a 「Recoger」.",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Si haces un regalo hoy, mañana te devuelven el detalle. ¡Anímate a regalar algo!",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Aún no llegas a 100 cápsulas espaciotemporales; salen en regalos de vuelta, globos y tareas.",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Con una línea en marcha, pulsa 「Acelerar」 abajo, elige cuántas usar y vuelve a pulsar 「Acelerar」.",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "De vez en cuando flotan cajas en globo por el Mapa; en cuanto veas una, tócala.",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Ahora solo aprendemos la receta; el pan va después. Pulsa 「Investigar una vez」 en 「Investigación」 para 「Bolsa de pan rústico」.',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Elige un pedido y dale a 「Aceptar」; en cuanto tengas las existencias, pulsa 「Entregar」.',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Primero fabrica un lote y espera a que entre en el almacén antes de mirar pedidos.',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Aún faltan {minutes} min para el próximo pedido; aprovecha para ir haciendo otra cosa.',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Faltan {minutes} min para el próximo pedido. {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Faltan {minutes} min para el próximo pedido; pásate antes por 「{place}」. {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: '¡Ya está todo reunido! Abre ese pedido y dale a 「Entregar」.',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Ya lo tienes aceptado; solo faltan {left} u. de {item} para poder darle a 「Entregar」.',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Aún nos falta un poco para desbloquear 「{name}」.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Ve a Almacén y dale a 「Vender」 y 「Confirmar venta」, o entrega un pedido con 「Entregar」.',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Desbloqueemos primero la caña de azúcar: ve a 「Investigación」 y pulsa 「Investigar una vez」.',
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Ahora solo tenemos trigo. Saca 「Caña de azúcar」 con 「Investigar una vez」 en Investigación y ponla en Campos con 「Cambiar cultivo」.',
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Abre un artículo, pulsa 「Stock mínimo」, pon un número mayor que 0 y dale a 「Guardar」 para apartar género.',
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Toca reunir tres recetas de productos. Pulsa 「Investigar una vez」 en 「Investigación」; cada receta nueva suma.',
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Aún nos falta desbloquear otra receta de producto.',
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Toca llenar el Catálogo hasta veinte. Pulsa 「Investigar una vez」 en Investigación y cada novedad queda anotada.',
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Todavía no hay variedades desbloqueadas de {branch}.',
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Todavía no tenemos ninguna receta de procesado de {branch}.',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Todavía no tenemos recetas de productos mixtos.',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Sin {what} todavía no podemos usar 「{purchase}」.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Aún falta valor producido; sigue así. Al llegar, revisa beneficios y reinicios en 「Vender finca」 y pulsa 「Confirmar venta」.',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: '¡Ya llegas al valor para traspasar! Revisa bien qué cambia en 「Vender finca」 y pulsa 「Confirmar venta」.',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Antes de traspasar hay que terminar las tareas iniciales de 「Tareas」. ¡Vamos cerrándolas!',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: '¡Elige en 「Mejoras」 alguna que no esté al máximo y dale a 「Confirmar」 cuando tengas puntos avanzados de investigación!',
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Toca mejorar 「Tiempo de gestión」. Búscala en 「Mejoras」 y, con puntos avanzados de investigación, pulsa 「Confirmar」.',
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Los puntos avanzados de investigación se sacan en 「Vender finca」. En cuanto tengas, elige una en 「Mejoras」 y pulsa 「Confirmar」.',
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Consigue puntos avanzados de investigación en 「Vender finca」; luego entra en 「Mejoras」, elige 「Tiempo de gestión」 y 「Confirmar」.',
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "En la ficha del pedido aceptado pulsa 「Plan de pedido」 y 「Confirmar」 para dedicarle líneas.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Cuando aparezca un 「Desafío」, acéptalo; al reunir todo, pulsa 「Entregar」.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Para expediciones hacen falta 10 tipos de materias o intermedios; llevas {count}.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "En 「Expedición」, pulsa 「Carga automática」, elige ruta y 「Partir」; al volver, 「Cobrar recompensas」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "El comercio aún está cerrado; consulta los dos 「Requisitos de comercio」 en 「Comprar」.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Cierra un trato con el Mercader: vale tanto 「Confirmar compra」 como 「Confirmar venta」.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "「Precios」 abre en Almacén al producir {value} en esta ronda; sigamos avanzando.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Abre 「Precios」 en Almacén, consulta 「Suben」 y vende una vez algo que tengas.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Entra en 「Personal」, elige a alguien, pulsa 「Dar regalo」 y confirma con 「Confirmar regalo」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Ya ha llegado un regalo de vuelta. Abre su ficha en 「Personal」 y pulsa 「Recoger」.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Haz un regalo hoy y mañana tendrás un detalle de vuelta listo para recoger.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Aún faltan para llegar a 100 cápsulas; se juntan con regalos de vuelta y cajas en globo.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Con producción en marcha, pulsa 「Acelerar」 abajo, elige cantidad y vuelve a pulsar 「Acelerar」.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "A veces pasan cajas en globo por el Mapa; si ves una, tócala para recogerla.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'De momento solo sacamos la receta de 「Bolsa de pan rústico」; hornear va después. Pulsa 「Investigar una vez」 en 「Investigación」.',
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Pulsa 「Aceptar」 en un pedido, revisa bien la cantidad y, en cuanto la tengas, dale a 「Entregar」.',
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Bueno, primero hay que fabricar y almacenar un lote; después ya miramos pedidos.',
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Aún faltan {minutes} min para el próximo pedido; cuando llegue lo aceptamos.',
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Faltan {minutes} min para el próximo pedido. {next}',
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Faltan {minutes} min para el próximo pedido; vayamos antes a 「{place}」. {next}',
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Ya tienes un pedido completo; pulsa 「Entregar」 y listo.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Al pedido aceptado le faltan {left} u. de {item}; en cuanto las reúnas, pulsa 「Entregar」.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Por ahora aún no podemos desbloquear 「{name}」.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Pulsa 「Confirmar venta」 en Almacén o 「Entregar」 en Pedidos; con vender una unidad basta.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Ahora toca desbloquear 「Caña de azúcar」; ve a 「Investigación」 y pulsa 「Investigar una vez」.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Aparte del trigo no tenemos nada aún. Desbloquea 「Caña de azúcar」 con 「Investigar una vez」 en Investigación y vuelve a 「Cambiar cultivo」.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'El stock mínimo tiene que quedar por encima de 0. Abre un artículo, pulsa 「Stock mínimo」, pon una cifra y 「Guardar」.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Hay que reunir tres recetas de productos. Pulsa 「Investigar una vez」 en 「Investigación」; solo suman las nuevas.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Nos queda todavía desbloquear otra receta de producto.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'El Catálogo suma artículos desbloqueados y toca llegar a veinte. Pulsa 「Investigar una vez」 en Investigación.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'De momento no hay variedades desbloqueadas de {branch}.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Todavía faltan recetas de procesado de {branch}.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Aún no contamos con recetas de productos mixtos.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Sin {what} todavía no es posible usar 「{purchase}」.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Aún falta producción para vender. Cuando llegues, revisa oferta y reinicios en 「Vender finca」 y pulsa 「Confirmar venta」.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: '¡Ya alcanza el valor para vender! Revisa beneficios y reinicios en 「Vender finca」 y pulsa 「Confirmar venta」.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Hasta cerrar las tareas iniciales no se puede vender. Completemos primero 「Tareas」.',
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Escoge en 「Mejoras」 alguna que no esté al máximo y pulsa 「Confirmar」 cuando tengas puntos avanzados de investigación.',
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Esta vez toca 「Tiempo de gestión」. Selecciónala en 「Mejoras」 y, con puntos avanzados de investigación, pulsa 「Confirmar」.',
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Los puntos avanzados de investigación salen de 「Vender finca」. Cuando tengas, elige una en 「Mejoras」 y pulsa 「Confirmar」.',
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Se sacan puntos avanzados de investigación en 「Vender finca」; después elige 「Tiempo de gestión」 en 「Mejoras」 y 「Confirmar」.',
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: '¿A que te pica la curiosidad por el pan? ¡Pulsa 「Investigar una vez」 y aprenderás 「Bolsa de pan rústico」!',
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: '¡Ahora toca la caña de azúcar! Dale a 「Investigar una vez」 y la desbloqueamos ya mismo.',
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: '¡Cuantas más recetas, más divertido! Dale a 「Investigar una vez」 hasta sumar tres recetas nuevas.',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: '¡Qué intriga ver qué cambia! Escoge una en 「Mejoras」 y, si tienes puntos avanzados de investigación, dale a 「Confirmar」.',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: '¿Podemos alargar el tiempo sin conexión? Entra en 「Mejoras」, dale a 「Tiempo de gestión」 y, si tienes puntos, 「Confirmar」.',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: '¡Uy! ¿Y por qué no podemos sacar 「{name}」 todavía?',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: '¡Venga, a por otra receta de producto!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '¡Anda, las variedades de {branch} están escondidas en Investigación!',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: '¡Qué intriga cómo será el procesado de {branch}!',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: '¿Qué saldrá si mezclamos varios sectores?',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '¡Sin {what} no podemos darle a 「{purchase}」 todavía!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '¡Los puntos avanzados de investigación salen de 「Vender finca」! Cuando tengas, vuelve a 「Mejoras」 y 「Confirmar」.',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: '¿Más tiempo sin conexión? Saca puntos avanzados de investigación en 「Vender finca」 y luego dale a 「Tiempo de gestión」 y 「Confirmar」.',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: '¡Anda, ya lo desbloqueamos! Corre a 「{place}」 a ponerlo en marcha, ¡qué ganas de verlo!',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: '¡Variedad desbloqueada! Vuelve a 「{place}」, dale a 「{purchase}」 y ¡en marcha!',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Mmm, de momento basta con la receta; ya hornearemos luego. Pulsa 「Investigar una vez」 para 「Bolsa de pan rústico」.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Bien, esta vez buscamos 「Caña de azúcar」. Con pulsar 「Investigar una vez」 la desbloqueas.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Fíjate en que solo cuentan las recetas de productos nuevas, hasta tres. Pulsa 「Investigar una vez」.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Ojo, esto va con puntos avanzados de investigación. Escoge una en 「Mejoras」 y, si tienes, pulsa 「Confirmar」.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Para alargar la gestión toca elegir 「Tiempo de gestión」 en 「Mejoras」. Si alcanzan los puntos, pulsa 「Confirmar」.',
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: '¿Mmm? Pues aún no se puede desbloquear 「{name}」.',
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Todavía no llegamos a las tres recetas de productos.',
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Mmm, las variedades de {branch} salen investigando.',
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'La verdad, aún nos falta receta de procesado de {branch}.',
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'De momento no tenemos recetas de productos mixtos.',
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sin {what}, lo de 「{purchase}」 todavía no cuadra.',
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: 'Los puntos avanzados de investigación solo salen de 「Vender finca」. Cuando tengas, vuelve a 「Mejoras」 y 「Confirmar」.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Hay que sacar puntos avanzados de investigación en 「Vender finca」; luego en 「Mejoras」 eliges 「Tiempo de gestión」 y 「Confirmar」.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Ah, mira, esto ya está desbloqueado. Vuelve a 「{place}」 a ponerlo en producción.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Ya salió la variedad. Vuelve a 「{place}」 y pulsa 「{purchase}」.',
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Para vender conmigo, elige cantidad y dale a 「Confirmar venta」. O entrega un pedido con 「Entregar」, también vale.',
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Abre un artículo, dale a 「Stock mínimo」, pon más de 0 y pulsa 「Guardar」; tú mandas cuánto se aparta.',
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: '¿Falta efectivo? ¡A mover existencias! Dale a 「Vender」 y, en cuanto te llegue, vuelve a 「{place}」 y pulsa 「{button}」.',
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: '¡Clic! Cuentas revisadas: ya te llega. Vuelve a 「{place}」 y dale a 「{button}」.',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Esto… en Almacén pulsa 「Vender」, elige cantidad y 「Confirmar venta」. También vale 「Entregar」 si tienes un pedido listo.',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Abre un artículo, pulsa 「Stock mínimo」, pon un número mayor que 0 y 「Guardar」 para apartar material.',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Esto… parece que faltan algunas monedas. Elige algo con 「Vender」 y vuelve a 「{place}」 para 「{button}」.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Acabo de contarlo y ya te llegan las monedas. Puedes volver a 「{place}」 y pulsar 「{button}」.',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Hace falta reunir veinte artículos en el Catálogo. Pulsa 「Investigar una vez」 en Investigación; todo queda anotado.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Aún falta un poco de producción, sin prisas. Al llegar, revisa oferta y reinicios en 「Vender finca」 y pulsa 「Confirmar venta」.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Ya puedes hacer el traspaso. Revisa con calma los ingresos y reinicios, y pulsa 「Vender finca」 y 「Confirmar venta」.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Antes del traspaso conviene acabar las tareas iniciales. Vuelve a 「Tareas」 y ve cerrándolas sin agobios.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'A ver, ¿cuántos nos faltan en el Catálogo? Dale a 「Investigar una vez」 en Investigación hasta llegar a veinte.',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: '¡Eh, que aún falta un pelín de producción! En cuanto llegues, revisa la oferta en 「Vender finca」 y 「Confirmar venta」.',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: '¿Y qué planes tienes para la siguiente? Mira la oferta y qué cambia, y cuando quieras dale a 「Vender finca」 y 「Confirmar venta」.',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: '¡Uy, qué prisa por vender! Primero liquida las tareas iniciales en 「Tareas」 y luego lo hablamos.',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: '¡Oye, deja de mirarme y mira el pedido! Si te interesa, dale a 「Aceptar」 y, cuando esté, 「Entregar」.',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: '¡Por mucho que mires el mostrador no va a salir nada! Fabrica un lote, guárdalo y luego vuelves.',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: 'El siguiente tarda {minutes} min… ¿No te cansas de estar de pie? Anda, siéntate un rato.',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: 'Faltan {minutes} min para el siguiente, no te quedes pasmado. {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: 'Faltan {minutes} min para el siguiente; no te quedes ahí y pásate por 「{place}」. {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: '¡Pff, ya te lo guardé! Faltan {left} u. de {item}; y a ver si esta vez cuentas bien.',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: '¡Ya lo conté por ti y no falta ni una! ¿A qué esperas? ¡Dale a 「Entregar」!',
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Revisa las cantidades con calma; si te encaja, pulsa 「Aceptar」 y luego 「Entregar」 cuando lo reúnas.',
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'De momento solo tenemos trigo. Saca 「Caña de azúcar」 con 「Investigar una vez」 en Investigación y ponla en Campos con 「Cambiar cultivo」.',
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Sin otra semilla, ¿qué vamos a cambiar? Saca 「Caña de azúcar」 con 「Investigar una vez」 en Investigación y dale a 「Cambiar cultivo」.',
        },
      },
      livestock: {
        female: {
          // 用途：米绒·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '¡Primero tenemos que desbloquear algún animalito!',
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '¡Aún no tenemos peques que criar, la granja espera un poco!',
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Todavía no hemos desbloqueado ninguna raza.',
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Aún no hay razas que criar; la granja puede esperar, sin prisa.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '¡Desbloquea algún pez y lo demás déjamelo a mí!',
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '¡Todavía no hay peces que criar, el estanque espera!',
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Sin una especie desbloqueada, aquí no pica nada por mucho que esperemos.',
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sin peces, el estanque solo nos serviría para criar agua.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '…Primero necesitamos desbloquear algún mineral.',
          // 用途：诺珥·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '…Todavía no tenemos minerales, así que aún no podemos comprar la mina.',
        },
        male: {
          // 用途：赛穆·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Antes de abrir obra hay que desbloquear algún mineral.',
          // 用途：赛穆·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Aún no tenemos minerales, así que de momento no se puede comprar mina.',
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: '¡Todavía nos faltan recetas de procesado de {branch}!' },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: 'Primero habrá que aprender alguna receta de procesado de {branch}.' },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: 'Para fabricar un producto mixto antes necesitamos su receta.' },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: 'Si quieres hacer un producto mixto, primero toca aprender la receta.' },
      },
    },
  },
  // 任务页引导前缀：{place} 为任务所在页面，{text} 为引导正文。
  destination: {
    // 用途：机器人·任务页引导开头说明操作位置｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Lugar: 「{place}」. {text}',
    // 用途：女管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    female: 'Pásate primero por 「{place}」. {text}',
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: 'Vamos primero a 「{place}」. {text}',
  },
  mixedProduct: {
    // 用途：复合商品任务引导开头标明任务标题（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    context: 'Tarea 「{task}」. {text}',
    // 用途：复合商品尚未排产时提示相应工位和按钮（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    notScheduled: '「{name}」 aún no está en el plan de producción. Pulsa 「{button}」 en el {slot}.',
  },
  // 工位升级任务中本类工位已达标、需升级另一类工位时的提示。
  otherStation: {
    // 用途：机器人·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Este tipo de puesto ya tiene el nivel. Ve al otro y pulsa 「Mejorar」 y 「Confirmar」.',
    tasks: {
      // 用途：露斐（及未专设台词的女管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Este tipo de puestos ya tiene el nivel; vamos al otro y dale a 「Mejorar」 y 「Confirmar」.',
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Estos puestos ya cumplen; falta el otro tipo. Pulsa 「Mejorar」, revisa el coste y 「Confirmar」.',
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '¡Los de Procesado ya van sobrados! Pasa al otro tipo y dale a 「Mejorar」 y 「Confirmar」.',
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Procesado ya tiene el nivel; falta el otro tipo. Pulsa 「Mejorar」, mira el coste y 「Confirmar」.',
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Fabricación ya cumple el nivel; falta el otro tipo. Pulsa 「Mejorar」, comprueba la cifra y 「Confirmar」.',
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Fabricación ya cumple; ahora le toca al otro tipo. Ve allí y dale a 「Mejorar」 y 「Confirmar」.',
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
      quality: '¡Ya tienes puntos básicos de investigación! Dale a 「Investigar una vez」, ¿qué saldrá esta vez?',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: '¡Si no aguantas, dale a 「Investigar todo」!',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '¡Ya puedes subir 「{name}」 en 「Mejoras」! Mira qué hace y, si te convence, dale a 「Confirmar」.',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Mmm, te llegan los puntos básicos de investigación. Pulsa 「Investigar una vez」.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Si quieres gastar todos, pulsa 「Investigar todo」.',
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Ya cumple requisitos 「{name}」 en 「Mejoras」. Revisa efecto y coste y pulsa 「Confirmar」.',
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
    },
    female: {
      // 用途：女管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Aquí queda anotado cada paso que das; de un vistazo ves cuál es la próxima meta.",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Aquí ves la afinidad y el deseo de hoy de cada uno, además de Dar regalo y Cambiar de personaje. Ve conociéndolos con calma.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Aquí tienes la producción, el valor de existencias y los ingresos totales. Así ves de un vistazo dónde conviene echar una mano.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Te he guardado bien anotados la fecha y el valor producido de cada venta de la finca.',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Aquí consultas los materiales, la procedencia y los usos de cada artículo; si falta alguno, ábrelo para ver sus requisitos.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Antes de traspasarla, revisa los puntos avanzados de investigación previstos y cómo empezará tu nueva finca. Decídelo con calma.',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Aquí puedes ajustar el sonido y gestionar tu partida a tu gusto, sin prisas.',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "¡Eh, aquí tienes tu cuadro de honor! Mira cuáles te faltan y ve a por uno.",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: '¡Venga! ¿A quién quieres conocer? Aquí tienes la afinidad, el deseo de hoy y los botones de Dar regalo y Cambiar de personaje.',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Mira: producción, valor de existencias e ingresos totales, todo junto. ¿En qué parte crees que toca apretar un poco más?',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: '¿Con ganas de repasar viejas hazañas? Aquí tienes la fecha y el valor producido de cada finca que vendimos.',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: '¿Dudas antes de fabricar? Aquí salen materiales, procedencia y usos, y en los pendientes puedes ver los requisitos.',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: '¿Ya pensando en la nueva finca? Mira bien los puntos avanzados de investigación previstos y cómo arrancarás, y luego lo decidimos.',
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Por aquí ajustas el sonido, y si necesitas guardar o mover tu partida, también lo haces aquí mismo.',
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
  },
  // 田地、畜牧、鱼塘、矿洞页存在空位时的页面情境提示，{slot} 为空位，{button} 为排产按钮。
  context: {
    field: {
      // 用途：莉芙·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'En {slot} aún no hemos plantado nada. Pulsa 「{button}」 y elige un brote para verlo crecer.',
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '¡{slot} sigue libre y la tierra buena no se deja parada! Pulsa 「{button}」 y siembra algo.',
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '¡Todavía no hay animalitos en {slot}! Pulsa 「{button}」 y elige uno que te guste.',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'En {slot} queda sitio de sobra, hombre. Pulsa 「{button}」 y elige una raza.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '¡{slot} está libre y este también corre de mi cuenta! Pulsa 「{button}」 y elige especie.',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Oye, {slot} está listo pero los peces aún no han fichado. Pulsa 「{button}」 y elige especie.',
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'En {slot} todavía no hemos asignado nada… Pulsa 「{button}」 y elige un mineral.',
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} sigue sin extracción asignada. Pulsa 「{button}」, elige mineral y nos ponemos a ello.',
    },
  },
  // 产线详情横幅的本线提示：详情只指当前这一条产线，句中不写序号。{button} 为排产按钮，{item} 为缺少的物品名。
  lineDetail: {
    robot: {
      // 用途：机器人·产线详情·本线空置待排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: 'Línea actual sin asignar. Pulsa 「{button}」 y elige una variedad.',
      // 用途：机器人·产线详情·本线工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: 'A la línea actual le falta 「{item}」. Pulsa 「Ver origen」 y consíguelo para iniciar el lote.',
      // 用途：机器人·产线详情·本线工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: 'La línea actual está en espera. Pulsa 「Elegir receta」 para asignar la producción.',
    },
    context: {
      field: {
        // 用途：莉芙·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'En este campo aún no hemos plantado nada. Pulsa 「{button}」 y elige un brote para verlo crecer.',
        // 用途：芮可·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: '¡Este campo sigue libre y la tierra buena no se deja parada! Pulsa 「{button}」 y siembra algo.',
      },
      livestock: {
        // 用途：米绒·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: '¡Todavía no hay animalitos en esta granja! Pulsa 「{button}」 y elige uno que te guste.',
        // 用途：塔珀·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'En esta granja queda sitio de sobra, hombre. Pulsa 「{button}」 y elige una raza.',
      },
      fish: {
        // 用途：缇澜·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: '¡Este estanque está libre y también corre de mi cuenta! Pulsa 「{button}」 y elige especie.',
        // 用途：泊恩·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Oye, este estanque está listo pero los peces aún no han fichado. Pulsa 「{button}」 y elige especie.',
      },
      mine: {
        // 用途：诺珥·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'En esta mina todavía no hemos asignado nada… Pulsa 「{button}」 y elige un mineral.',
        // 用途：赛穆·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Esta mina sigue sin extracción asignada. Pulsa 「{button}」, elige mineral y nos ponemos a ello.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '¡Este puesto está parado porque falta 「{item}」! Pulsa 「Ver origen」 para reponerlo ya.',
        // 用途：芮塔·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¡Este puesto está mano sobre mano! Pulsa 「Elegir receta」 y ponlo a producir.',
      },
      male: {
        // 用途：柯斐·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'A este puesto le falta 「{item}」. Pulsa 「Ver origen」 para localizarlo; en cuanto llegue, arranca el lote.',
        // 用途：柯斐·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¿Qué te apetece preparar en este puesto? Pulsa 「Elegir receta」 y luego vamos viendo el material.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'En este puesto nos falta 「{item}」. Pulsa 「Ver origen」 para reponerlo y poder arrancar.',
        // 用途：塞菈·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'La mesa de este puesto está libre. Pulsa 「Elegir receta」 y decide qué fabricamos.',
      },
      male: {
        // 用途：诺铎·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'A este puesto le falta 「{item}」 todavía. Pulsa 「Ver origen」 para conseguirlo y arrancamos ya.',
        // 用途：诺铎·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¿Qué oficio te apetece aprender? Este puesto está libre; pulsa 「Elegir receta」 y elegimos.',
      },
    },
  },
  // 夜班代工机器人在各角色页面的情境提示。
  robotCharacter: {
    // 用途：机器人·尚无田地／养殖场／鱼塘／矿洞时的购置提示，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchase: 'Pulsa 「{purchase}」, revisa el precio y pulsa 「Confirmar compra」.',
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
      pending: 'Hay un pedido nuevo. Revisa la cantidad y la recompensa y pulsa 「Aceptar」 si te interesa.',
      // 用途：机器人·订单中心无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      none: 'No hay pedidos. Los nuevos aparecerán aquí.',
    },
  },
  // 各角色在自己页面的情境提示（help）。none：尚无设施；locked：尚无设施且该类无已解锁品种；empty：有空位；
  // missing：工位缺料（{name} 为材料）；idle：工位闲置。
  character: {
    tasks: {
      // 用途：露斐·下一项任务提示，{name} 为任务名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { next: '¡Ahora toca 「{name}」! Vamos cerrando esta y luego seguimos.' },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: 'Bien, la siguiente es 「{name}」. Echemos un ojo a los detalles antes de empezar.' },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: 'Si piensas en traspasar, mira antes en 「Vender finca」 cuántos puntos avanzados de investigación te darían y planifica con calma.' },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: '¡Eh! ¿Ganas de estrenar ciclo? Mira en 「Vender finca」 los puntos avanzados de investigación y avísame antes de decidir.' },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¡En este corral aún caben más peques! Dale a 「Empezar cría」 para elegir un animal.',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '¡Primero hay que añadir una granja! Pulsa 「Comprar granja」 y 「Confirmar compra」 para traer peques.',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¡Todavía no tenemos animalitos que criar! Pásate por Investigación e intenta varias veces, ¡a ver si salen razas!',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Aquí aún hay sitio para más ganado. Pulsa 「Empezar cría」 y escoge un animal adecuado.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Primero toca construir una granja para que tengan techo. Pulsa 「Comprar granja」 y, si cuadra, 「Confirmar compra」.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'De momento no hay razas que criar. Pásate por Investigación varias veces, que alguna saldrá.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Esta parcela sigue libre. Pulsa 「Sembrar」 para sembrar semillas y verlas crecer poco a poco.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Empecemos por añadir un campo. Pulsa 「Comprar」, mira el coste y dale a 「Confirmar compra」.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¡Un buen campo no se deja vacío! Pulsa 「Sembrar」 y echa buena semilla, que si no, no hay cosecha.',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Sin tierra no hay dónde sembrar, hombre. Pulsa 「Comprar」, revisa el coste y 「Confirmar compra」.',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '…La mina sigue vacía. Pulsa 「Extraer」 y elige un mineral.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '…Primero toca comprar una mina. Pulsa 「Comprar mina」 y después 「Confirmar compra」.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '…Todavía no tenemos ningún mineral. Pásate por Investigación varias veces, a ver si sale alguno.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'La mina ya está lista, solo falta elegir mineral. Pulsa 「Extraer」 y escoge uno de la lista.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Antes de bajar toca preparar una mina. Pulsa 「Comprar mina」, revisa el importe y 「Confirmar compra」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Aún no hay ningún mineral desbloqueado, así que no se puede comprar mina. Investiga varias veces primero.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¡Este estanque déjamelo a mí! Pulsa 「Empezar cría」 para elegir un pez y ¡al agua!',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '¡Para criar peces hay que añadir un estanque! Pulsa 「Comprar estanque」 y 「Confirmar compra」, ¡vamos!',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¡Todavía no tenemos peces! Investiga unas cuantas veces; en cuanto desbloquees uno, ¡corre de mi cuenta!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'El estanque está listo, pero los peces aún no fichan. Pulsa 「Empezar cría」 y escoge una especie de pez.',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Sin agua no hay peces; toca construir un estanque. Pulsa 「Comprar estanque」 y, si te convence, 「Confirmar compra」.',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Sin peces, el estanque solo serviría para criar agua. Investiga varias veces y a ver cuál sale.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '¡Nos falta 「{name}」! Dale a 「Ver origen」 para reponerlo y arrancamos al vuelo.',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¡El puesto está parado! Pulsa 「Elegir receta」 y ponlo a producir, ¡sin dormirse!',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Para este lote nos falta 「{name}」. Pulsa 「Ver origen」 para localizarlo; en cuanto llegue, arranca solo.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Empecemos escogiendo una receta. Pulsa 「Elegir receta」 y ya vamos paso a paso.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Todavía falta 「{name}」. Pulsa 「Ver origen」 para completarlo y enseguida arrancamos.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'El puesto de fabricación está libre. Pulsa 「Elegir receta」 y ten el material bien limpio y listo.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Para esta receta falta 「{name}」, hombre. Pulsa 「Ver origen」 y en cuanto llegue, al tajo.',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¿Qué pieza quieres aprender a hacer? Pulsa 「Elegir receta」 y empezamos por esa.',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Vaya, hoy ha bajado 「{name}」. Si quieres vender igual, pulsa 「Vender」 y echa bien las cuentas.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '¡Ja, hoy sube 「{name}」! Si te apetece hacer caja, pulsa 「Vender」; tú decides cuánto.',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Esto… hoy 「{name}」 está un poco más barato. Si quieres vender, pulsa 「Vender」 para ver el importe.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: 'Acabo de comprobarlo y hoy ha subido 「{name}」. Si quieres aprovechar, pulsa 「Vender」.',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: '¡Anda, ya tienes puntos básicos de investigación! Corre a 「Investigación」 y pulsa 「Investigar una vez」, ¡a ver si cae receta nueva!' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'Mmm, te da para una tirada. Pásate por 「Investigación」 y pulsa 「Investigar una vez」.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "¡Eh, todavía no abrimos trato! Mira abajo en 「Requisitos de comercio」 qué falta y enseguida hacemos negocio.",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "¡La caravana aún no está lista! Echa un ojo a 「Requisitos de expedición」 abajo y en cuanto esté, ¡en marcha!",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "Todavía no abrimos puesto, tú mira con calma. Abajo en 「Requisitos de comercio」 ves qué falta; cuando esté, volvemos.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "La caravana aún se hace esperar, sin prisas. Mira 「Requisitos de expedición」 abajo y saldremos cuando toque.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '¡Ya lo conté por ti y no falta ni una! ¿Qué haces ahí quieto? ¡Dale a 「Entregar」!',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Aquí tienes un pedido nuevo. Mira bien la cantidad, pulsa 「Aceptar」 si te va… ¡y deja de mirarme!',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Ahora no hay pedidos. No te quedes plantado en el mostrador; en cuanto entren, los pongo aquí.',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Este pedido ya está completo. Pulsa 「Entregar」 y dejamos el trato bien cumplido.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Hay un encargo nuevo esperando respuesta. Revisa unidades y recompensa con calma y pulsa 「Aceptar」 si te conviene.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'De momento no hay encargos. Tú tranquilo, en cuanto llegue alguno lo verás aquí.',
      },
    },
  },
};
