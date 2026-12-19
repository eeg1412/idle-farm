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
        buy: 'Primero necesitas un sitio para producir. Pulsa 「{purchase}」 y, si te cuadra el precio, 「Confirmar compra」.',
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '¡Construye otro! Pulsa 「{purchase}」 y, si te cuadra el precio, 「Confirmar compra」.',
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Añade {what}. Pulsa 「{purchase}」 y, si te cuadra el precio, 「Confirmar compra」.',
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Te faltan unas monedas. Ve a Almacén, pulsa 「Vender」 y vuelve a 「{purchase}」 cuando tengas suficiente.',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Te faltan monedas para la mejora. Ve a Almacén, pulsa 「Vender」 y, cuando te llegue, abre 「Gestionar lotes」.',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ponlo en {slot}. Pulsa 「{button}」 y elige 「{name}」.',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Todavía no tienes 「{name}」. Pulsa 「Investigar una vez」 en Investigación y vuelve cuando salga.',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ya está en marcha 「{name}」. Espera al fin del contador para que llegue al almacén y cuente para la tarea.',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '¡Ya has asignado 「{name}」! Cuando haya materiales se hará solo e irá al almacén.',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'A {slot} le falta 「{item}」. Pulsa 「Ver origen」 y consíguelo para empezar 「{name}」.',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'A {slot} le falta 「{item}」. Pulsa 「Ver origen」 y consíguelo para que arranque el lote.',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Necesitas {place} de nivel {target}. Elige uno en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ya puedes mejorar {place} y aumentar su producción. Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Todavía no hay dónde producir. Pulsa 「{purchase}」, comprueba el precio y pulsa 「Confirmar compra」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Añade otra instalación. Pulsa 「{purchase}」, comprueba el precio y pulsa 「Confirmar compra」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Añade {what}. Pulsa 「{purchase}」, comprueba el precio y pulsa 「Confirmar compra」.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltan monedas. Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Faltan monedas para mejorar. Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Asigna 「{name}」 a {slot}. Pulsa 「{button}」 y elígelo.',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Desbloquea 「{name}」: pulsa 「Investigar una vez」 en Investigación y vuelve cuando salga.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 en producción. Contará para la tarea al llegar al almacén, al final del lote.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 asignado. Empezará al reunir los materiales y se guardará solo.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{item}」 en {slot}. Pulsa 「Ver origen」 para conseguirlo y empezar 「{name}」.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'Falta 「{item}」 en {slot}. Pulsa 「Ver origen」 para conseguirlo y empezar el lote.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Necesitas {place} de nivel {target}. En 「Gestionar lotes」, elige uno y pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Puedes mejorar {place}. Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Abre otro campo y podrás sembrar más. Pulsa 「{purchase}」 y, tras ver el precio, 「Confirmar compra」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Aún te faltan monedas para el campo. Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Aún te faltan monedas para la mejora. Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'La tierra de {slot} está vacía. Pulsa 「{button}」 y planta 「{name}」.',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Aún no tienes semillas de 「{name}」. Pulsa 「Investigar una vez」 en Investigación, ¡a lo mejor sale!',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 está creciendo. Cuando acabe el contador, la cosecha entrará sola en el almacén.',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ya has elegido 「{name}」. Con los materiales listos, empezará y se guardará solo al madurar.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Necesitas un campo de nivel {target}. Elígelo en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Algunos campos pueden dar más. Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Añade un campo. Pulsa 「{purchase}」, revisa lo que cuesta y pulsa 「Confirmar compra」. Cuida esas monedas.',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Si no te llega, vende algo. En Almacén, pulsa 「Vender」 y vuelve a 「{purchase}」.',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Si no te llega, espera para mejorar. Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} vacío. Qué pena. Pulsa 「{button}」 y planta 「{name}」.',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'No hay semillas de 「{name}」. Pulsa 「Investigar una vez」 en Investigación y siémbrala cuando salga.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Deja crecer 「{name}」. Cuando acabe el contador, irá al almacén.',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 listo para sembrar. Con los materiales, empieza solo y la cosecha va al almacén.',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Hace falta un campo de nivel {target}. Abre 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ya puedes mejorar los campos. Recogerás más. Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '¡Añade una granja! Pulsa 「{purchase}」 y 「Confirmar compra」. ¡Luego elige un animalito!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '¡Construye otra granja para criar más animalitos! Pulsa 「{purchase}」 y luego 「Confirmar compra」.',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: '¡Uy, faltan monedas! Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: '¡Uy, faltan monedas para mejorar! Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¡{slot} está vacío! Pulsa 「{button}」 y trae a 「{name}」.',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¿Quieres criar 「{name}」? ¡Pulsa 「Investigar una vez」 en Investigación y consíguelo!',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '¡「{name}」 come que da gusto! Al acabar el contador, la producción irá al almacén.',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '¡Ya está asignado 「{name}」! Empieza con los materiales listos y la producción va al almacén.',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '¡Necesitas una granja de nivel {target}! Elígela en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '¡Ya puedes mejorar las granjas! Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Construye una granja para alojar a los animales. Pulsa 「{purchase}」 y luego 「Confirmar compra」.',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Con otra granja tendrás más sitio. Pulsa 「{purchase}」 y, si te parece bien, 「Confirmar compra」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Te faltan unas monedas. Con calma. Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Te faltan unas monedas para mejorar. Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} está vacío. ¿Qué tal 「{name}」? Pulsa 「{button}」 y elígelo.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 no está desbloqueado. Pulsa 「Investigar una vez」 en Investigación y críalo cuando salga.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Estamos criando 「{name}」. Dale tiempo. Al acabar el contador, la producción irá al almacén.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ya has asignado 「{name}」. El lote comienza con los materiales listos y va directo al almacén.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Hace falta una granja de nivel {target}. Elígela en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Las granjas pueden dar más. Cuando puedas, pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '¡Compra un estanque y déjame los peces! Pulsa 「{purchase}」 y luego 「Confirmar compra」.',
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '¡Trae otro estanque, que yo me encargo! Pulsa 「{purchase}」 y 「Confirmar compra」.',
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: '¿Faltan monedas? Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: '¿Faltan monedas para mejorar? Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¡En {slot} va 「{name}」! Pulsa 「{button}」 y elígelo.',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 no está desbloqueado. Pulsa 「Investigar una vez」 en Investigación, ¡y yo lo crío!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '¡Vigilo el crecimiento de 「{name}」! Al acabar el contador, irá al almacén.',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '¡Ya está asignado 「{name}」! Arranca con los materiales listos y va directo al almacén.',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '¡Necesitas un estanque de nivel {target}! Elígelo en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '¡Ya puedes mejorar los estanques! Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」. ¡Vamos!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Sin estanque, a ver dónde metes los peces. Pulsa 「{purchase}」 y, si te convence, 「Confirmar compra」.',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Con un estanque van apretados. Pulsa 「{purchase}」 y, si te convence, 「Confirmar compra」.',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Tu cartera tiene menos fondo que el estanque. Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'La cartera no da para mejorar. Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'En {slot} se oye hasta el eco. Pulsa 「{button}」 y mete a 「{name}」.',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 no está desbloqueado, ni con anzuelo. Prueba suerte con 「Investigar una vez」 en Investigación.',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 sigue creciendo. Ni con prisas nada más rápido. Cuando acabe el contador, irá al almacén.',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ya has asignado 「{name}」. Arranca cuando haya materiales y va al almacén sin que lo pesquemos.',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ahora toca un estanque de nivel {target}. Elígelo en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ya se pueden mejorar los estanques. Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '…Primero la mina. Pulsa 「{purchase}」 y 「Confirmar compra」.',
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '…Abre otra mina. Pulsa 「{purchase}」 y 「Confirmar compra」.',
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltan monedas. …Pulsa 「Vender」 en Almacén. Vuelve a 「{purchase}」.',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Faltan monedas para mejorar. …Pulsa 「Vender」 en Almacén. Vuelve a 「Gestionar lotes」.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot}. Pulsa 「{button}」. Elige 「{name}」.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」… bloqueado. Investigación, 「Investigar una vez」.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Extrayendo 「{name}」. Espera al fin del contador. Irá al almacén.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」, preparado. Arranca con materiales. Se guarda solo.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Hace falta una mina de nivel {target}. Elige en 「Gestionar lotes」. Pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ya puedes mejorar minas. 「Gestionar lotes」, 「Todo」, 「Mejorar」, 「Confirmar」.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Necesitas una mina para extraer. Pulsa 「{purchase}」, revisa el precio y pulsa 「Confirmar compra」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Abre otra mina. Pulsa 「{purchase}」, revisa el precio y pulsa 「Confirmar compra」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltan monedas para comprar. Pulsa 「Vender」 en Almacén y, cuando tengas, vuelve a 「{purchase}」.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Faltan monedas para mejorar. Pulsa 「Vender」 en Almacén y, cuando tengas, vuelve a 「Gestionar lotes」.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Extrae en {slot}. Pulsa 「{button}」 y selecciona 「{name}」.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Aún no puedes extraer 「{name}」. Pulsa 「Investigar una vez」 en Investigación y vuelve cuando salga.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Estás extrayendo 「{name}」. Déjalo terminar. Al acabar el contador, irá al almacén.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 asignado. Al reunir los materiales arranca y el mineral va solo al almacén.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Necesitas una mina de nivel {target}. Elígela en 「Gestionar lotes」, pulsa 「Mejorar」 y, tras revisar el precio, 「Confirmar」.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ya puedes extraer más si mejoras. Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y, tras revisar el precio, 「Confirmar」.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Falta un puesto. Pulsa 「{purchase}」 y 「Confirmar compra」. ¡A trabajar!',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltan monedas. Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'La mejora cuesta más. Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Haz 「{name}」 en {slot}. Pulsa 「{button}」 y elígelo.',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Falta 「{name}」. Investigación, 「Investigar una vez」.',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 en marcha. Al acabar el contador, irá al almacén.',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 asignado. Arranca con los materiales listos y se almacena solo.',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'A {slot} le falta 「{item}」 para 「{name}」. Pulsa 「Ver origen」 y consíguelo.',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'A {slot} le falta 「{item}」 para el lote. Pulsa 「Ver origen」 y consíguelo.',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} está libre. Pulsa 「Elegir receta」 y decide qué hacer.',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Hace falta {place} de nivel {target}. Elige en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Puedes mejorar {place}. Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Para hacer otro lote, añade un puesto. Pulsa 「{purchase}」 y, si te cuadra el precio, 「Confirmar compra」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Te faltan monedas para el puesto. Sin prisas. Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Te faltan monedas para mejorar. Sin prisas. Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Primero prepara 「{name}」 en {slot}. Pulsa 「{button}」, búscalo en la lista y elígelo.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Aún te falta la receta de 「{name}」. Pulsa 「Investigar una vez」 en Investigación y vuelve cuando salga.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ya se está haciendo 「{name}」. Cuando termine el contador, el lote irá al almacén.',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ya has elegido 「{name}」. Con los materiales listos, el lote empezará y se almacenará solo.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'A {slot} le falta 「{item}」. Pulsa 「Ver origen」 y consíguelo para hacer 「{name}」.',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: 'A {slot} le falta 「{item}」. Pulsa 「Ver origen」 y consíguelo para hacer este lote.',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¿Qué quieres hacer en {slot}? Pulsa 「Elegir receta」 y prepara los materiales.',
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'La tarea pide {place} de nivel {target}. Busca en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」.',
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ya puedes mejorar {place} para sacar más por lote. Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Añade otro puesto de fabricación. Pulsa 「{purchase}」, mira bien el precio y pulsa 「Confirmar compra」.',
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Faltan monedas. Pulsa 「Vender」 en Almacén y vuelve a 「{purchase}」 cuando tengas.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Faltan monedas para mejorar. Pulsa 「Vender」 en Almacén y vuelve a 「Gestionar lotes」 cuando tengas.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'La mesa de {slot} está limpia. Haz 「{name}」. Pulsa 「{button}」 y elígelo.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Falta la receta de 「{name}」. Pulsa 「Investigar una vez」 en Investigación.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Estamos haciendo 「{name}」. Déjalo acabar. Cuando termine el contador, irá al almacén.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Has elegido 「{name}」. En cuanto estén los materiales, se hará y guardará solo.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'A {slot} le falta 「{item}」. Pulsa 「Ver origen」 y consíguelo para empezar.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} está libre. Pulsa 「Elegir receta」 para decidir qué hacer.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Hace falta {place} de nivel {target}. En 「Gestionar lotes」, elige uno, pulsa 「Mejorar」 y, tras mirar el precio, 「Confirmar」.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Puedes mejorar {place} para sacar más. Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y, tras mirar el precio, 「Confirmar」.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Añade un puesto para hacer otro lote. Pulsa 「{purchase}」, mira el precio y pulsa 「Confirmar compra」.',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Si no te llega, vende primero. En Almacén pulsa 「Vender」 y luego vuelve a 「{purchase}」.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Si no te llega para mejorar, vende primero. Pulsa 「Vender」 y vuelve a 「Gestionar lotes」.',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Te enseño a hacer 「{name}」. En {slot}, pulsa 「{button}」 y elígelo en la lista.',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Falta la receta de 「{name}」. Pulsa 「Investigar una vez」 en Investigación y fabrícalo cuando salga.',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'A 「{name}」 aún le falta cocción. Espera al contador. Luego se guardará en el almacén.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ya has elegido 「{name}」. Sigue esa receta. Con los materiales listos, se hará y guardará solo.',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'A {slot} le falta 「{item}」. Pulsa 「Ver origen」 y consíguelo para arrancar.',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¿Qué quieres aprender? {slot} está libre. Pulsa 「Elegir receta」.',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Hace falta {place} de nivel {target}. Elige en 「Gestionar lotes」 y pulsa 「Mejorar」 y 「Confirmar」. Nivel a nivel.',
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ya puedes mejorar {place} para sacar más productos. Pulsa 「Gestionar lotes」, 「Todo」, 「Mejorar」 y 「Confirmar」.',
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
      here: 'Pulsa aquí varias veces 「Investigar una vez」, puede que desbloquees {what}.',
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Pulsa varias veces 「Investigar una vez」, puede que desbloquees {what}.',
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Ve a Investigación e investiga unas cuantas veces, puede que desbloquees {what}.',
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Te faltan puntos básicos de investigación. Entrega pedidos primero.',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: 'Pulsa varias veces 「Investigar una vez」, con suerte desbloqueas {what}.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: '「Investigar una vez」 varias veces, con suerte desbloqueas {what}.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'En Investigación, investiga varias veces, con suerte desbloqueas {what}.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Faltan puntos básicos de investigación. Entrega pedidos.',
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
      orderPlan: "En la ficha del pedido aceptado pulsa 「Plan de pedido」 y 「Confirmar」. Las líneas lo prepararán.",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Acepta un 「Desafío」 en Pedidos. Con todo listo, pulsa 「Entregar」.",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Para salir necesitas producir 10 tipos de materias primas o productos intermedios. Llevas {count}.",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "En 「Expedición」 pulsa 「Carga automática」, elige ruta y pulsa 「Partir」. Al volver, 「Cobrar recompensas」.",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Aún no hay comercio. Cumple los dos 「Requisitos de comercio」 de 「Comprar」.",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Elige algo en 「Comprar」 y pulsa 「Confirmar compra」, o ve a 「Vender」 y pulsa 「Confirmar venta」.",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Sigue produciendo. 「Precios」 se abre en el Almacén al llegar a {value} de producción en esta ronda.",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Abre 「Precios」 en el Almacén y vende algo con existencias de 「Suben」.",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Elige a alguien en 「Personal」 y pulsa 「Dar regalo」. Elige un regalo y pulsa 「Confirmar regalo」.",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "¡Hay un regalo de vuelta! Abre su ficha en 「Personal」 y pulsa 「Recoger」.",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Quien reciba un regalo hoy te traerá otro mañana. ¡Prueba a regalar algo!",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "No llegas a 100 cápsulas espaciotemporales. Consíguelas en regalos de vuelta, cajas de globos y algunas tareas.",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "En producción, pulsa 「Acelerar」 abajo en la página de la instalación. Elige la cantidad y pulsa 「Acelerar」.",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Si ves pasar una caja en globo por el Mapa, tócala para recogerla.",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'De momento toca aprender la receta. Pulsa 「Investigar una vez」 en 「Investigación」 y aprenderás 「Bolsa de pan rústico」.',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Elige un pedido y pulsa 「Aceptar」. Cuando tengas todo en el almacén, pulsa 「Entregar」.',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Primero fabrica un lote y vuelve cuando lo tengas en el almacén.',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Faltan {minutes} min para el próximo pedido. ¡Aprovecha para hacer otra cosa!',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Faltan {minutes} min para el próximo pedido. {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Faltan {minutes} min para el próximo pedido. Ve a 「{place}」 mientras tanto. {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: '¡Ya tienes todo! Abre el pedido y pulsa 「Entregar」.',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Faltan {left} u. de {item}. Consíguelas y pulsa 「Entregar」.',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Todavía falta un poco para desbloquear 「{name}」.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'En Almacén, pulsa 「Vender」 y luego 「Confirmar venta」. También puedes preparar y entregar un pedido.',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Empieza con la caña de azúcar. Pulsa 「Investigar una vez」 en 「Investigación」 y listo.',
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Solo tenemos trigo. Desbloquea 「Caña de azúcar」 con 「Investigar una vez」 en Investigación y luego elígela en Campos con 「Cambiar cultivo」.',
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Guarda un poco para más adelante. Abre un artículo, pulsa 「Stock mínimo」, escribe un número mayor que 0 y pulsa 「Guardar」.',
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: '¡Vamos a por tres recetas de productos! Pulsa varias veces 「Investigar una vez」 en 「Investigación」. Cada receta nueva cuenta.',
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: '¡Desbloquea otra receta de producto!',
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Necesitas veinte artículos desbloqueados en el Catálogo. Pulsa 「Investigar una vez」 en Investigación. Los nuevos se registran solos.',
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Aún no hay variedades de {branch}.',
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Aún faltan recetas de procesado de {branch}.',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Aún no hay recetas de productos mixtos.',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Aún no hay {what}, 「{purchase}」 tendrá que esperar.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: '¡Sigue produciendo hasta que te dé para el traspaso! En 「Vender finca」, mira los ingresos y qué se reinicia. Luego pulsa 「Confirmar venta」.',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: '¡Ya puedes vender! Mira los ingresos y qué se reinicia. Pulsa 「Vender finca」 y 「Confirmar venta」.',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Para vender, primero completa las tareas iniciales de 「Tareas」.',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: '¡Toca mejorar la finca! Escoge una de las 「Mejoras」 que no esté al máximo y pulsa 「Confirmar」 cuando tengas puntos avanzados de investigación.',
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Vamos a mejorar 「Tiempo de gestión」. Entra en 「Mejoras」, elígela y, con suficientes puntos avanzados de investigación, pulsa 「Confirmar」.',
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Los puntos avanzados de investigación se consiguen en 「Vender finca」. Con ellos, abre 「Mejoras」, elige una y pulsa 「Confirmar」.',
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Los puntos avanzados de investigación se consiguen en 「Vender finca」. Después, en 「Mejoras」, elige 「Tiempo de gestión」 y pulsa 「Confirmar」.',
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Reserva líneas para el pedido aceptado con 「Plan de pedido」 y 「Confirmar」.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Cuando salga un 「Desafío」, acéptalo. ¿Hay existencias? Pulsa 「Entregar」.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Produce 10 tipos de materias primas o productos intermedios. Vas por {count}.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "En 「Expedición」, 「Carga automática」, elige ruta y 「Partir」. A la vuelta, 「Cobrar recompensas」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "No se puede comerciar aún. Mira los dos 「Requisitos de comercio」 en 「Comprar」 y cúmplelos.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Haz un trato con el Mercader. Sirve 「Confirmar compra」 o 「Confirmar venta」.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Llega a {value} de producción en esta ronda para ver 「Precios」 en el Almacén. Sigue así.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Entra en 「Precios」 del Almacén, mira 「Suben」 y vende algo que tengas.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "En 「Personal」, elige a alguien, pulsa 「Dar regalo」, escoge el objeto y pulsa 「Confirmar regalo」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Ya llegó el regalo. Abre la ficha en 「Personal」 y pulsa 「Recoger」.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Regala algo hoy y recibe otro regalo mañana.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "¿Menos de 100 cápsulas? Prueba con regalos de vuelta y cajas de globos.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "¿Línea en marcha? Pulsa 「Acelerar」 abajo, elige la cantidad y pulsa 「Acelerar」.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "A veces pasa una caja en globo por el Mapa. Tócala y es tuya.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Solo necesitas la receta de 「Bolsa de pan rústico」. Producir viene después. Pulsa 「Investigar una vez」 en 「Investigación」.',
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Pulsa 「Aceptar」 en un pedido. Fíjate en la cantidad y, cuando la tengas, pulsa 「Entregar」.',
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Primero fabrica y almacena un lote de producto. Luego vuelve a Pedidos.',
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Faltan {minutes} min para el próximo pedido. Vuelve cuando llegue.',
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Faltan {minutes} min para el próximo pedido. {next}',
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Faltan {minutes} min para el próximo pedido. Ve a 「{place}」 primero. {next}',
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Hay un pedido listo. Pulsa 「Entregar」.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Faltan {left} u. de {item}. Reúnelas y pulsa 「Entregar」.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Aún no se puede desbloquear 「{name}」.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Pulsa 「Confirmar venta」 en Almacén o 「Entregar」 en Pedidos. Basta una unidad.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'El objetivo es desbloquear 「Caña de azúcar」. Pulsa 「Investigar una vez」 en 「Investigación」.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Solo está disponible el trigo. Desbloquea 「Caña de azúcar」 con 「Investigar una vez」 en Investigación y elígela en Campos con 「Cambiar cultivo」. Dos pasos.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'El valor guardado debe ser mayor que 0. Abre un artículo, pulsa 「Stock mínimo」, pon una cantidad y pulsa 「Guardar」.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Hay que desbloquear tres recetas de productos; producir no cuenta. Pulsa 「Investigar una vez」 en 「Investigación」. Solo cuentan las recetas nuevas.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Aún tienes recetas de productos que desbloquear.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'El Catálogo cuenta los artículos desbloqueados. Reúne veinte. Pulsa 「Investigar una vez」 en Investigación; cada artículo nuevo cuenta.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'No hay variedades desbloqueadas de {branch}.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Faltan recetas de procesado de {branch}.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Aún no hay recetas de productos mixtos.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Sin {what}, 「{purchase}」 todavía no.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'El valor producido aún no basta para vender. Sigue produciendo y revisa la oferta y los cambios en 「Vender finca」. Pulsa 「Confirmar venta」.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Ya has alcanzado el valor requerido. Revisa la oferta y qué se reinicia en 「Vender finca」 y pulsa 「Confirmar venta」.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Completa primero las tareas iniciales de 「Tareas」.',
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Sube un nivel una de las 「Mejoras」. Pulsa 「Confirmar」 cuando tengas suficientes puntos avanzados de investigación.',
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'En 「Mejoras」, elige 「Tiempo de gestión」. Pulsa 「Confirmar」 cuando tengas puntos avanzados de investigación.',
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Los puntos avanzados de investigación se obtienen en 「Vender finca」. Luego, elige una de las 「Mejoras」 y pulsa 「Confirmar」.',
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Los puntos avanzados de investigación se obtienen en 「Vender finca」. En 「Mejoras」, elige 「Tiempo de gestión」 y pulsa 「Confirmar」.',
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: '¿Cómo será la receta del pan? ¡Pulsa 「Investigar una vez」 y aprenderás 「Bolsa de pan rústico」!',
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: '¡Ahora la caña de azúcar! Pulsa 「Investigar una vez」 y quedará desbloqueada.',
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: '¡Con más recetas podrás hacer más cosas! Pulsa varias veces 「Investigar una vez」. Cada receta nueva cuenta, tres en total.',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: '¿Qué cambiará al mejorar? En 「Mejoras」, escoge una que admita mejoras y, si tienes puntos avanzados de investigación, pulsa 「Confirmar」.',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: '¿Podemos producir más tiempo sin conexión? En 「Mejoras」, busca 「Tiempo de gestión」 y, si tienes puntos avanzados de investigación, pulsa 「Confirmar」.',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Aún no puedes desbloquear 「{name}」. ¿Qué falta?',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: '¡Desbloquea otra receta de producto!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '¡Las variedades de {branch} se esconden en la investigación!',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: '¿No te intriga la receta de procesado de {branch}?',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: '¿Qué saldrá al mezclar sectores en un producto?',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '¡Sin {what}, nada de 「{purchase}」!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '¿De dónde salen los puntos avanzados de investigación? ¡De 「Vender finca」! Después, abre 「Mejoras」 y pulsa 「Confirmar」.',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Para producir más tiempo sin conexión, consigue puntos avanzados de investigación en 「Vender finca」. Luego elige 「Tiempo de gestión」 y pulsa 「Confirmar」.',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: '¡Ya está desbloqueado! Vuelve a 「{place}」 y asigna la producción. ¡A ver qué sale!',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: '¡Variedad desbloqueada! Vuelve a 「{place}」, pulsa 「{purchase}」 y ¡a trabajar!',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Ahora solo toca desbloquear la receta; el pan, después. Pulsa 「Investigar una vez」 y 「Bolsa de pan rústico」 quedará desbloqueado.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'El objetivo es 「Caña de azúcar」. Pulsa 「Investigar una vez」 y quedará desbloqueada.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Cuentan las recetas de productos desbloqueadas, hasta tres. Pulsa 「Investigar una vez」. Solo cuentan las nuevas.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'En 「Mejoras」 se usan puntos avanzados de investigación. Elige una que puedas subir y pulsa 「Confirmar」.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Para producir más tiempo sin conexión, busca 「Tiempo de gestión」 en 「Mejoras」. Si tienes puntos avanzados de investigación… pulsa 「Confirmar」.',
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Ahora mismo no se puede desbloquear 「{name}」.',
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Aún faltan recetas para llegar a tres.',
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Las variedades de {branch} se desbloquean investigando.',
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Aún falta una receta de procesado de {branch}.',
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Aún no hay recetas de productos mixtos.',
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sin {what}, 「{purchase}」 aún no es posible.',
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: 'Los puntos avanzados de investigación se obtienen en 「Vender finca」. Después ve a 「Mejoras」 y pulsa 「Confirmar」.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Los puntos avanzados de investigación se obtienen en 「Vender finca」. Después abre 「Mejoras」, elige 「Tiempo de gestión」 y pulsa 「Confirmar」.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Ya está desbloqueado. Vuelve a 「{place}」 y asigna la producción.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'La variedad ya está desbloqueada. Vuelve a 「{place}」 y pulsa 「{purchase}」.',
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Para vender aquí, elige la cantidad y pulsa 「Confirmar venta」. Si tienes un pedido listo, también vale 「Entregar」.',
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Abre los detalles de un artículo y pulsa 「Stock mínimo」. Escribe un número mayor que 0 y pulsa 「Guardar」. Tú decides cuánto.',
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Si te faltan monedas, vende existencias. Pulsa 「Vender」 y, cuando tengas suficiente, vuelve a 「{place}」 y pulsa 「{button}」.',
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Ya he hecho las cuentas. Tienes suficientes monedas. Vuelve a 「{place}」 y pulsa 「{button}」.',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Bueno… pulsa 「Vender」 en Almacén, elige una cantidad y pulsa 「Confirmar venta」. También puedes pulsar 「Entregar」 en un pedido listo.',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Separemos primero algo para procesar. Abre un artículo, pulsa 「Stock mínimo」, indica un número mayor que 0 y… pulsa 「Guardar」.',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Esto… faltan monedas. Elige algo y pulsa 「Vender」. Después vuelve a 「{place}」 y pulsa 「{button}」.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Las monedas… ya llegan. Vuelve a 「{place}」 y pulsa 「{button}」.',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Completa veinte artículos del Catálogo. Pulsa 「Investigar una vez」 en Investigación; los nuevos se registran solos.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Aún necesitas producir más para vender. Cuando alcances el valor requerido, abre 「Vender finca」, revisa los ingresos y qué se reinicia y pulsa 「Confirmar venta」.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Ya puedes traspasar la finca. Revisa los ingresos previstos y qué se reinicia. Pulsa 「Vender finca」 y 「Confirmar venta」.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Antes de traspasar la finca, completa las tareas iniciales en 「Tareas」.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: '¿Cuántos artículos faltan? Pulsa 「Investigar una vez」 en Investigación; cada nuevo cuenta. Llegamos a veinte y listo.',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: '¿Ya quieres vender? Falta un poco de producción. Cuando llegues, revisa los ingresos en 「Vender finca」 y pulsa 「Confirmar venta」.',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: '¿Qué harás con la próxima finca? Revisa los ingresos y qué se reinicia. Cuando lo tengas claro, pulsa 「Vender finca」 y 「Confirmar venta」.',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: '¿Ya quieres vender? Acaba las tareas iniciales en 「Tareas」 y luego hablamos.',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: '¿Qué me miras? Mira el pedido. Si te interesa, pulsa 「Aceptar」 y, cuando tengas todo, 「Entregar」.',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: 'De pie en el mostrador no se fabrica nada. Haz un lote, almacénalo y vuelve.',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: 'El próximo pedido llega en {minutes} min. ¿No te duelen las piernas? Siéntate un rato.',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: 'Faltan {minutes} min para el próximo pedido. No te quedes ahí. {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: 'Faltan {minutes} min para el próximo pedido. Ve a 「{place}」 mientras tanto. {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: 'Te he guardado el pedido. Faltan {left} u. de {item}. Cuenta bien esta vez.',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: 'Ya lo he contado. Está todo. ¿A qué esperas? Pulsa 「Entregar」.',
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Mira bien la cantidad. Pulsa 「Aceptar」 si te interesa y 「Entregar」 cuando esté listo.',
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: '¿Probamos otro cultivo? Ahora solo tienes trigo. Desbloquea 「Caña de azúcar」 con 「Investigar una vez」 en Investigación y elígela en Campos con 「Cambiar cultivo」.',
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Faltan semillas para cambiar. Desbloquea 「Caña de azúcar」 con 「Investigar una vez」 en Investigación y elígela en Campos con 「Cambiar cultivo」.',
        },
      },
      livestock: {
        female: {
          // 用途：米绒·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '¡Desbloquea primero algún animal!',
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '¡Aún no hay animalitos que criar, la granja tendrá que esperar!',
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Aún falta investigar la especie.',
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Aún no hay razas que criar, la granja puede esperar.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '¡Desbloquea algún pez y lo crío yo!',
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '¡No hay peces que criar, el estanque puede esperar!',
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Sin una especie, aquí los peces no aparecen por esperar.',
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Sin peces, el estanque solo serviría para criar agua.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '…Desbloquea un mineral primero.',
          // 用途：诺珥·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '…No hay minerales. La mina, todavía no.',
        },
        male: {
          // 用途：赛穆·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Investiga un mineral antes de extraerlo.',
          // 用途：赛穆·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Aún no hay minerales; no se puede comprar la mina.',
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: 'Faltan recetas de procesado de {branch}.' },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: 'Primero aprende una receta de procesado de {branch}.' },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: 'Para fabricar un producto mixto, primero necesitas la receta.' },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: 'Empieza por aprender una receta de producto mixto.' },
      },
    },
  },
  // 任务页引导前缀：{place} 为任务所在页面，{text} 为引导正文。
  destination: {
    // 用途：机器人·任务页引导开头说明操作位置｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Lugar: 「{place}」. {text}',
    // 用途：女管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    female: 'Ve primero a 「{place}」. {text}',
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: 'Esto se hace en 「{place}」. {text}',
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
      female: 'Estos puestos ya tienen el nivel. Ve a los del otro tipo y pulsa 「Mejorar」 y 「Confirmar」.',
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Ya tienes el nivel en este tipo de puesto. En el otro, pulsa 「Mejorar」, revisa el precio y pulsa 「Confirmar」.',
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Procesado ya tiene nivel suficiente. Ve al otro tipo y pulsa 「Mejorar」 y 「Confirmar」.',
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Los puestos de procesado ya tienen el nivel. Ve al otro tipo, pulsa 「Mejorar」, mira el precio y pulsa 「Confirmar」.',
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Fabricación ya tiene el nivel. Ve al otro tipo, pulsa 「Mejorar」, revisa el precio y pulsa 「Confirmar」.',
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Fabricación ya tiene el nivel. Ahora toca el otro tipo. Pulsa 「Mejorar」 y luego 「Confirmar」.',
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
      quality: '¡Ya tienes puntos básicos de investigación! ¿Qué saldrá esta vez? Pulsa 「Investigar una vez」.',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: '¿Prisa? 「Investigar todo」.',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '¡Ya puedes subir 「{name}」 en 「Mejoras」! Mira qué cambia y, si te convence, pulsa 「Confirmar」.',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Tienes puntos básicos de investigación para una investigación. Pulsa 「Investigar una vez」.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Para gastarlos, 「Investigar todo」.',
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Puedes subir 「{name}」 en 「Mejoras」. Revisa el precio y el efecto y pulsa 「Confirmar」.',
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
      achievements: "Aquí está todo tu progreso. ¡Ya se ve la siguiente meta!",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Aquí tienes la afinidad y los deseos de cada persona. También puedes hacer regalos o cambiar de personaje. Ve conociéndolos a tu ritmo.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'En esta página tienes la producción, el valor de existencias y los ingresos. Así sabes dónde echar una mano.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Aquí está la fecha y lo producido antes de cada venta.',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Puedes consultar los materiales, la procedencia y los usos. Abre los artículos pendientes para ver los requisitos.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Antes de vender, mira cuántos puntos avanzados de investigación ganarás y cómo arrancará la nueva finca.',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Aquí tienes el volumen y las partidas. Ajústalo a tu gusto.',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Este es tu palmarés. ¿Cuál falta? Elige uno y ve a por él.",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: '¿A quién quieres conocer primero? Aquí ves la afinidad y los deseos, haces regalos o cambias de personaje.',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Aquí están la producción, el valor de existencias y los ingresos. ¿Dónde hace falta apretar un poco más?',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: '¿Quieres repasar las cuentas? Aquí tienes la fecha y la producción de cada finca vendida.',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Consulta aquí materiales, procedencia y usos. Para lo pendiente, abre el artículo y mira los requisitos.',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: '¿Ya tienes planes para la próxima finca? Mira los puntos avanzados de investigación previstos y cómo arrancarías. Luego lo hablamos.',
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Aquí se ajusta el sonido. También puedes importar o exportar partidas.',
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
      female: 'Todavía no hay nada plantado en {slot}. Pulsa 「{button}」 y elige qué sembrar.',
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} vacío. La tierra no se aprovecha sola. Pulsa 「{button}」 y siembra.',
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '¡Todavía no hay animales en {slot}! Pulsa 「{button}」 y elige uno.',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'En {slot} queda sitio para criar. Pulsa 「{button}」 y elige una especie.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '¡En {slot} también voy a criar peces! Pulsa 「{button}」 y elige una especie.',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} está listo, pero los peces aún no han fichado. Pulsa 「{button}」 y elige una especie.',
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot}… sin asignar. Pulsa 「{button}」 y elige un mineral.',
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'En {slot} aún no se extrae nada. Pulsa 「{button}」 y elige un mineral para empezar.',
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
      female: { next: 'Sigue con 「{name}」. Acaba esa tarea antes de pasar a la siguiente.' },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: 'Siguiente tarea: 「{name}」. Lee los requisitos antes de empezar.' },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: 'Si quieres vender, mira los puntos avanzados de investigación previstos en 「Vender finca」 y prepara la nueva etapa.' },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: '¿Pensando en la próxima finca? Mira los puntos avanzados de investigación previstos en 「Vender finca」 y avísame antes de decidir.' },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¡Aquí cabe otro animal! Pulsa 「Empezar cría」 y elige uno.',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '¡Añade una granja! Pulsa 「Comprar granja」 y 「Confirmar compra」 para empezar a criar.',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¡Aún no hay animalitos que criar! Ve a Investigación e investiga unas cuantas veces, ¡puede que desbloquees razas de ganado!',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Aquí hay sitio para otro animal. Pulsa 「Empezar cría」 y elige uno.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Construye una granja para alojar animales. Pulsa 「Comprar granja」 y, si te convence, 「Confirmar compra」.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Aún no hay razas que criar. Ve a Investigación e investiga varias veces, con suerte desbloqueas razas de ganado.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Este campo sigue sin sembrar. Pulsa 「Sembrar」 y elige un cultivo.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Compra un campo primero. Pulsa 「Comprar」, comprueba el precio y pulsa 「Confirmar compra」.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Aprovecha el campo. Pulsa 「Sembrar」 y elige las semillas.',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Necesitas campo para sembrar. Pulsa 「Comprar」, mira el precio y pulsa 「Confirmar compra」.',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '…Mina vacía. Pulsa 「Extraer」 y elige mineral.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '…Primero la mina. Pulsa 「Comprar mina」 y 「Confirmar compra」.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '…No hay minerales. Investigación, varias veces. Puede que salga alguno.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ya tienes mina. Pulsa 「Extraer」 y elige un mineral de la lista.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Antes de extraer, pulsa 「Comprar mina」, mira el precio y pulsa 「Confirmar compra」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Aún no hay minerales; la mina no se puede comprar. Ve a Investigación e investiga varias veces, con suerte desbloqueas minerales.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '¡Deja que me encargue de este estanque! Pulsa 「Empezar cría」 y elige una especie.',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '¡Para criar peces necesitas un estanque! Pulsa 「Comprar estanque」 y 「Confirmar compra」.',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '¡No hay peces que criar! Ve a Investigación e investiga unas cuantas veces, puede que desbloquees alguno. ¡Luego déjamelos a mí!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'El estanque está listo. Los peces todavía no han fichado. Pulsa 「Empezar cría」 y elige especie.',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Sin estanque, a ver dónde metes los peces. Pulsa 「Comprar estanque」 y, si te convence, 「Confirmar compra」.',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Sin peces, el estanque solo serviría para criar agua. Ve a Investigación e investiga varias veces, con suerte desbloqueas alguno.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{name}」. Pulsa 「Ver origen」 y consíguelo para empezar.',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Puesto libre. Pulsa 「Elegir receta」 y decide qué hacer.',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Al lote le falta 「{name}」. Pulsa 「Ver origen」 para ver de dónde sale. Empezará cuando esté todo.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Primero elige una receta. Pulsa 「Elegir receta」 y sigue sus indicaciones.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Falta 「{name}」. Pulsa 「Ver origen」 y consíguelo para empezar.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'El puesto está libre. Pulsa 「Elegir receta」 y prepara los materiales.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Para esta receta falta 「{name}」. Pulsa 「Ver origen」 y consíguelo para empezar.',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '¿Qué quieres aprender a hacer? Pulsa 「Elegir receta」 y te enseño desde el principio.',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Hoy ha bajado 「{name}」. Si quieres vender, pulsa 「Vender」 y mira la cantidad y el precio.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: 'Hoy ha subido 「{name}」. Pulsa 「Vender」 si quieres. Tú decides cuánto.',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Bueno… 「{name}」 vale algo menos hoy. Pulsa 「Vender」 para ver la cantidad y el precio.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: 'Acabo de comprobarlo… Hoy ha subido 「{name}」. Si te interesa, pulsa 「Vender」.',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: '¡Ya tienes puntos básicos de investigación! Pulsa 「Investigar una vez」 en 「Investigación」, ¡quizá salga una receta nueva!' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'Tienes puntos básicos de investigación suficientes. En 「Investigación」, pulsa 「Investigar una vez」.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "Aún no podemos comerciar. Mira abajo en 「Requisitos de comercio」 qué falta y vuelve cuando lo tengas.",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "La caravana aún no está lista. Mira abajo en 「Requisitos de expedición」 qué falta y ¡salimos!",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "Todavía no hay trato. Mira 「Requisitos de comercio」 y vuelve cuando esté todo.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "La caravana aún no está lista. Mira 「Requisitos de expedición」 y vuelve cuando esté todo.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'He contado todas las unidades y está listo. ¿A qué esperas? Pulsa 「Entregar」.',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Aquí hay un pedido nuevo. Mira la cantidad y pulsa 「Aceptar」 si te interesa.',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Ahora mismo no hay pedidos. No te quedes en el mostrador. En cuanto lleguen, los verás.',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Este pedido está listo. Pulsa 「Entregar」 para cumplir el encargo.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Hay un nuevo encargo. Mira la cantidad y la recompensa y pulsa 「Aceptar」 si te interesa.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Por ahora no hay encargos. Aquí aparecerán los siguientes.',
      },
    },
  },
};
