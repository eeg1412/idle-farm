// Español de España para todas las variantes de español (es).
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      '¡Oye, qué bien verte por aquí! Soy Lufei, la encargada de las tareas. ¡Entre los dos vamos a dejar esta finca estupenda!',
      'Ya verás qué rápido le coges el truco: cultivas, procesas, fabricas, vendes o entregas pedidos… y con eso amplías todo.',
      'Te he dejado los encargos en el tablón de 「Tareas」. ¡Venga, vamos a echarle un vistazo!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Bienvenido a la finca. Soy Vino, responsable de las tareas; cuentas conmigo para llevarlo todo en orden.',
      'La verdad es que el ritmo es muy claro: cultivar, procesar, fabricar y vender o entregar pedidos para ir ampliando.',
      'He dejado tus encargos ordenados en el tablón de 「Tareas」. Pásate a echar un ojo cuando quieras.',
    ],
  },
  robotIntro: {
    greeting: {
      // 用途：代工机开场白第一句（外观为女性时，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Robot Espiga en línea. Iniciando la guía del turno nocturno.',
      // 用途：同上（外观为男性时）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Robot Compás en línea. Iniciando la guía del turno nocturno.',
    },
    // 用途：代工机开场白第二句起，接在 greeting 之后（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    lines: [
      'Proceso cargado. Cultiva, procesa, fabrica y vende o entrega pedidos. Usa los ingresos para ampliar y mejorar.',
      'Tablón de 「Tareas」 localizado. Acude allí para leer la primera tarea.',
    ],
  },
  taskPage: {
    // 用途：首次进入任务页的介绍，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      '¡Mira, aquí tienes la lista de tareas! Haz las iniciales por orden y sin prisas, que cada una trae su recompensa.',
      'Con botones como 「Ir a Campos」 vas directo al sitio; si te atascas, dale a 「？」 y pregúntame.',
      '¡Venga, al lío con la primera!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Bien, esta es la lista de tareas. Ya tienes las iniciales ordenadas y cada una te dará su recompensa.',
      'Pulsa botones como 「Ir a Campos」 para ir directo; si tienes alguna duda, dale a 「？」 y te echo un cable.',
      'Pues nada, empecemos por la primera.',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Así las líneas trabajan solo para ese pedido. Acéptalo y dale a 「Plan de pedido」.",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Sirve para reservar líneas a un pedido. Acéptalo y pulsa 「Plan de pedido」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Piden productos nuevos y pagan de maravilla; ¡la primera vez te llevas cápsulas espaciotemporales!",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Piden productos aún sin fabricar y pagan muy bien. La primera vez dan cápsulas espaciotemporales.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Cargas mercancía del Almacén para venderla lejos y te traes monedas y puntos de investigación.",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Mandar género lejos sale a cuenta: al volver traes monedas y puntos de investigación.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "El Mercader trae cosas raras y también compra lo tuyo. ¡Pásate a hacer un trato en cuanto abra!",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "El Mercader vende rarezas y compra tus existencias. En cuanto abra, pásate a cerrar un trato.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Los precios del Almacén cambian a diario; ¡vende lo que esté subiendo y te sacas un buen pico!",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Los precios varían cada día. Fíjate en lo que sube y véndelo para sacar más beneficio.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Un detallito sube la afinidad, ¡y cuanta más confianza haya, más te echarán una mano!",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Hacer regalos sube la afinidad; cuando haya más trato, todos podrán ayudarte mucho más.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Si hoy le haces un regalo a alguien, mañana te dará otro. ¡Y si hoy ganas al menos 300 de afinidad con esa persona, mañana te traerá también cápsulas espaciotemporales!",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Quien recibe tu regalo hoy te da otro mañana. Si hoy sumas al menos 300 de afinidad con esa persona, recibirás cápsulas espaciotemporales con su regalo.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡Con cápsulas espaciotemporales aceleras todo un sector de golpe y lo producido entra igual!",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Las cápsulas espaciotemporales adelantan un sector entero y todo va al Almacén como siempre.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "A veces flotan cajas en globo por el Mapa; ¡tócalas, que siempre llevan algún regalito!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "De vez en cuando pasan cajas en globo por el Mapa. Si las tocas, te llevas un detalle.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Todo arranca en la tierra, claro. Vamos a recoger un lote de trigo para tener material con el que empezar.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Empecemos por la base: cosecha un lote de trigo. Verás que luego hace falta para un montón de cosas.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡En cuanto mueles el trigo a harina ya vale bastante más! Es el primer paso en Procesado.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ahora toca llevar el trigo a Procesado para hacer harina. Al procesarlo gana valor, es el primer paso.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Con la harina podemos llegar más lejos! Investiga una vez con puntos básicos de investigación para aprender la bolsa de pan rústico.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Con harina ya puedes preparar productos. Usa puntos básicos de investigación para sacar la receta de la bolsa de pan rústico.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Lleva la harina a Fabricación para hacer una bolsa de pan rústico. ¡Cuando cierres el ciclo ya verás qué fácil!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ve a Fabricación y hornea una bolsa de pan rústico. En cuanto hagas la cadena entera, lo tendrás dominado.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'La cantidad y la paga del pedido no cambian al salir. ¡Elige uno que te venga bien y entrégalo todo!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Los pedidos traen fijadas las unidades y la recompensa desde el inicio. Escoge uno que convenga y complétalo.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Lo guardado no da monedas hasta que lo vendes! Así tendrás fondo para ampliar y mejorar la finca.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Hasta que no vendas no entran monedas, claro. De ahí sale el presupuesto para ampliar y mejorar todo.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cuantos más campos, más cosecha. Luego todo pide materiales, así que mejor ir añadiendo uno ya.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Con otro campo sube la producción de materia prima. Cada vez hará falta más, conviene adelantarse.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Si mejoras un campo te da bastante más por lote! Sale muy a cuenta ir alternando con comprar terreno.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Al subir de nivel un campo, cada cosecha rinde más. Combinarlo con nuevos terrenos funciona muy bien.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Solo con trigo nos quedamos un poco cortos. ¡Investiga otra vez para desbloquear la caña de azúcar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'De momento solo tenemos trigo. Si investigas otra vez desbloquearás la caña de azúcar y ganarás variedad.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Pues ya que tienes la caña de azúcar, siémbrala en un campo! Más materias primas, más productos.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Con la caña de azúcar desbloqueada, toca sembrarla en algún campo. Así podrás fabricar más variedad.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Si pones un stock mínimo, los talleres no tocarán esa parte. ¡Así dejas trigo aparte y no se muele todo!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Al fijar un stock mínimo, Procesado y Fabricación lo respetan al arrancar solos. Así guardas algo de trigo.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Un puesto de procesado solo lleva un lote a la vez. ¡Añade otro y ya verás qué ritmo coges!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Un solo puesto de procesado va lote a lote. Con dos trabajas en paralelo y te organizas con más soltura.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Con Fabricación igual! Dos puestos a la vez te permiten sacar dos productos y no quedarte atrás.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'En Fabricación pasa lo mismo: con dos puestos sacas dos productos a la vez y la rotación mejora mucho.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Mejorar un puesto sube tanto lo que gasta como lo que produce! Eso sí, se nota a partir del próximo lote.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Subir un puesto aumenta el consumo y la producción a la vez; ten en cuenta que aplica desde el siguiente lote.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Con varias recetas ya no haces siempre lo mismo. ¡Ve investigando cuando puedas hasta reunir tres!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Investiga para ir reuniendo recetas de productos hasta tener tres. Con más oferta se planifica mejor.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Un campo al nivel diez es otro mundo! Da tanta cosecha que los talleres irán sobrados.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Prueba a subir un campo al nivel diez. La cosecha pega un buen salto y alivia la demanda de los talleres.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'En el Catálogo queda todo lo que vas desbloqueando. ¡En cuanto llegues a veinte tendrás mil opciones!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'El Catálogo registra cada artículo desbloqueado. Al llegar a veinte, el abanico de la finca ya se nota.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡No todo es labrar, también podemos criar animales! Construye una granja para abrir la ganadería.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'La ganadería nos abre una línea nueva de materias primas. Levantemos primero una granja.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Granja lista! Ahora a esperar a que entre en el almacén el primer producto ganadero, que ahí es cuando cuenta.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Con la granja en marcha, en cuanto la primera producción entre en el almacén, tarea cumplida.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'En cada granja cabe solo una especie. ¡Construye otra y así amplías la variedad ganadera!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cada granja cría una especie a la vez. Con una segunda amplías tanto la producción como la variedad.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Con las granjas pasa como con los campos: más nivel, más por lote. ¡Prueba a subir una al cinco!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Igual que los campos, las granjas rinden más por lote al mejorarlas. Pongamos como meta el nivel cinco.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Lo de la granja vale mucho más si pasa por Procesado! Anímate a preparar un lote.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'La materia ganadera rinde más cuando se procesa. Pásate por Procesado y prepara una unidad intermedia.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡En el agua también hay buena cosecha! Compra un estanque y estrenamos la acuicultura.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'La acuicultura es otra fuente clave de materias primas. Empecemos construyendo el primer estanque.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡El estanque ya está listo! Un poquito de paciencia hasta que entre el primer pez en el almacén.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Con el estanque listo ya puedes criar. En cuanto llegue el primer pez al almacén, listo.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Venga, añade otro estanque! Así crías más cantidad y tienes más especies a la vez.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Conviene abrir un segundo estanque para ir más holgado tanto en cantidad como en especies.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cuanto más nivel tenga el estanque, más sacas en cada lote. ¡Vamos a subir uno al cinco!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mejorar un estanque también aumenta la producción por lote. Subamos uno al nivel cinco.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Si pasas el pescado por Procesado le sacas mucho más partido! Prueba con una unidad.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Los productos del agua también ganan valor al procesarlos. Prepara uno intermedio en Procesado.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Eh, que bajo tierra también hay tesoros! Abre una mina y ya tenemos el sector minero en marcha.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'La minería es nuestra cuarta fuente de materias primas. Construyamos la primera mina para arrancar.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Mina lista! Ahora a esperar a que salga la primera vagoneta y entre en el almacén.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ya puedes extraer. En cuanto llegue el primer mineral al almacén, esta tarea quedará lista.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Abre otra mina! Así sacarás más mineral y podrás ir a por más tipos a la vez.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Con una segunda mina aumentas tanto el volumen de extracción como los minerales disponibles.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡A más nivel en la mina, más mineral por lote! Venga, súbela al cinco.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cuanto más nivel tenga la mina, más mineral rinde cada lote. Probemos a subirla al nivel cinco.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'El mineral también tiene que pasar primero por Procesado para servir luego. ¡Prepara una unidad!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Primero conviene procesar el mineral para poder usarlo después. Haz uno intermedio en Procesado.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Pásate por Fabricación y prepara un producto mixto que combine al menos dos sectores!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fabrica y almacena un producto mixto en Fabricación; fíjate en que use materiales de al menos dos sectores.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cuando reúnas suficiente valor, puedes traspasar la finca por puntos avanzados de investigación. ¡La siguiente irá volando!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Al alcanzar el valor requerido podrás vender la finca por puntos avanzados de investigación para mejoras permanentes.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Las mejoras permanentes merecen muchísimo la pena, porque se quedan incluso al vender! Prueba a subir una.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Las mejoras con puntos avanzados de investigación se conservan entre ciclos. Sube una para empezar.',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Aunque no estés, la finca sigue rodando. ¡Sube Tiempo de gestión y te la cuidamos mucho más rato!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cuando te desconectas, seguimos produciendo según Tiempo de gestión. Si lo mejoras, cubriremos más horas.',
    },
  },
  // 畜牧／水产／矿业支线任务（livestockIntro、buildLivestock、collectLivestock 及鱼塘、矿洞同类任务）的「？」讲解，
  // 点击时该类尚无已解锁品种时替代 tasks 中的讲解；键为设施种类 L 养殖场／F 鱼塘／M 矿洞。
  varietyLocked: {
    L: {
      // 用途：畜牧支线任务讲解，尚无牲畜品种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Uy, para comprar una granja antes necesitas una raza! Investiga unas cuantas veces y en cuanto salga, ¡a criar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Antes de comprar una granja hay que desbloquear una raza investigando. Prueba varias tiradas en Investigación.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Primero hace falta algún pez para comprar un estanque! Investiga unas cuantas veces y en cuanto salga, ¡al agua!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Primero debemos desbloquear algún pez en Investigación; sin eso no se puede comprar estanque. Prueba varias veces.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Para comprar una mina antes necesitas un mineral! Investiga unas cuantas veces y en cuanto salga, ¡a picar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Sin haber desbloqueado un mineral aún no se puede comprar una mina. Pásate por Investigación e inténtalo varias veces.',
    },
  },
};
