// Español de España para todas las variantes de español (es).
export default {
  robot: {
    // 用途：夜班代工机器人讲解任务与订单说明时加在台词前的前缀，{text} 为原台词｜上限：前缀部分全角 5／半角 10；整句每行全角 11／半角 21，最多 3 行
    guided: 'Guía cargada. {text}',
    // 用途：夜班代工机器人在任务页开场依次说出的三句（引导浮层气泡），顺序固定｜上限：每行全角 11／半角 21，最多 3 行
    taskPage: [
      'Lista de tareas cargada. Completa las tareas iniciales por orden para recibir las recompensas.',
      'Pulsa botones como 「Ir a Campos」 para ir al lugar indicado. Pulsa 「？」 para consultar la tarea actual.',
      'Instrucción inicial lista. Empieza la primera tarea.',
    ],
    female: {
      // 用途：穗序有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Regalo sellado. Confirma la recepción.', 'Paquete pendiente detectado. Puedes recogerlo.'],
      // 用途：穗序问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Robot Espiga en línea. Cambio de turno completado.',
        'Inspección terminada. Historial del puesto cargado.',
        'Turno nocturno en marcha. A la espera de instrucciones.',
        'Recepción de sonido normal. Operaciones disponibles.',
        'Diario de trabajo sincronizado. Se puede iniciar el turno.',
        'Registros del puesto recibidos. Selecciona una tarea.',
        'Número del saco correcto. Guía en espera.',
        'Te doy la bienvenida de nuevo. Registro nocturno disponible.',
        'Calibración auditiva completa. Da una orden.',
        'Terminal nocturno activo. Espiga está de guardia.',
      ],
      // 用途：穗序收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Regalo recibido. Incorporado al archivo privado. Gracias.',
        'Destinatario confirmado. Compartimento privado abierto.',
        'El módulo emocional registra alegría. Gracias por el regalo.',
        'Artículo guardado. Lo examinaré después del turno.',
        'Regalo registrado. Le he hecho sitio.',
        'Regalo comprobado. He anotado tu nombre.',
        'Regalo recibido. Espiga añade una entrada al registro emocional.',
        'Estado del compartimento privado actualizado. Gracias por tu regalo.',
        'Lectura táctil completa. Detalle recibido.',
        'Guardado. Marcado como regalo.',
      ],
      // 用途：穗序收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Coincidencia con un deseo. Almacenamiento privado prioritario.',
        'Comprobación completa. Es el artículo que esperaba. Gracias.',
        'Archivo de deseos actualizado. Guardaré una entrada independiente para este regalo.',
        'Coincidencia completa. Deseo cumplido.',
        'Deseo de hoy recibido. Gracias por cumplirlo.',
        'Búsqueda concluida. Has encontrado el artículo correcto.',
        'Registro completado. Deseo marcado como motivo de alegría.',
        'La muestra coincide con el registro. Alegría sostenida.',
        'Archivo privado actualizado. Conservaré también la hora de la entrega.',
        'Indicador en modo celebración. Gracias.',
      ],
      // 用途：穗序回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'El módulo ha empaquetado tu regalo. Recógelo.',
      // 用途：穗序资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Recepción confirmada. Registro actualizado.',
    },
    male: {
      // 用途：衡尺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Regalo comprobado. Pendiente de recogida.', 'Paquete listo. Confirma la recepción.'],
      // 用途：衡尺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Compás en línea. Terminal sincronizado.',
        'Inspección nocturna terminada. Diagnóstico correcto.',
        'Relevo confirmado. Selecciona una operación.',
        'Historial del turno anterior leído. Terminal en espera.',
        'Canal de control conectado. Da una orden.',
        'Placa de diagnóstico calibrada. Datos del puesto cargados.',
        'Turnos actualizados. Compás está de guardia.',
        'Autodiagnóstico completo. Canal de interacción abierto.',
        'Visita detectada. Panel listo.',
        'Relevo nocturno completado. En espera de solicitudes.',
      ],
      // 用途：衡尺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Artículo registrado como regalo privado. Gracias.',
        'Recepción confirmada. Resultado del diagnóstico: …alegría.',
        'Embalaje comprobado. Regalo añadido al archivo personal.',
        'Regalo escaneado. Traslado al bolsillo privado de la bolsa de herramientas.',
        'Origen confirmado. Gracias por el detalle.',
        'Guardado con mis herramientas. Registrado como regalo personal.',
        'Entrada imprevista detectada. Regalo confirmado. Gracias.',
        'Medición completa. Regalo guardado.',
        'Regalo recibido. Registro marcado como permanente.',
        'Recepción confirmada. Gracias por reservarle uno a Compás.',
      ],
      // 用途：衡尺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Coincidencia con la lista de deseos. Marcado para conservación prioritaria.',
        'Deseo verificado. Gracias por identificarlo con precisión.',
        'Coincidencia total. Una grata desviación de mis previsiones.',
        'El artículo coincide con el archivo de deseos. Registro destacado.',
        'Artículo esperado recibido. Búsqueda finalizada.',
        'Este artículo figura en mi lista de deseos. Coincidencia confirmada. Gracias.',
        'Coincidencia completa. El módulo emocional solicita reiterar las gracias.',
        'Coincidencia confirmada. Compartimento privado despejado.',
        'Artículo guardado. Permíteme conservar el envoltorio.',
        'Deseo satisfecho. Añadido al registro permanente.',
      ],
      // 用途：衡尺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Regalo empaquetado. Recogida disponible.',
      // 用途：衡尺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Recepción confirmada. Registro archivado.',
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Eh, espera un momento. Tu regalo está el primero en la lista de hoy.',
        'El regalo está debajo de los encargos. Ven a por él.',
        'Hoy te toca a ti recibir algo. Ven un momento.',
        'Cuando termines con eso, pásate por aquí.',
        'Ya tengo tu regalo envuelto. Solo falta que lo recojas.',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ya estás aquí! Acabo de ordenar los encargos. Si tienes otro, le hago hueco.',
        'Despacio, que parece que traes tres cosas que contarme.',
        'Bebe un poco de agua. Venga, ¿qué es lo más urgente?',
        'Esta mañana coincidían dos encargos. Me ha costado un buen rato resolverlo.',
        'Ayer hiciste primero lo que tocaba después, ¿verdad? Es una corazonada.',
        'No toques ese montón de papeles. Si se desordena, me ocupa la mañana.',
        'Hoy hace viento. Dos papeles salieron volando y me tocó cruzar medio patio.',
        '¿Has cambiado de idea? Dime y lo reorganizo.',
        'Mira mi letra. Cuando escribo deprisa, ni yo la entiendo.',
        '¿Has terminado? Aunque te quede algo, siéntate un ratito.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Anda, pensaba que era otro encargo.',
        'Espera a que deje el boli… Vale, dámelo.',
        'Todavía tienes cosas por hacer y aun así te acuerdas de mí.',
        'Lo guardo y lo abro esta noche con calma. No te rías.',
        'Gracias. Esta va arriba del todo en la lista de hoy.',
        'Mmm… ¿Qué te iba a decir? Bueno, gracias.',
        '¡Por fin tengo algo en la mesa que no es trabajo!',
        '¿Lo has elegido tú? Es muy bonito. Déjalo aquí, sin tapar los encargos.',
        'Vaya, te me has adelantado. Yo también pensaba regalarte algo.',
        'Ya lo tengo. No te quedes de pie. Siéntate.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¿Es… lo que te dije la otra vez? ¿De verdad lo has buscado?',
        'Espera, no digas nada todavía. Déjame verlo.',
        'Lo tenía al final de la lista para comprarlo cuando tuviera un rato…',
        '¡Ay, me has descuadrado todo el día!',
        '¿Cómo lo sabías? ¡Lo mencioné de pasada una sola vez!',
        'Vale, hoy ya no organizo nada más. Me quedo mirando esto.',
        'Me tiemblan un poco las manos… No me mires.',
        'Llevaba tanto tiempo intentando hacerle hueco y tú ya lo has resuelto.',
        'Tengo que ponerlo a buen recaudo. ¿Aquí? No, mejor aquí.',
        'Después de esto, me toca ponerte el primero en mi lista.',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo. Ven a por él cuando termines.',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Lo tienes? Pues tacho esto de la lista.',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo a respirar. ¡Tanta lista y ya veo doble!',
        'Mira, hasta las ovejas hacen cola para beber.',
        'He contado más gente en el patio que ayer.',
        'Buen banco junto al estanque. Me siento al acabar la lista.',
        'La vagoneta sí que es puntual. ¡Otros podrían aprender!',
        'Eh, no pises esa hierba. Lo han dicho los del campo.',
        'Un secreto: también llevo dos encargos en el bolsillo.',
        'Un ratito al sol y ordeno mejor lo de esta tarde.',
        '¿Qué habré puesto primero? ¡No te lo digo!',
        'Una vuelta y ya sé quién va de bólido y quién no.',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Que no se mojen! Envolví los encargos en papel encerado.',
        'Con el patio vacío, por fin pongo las listas en orden.',
        '¡Ay, un charco! No te rías y dame la mano.',
        'Con este chaparrón, lo de fuera pasa al final de la lista.',
        '¡Cómo repiquetea! Parece que alguien mete prisa.',
        '¿Sin chubasquero? Venga, al alero. Te espero.',
        'Que llueva no me para. ¿Qué pongo primero mañana?',
        'La visera gotea. ¡Tengo que escribir con la cabeza ladeada!',
        'El estanque ha subido. ¡Menuda faena tendrán allí!',
        'Búscame cuando escampe y nos repartimos los encargos.',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Psst… {item}, lo primero de mi lista.',
        '¿Al final de mi lista? ¡{item}!',
        'Con {item} ordenaría mejor la tarde.',
        'Oye, {item}… ¡No lo anotes como encargo!',
        'Es un deseo mío. Quiero {item}.',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'El regalo está en el tercer cajón. Ven a recogerlo y lo anoto.',
        'Un asunto personal: hoy puedes recoger tu regalo.',
        'Aquí tienes el regalo. Confírmame que eres quien debe recibirlo.',
        'He apuntado tu regalo en la lista de hoy. Ven a por él.',
        'Tu regalo seguía como pendiente en el libro de cuentas. Pásate a recoger el tuyo.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hola. ¿Vienes por un encargo o… pasabas por aquí?',
        'Un momento, que termine esta línea. …Ya, dime.',
        'Cuando has dicho «mañana», ¿te referías a primera hora o a cualquier hora?',
        'Se ha corrido la tinta en esta página. Tendré que copiarla otra vez.',
        'Revisé la entrada de ayer tres veces. Era un error al escribir. Mío.',
        'Cuando digas «eso», señala a qué te refieres.',
        'Siéntate. Cuando no estoy con las cuentas, soy menos serio.',
        'Este boli se está quedando sin tinta. ¿Tienes uno?',
        'He llegado un cuarto de hora antes y todavía me quedan cuentas por revisar.',
        'Ya he actualizado lo que cambiaste la última vez.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Es… para mí? Un momento. Primero cierro el libro.',
        'Gracias. ¿Anoto la fecha? …No hace falta. Es la costumbre.',
        'Recibido. …Quiero decir, gracias.',
        'Está muy bien envuelto. Me gusta que las cosas vayan bien envueltas.',
        'Esto queda fuera de las cuentas de la finca. Me lo guardo yo.',
        'Mmm. No suelo recibir regalos. Igual lo estoy cogiendo mal.',
        'Gracias. Recordaré de qué día es esta página.',
        'Creía que venías a cambiar un encargo. Me alegro de que no sea eso.',
        'Déjalo aquí… Bueno, será mejor que me lo quede en la mano.',
        'Muchas gracias. Has venido a propósito. Esta te la debo.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Es justo el que te dije. El diseño y el color. Todo.',
        '¿Te has acordado… hasta de los detalles?',
        'Espera. Tengo que comprobarlo. Es de verdad.',
        'Lo apunté al dorso del cuaderno y luego lo taché.',
        'No suelo dejar las frases a medias… Gracias. Gracias.',
        'Te has acordado mejor que yo. Me da un poco de vergüenza.',
        'Pensaba comprarlo el mes que viene. Habrá que cambiar de plan.',
        '…¿Dónde he puesto el boli? Bueno, da igual.',
        'No encuentro la palabra exacta. Haz como si te hubiera dado las gracias muchas veces.',
        'Voy a doblar la esquina de esta página.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está listo. Puedes recogerlo.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Entrega completada. …Gracias por aceptarlo.',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Anoto el tiempo. Soleado, brisa leve, sin incidencias.',
        'He cerrado el libro. Procuro no pensar en los apuntes.',
        'La vagoneta tarda casi lo mismo en cada ida y vuelta.',
        'Fíjate en esos surcos. Qué rectos. Da gusto verlos.',
        'Una oveja me ha seguido un rato. No la he anotado.',
        'A esta hora suelo repasar mentalmente los apuntes del día.',
        '¿También das un paseo? Bien. ¿Vamos en la misma dirección?',
        'Qué bien apiladas están esas cajas. Me he quedado mirando.',
        'Busco una piedra lisa que me sirva para escribir.',
        'Creí que me faltaba anotar un encargo… Falsa alarma.',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Me he abrochado el chubasquero hasta el último botón.',
        'El libro va pegado al pecho. Ahí no se moja.',
        'Con lluvia se corre la tinta. Hoy solo uso lápiz.',
        'Hay charcos. Pisa donde piso yo, por favor. Está firme.',
        'Empezó a llover a las ocho. Ya está anotado.',
        'Aplazaré los encargos de fuera. Cambiaré las fechas una a una.',
        'Con tanto ruido no te he oído. ¿Puedes repetirlo?',
        'Prefiero el chubasquero. Así tengo las manos libres.',
        'El reflejo del charco sale torcido. Aun así, lo miro.',
        'Quiero dar la vuelta antes de que escampe. Es costumbre.',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Una cuestión personal. Quisiera {item}.',
        'Al dorso pone {item}. Es un deseo mío.',
        'Anoto un asunto personal de hoy: {item}.',
        'Si puedes, quisiera {item}. Sin presión.',
        'Para ser exactos, quisiera {item}.',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Espera un momento. He preparado un regalo y quería dártelo en persona.',
        'Tengo tu regalo en el armario de los planos. Voy a buscarlo.',
        'Hoy me toca corresponderte. Pásate cuando puedas.',
        'El regalo que me diste sigue en mi mesa. Esta vez me toca a mí.',
        'Cuando tengas un rato, ven a sentarte y llévate tu regalo.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Pasa. Fuera pega el sol. Ponte un momento a la sombra.',
        'Las llaves se han enredado otra vez… Dame un momento.',
        'La persona que acaba de llegar trabaja bien. Es de pocas palabras.',
        '¿Quién ha dejado los planos abiertos por esta página? Así me ahorro buscarla.',
        '¿Has comido? En la cocina queda sopa.',
        'A uno del equipo le duele la espalda. Le he dicho que se vaya a descansar.',
        'Siéntate, quédate a gusto. Acabo de preparar té.',
        'La puerta del este se atasca. Luego llamaré a alguien para que la arregle.',
        'Hoy tienes buena cara. ¿Te ha pasado algo bueno?',
        'Por cierto, ¿te gusta más el sol o la lluvia? A mí, la lluvia.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Es para mí? …Gracias. Déjame cogerlo.',
        'Eres muy amable. Me gusta mucho.',
        'Suelo preparar cosas para los demás. Ahora no sé ni cómo cogerlo.',
        'Lo has envuelto con tanto cuidado que me da pena abrirlo.',
        'Gracias. Lo pondré en la mesa para verlo con solo levantar la vista.',
        'Vaya, mira. Hasta se me han caído las llaves.',
        'Cuando vuelva, voy a contarle al equipo lo de este regalo.',
        'Qué bonito. Tienes mejor ojo que yo.',
        'Gracias por acordarte. Fuera hace calor. Tómate un té antes de irte.',
        'Me lo quedo. La próxima vez ven sin traer nada. Con verte me basta.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¿Es… lo que mencioné el otro día? Pensaba que nadie había oído.',
        'Perdona. Me he quedado sin palabras.',
        'Lo busqué en varias tiendas. ¿Dónde lo encontraste?',
        'Espera. Quiero sentarme y mirarlo con calma.',
        '¿Cómo te voy a dar las gracias? …No te rías.',
        'Es tal como lo imaginaba. Mejor aún, en realidad.',
        'Pensaba buscarlo algún año, cuando tuviera tiempo.',
        'Esto va en el armario con llave.',
        'Hasta te acuerdas de mis deseos. Me da un poco de vergüenza.',
        'Hoy es… un buen día. Gracias.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo preparado. Ven a por él.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aquí lo tienes. Sujétalo bien por el camino.',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'He salido a ver cómo están todos. Hoy los veo con ánimo.',
        'Han abierto unas flores. Me llevaré un par a la mesa.',
        'Mis llaves tintinean. Así saben todos cuándo llego.',
        'En el campo pega el sol. Les mandaré té frío.',
        'Junto al estanque corre aire. Si te cansas, siéntate allí.',
        'En el álbum, el patio sigue como el día que llegaste.',
        'Hoy todo suena en calma. Da gusto oír la finca así.',
        'Ve despacio. El patio es pequeño, pero merece su tiempo.',
        'Hay que engrasar la puerta del almacén. Lo tengo presente.',
        'Con este tiempo tan bueno, ¿cenamos en el patio?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Llueve. Ya sabes lo que me gustan estos días.',
        'Es viejo y cala por los puños. No pasa nada.',
        'Todos se han resguardado. Qué silencio en el patio.',
        'Oye la lluvia en el tejado. Es la mejor música.',
        'Resbala. Sujétame… Anda, te sujeto yo.',
        'Hoy el agua riega el campo. Podrán descansar un rato.',
        'Hay caldo de jengibre en la cocina si te has mojado.',
        'Con la lluvia, la finca parece recién entintada.',
        'Los cubos del alero ya están llenos. Quedan para mañana.',
        'Ven aquí, no te mojes. Bajo el alero cabemos los dos.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Junto las hojas. Luego las llevaremos al campo para abono.',
          'Da gusto para todos entrar y salir con el patio limpio.',
          'Mira, esto ya está barrido. Lo de allí se nota, ¿verdad?',
          'La escoba es nueva. Qué bien barre, y cómo susurra.',
          'Hazte a un lado, por favor. Que no te manche los zapatos.',
          'Barrer a diario es una forma de cuidar el patio.',
          'Esta losa siempre me recuerda mi primer año en la finca.',
          'Se ofrecen a barrer, pero me gusta hacerlo yo.',
          'Una entrada limpia da gusto cuando vienen visitas.',
          'Cuando acabe este trozo, te invito a un té.',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Me da apuro, pero hoy quisiera {item}.',
        '¿Podrías buscarme {item} si tienes rato?',
        'En mi mesa hay hueco para {item}.',
        'Suelo dar yo. Hoy quisiera {item}.',
        'Con esta lluvia, me gustaría tener {item}.',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Eh, he tardado tres días en elegir tu regalo. Míralo bien antes de irte.',
        'Deja el mapa un momento. Mira esto. Es tu regalo.',
        'Ven, ven, tengo aquí tu regalo. ¿A que no adivinas qué es?',
        'Siempre me regalas tú cosas. Tengo una reputación que mantener. Toma, para ti.',
        'Tu regalo está listo. Quiero estar cuando lo abras.',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ey, ya estás aquí! Justo a tiempo. Ayúdame con esta ruta.',
        'Adivina cuánto mide la ladera norte. La he medido esta mañana. A que no aciertas.',
        '¿Qué piensas hacer con ese terreno? Cuenta, que me apetece darte ideas.',
        'Ayer estuve un buen rato hablando con los de la finca vecina. Saqué buenas ideas.',
        'El viento ha vuelto a enrollar el plano. Sujétame una esquina.',
        '¿En qué andas? Hace días que no te pasas por aquí.',
        'Tengo una idea. Escúchala antes de negar con la cabeza.',
        'Me he dejado las piernas y aún no he terminado de medir la ladera oeste.',
        'Te queda bien esa ropa. ¿Dónde la compraste?',
        'Venga, no te limites a asentir. ¿Qué te parece de verdad?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Anda! ¿Para mí? Lo voy a abrir delante de ti.',
        'Luego no dices nada, pero bien que te acuerdas de mí.',
        '¡Gracias! Hoy se lo voy a contar a todo el que vea.',
        'Buena elección. Mucho mejor que la tienda de la otra vez.',
        'Ja, iba a enseñarte un plano. Te me has adelantado.',
        'Sí que tienes buen ojo. Ya decía que nos íbamos a llevar bien.',
        '¿Para mí? Pues lo acepto con mucho gusto.',
        'Esto me viene de perlas. Justo me faltaba un… sí, justo esto.',
        'Gracias. La próxima vez te invito a tomar algo.',
        'Espera, que necesito sitio. Tengo la mesa llena de planos.',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Hala! ¿Cómo lo sabías? ¡Solo te lo conté una vez!',
        '¡Es eso! Llevaba siglos queriéndolo. ¡Qué crack!',
        'Espera, espera, déjame ver… ¡Sí, es ese!',
        '¡Jo! Todo lo que pensaba decir se me ha borrado de golpe.',
        'Ahora te debo una grande. Acuérdate, ¿eh?',
        'Iba a buscarlo el mes que viene. Te me has adelantado.',
        '¿Me estabas escuchando? Pensé que te entraba por un oído y te salía por el otro.',
        'No te muevas. Quiero recordar este momento. …Ya está. ¡Gracias!',
        'Hoy se lo voy a enseñar a todo el mundo. No me frenes.',
        'Esta ronda es tuya. Venga, ¿qué terreno quieres que mire?',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ya elegí tu regalo. Ven a ver qué ojo tengo.',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Qué tal? Buena elección, ¿verdad?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¡Anda, tú también de paseo! Se me acaba de ocurrir algo.',
        'Campo, redil, estanque. En fila. ¡Yo hice el plano!',
        '¿Y si ponemos un sombrajo en el claro junto a la mina?',
        'Le he hablado a la oveja. Ni caso me ha hecho.',
        'He medido a pasos otra vez. Me salen tres de diferencia.',
        'Esa nube sobre el mar parece un mapa. ¿La ves?',
        '¡No corras tanto, que aún no he acabado de hablar!',
        'Quiero ensanchar el camino de detrás del almacén.',
        'Hoy estás de buen humor, ¿eh? ¡Vas como el viento!',
        'Ven, échale un ojo. ¿He torcido el plano?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Con lluvia se ve si desaguan las zanjas. ¡Hay que salir!',
        'Me queda grande. ¡Doy dos pasos y se hincha de aire!',
        '¡Uy, un charco!… Nada, he salvado el plano.',
        'Ni medir ni abrir un plano. ¡Qué rabia de lluvia!',
        'Mira ese camino encharcado. Habrá que subirlo un poco.',
        '¡Con tanto ruido! ¿Me oyes? ¿Sí? ¡Bien!',
        'Buen día para sentarnos a hablar de los planes.',
        'El estanque casi rebosa. Me lo tengo que apuntar.',
        'Se me cae la capucha. ¿Me la sujetas un momento?',
        'Al escampar, el patio quedará como un plano recién hecho.',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Barrer tiene su truco. ¡A favor del viento cuesta la mitad!',
          'Al barrer se ve que esta losa se levanta. La arreglaré.',
          '¡Ja! Otra idea mientras barro. ¿La quieres oír?',
          '¡No pises, que acabo de barrer!… Bueno, ya está hecho.',
          '¿De qué árbol han caído estas hojas? Lo voy a averiguar.',
          'Sin hojas se ven las líneas del suelo. Así da gusto medir.',
          '¿Coges una escoba? ¡A ver quién acaba antes!',
          'Barrer todo el patio cansa más que hacer un plano.',
          'En esta esquina se nota que el viento sopla hacia dentro.',
          'Acabo de barrer aquí y te enseño mi plano nuevo.',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¿Sabes qué me ronda hoy? ¡{item}!',
        'Adivina qué quiero. ¡{item}! ¿A que no?',
        'Tú buscas {item} y yo te miro el terreno.',
        '¡{item}! Menuda pausa tras medir.',
        '¡No asientas sin más! En serio, {item}.',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Espera, espera! ¡Aún no te he dado tu regalo!',
        '¡Corre, corre! ¡He escondido tu regalo detrás del forraje!',
        '¡El corderito está vigilando tu regalo! ¡Ven a por él!',
        '¡Ahora me toca a mí! No digas nada. ¡Cógelo!',
        '¡Está listo! No puedo cogerlo con una mano. ¡Ven a por él!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ya estás aquí! ¡Mira, hoy el corderito se ha puesto de pie él solo!',
        'Chist… Este se acaba de dormir. Habla bajito.',
        '¡Me he levantado a las cuatro! ¡Los peques no paraban de pedir comida!',
        'Tienes briznas de hierba encima, ja, ja. ¿Vienes del campo?',
        '¡Tócalo! Suavecito, eso es. Baja la mano por el lomo.',
        'Hoy han llegado dos más. ¿Me ayudas a ponerles nombre?',
        '¡Ay, mi delantal! Me lo acabo de cambiar y ya me han mordido una esquina.',
        '¿Qué te gusta más, los corderitos o los terneros? ¡No vale decir que los dos!',
        'Te ha balado. ¡Te está saludando!',
        '¡Ayer se escapó un pollito y me dejó agotada de tanto correr!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿¡Es para mí!? ¡Hala! ¿Puedo abrirlo ahora? ¿Ya?',
        '¡Gracias! ¡Mira, corderito! ¡Me han hecho un regalo!',
        'Je, je, ¡estoy tan contenta! ¿Se nota?',
        'Un momento, que baje al corderito… No se quiere bajar. ¡Ponlo entre mis brazos!',
        '¡Hala, qué bonito! ¿Dónde lo has comprado?',
        'Hoy estaba un poco mustia. ¡Ya se me ha pasado!',
        '¡Gracias, gracias! Cuando crezca el corderito, ¡te lo enseñaré antes que a nadie!',
        'Ay, y yo sin nada preparado para ti…',
        '¡Lo pongo en la mesilla! ¡No, al lado del redil!',
        '¡Ya lo tengo! ¡Menudo día tan bueno!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Ah! ¡Es ese! ¡Es ese, ¿verdad?!',
        '¿C-cómo lo encontraste? ¡Llevaba muchísimo tiempo buscándolo!',
        'Me voy a poner a llorar… No puedo, que me mira el corderito.',
        '¿Te has acordado con lo que te dije una vez? ¡Eres un sol!',
        '¡Un momento, que tengo que dar un salto! Ya está. ¡Gracias!',
        '¡Mira, corderito! ¡Se ha cumplido mi deseo!',
        '¿Te puedo dar un abrazo? Si no, ¡abrazo al corderito!',
        '¡Madre mía, madre mía! ¡Esta noche no voy a pegar ojo!',
        'Pensaba que tendría que ahorrar un montón para comprarlo…',
        '¡Es lo mejor que me han regalado en todo el año!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Tengo tu regalo aquí! ¡Ven a por él!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Ya lo tienes? ¿Te gusta? ¿Te gusta?',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¡De paseo! El corderito quería venir, ¡pero se tumbó enseguida!',
        '¡Mira, mira! ¿Esa nube no parece una oveja gordita?',
        'Ya tienen nombre todas. ¿Te los digo? ¡Va para largo!',
        '¡Los peces me están mirando! ¿Tendrán hambre?',
        '¡Qué pinta tiene esa hierba! Mis ovejitas dirían lo mismo.',
        '¡Me ha lamido la mano el corderito! ¡Qué cosquillas!',
        '¿Hueles la hierba recién crecida? ¡Qué día más bueno!',
        '¡Busco un trébol de cuatro hojas para mi corderito!',
        '¡Qué ruido la vagoneta! Cada vez asusta al corderito.',
        'Luego voy al redil. ¡Anda, ven conmigo!',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Llueve! ¡Qué monas están todas juntitas en el cobertizo!',
        '¡Chubasquero amarillo! Según el corderito parezco una flor.',
        '¡Ay, un charco! ¡Je, je! ¡Voy a pisar otro!',
        '¡Los truenos los asustan! Me voy pronto a hacerles compañía.',
        '¡Tac, tac, tac en la capucha! ¡Cómo me gusta!',
        '¿Sin chubasquero? ¡Ven, que compartimos capucha!',
        '¡No salen hoy! La lana mojada pesa un montón.',
        '¡La lluvia no huele como la hierba! ¿Lo notas?',
        '¿Querrán los corderitos chapotear también?',
        '¿Saldrá el arcoíris? ¡Si sale se lo enseño a mis corderitos!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          '¡A comer! ¡En fila y sin quitaros nada!… Ni caso.',
          '¡Despacio, despacio! ¡Nadie te lo va a quitar!',
          '¡Mira, tiene la cara llena de pienso! ¡Ja, ja!',
          'La peque no cabe. ¡Le echo otro puñadito a escondidas!',
          '¡Reparte bien! Si no, las gordas se comen lo de las flacas.',
          '¿Echas un puñado? ¡Abre la mano, así!',
          '¡Cómo cruje al comer! Podría oírlas todo el día.',
          'Beeee. ¡Me ha dado las gracias! Yo la entiendo.',
          '¡A comer bien para crecer fuertes! ¿A que sí, a que sí?',
          '¡Eh, no me lamas! ¡Que ya no tengo pienso en la mano!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Llevo toda la mañana pensando en {item}!',
        '¡El corderito pide {item}! Bueno, yo.',
        '¡Con {item} daría tres vueltas de alegría!',
        '¡Escucha, escucha! ¡Hoy quiero {item}!',
        'Je, je… En secreto, espero {item}.',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tu regalo está colgado en el cobertizo. Recógelo cuando te pille de paso.',
        'Te he guardado un regalo. Sin prisa, cuando puedas.',
        'Eh, ¿aún no has cogido tu regalo? Lo tengo aquí.',
        'Todavía uso lo que me diste. Ahora me toca a mí. Ven a por lo tuyo.',
        'El regalo está listo. Cuando vengas, llámame a gritos.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Vaya, ya estás aquí. Siéntate donde quieras. La paja está blandita.',
        'Viejo Rubio se ha zampado dos comederos. Ja, ja, qué apetito tiene.',
        '¿Me sujetas la puerta? La bisagra se ha vuelto a aflojar.',
        'Con este calor, el ganado está tumbado. Yo haría lo mismo.',
        '¿Has comido? Tengo patatas asadas. Te doy una.',
        'He trenzado yo esta rienda. ¿A que es suave? Toca.',
        'Acabo de cepillarlo. Está tan a gusto que no para de gruñir.',
        'Sin prisa. Cuéntamelo con calma. Te escucho.',
        'Anoche llovió. Me levanté tres veces a mirar el cobertizo. Ni una gotera.',
        'Mira a ese, siempre arrimado al extremo. Es un cabezota.',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ja, ja, ¿también me has traído algo? No hacía falta.',
        'Deja que me limpie las manos. Huelen a forraje.',
        'Qué buen regalo. Gracias, gracias.',
        'Nunca sé qué decir con los regalos. El caso es que me alegro.',
        'Mira, hasta la vaca se acerca a curiosear. Ja, ja.',
        'Lo colgaré en el cobertizo. Así lo veo todos los días.',
        'Ay, con lo poco que hago yo, solo doy de comer al ganado.',
        'Vale, me lo quedo. La próxima vez te esperan todas las patatas asadas que quieras.',
        'Esto sí que es práctico. Me gusta.',
        'Gracias. No te quedes de pie. Siéntate un rato antes de irte.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Ja, ja, ja! ¡Esto sí que es bueno!',
        'Anda, ¿cómo sabías que quería esto?',
        'Lo dije de pasada y tú te lo tomaste en serio.',
        'Mira, tengo una sonrisa que no me cabe en la cara.',
        'Caray, yo pensaba buscarlo en el mercado después de la cosecha.',
        'Esta noche le pondré un puñado más al ganado. Que se alegren ellos también.',
        'Con los amigos como tú da gusto.',
        'Tengo que enseñárselo a Viejo Rubio. Seguro que se alegra.',
        'Soy torpe hablando, pero… ¡qué maravilla!',
        'Has cumplido ese capricho que tenía. Gracias de verdad.',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo. Recógelo si te pilla de paso.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sujétalo bien. Ve con cuidado.',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'He salido a tomar el sol. Hasta los huesos lo agradecen.',
        'Tardo lo mismo que paseando al ganado. O sea, un rato. Ja.',
        'Mira, comen y se tumban. Esas ovejas sí que saben vivir.',
        'Se está fresco en el estanque. Allí suelo trenzar riendas.',
        'Sin prisa. Vamos despacio. Hoy todo marcha bien.',
        'Esta piedra va bien para limar los cascos de Viejo Rubio.',
        'Con la hierba que hay junto al campo comen para días.',
        'Eh, huele a heno en el aire. Qué gusto.',
        'La vagoneta hace ruido un rato. Ya se ha hecho el ganado.',
        '¿Te has cansado? En ese montón de heno se está bien.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Llueve. El ganado ya está dentro. Salgo a echar un ojo.',
        'Me aprieta un poco. Ya el año pasado me apañaba con él.',
        'Llueve poco. Si la tierra bebe bien, sale buena hierba.',
        'Remendé el tejado hace un par de días. Ya no cala.',
        '¿Tú también a mojarte? Ja. Se ve que tenemos tiempo.',
        'Ve despacio, que resbala. Un mal golpe no vale la pena.',
        'La lluvia da sueño. Luego me echo una cabezadita.',
        'Con lluvia comen menos. Y yo me ahorro un poco de faena.',
        'Luego te aso una patata para calentarte las manos.',
        'Mira los círculos en el charco. Da paz, ¿verdad?',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Venga, a comer. Sin prisa, que hay de sobra.',
          'Echo más lejos para la cabezota de allí.',
          'Escucha cómo cruje. Da gusto verlas comer.',
          'Le he mezclado un poco de sal. Les gusta.',
          'Esa ya está llena y se cuela otra vez. Qué tragona.',
          '¿Echas un puñado? Sin prisa. Un gesto y listo.',
          'Comen con tantas ganas que me entra hambre a mí. Ja, ja.',
          'No os apretujéis, que hay para todas.',
          'Después de comer, que les dé el sol un ratito.',
          'Mira por dónde sopla. Ponte de ese lado para echar el pienso.',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Pues mira, hoy me gustaría tener {item}.',
        'Sin prisa. Si puedes, tráeme {item}.',
        '{item}… Ja, solo de pensarlo.',
        'El ganado come a gusto. Yo espero {item}.',
        'Me quito el runrún al decirlo: {item}.',
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Te he dejado tu regalo en el cobertizo junto al campo.',
        'Tu regalo está listo. Cuando vengas, mira también los brotes.',
        'Esta vez te regalo yo. ¿Esperamos a que llegues para abrirlo?',
        'Tengo tu regalo aquí. Ven cuando quieras.',
        'Me ha costado elegirlo. Ven a verlo.',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ya estás aquí. Cuidado con los pies, que aquí acaban de salir brotes.',
        'Mira esta hoja. Ayer estaba enrollada y hoy se ha abierto.',
        'El rocío de esta mañana aún no se ha secado. Se te van a mojar los zapatos.',
        'El tercer surco está más bajo. Me pregunto si será cosa de la tierra.',
        'Estas plantas amarillean un poco… Tú cuéntame. Luego las miro.',
        'Hoy hace buen sol. Los brotes se han puesto bien rectos.',
        'Agáchate. Desde aquí se ven las raíces nuevas.',
        'Parece que anoche hubo bichos. Han dejado mordisquitos en el borde de la hoja.',
        'Han salido cuarenta y dos. Solo faltan tres.',
        'El viento mueve el trigo en olas. ¿Lo oyes?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Es para mí? Espera, que tengo las manos llenas de tierra.',
        'Gracias. Hacía mucho que no me regalaban nada.',
        'Lo veré bien cuando vuelva. Ahora me da miedo mancharlo.',
        'Es precioso. Del mismo color que las flores recién abiertas.',
        'Gracias. Y los brotes van bien. Dos alegrías hoy.',
        '¿También tardaste mucho en elegirlo?',
        'Ya lo tengo. Lo pondré en el alféizar para verlo a diario.',
        'Ah… No sé qué decir. Gracias.',
        'Pensaba que hoy iba a ser otro día de mirar brotes.',
        'Me alegra que te hayas acordado de venir a verme.',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…Es eso. Lo he reconocido enseguida.',
        'Solo te lo mencioné una vez, junto al surco.',
        'Espera, déjame mirarlo bien… Sí que es.',
        'Lo quería desde hacía tanto que ya ni me atrevía a pensarlo.',
        'Yo… no sé qué decir. Se me humedecen los ojos.',
        'Te acordabas. De verdad que te acordabas.',
        'Lo miraré a diario, como a los brotes.',
        'Gracias. Es el mejor día de toda la temporada.',
        'Pensaba buscarlo después de la cosecha.',
        'Lo tengo entre las manos y el corazón me va un poco deprisa.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Te he dejado el regalo en el cobertizo. Acuérdate de cogerlo.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sujétalo bien. Míralo con calma cuando llegues.',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Al llegar al campo, me paro… Quiero ver los brotes otra vez.',
        'Oye al viento. Suena distinto en el trigo y en las hojas.',
        'La tierra del redil es un poco más oscura que la del campo.',
        'Una mariquita se posó en mi manga. La he dejado estar.',
        'Nubes finas. El sol da justo lo suficiente para las hojas.',
        'Qué bien va el musgo del estanque. Me he parado a verlo.',
        '…Si vas un poco más despacio, te alcanzo.',
        'Las hojas de ese árbol blanquean por debajo, últimamente.',
        'Me pregunto qué sembrar ahí la próxima temporada.',
        '¿Te gusta pasear por el patio? A mí me da calma.',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Llueve… Hoy los brotes beberán solos.',
        'La capucha me tapa los ojos. Apenas veo el campo.',
        'Oye. La lluvia suena distinta en la hoja y en la tierra.',
        'Con mucha lluvia se anegan los surcos bajos. Iré a verlos.',
        'Después de llover saldrán muchos brotes. Tengo ganas.',
        '…Se me han mojado los zapatos. La tierra también está mojada.',
        'Han salido las lombrices. Cuidado al pisar.',
        'Esta llovizna ablanda la tierra. Las raíces calan hondo.',
        'Desde el alero vi brillar las hojas limpias.',
        'Con la lluvia, el campo huele a tierra recién labrada.',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Riega al pie. En las hojas no.',
          'Vierte despacio. Que la tierra vaya empapándose.',
          'Estas beben rápido. Su tierra se seca antes.',
          '…Mira, se han levantado las hojas.',
          'Acabo este surco y se vacía la regadera.',
          'Mejor regar por la mañana. El sol aún no aprieta.',
          'Si te agachas, oyes cómo se filtra el agua. Apenas suena.',
          'A esta le doy un poco más. Ayer estaba mustia.',
          '¿Quieres probar? Baja el pico. Sin darle al brote.',
          'La tierra se oscurece cuando ya ha bebido.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…Hoy me gustaría tener {item}.',
        'Le he dado vueltas en el surco… {item}.',
        'Pondría {item} donde se vean los brotes.',
        'No te rías… Llevo días pensando en {item}.',
        'Los brotes piden agua. Yo… {item}.',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tengo tu regalo. Es sencillo y práctico.',
        'Tengo un regalo para ti. Ven a por él antes de que se estropee.',
        'Tu regalo está junto a la cesta de semillas. Si pasas por allí, llévatelo.',
        'Yo también te regalo algo. Toma.',
        'Está listo. Ven a por ello.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ya has llegado. Ojo con las semillas. No las pises.',
        'Se ha vuelto a aflojar el mango de la azada. Con una cuerda aguantará.',
        'Esta mañana se me cayó un puñado de semillas al surco. Me pasé un rato recogiéndolas.',
        '¿Comprar otra cesta? No. Remiendo la vieja y dura tres años.',
        'El puño de esa camisa necesita unas puntadas.',
        'Estas semillas las guardé el año pasado. Mejores que las de la tienda.',
        'Ajá. Si tienes algo que contar, cuenta. Si no, siéntate un rato.',
        'No tires ese trapo. Sirve para limpiar la azada.',
        'Va a llover. Tengo que guardar las semillas.',
        'No tires el pan al vapor que ha sobrado. Dámelo para las gallinas.',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? ¿Para qué gastarte el dinero? …Vale, lo cojo.',
        'Ajá. Gracias.',
        'Esto es resistente. Durará años.',
        'Lo voy a usar. Aquí no va a coger polvo.',
        'No tires el papel. Me sirve para envolver semillas.',
        '¿Has gastado de más? …Que no se repita.',
        'Está bien. Me lo guardo.',
        'Gracias. No se me dan bien los cumplidos.',
        'Ajá. Mejor de lo que hubiera comprado yo.',
        'Ponlo en la cesta de semillas. Está seca.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Esto… lo miré varias veces y nunca me decidí a comprarlo.',
        '¿Cómo lo sabías? Apenas lo dije entre dientes.',
        'Ajá. …Ajá. Bien. Gracias.',
        'Pensaba ahorrar hasta el año que viene.',
        '¿Cuánto te habrá costado? …Da igual.',
        'Tienes mejor memoria que yo.',
        'Voy a envolverlo en un trapo. Que no se golpee.',
        'Je… Esta vez sí que me alegro.',
        'Ya no tengo que darle más vueltas. Gracias.',
        'Lo usaré toda la vida.',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo. Ven a por él.',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sujétalo bien. No lo pierdas.',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Doy una vuelta y miro si se ha caído alguna semilla.',
        'Ese ladrillo viene bien para calzar la cesta de semillas.',
        'El estiércol de oveja, seco. Buen abono. No lo tires.',
        'Las plantas del estanque también valen para hacer abono.',
        'Ajá. Buen día, se secará pronto la tierra.',
        '¿Quién ha tirado esta cuerda? Aún sirve. Me la quedo.',
        'La grava que cae de la vagoneta vale para el camino.',
        'Ya que estoy, miro dónde cabe otro surco.',
        'Llevas un cordón suelto. Átalo, no te tropieces.',
        'Buen sol. Luego pongo las semillas a secar.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Bien, lluvia. Me ahorro acarrear agua.',
        'Lo hice con un saco viejo. Aguanta bien la lluvia.',
        'Semillas a cubierto. No se van a mojar.',
        'Los cubos del alero recogen agua para regar mañana.',
        'Hoy no se pisa el campo. Arreglaré la azada.',
        'Ajá. La tierra se ha empapado. Los brotes tienen para días.',
        'No pises el barro. Luego gastas agua en limpiarlo.',
        'Llueve fuerte. Debo soltar agua de la acequia.',
        '¿Sin chubasquero? Tápate con esta tela.',
        'Después de llover cuesta menos labrar.',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Al pie de la planta. Ni una gota perdida.',
          'Es agua de pozo. Gratis, pero hay que ahorrarla.',
          'Ajá. Este surco ya ha bebido. Al siguiente.',
          'Mucha agua pudre. Poca es trabajo en balde.',
          'La regadera tenía un agujero. Con cera aún sirve.',
          'Quita de ahí. Se te van a mojar los zapatos.',
          'Riega al atardecer. Se evapora menos.',
          'Estas han crecido bien. Valió el esfuerzo.',
          '¿Se ha ido agua al camino?… Qué pena.',
          'Riego este trozo y paro a respirar.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quiero {item}. …Nada más.',
        'Ajá. Me falta {item}. Qué gasto.',
        'Si te pilla de paso, tráeme {item}.',
        'He visto {item} mil veces. Aún tengo ganas.',
        'Cesta remendada. Ahora me ronda {item}.',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '…Regalo. Para ti.',
        'Ven. Tengo algo.',
        'El regalo, bajo la lámpara.',
        '…Llévatelo.',
        'Te esperaba. Tu regalo.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '…Ajá.',
        'La lámpara está encendida.',
        'Acabo de mirar dentro.',
        '…Has venido.',
        'Hoy se oye agua.',
        'El casco. Átalo bien.',
        '…Suenan las piedras.',
        'Siéntate.',
        '…Mecha cambiada.',
        'Tienes polvo en la cara.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '…¿Para mí?',
        '…Ajá. Gracias.',
        'Me lo guardo.',
        '…Bien.',
        'Déjalo junto a la lámpara.',
        '…Es bonito.',
        'Gracias. …De verdad.',
        '…Yo me lo guardo.',
        'Ajá. Me gusta.',
        '…La próxima vez te enseño los cristales.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡…!',
        'Esto. …Es esto.',
        '…Te acordabas.',
        'Llevaba tiempo queriéndolo.',
        '…Déjame mirarlo un rato.',
        '…Gracias. Gracias.',
        'Lo miraré a la luz.',
        '…Me gusta. Mucho.',
        'Yo… no sé qué decir.',
        '…Hoy no se me olvida.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '…Tu regalo. Ven a por él.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '…Ajá. Sujétalo bien.',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '…Fuera. Mucha luz.',
        'Viento. Más cálido que en la mina.',
        '…La vagoneta. En marcha.',
        'El mar. Suena como la mina.',
        'Esa oveja… Me mira.',
        '…Fuera. A dar una vuelta.',
        'Sol. Entrecierro los ojos.',
        'El estanque… Reflejos.',
        'Tú. También de paseo.',
        '…Hierba blanda.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '…Lluvia.',
        'El chubasquero. Gotea.',
        'Entrada. Vigilar el agua.',
        '…La lluvia. Suena bien.',
        'Resbala. Despacio.',
        'Lámpara. Bien tapada.',
        '…El agua. Siempre hacia abajo.',
        'Tú. Sin chubasquero.',
        'Llueve. En la mina, seco.',
        '…He pisado agua.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…{item}. Quiero.',
        'Yo… Quiero {item}.',
        '{item}… Hoy sí.',
        'Bajo el farol… {item}.',
        '…Eso. {item}. ¿Para mí?',
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tu regalo está en el segundo estante de herramientas. Recógelo cuando bajes.',
        'Tengo un regalo para ti. Búscame al salir de la mina.',
        'El regalo está listo. Ven a por él antes de que acabe el turno.',
        'Yo también tengo un regalo. Ven y te lo doy en persona.',
        'El regalo está en el cuarto de las lámparas. La puerta está abierta.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya has bajado? Ponte bien el casco primero.',
        'En la galería tres se filtraba agua. La he cerrado. No vayas por allí.',
        'La lámpara está recién llena. Durará todo el día.',
        'La herramienta que devolviste estaba en su sitio. Bien hecho.',
        'El séptimo tramo de vía estaba suelto. Acabo de apretarlo.',
        'En la entrada hace viento. Pasa y hablamos.',
        'Hoy hemos sacado dos vagonetas más que ayer. Bien.',
        'Ya terminé de revisar. Voy a descansar. Siéntate tú también.',
        '¿Estás durmiendo bien? Tienes ojeras.',
        'El cristal del farol tiene una grieta. Habrá que cambiarlo esta tarde.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Es para mí? Gracias. Primero cuelgo la lámpara.',
        'Recibido. Está muy bien hecho.',
        'Gracias. Lo dejaré en el cuarto de las lámparas para que no se golpee abajo.',
        'No me lo esperaba. …Gracias.',
        'Esto me vendrá bien. Muchas gracias.',
        'No tenías por qué gastar. Me gusta mucho.',
        'Gracias. Lo miraré con calma cuando acabe el turno.',
        'Ajá. Buena elección. Tienes ojo.',
        'Me lo quedo. La próxima vez que bajes, te acompaño un trecho.',
        'Gracias. Pocas veces se acuerdan de mí.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Es… lo que mencioné. Te acordabas.',
        'Llevaba dos meses buscándolo. Gracias.',
        'Un momento. Necesito un poco de tiempo. …Ya está.',
        'Pocas veces me alegro así. Hoy es una excepción.',
        'Es como me lo imaginaba. Y bien hecho.',
        '¿Has ido a buscarlo para mí? Tengo que darte las gracias como se merece.',
        '…Pensaba que nadie se acordaría.',
        'Lo primero que haré al acabar el turno será mirarlo.',
        'Voy a volver a mirarlo bajo la lámpara. …Sí, es.',
        'La verdad es que me entran ganas de sonreír.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está en el cuarto de las lámparas. Recógelo antes de acabar el turno.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ya es tuyo. Sujétalo bien.',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'He salido a respirar. Al principio deslumbra un poco.',
        'Ha vuelto la vagoneta. Hoy todas las vueltas, a tiempo.',
        'Mira al suelo al andar. En el patio también hay baches.',
        'La brisa del mar se agradece. Es más limpia que la de abajo.',
        'Hay una tabla suelta en el redil. Avisaré a quien toca.',
        'No conozco la faena de fuera. Me intriga verlos trabajar.',
        'Hay luz en el almacén. Alguien está contando existencias.',
        'Llevo el farol de día por costumbre. Así voy tranquilo.',
        '¿También de paseo? Bien. Evita la entrada de la mina.',
        'La tierra del campo es mucho más blanda que la de la mina.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Llueve. Revisaré la zanja junto a la entrada.',
        'Me dieron un chubasquero grueso en la mina. No cala.',
        'La vía está mojada. La vagoneta debe ir despacio.',
        'Evita la entrada. Con lluvia se aflojan las piedras.',
        'El farol está bien tapado. La lluvia no lo apagará.',
        'En la mina el ruido se amortigua. Fuera suena nítido.',
        'Evita el charco aunque parezca bajo. Puede tapar un hoyo.',
        'Hasta que escampe, me quedaré cerca de la entrada.',
        'Bájate la visera. Así no te entra agua por el cuello.',
        'Con este tiempo hay que bajar en compañía. Voy yo.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quisiera {item}. Cuando tengas tiempo.',
        'Quería comentarte algo. Busco {item}.',
        'Cerrar el turno con {item} sería ideal.',
        'Llevo tiempo buscando {item}. Aún sigo.',
        'Junto al farol queda sitio para {item}.',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Eh! ¡Aquí está tu regalo! ¡Mejor que el que me diste!',
        'Ya he elegido tu regalo. ¡Ven a por él y no digas que no te gusta!',
        '¡Esta vez regalo yo primero! ¡A ver si la próxima me ganas!',
        '¡Quieto ahí! ¡Aún no has cogido el regalo!',
        '¡El regalo está junto al vivero! ¡Date prisa o se lo lleva una gaviota!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya estás aquí? Hoy he recogido seis redes. ¿Cuántas más que ayer?',
        '¡Eh! ¿A ver quién reconoce antes este pez?',
        '¡Voy yo! Esa red pesa demasiado para ti.',
        'Ayer me ganó el viejo del este. ¡Hoy he ganado yo!',
        'Hay oleaje. Agárrate bien, que si te caes me voy a reír.',
        'Mira mis manos, llenas de marcas de cuerda. ¡Ja, ja, son mis medallas!',
        '¡Justo a tiempo! ¡Tira de esta cuerda conmigo!',
        'Hoy los peces vienen gordos. Ya verás.',
        'Esta mañana he nadado dos idas y vueltas. ¿Tú podrías?',
        '¿Quién ha amarrado mal el barco? …Ah, yo. Ja, ja.',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? ¡Así da gusto! ¡Acepto!',
        '¡Ja, ja! ¡Se te da bien elegir regalos!',
        '¡Gracias! Esta ronda te la llevas tú.',
        '¡Menudo regalo! Voy a presumir un poco de él.',
        'Oye, si me regalas algo así de repente, no sé ni qué decir.',
        '¡Ya está! La próxima te regalo algo mejor.',
        'Vale, tienes buen ojo. Lo admito.',
        '¡Gracias! Tengo las manos mojadas. Mételo en mi bolsillo.',
        'Me va a dar vergüenza… ¡Que no, ja, ja!',
        '¡Bien, bien! ¡Me gusta!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Es ese! ¿¡Cómo lo has encontrado!?',
        '¡Ja, ja, ja! He perdido. ¡Lo has encontrado antes que yo!',
        'Espera, que tengo que gritarlo. ¡Qué maravilla!',
        '¡Lo he buscado toda la temporada! ¡Sí que sabes!',
        '¡Me rindo! ¡Me ganas haciendo regalos!',
        '¡N-no estoy llorando! ¡Es la brisa del mar!',
        '¿Te acordabas? ¿De aquello que pedí a voces?',
        '¡Bien! ¡Hoy invito yo! ¡Y no se discute!',
        '¡Lo voy a colgar en la proa para que lo vea todo el muelle!',
        '¡Gracias! …Esta vez sí que me he quedado sin palabras.',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Tengo tu regalo! ¡Ven a por él!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Sujétalo bien! ¡Y si te gusta, dilo alto!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¡Hasta de paseo hay carrera! Una vuelta al patio. ¡Listos…!',
        '¡Mira el mar! Bonitas olas hoy, ¿eh?',
        '¡Una gaviota me quiso birlar la torta! ¡Menuda mirada le eché!',
        '¡Al pez gordo del estanque lo he bautizado Jefazo!',
        '¡Ja! Acabo de echar una carrera con una oveja. ¡Le he ganado!',
        '¡Qué buen sol! Luego me doy un chapuzón.',
        '¿Vas tan despacio por vagancia o porque vas pensando?',
        '¡Hasta con un pez a cuestas le gano a esa vagoneta!',
        '¡Mi voz es la que más suena aquí! ¿Alguien lo duda?',
        '¡Viene del mar! Qué bien huele este aire a sal.',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Los chubasqueros son de cobardes! Bueno… yo llevo uno.',
        '¡Esto no es nada! ¡En alta mar sí que llueve!',
        '¡Un charco! ¡A ver quién salta más lejos!',
        'Con lluvia suben los peces. ¡Luego izamos las redes!',
        '¡Oye cómo suena el mar! ¡Parece que me aplaude!',
        '¡Bien amarradas! He mirado las barcas. ¡No falta ni una!',
        '¡Vaya pinta! ¡Pareces recién salido del agua!',
        '¡Con lluvia no se zarpa! ¡Qué ganas tengo de salir!',
        'Ya van dos veces que vuela el gorro. ¡La próxima va al mar!',
        '¡A por conchas cuando escampe! ¡La playa estará llena!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          '¡A comer! ¡A ver quién nada más rápido!',
          '¡Ese se ha adelantado otra vez! ¡Es de los míos!',
          '¡Más lejos! ¡Mira hasta dónde llega mi puñado!',
          '¡Los lentos, que no me echen la culpa si pasan hambre!',
          '¡Todo bocas! ¡Qué jaleo, ni en el muelle!',
          '¿Echas un puñado? ¡A ver quién junta más peces!',
          '¡Comed, comed! ¡Qué orgullo veros bien hermosos!',
          '¡Ja, me ha salpicado en toda la cara! ¡Menudo carácter!',
          'No eches todo el pienso. Deja algo para los del rincón.',
          '¡Cómo se pelean! ¡Me recuerdan a mí en una carrera!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          '¡Se ha movido la boya!… Era el viento. ¡No vale!',
          '¡Nunca he perdido pescando y hoy tampoco!',
          'Chist, ni un ruido. ¡Va a picar el grande!',
          'Viento de cara e hilo torcido. ¡A ver de qué soy capaz!',
          '¡Me impaciento más que esperando a alguien! ¡Pica ya!',
          '¿Otra caña? ¡A ver quién pesca antes! El que pierde invita.',
          'Si no saco nada, ¡me quedo otra hora!',
          '¡Ha picado! ¡Vigila el cubo! ¡No te quedes ahí!',
          'Cebo nuevo. ¡Ahora me toca ganar!',
          '¡Qué fresquitas las olas en los pies! ¿Ya se habrán espabilado?',
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Quiero {item}! ¡Gana quien llegue antes!',
        '¡A ver cuánto tardas en traer {item}!',
        '¡Quiero {item}! ¿Se me oye o no?',
        'Tras recoger redes, ¡qué bien {item}!',
        '¡Todo el día pensando en {item}! He perdido.',
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tengo tu regalo. Como tardes más, se lo doy a los peces.',
        'Ven a por tu regalo, que ni con el remo puedo cargarlo.',
        'Tu regalo está en la cabina. Tranquilo, sigue seco.',
        'No te escondas, que el regalo es para ti. No muerde.',
        'Eh, tu regalo está tomando el sol conmigo.',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ya has llegado. Hoy los peces están más vagos que yo.',
        'He apostado con la tripulación a que vendrías. He ganado.',
        '¡Cuidado con el remo! …¿No te ha dado? Bien.',
        'Hace tanto viento que casi me manda a tierra. Ja, ja.',
        'Mira ese barco. Han tardado tres días en remendar la vela. Bonita, ¿eh?',
        'Te voy a contar un chiste… Bueno, ya te lo conté ayer.',
        '¡Han picado! …Ah, son algas.',
        '¿Ya te sale ese nudo? Pon las manos aquí y repetimos.',
        'Esta mañana me han guardado medio pan en el barco. Buena gente.',
        'Te has puesto moreno, ¿eh? Ya tenemos el mismo color.',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Anda, ¿para mí? Hoy me he levantado con buen pie.',
        'Gracias, gracias. No sé qué hacer cuando me tratan tan bien.',
        'Dejo el remo y lo cojo con las dos manos. Para que se vea que va en serio.',
        'Nada mal. Mejor que la bota rota que pesqué la otra vez.',
        'Gracias. Esta vez no hay chiste. …En serio.',
        'Lo voy a guardar en la cabina para verlo todos los días.',
        '¡Eh, tripulación! ¡Mirad qué me han regalado!',
        '¡Ja, ja! Pensaba que me ibas a pedir dinero.',
        'Vale, me lo quedo. Gracias.',
        'Ya te debo una sopa de pescado. Apúntalo.',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¿En serio? ¿Es eso? ¿De dónde lo has sacado?',
        'Vaya, ahora sí que no sé qué decir.',
        'A mí… normalmente no me faltan palabras…',
        'Lo he mencionado tantas veces que la tripulación ya estaba harta.',
        '¡Rápido, déjame ver! …¡Es de verdad!',
        '¡Hoy invito a sopa de pescado! ¡Para todo el muelle!',
        'Vas a hacer que llore. Y con el viento que hace en la costa…',
        'Lo colgaré en la proa como amuleto.',
        'Vale, ahora en serio: gracias.',
        'Mira, de la risa casi se me cae el remo.',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está en la cabina. Acuérdate de recogerlo.',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Sujétalo bien, que no se caiga al agua!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Estiro las piernas. Dejé el remo a bordo. También se cansa.',
        'Esa oveja tiene la misma cara de pasmo que mi compañero.',
        'El mar está tan plano que parece una torta. Le daría un bocado.',
        'La vagoneta. Vaya repiqueteo. Más puntual que mis chistes.',
        'En el patio se pisa más firme que en la barca. Ja, ja.',
        'Los peces me miran como si les debiera dinero.',
        'Se me acaba de ocurrir un chiste. Me falta el remate.',
        'Ve delante. Así no me pierdo y acabo otra vez en el mar.',
        'Tomo el sol y luego apaño las redes con más ánimo.',
        'Las gaviotas se pelean. ¿Medio? Mejor no, me ganarían.',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Los peces están en el agua y yo en la lluvia. Todos mojados.',
        'Me lo prestaron en el barco. Huele a salazón. No te acerques.',
        'Hoy no se zarpa. Están todos apretados jugando a las cartas.',
        'Mi capucha cala. Me llueve un poquito dentro del cuello.',
        'Oye. Parece que están echando alubias sobre la cubierta.',
        '¿Charcos? Ya me he mojado lo mío. Vamos por el lado.',
        'He amarrado las barcas con doble nudo. No te preocupes.',
        'Con la lluvia no se oyen las risas. Ideal para mis chistes.',
        '¿Sin paraguas? Métete en mi chubasquero… Uy, no cabemos.',
        'Sé dónde hay más conchas en la playa después de llover.',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          '¡A comer, a comer! En fila todos y sin colarse.',
          'Otra vez se ha adelantado el gordito. Cuídate, hombre.',
          'Con un puñado ya hierve el agua. Ja, ja.',
          'Mira cómo abren la boca. Yo al oír la campana de comer.',
          'Despacio, que si te atragantas nadie te da palmaditas.',
          'He probado el cebo… Es broma, no lo he probado.',
          'Los del rincón son tímidos. Les echo un poco más.',
          'Comed y creced. Cuando seáis grandes, acordaos de mí.',
          '¿Quieres darles de comer? No bajes la mano, que pican.',
          'Los del estanque son más dóciles. Llamas y vienen.',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Se hunde la boya… Ah, es la ola.',
          'Con la pesca se saca paciencia. Y, con suerte, cena.',
          'Con este viento, voy a pescar mi propio gorro.',
          'El otro día saqué una bota vieja. Hoy busco la pareja.',
          'Chist, los peces escuchan. Hablemos bajito.',
          'Hilo echado. Ahora les toca a los peces impacientarse.',
          'Siéntate en esa piedra. Ahí no te moja la ola.',
          'Me dio la caña un colega. Si no pican, culpa de la caña.',
          'Mientras esperamos se cuentan chistes. ¿Quieres uno?',
          'Si pillo un pez grande, te guardo la mitad de la sopa.',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hasta en sueños grito {item}. ¡De verdad!',
        'Con {item} me río hasta mecer el barco.',
        'La tripulación sabe que quiero {item}.',
        '¡{item}! Mejor que pescar un pez enorme.',
        'En serio, por una vez: quiero {item}.',
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Tu regalo! ¡Está en la mesa de trabajo! ¡Llévatelo!',
        'Ven a por el regalo, que tengo otro lote que vigilar.',
        'Tu regalo está listo y a dos pasos. Ven a por él.',
        'He tomado las medidas de tu regalo. Encaja justo.',
        '¡Eh, tu regalo! No me hagas perseguirte para dártelo.',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya estás aquí? Deja que mida esta pieza… Vale, dime.',
        'La máquina dos se ha vuelto a atascar. La he desmontado y montado una y otra vez.',
        'Espera, la medida está mal. Faltan dos divisiones.',
        'Ajá, deprisa, que tengo tres cosas a medias.',
        '¿Quién ha cogido mi calibre? ¡Que lo devuelva!',
        'Mira este diente, está desgastado. Hay que cambiarlo.',
        'Ja, casi me pillo la mano. Por los pelos.',
        '¿Comer? Aún no. Cuando termine.',
        'Fíjate, esta tuerca está floja.',
        'Justo a tiempo. Sujétame esta tabla.',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? ¡Vale, gracias!',
        'Tengo las manos manchadas de aceite. Déjalo ahí, luego lo cojo.',
        'Nada mal. Es bastante práctico.',
        '¡Gracias! Lo voy a abrir ahora mismo.',
        'Mmm, bonito. Está bien. Gracias.',
        '¿Cómo sabías que me faltaba esto?',
        'Gracias. Cuando vuelvas, te enseño a ajustar engranajes.',
        'Vale, me lo guardo. No te quedes ahí. Échame una mano.',
        'Ja, encima me traes algo. No hacía falta.',
        'Lo guardo en la caja de herramientas. Ahí estará seguro.',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Es esto! Lo medí y es de esta medida exacta.',
        '¿Cómo lo sabías? ¡Lo dije una vez!',
        'Espera, me limpio las manos… ¡Ya, dámelo!',
        '¡Hala, qué bien! ¡Llevaba un montón de tiempo queriéndolo!',
        'Me equivoqué, pensaba que no me estabas escuchando.',
        '¡Vale, paramos el trabajo cinco minutos!',
        '¡Gracias, gracias! ¡Me has ahorrado un viaje!',
        '¡Ya no sé ni dónde poner las manos! ¡Ja, ja!',
        'Vale, eres de lo que no hay. Lo admito.',
        '¡Lo voy a usar esta misma noche!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Tu regalo está listo! ¡Ven a por él!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Lo tienes? Bien. ¡Siguiente!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Doy dos pasos y vuelvo. ¡Aún queda faena!',
        '¿Qué ancho tiene? Diría un metro y pico. Luego lo mido.',
        'Esa rueda va torcida. ¿Oyes el traqueteo?',
        'El marco del redil está torcido. Que alguien lo enderece.',
        '¡Venga, más rápido! ¡También hay que cundir de paseo!',
        'Un poco de sol y vuelvo. Me pican las manos por trabajar.',
        'Han sacado un lote del almacén. Voy a ver qué tal está.',
        '¡Vaya viento! Por poco se lleva mi plano de trabajo.',
        '¿Va recto ese lindero? A ojo, apenas se desvía.',
        'No te quedes mirando. ¡Anda! Hablamos por el camino.',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Llueve! ¡Cierra las ventanas de Procesado, que cala la madera!',
        'Mangas largas. Ya les he dado dos vueltas y aún me estorban.',
        '¿Tanto charco? Hay que ensanchar la zanja un poco.',
        'Llevo el plano a cubierto. ¡Pobre de él como se me moje!',
        'Con lluvia todo va lento. Me subo por las paredes.',
        'No pises ahí. Cubre todo el empeine. Lo he medido.',
        'Cae a mares. Va para rato.',
        '¡No te oigo con la lluvia! ¡Habla más alto!',
        'Se me han mojado los zapatos. Los cambio y sigo.',
        'Con lluvia, toca engrasar más las máquinas. Apuntado.',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Voy al grano: ¡quiero {item}!',
        '¡Con {item} ya puedo acabar el trabajo!',
        '¡{item}! ¡He medido! ¡Solo falta eso!',
        'En marcha: hoy quiero {item}. ¿Lo pillas?',
        '¡Con {item} iría el doble de rápido!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ya he hecho tu regalo. Ven a por él cuando puedas.',
        'Te he dejado un regalo en la mesa de trabajo.',
        'Tu regalo está listo. Ven con calma, sin prisa.',
        'Cuando pases, llévate también tu regalo.',
        'Tengo algo que quiero regalarte. Te espero.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ya has llegado. Siéntate mientras doy este último golpe.',
        'Mira la junta. Con un par de golpes más se cierra.',
        'Aquí conviene ir despacio. Mira con calma.',
        'La madera de hoy está húmeda. Déjala secar antes de usarla.',
        'Si quieres aprender, empieza por coger el mazo. Relaja la mano.',
        'Mmm, esta pieza ha salido mal. No pasa nada. Repetimos.',
        'He afilado la cuchilla esta mañana. Ahora va mucho mejor.',
        'Escucha ese sonido apagado. Todavía no encaja.',
        'Hice esta espiga tres veces. La tercera quedó bien.',
        'Si te cansas, descansa un rato. Tengo té.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Gracias. Primero dejo el mazo.',
        'Qué buen trabajo. ¿Está hecho a mano?',
        'Gracias. Lo voy a usar a menudo.',
        'Tienes buen criterio al elegir. Me gusta.',
        'Un momento, que me sacuda el serrín de las manos.',
        'Gracias. …Recibo pocos regalos. No se me da bien esto de hablar.',
        'Lo pongo al lado del banco. Así lo veo al levantar la vista.',
        'Ajá. Es un buen regalo. Gracias.',
        '¿Has venido solo para esto? Vaya detalle. Siéntate un rato.',
        'Me lo quedo. La próxima vez te haré algo.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Es… lo que te conté. Te acordabas.',
        'Llevaba tiempo queriéndolo. …Gracias.',
        'Espera, déjame mirarlo bien.',
        'Está muy bien hecho. Se ve enseguida.',
        'Pensaba que tendría que ahorrar para comprármelo.',
        '…No sé muy bien qué decir.',
        'Dejemos el trabajo por un rato.',
        '¿Cómo lo has encontrado? Te habrá costado.',
        'Lo voy a guardar siempre.',
        'Me alegro más que cuando me sale bien una pieza.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está en el banco. Ven a por él.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sujétalo bien. Cuidado con los golpes.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo un poco. Al soltar la faena se aclaran las ideas.',
        'Qué regular está esa valla. La hizo alguien con paciencia.',
        'Ruedas de madera con hierro. Me gustaría verlas por dentro.',
        'Viento de mar. La madera coge humedad. Conviene acordarse.',
        'Anda sin prisa. El patio no se va a ir a ninguna parte.',
        'De esa rama saldría un buen mango. Aún no toca cortarla.',
        'Tu paso es más firme que cuando llegaste.',
        'Ese gozne chirría. Le falta aceite, pero sigue entero.',
        'Me calma llevar la cuenta de mis pasos cuando paseo.',
        'La oveja ha roído una esquina. Distingue la buena madera.',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Llueve. Ayer dejé la madera de Procesado cubierta.',
        'El chubasquero es tieso. Cederá con el uso, como un mazo.',
        'Oye la lluvia. La madera y la piedra suenan distinto.',
        'Hoy no cepillo madera, con tanta humedad. Haré faena fina.',
        'Ve despacio. Las losas tienen musgo y resbalan.',
        'El agua va al este. Ese lado queda algo más bajo.',
        'Con esta lluvia apetece sentarse y contar algo desde el inicio.',
        'Se ha mojado el bajo. Luego lo seco junto a la estufa.',
        '¿Tienes frío? Si quieres, siéntate junto a mi estufa.',
        'La madera se hincha tras la lluvia. Esperaré para encolarla.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Desde el principio. Hoy quisiera {item}.',
        'Quiero ver cómo han hecho {item}.',
        'Golpe, pausa… Solo pienso en {item}.',
        'Sin prisa. Si puedes, tráeme {item}.',
        'Quisiera {item}. …Así de sencillo.',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'El regalo está envuelto y limpio. Puedes cogerlo.',
        'Tengo un regalo para ti. Límpiate las manos antes de cogerlo.',
        'Lo tienes arriba, en la estantería. Está limpio.',
        'Tengo tu regalo preparado. Ven a por él.',
        'Tu regalo está cubierto. Cuando vengas, destápalo.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Quédate ahí. No te acerques al horno.',
        'Acabo de limpiarlo. Mira cómo brilla.',
        'El material de hoy viene muy limpio. No pasa a menudo.',
        'Tienes polvo en la manga. …No te lo sacudas aquí.',
        'Se me han empañado las gafas otra vez. Un momento.',
        'La mezcla de esta mañana ha quedado turbia. La he tirado.',
        'Ajá. ¿Necesitas algo?',
        '¿Te has lavado las manos? Entonces acércate y mira.',
        'Fíjate en el color. Qué transparente. Estoy satisfecha.',
        'Toca cambiar el trapo. Este ya no vuelve a quedar blanco.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? …Qué limpio está el envoltorio. Gracias.',
        'Ajá. Me gusta.',
        'Gracias. Lo guardo en el armario, a salvo del polvo.',
        'Espera, me quito los guantes.',
        '¿Lo has elegido tú? Bastante bien.',
        'Gracias. No se me ocurre mucho más.',
        'Bonito color. Muy puro.',
        'Acércamelo para que lo vea. …Ajá, ni un defecto.',
        '…Ajá. Me gusta mucho.',
        'Gracias. La próxima vez te enseño cómo sale del horno.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Es… lo que siempre he querido.',
        'No tiene ni un defecto. ¿Cómo lo has encontrado?',
        'T-tengo que limpiarme las manos primero.',
        'Voy a ponerlo en el estante más limpio.',
        '¿Te acordabas de que lo dije?',
        'Míralo al trasluz. Es transparente, como me imaginaba.',
        'Las gafas… Bah, voy a mirarlo sin ellas.',
        '¿He sonreído? …Puede ser.',
        'Esto no lo va a tocar nadie.',
        'Gracias. Hoy no enciendo el horno.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Te he dejado el regalo preparado. Ven a por él.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sujétalo bien. Que no se manche de polvo.',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo a respirar. Llevo toda la mañana limpiando.',
        'El patio… limpio. Salvo esa hoja.',
        'La vagoneta levanta polvo. No vayas detrás.',
        'Sal en el aire. Luego limpio las gafas.',
        'Las ovejas… monas. Un poco sucias.',
        'Qué clara está el agua. Me gusta así.',
        'Tienes barro. No pises por donde acabo de pasar.',
        'Un poco de sol. Para el trapo también.',
        'Ajá. Una vuelta y vuelvo.',
        'Esa losa es lisa. Si la limpias, te ves en ella.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Llueve. El aire ya no tiene polvo. Bien.',
        'Es nuevo. Anoche lo limpié.',
        'Barro en el chubasquero… Luego lo limpio.',
        'Hay humedad. Una pasada más a la encimera.',
        'No pises el charco… Sí, tú.',
        'Agua bastante limpia. Recogeré algo para lavar.',
        'Las gafas, llenas de gotas. No veo.',
        'Mmm. La lluvia suena tranquila. Me gusta.',
        'Barro en las suelas. Pondré un felpudo en Fabricación.',
        'Cuando escampe, el patio estará limpio. Espero.',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quiero {item}. Sin rastro de polvo.',
        'El cajón limpio espera {item}.',
        '{item}… A contraluz lucirá de maravilla.',
        'Fogón limpio. Ahora quiero {item}.',
        'Si tienes {item}, que nadie meta mano.',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tu regalo está listo. Lo he elegido yo, así que no falla.',
        'Ven a por tu regalo. He comprobado la calidad en persona.',
        'Tu regalo está junto al filtro. Ven a por él.',
        'Tu regalo. Llévatelo. Es de los buenos.',
        'También tengo uno para ti. Ven.',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya has llegado? Justo a tiempo para ver cómo ajusto el fuego.',
        'Mira el filtrado. ¿Es transparente? Dime qué ves.',
        'Esta jarra ha salido mejor que la de ayer. ¿Lo notas?',
        'Otro agujero en el guante. Habrá que remendarlo.',
        'Ayer un novato me dijo que era cuestión de suerte. Bah.',
        '¿Quieres aprender? Manos quietas y mira cómo lo hago tres veces.',
        'Como te pases un poco con el fuego, cambia todo el sabor.',
        'Llevo medio mes con esta jarra y aún no doy con el punto.',
        'Ya he entendido lo que me preguntaste la otra vez.',
        'Acércate. Desde aquí se ve bien el color.',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Mmm, no está nada mal.',
        'Gracias. Me lo quedo.',
        'Has mejorado el ojo, ja, ja.',
        'Deja que me quite los guantes. …Ya, dámelo.',
        'Está muy bien. Luego miraré bien los detalles.',
        'Gracias. Esto me va a venir bien.',
        'Ajá, buena elección. Está bien hecho.',
        '¿Lo has traído para mí? Vale, me acordaré.',
        'No lo has cogido al azar. Se nota.',
        'Gracias. La próxima vez te enseño algo nuevo.',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Es… ¡eso mismo!',
        '¡Bien! ¡Esta vez has dado con el auténtico!',
        'Lo busqué en varios sitios. ¿De dónde lo has sacado?',
        '¡Ja, ja! ¡Bien, bien! ¡Gracias!',
        'Déjame ver… Ajá, de buena calidad.',
        '¿Te acordabas de lo que dije? Qué detalle.',
        'Hoy estoy contento. Te enseño otro truco.',
        'Hasta me he olvidado del filtro. Primero quiero ver esto.',
        'Esto lo voy a dejar en herencia.',
        'Gracias. …No se me da bien hablar. Eso es todo.',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo listo. Ven a por él.',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sujétalo bien. Es de los buenos.',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo a andar. Hasta el filtro necesita reposar.',
        'Mira las franjas de color del mar. Como un buen filtrado.',
        'Me basta ver la vagoneta de lejos para juzgar la piedra.',
        '¿Clara, el agua? En mi opinión aún puede estarlo más.',
        'Pasear enseña. Descansa la vista, pero sigue oliendo.',
        'Todo lo que crece ahí acabará pasando por mi filtro.',
        '¿Miras a todos lados para aprender de mí? Bien.',
        'Buena luz para ver el color. Lástima no traer muestras.',
        'Me quito los guantes. Los dedos se me han quedado blancos.',
        'Dicen que solo sé vigilar el filtro. Bah, también paseo.',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'No bebas agua de lluvia. Parece limpia, pero trae impurezas.',
        'Lo elegí yo. Con este tejido tan tupido no cala ni gota.',
        'Con tanta humedad, el fuego debe arder más parejo.',
        'Mira el charco. Cuando el barro baja, el agua se aclara.',
        'Con tanto ruido, nadie me distrae. Así puedo pensar.',
        'Llueve con calma. Esto va para rato.',
        'Los guantes mojados no salen. Por eso no los llevo.',
        'Resbala. Ven tras de mí. Donde he pisado es firme.',
        'El aire de lluvia huele a tela de filtro recién lavada.',
        'Cuando escampe, tráeme una jarra. Verás lo que lleva.',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quiero {item}. De lo auténtico.',
        '¿Darás con {item} de verdad? Me fío.',
        'El filtro reposa. Yo pienso en {item}.',
        'Con {item}, te enseño otro truco.',
        'Bah… También tengo un deseo: {item}.',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Eh, tu regalo! Estantería tres, segundo estante. No cojas otro.',
        'Te tengo guardado el regalo. Llevo contando los días para que vengas.',
        'Tengo tu regalo. Ven a por él y firma aquí. Es broma.',
        'He separado tu regalo para que no se mezcle con las existencias.',
        'Ven a por tu regalo, que al final te cobro el almacenaje.',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Anda, ya estás aquí. ¿Buscas existencias o me buscabas a mí?',
        'Clic. Caja cuarenta y siete. Vale, dime.',
        'Hoy han llegado dos carros. Llevo toda la mañana contando.',
        'Alguien dijo que faltaban tres cajas. Resulta que había apuntado mal la cifra.',
        '¿Qué tienes en la mano? ¿Está registrado?',
        'Se ha vuelto a atascar el contador. Le falta aceite.',
        '¿Cuántas cajas hay hoy en el almacén? Si aciertas, te invito a un té.',
        'Ja, con esa cara seguro que vienes a pedirme algo.',
        'No te apoyes en esas. Acabo de apilarlas. Si caen, te toca recogerlas.',
        '¿Mucho lío? Lo normal. Dime, ¿qué pasa?',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Anda, gracias.',
        'Esto… no va en las cuentas, ¿no? Vale, me lo guardo.',
        'Vaya, tú sí que sabes quedar bien.',
        '¡Gracias! A ver, una unidad. Vale, no falta nada.',
        'Nada mal. Tienes ojo.',
        '¿Un regalo así de repente? A ver si quieres pedirme un favor.',
        'Recibido, gracias. Va a mi cajón.',
        '¿Lo has elegido tú? Mejor que si lo hubiera elegido yo.',
        'Gracias. La próxima vez que busques algo, te cuelo.',
        'Bien. Esto me gusta.',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Espera, ¿es… lo que te dije?',
        '¿Cómo lo sabías? ¡No se lo conté con detalle a nadie!',
        '¡Ja! Muy bien, esto sí que no lo tenía calculado.',
        'Se me ha olvidado hasta pulsar el contador…',
        '¡Llevaba mucho tiempo buscándolo! ¡Puse patas arriba todo el almacén!',
        '¡Gracias, gracias! ¡Hoy me da para contar otro carro!',
        'Vale, te anoto el favor en las cuentas. En las importantes.',
        'Normalmente hablo deprisa. Ahora no me sale nada.',
        'Con ese ojo, podrías venir a elegir mercancía conmigo.',
        'Lo voy a poner en el estante que más se vea. Así lo miro a diario.',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo. Ven a por él.',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Ya lo tienes? ¡Salida registrada!',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Clic. La duodécima oveja del patio. Por costumbre.',
        'De paseo con el contador. No se me está quieta la mano.',
        '¿Cuántos viajes lleva la vagoneta? Yo lo sé. Adivina.',
        'Todo lo de ahí acabará en el almacén. Voy fichándolo.',
        'Te he contado los pasos. ¿Quieres saber cuántos van?',
        '¿Los peces? ¡Esos no hay quien los cuente!',
        'Tomar el sol cuenta como descanso. No me quites el sitio.',
        'Tres recuentos en la barca: cinco personas a bordo.',
        '¿Quién apiló eso en la puerta? Está torcido. Lo rehago luego.',
        'A medio paseo me acordé de un apunte. Ya está en mi cabeza.',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Llueve. Voy a ver si hay goteras en el almacén.',
        'El contador va en el bolsillo. Si se moja, adiós clic.',
        'Clic. Quinto charco. ¡Hoy salen a montones!',
        'Con lluvia llega poco género. Por una vez salgo a pasear.',
        'Quita de la puerta. Como me salpique dentro, me oyes.',
        'Muchas gotas. No doy abasto para contarlas. Me rindo.',
        'Elevé las cajas. Aunque entre agua, no se empapan.',
        'Me sobra chubasquero. ¡Parezco una caja hinchada!',
        'Menos gente con lluvia. Así sí que cuadran las cuentas.',
        'Cuando escampe, ¿me ayudas con las cajas? ¡Hecho!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Clic. En la lista de hoy solo va {item}.',
        'No hay {item} en el almacén. ¿Tú tienes?',
        'He hecho cuentas. ¡Solo me falta {item}!',
        'Quiero {item}. ¿Corre de tu cuenta?',
        'No te rías. Tres recuentos y quiero {item}.',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Bueno… tu regalo. Lo tengo yo.',
        'Te he preparado un regalo… para cuando tengas un rato.',
        'Tu regalo está en la tercera fila del este. Yo… te llevo.',
        'Mmm, bueno, hay un regalo… Es para ti.',
        'T-tu regalo está listo. Ven a por él.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ah… Hola. ¿V-vienes a buscar algo?',
        'Bueno… Alguien ha movido cosas en la quinta fila. Ya las he puesto en su sitio.',
        'Mmm… Las cajas de hoy están todas en su sitio.',
        '¿Qué buscas? …Sé dónde está.',
        'B-buenos días.',
        'Esta caja acaba de llegar… Todavía no sé dónde ponerla.',
        'Yo… no estaba distraído. Estaba contando.',
        'No tienes que bajar la voz. Y-yo te oigo.',
        'Han movido unas cajas en el lado oeste… Nadie me ha avisado.',
        'Hoy… hace buen día, ¿verdad?',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿P-para mí? …Gracias.',
        'Ah… Yo… no sé qué decir.',
        'Mmm… Gracias.',
        'Lo voy a… guardar en mi estante.',
        'Esto… es precioso.',
        'Gracias… N-no suelo recibir regalos.',
        '¿P-puedo abrirlo ahora?',
        'Mmm. Lo… lo voy a guardar bien.',
        '¿Lo has elegido… para mí?',
        'G-gracias. ¿Me he puesto rojo?',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¿Es… es lo que quería?',
        '¿T-te acordabas? Solo lo dije una vez…',
        'Yo… yo… ¡Gracias, muchas gracias!',
        'Ah… Me tiemblan las manos.',
        'Siempre lo he querido, p-pero no me atrevía a pedirlo…',
        'Lo pondré en el estante del fondo, para que no lo encuentre nadie.',
        'Yo… creo que voy a llorar. N-no es de tristeza.',
        '¿Cómo lo has sabido? …No… no me salen las palabras.',
        'Gracias… Es lo m-mejor… lo mejor de este año.',
        '¿P-puedo abrazarlo? …Me refiero al regalo.',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'T-tu regalo lo tengo aquí…',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿L-lo tienes? Ah, bien.',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ah… Hola. Y-yo salía a respirar un poco.',
        'Esas cajas… Desde aquí también se ven bien apiladas.',
        'La oveja… Se acerca. ¿No morderá?',
        'Qué grande el patio… Más que el almacén. Se me hace raro.',
        'La vagoneta… Se oye hasta dentro del almacén.',
        'Qué ancho el mar… Me pone nervioso no poder contarlo todo.',
        '¿También paseas? Entonces… ¿vamos juntos?',
        'Esta piedra… Alguien la ha cambiado de sitio.',
        'El sol… Aprieta un poco. Y-yo me quedo a la sombra.',
        'Qué silencio junto al estanque… Me gusta.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ll-llueve… Las cajas están dentro. No pasa nada.',
        'El chubasquero… me queda grande. Se me bajan las mangas.',
        'La lluvia… Suena fuerte. ¿Me oyes hablar?',
        'Y-yo metí las cajas de la puerta. No se han mojado.',
        'Los charcos… Los rodeo. Los zapatos mojados hacen ruido.',
        'Con lluvia hay menos gente… Y-yo lo prefiero.',
        'No llevas chubasquero… ¿Q-quieres que te traiga uno?',
        'En el tejado… hay una gotera. Lo tengo apuntado.',
        'Las gotas en el chubasquero… Como golpecitos en la puerta.',
        'Hasta que escampe… me quedo un rato bajo el alero.',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'B-bueno… Quisiera {item}.',
        'Yo… Yo quiero {item}. ¿P-puede ser?',
        '{item}… Al fondo le he hecho sitio.',
        'N-no corre prisa… Con {item} me basta.',
        'En voz baja: {item}. ¿M-me has oído?',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Tu regalo está listo! ¿A que no adivinas qué es?',
        '¡Ven a por tu regalo! Quiero ver tu cara al abrirlo.',
        'Está en el tercer estante. Cuidado con los frascos de al lado.',
        'He apuntado tu regalo en el cuaderno: pendiente de recoger.',
        '¡Aquí está tu regalo! ¡Dime si te gusta cuando lo abras!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ya estás aquí! ¡Mira, este frasco ha cambiado de color!',
        '¿Por qué salen las lombrices cuando llueve? Llevo toda la mañana dándole vueltas.',
        'Espera, que lo anote… Ya está. Dime.',
        '¡El tercer ensayo ha fallado otra vez y el fallo es interesantísimo!',
        '¿A qué hueles? ¿Es algún cultivo nuevo?',
        'Chist, no muevas ese frasco. Está decantando.',
        'Anoche soñé que hacía un experimento. Lo apunté en cuanto me desperté.',
        '¿A ti te parece azul o morado?',
        'Ya he llenado el cuaderno otra vez. Tengo que buscar otro.',
        '¿Has visto algo raro últimamente? ¡Cuéntamelo!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? ¿Qué es, qué es?',
        '¡Hala! ¿Sabes cómo está hecho?',
        '¡Gracias! ¿Lo puedo anotar? ¡Solo una línea!',
        '¡Qué bonito! ¿Cómo habrán conseguido este color?',
        '¿Cómo se te ha ocurrido regalarme esto?',
        '¡Gracias! Lo voy a poner junto al cuaderno.',
        'Primero lo huelo… Mmm, qué bien huele. ¡Gracias!',
        'Espera, que haga sitio. Tengo la mesa llena de frascos.',
        '¡Ay, qué alegría! ¿Volverás otro día?',
        '¡Gracias! Lo llevo a la ventana a ver qué aspecto tiene al sol.',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Ah! ¡Es eso! ¿Dónde lo has encontrado?',
        '¡Lo dibujé en el cuaderno! ¡Mira esta página!',
        'Espera, que me calme… ¡No puedo!',
        '¿Cómo sabías que lo quería? ¿Te lo dije?',
        '¡Qué alegría! ¡Tengo que apuntarlo ahora mismo!',
        '¡Lo voy a poner en el centro de la mesa de ensayos!',
        'Llevaba un montón de tiempo buscándolo. ¡Un montón!',
        '¡Gracias! ¡Hoy dejo todos los experimentos!',
        'El corazón me va deprisa… ¿Anoto esto en el cuaderno?',
        '¿Me has leído las notas? …¿No? ¡Entonces sí que tienes ojo!',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Tengo tu regalo! ¡Ven a por él!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Ya lo tienes? ¡Dime si te gusta!',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¡Pasear es observar! Esa hormiga carga algo más grande que ella.',
        '¿De dónde salen los círculos del agua? ¿Los peces o el viento?',
        '¡Guardé unas hojas! Las voy a prensar en el cuaderno.',
        '¿Por qué pastan siempre en la misma dirección? ¿Lo sabes?',
        '¡Igual hay algo nuevo entre las piedras de la vagoneta!',
        '¡El mar pasa de azul a verde! Tengo que anotarlo.',
        '¡Esa flor no la conocía! Ah, sí… Es el ángulo.',
        '¡Tu sombra se ha acortado mucho desde esta mañana!',
        '¡He contado al menos siete sonidos distintos en el patio!',
        '¡No te muevas! ¡Tienes un bicho nuevo en el hombro!',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Llueve! ¡Han salido las lombrices! Voy a contarlas.',
        '¡Cada gota hace un círculo dentro de otro! ¡Qué bonito!',
        'El cuaderno está a cubierto. ¡Pero quiero apuntarlo ya!',
        '¿A qué sabe la lluvia? A nada, parece. ¡Lo apunto!',
        '¿Por qué son redondas las gotas de las hojas? ¡Mira!',
        '¡Qué calor con esto! Pero el cuaderno tiene que ir seco.',
        '¡Han salido los caracoles! ¿Adónde irán?',
        '¡He recogido agua de lluvia! A ver qué lleva.',
        '¿Cuánto tarda el trueno tras el rayo? ¡Lo estoy contando!',
        '¿Habrá arcoíris? ¡Quiero medirlo de lado a lado!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Quiero estudiar {item}! ¡Hoy mismo!',
        '¡Dibujé {item} de oídas!',
        '¿Qué se siente al tocar {item}? ¡Dime!',
        '¡Con {item}, la mesa de pruebas a punto!',
        '¡Espera, ya sé! ¡Quiero {item}!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¿Eh? Ah, el regalo. Está al lado del cuaderno. Cógelo.',
        'Tu regalo está listo. …¿No me he equivocado de día?',
        'Tengo un regalo para ti. He comprobado que es el tuyo.',
        'El regalo… ¿Dónde estaba? Ah, aquí. Ven a por él.',
        'Te he preparado un regalo. Puedes recogerlo.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Mmm… Ah, ya estás aquí. Perdona, estaba pensando.',
        '¿Dices que es casualidad? ¿Por qué da lo mismo la tercera vez?',
        'Ah, un momento. Esta cifra no cuadra.',
        'Bajo la lupa se bifurcan los nervios de esta hoja. Mira.',
        'Revisé y descarté la conclusión de ayer. Menos mal.',
        '¿Eh? ¿Qué has dicho? …Ah, me he vuelto a distraer.',
        'Llevo tres días pensando en este problema y aún no lo entiendo.',
        '¿Tienes pruebas? …¿No? Pues investiga un poco más.',
        'Me queda la última página del cuaderno y la mitad de las preguntas.',
        'Siéntate. …Quiero decir, hay una silla ahí.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Eh? ¿Para mí? …Gracias.',
        'Ah, casi no me doy cuenta. Gracias.',
        'Esto… Déjame verlo. Mmm, nada mal.',
        'Gracias. Primero dejo el cuaderno.',
        '¿Por qué has pensado regalarme esto? …Da igual. Gracias.',
        'Está hecho con mucho detalle. Voy a coger la lupa.',
        'Gracias. Perdona, estaba pensando en otra cosa.',
        'Recibido. …Ah, me alegro un poco.',
        'Esto me va a servir. Gracias.',
        '¿Te acuerdas de mí? …Quiero decir, gracias por acordarte.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¿Es… lo que mencioné?',
        'Espera, que lo compruebe. …Sí, es ese.',
        'Je, je… Perdona, me he reído.',
        'Pensaba buscarlo al terminar la investigación.',
        '¿Cómo lo sabías? Solo lo apunté en el cuaderno.',
        'Necesito… un rato para ordenar mis ideas.',
        'Llevaba mucho tiempo esperando esto. Gracias.',
        'Dejemos por ahora la pregunta de hoy.',
        'No sé cómo darte las gracias. …De verdad que no.',
        'Mmm… Gracias. Lo guardaré siempre.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está al lado del cuaderno. Ven a por él.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Lo tienes? …Ah, bien.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Mmm… Paseo. También pienso. Sobre todo, pienso.',
        'Esa oveja para siempre ahí. ¿Casualidad? Miraré otro rato.',
        'El intervalo entre olas… Ah, perdona, ya cuento otra vez.',
        '¿A qué se parece esa nube? A un problema sin resolver.',
        'La rodera está más honda que ayer. Iré a medirla.',
        '¿Cuánto cambia el agua del alba a la noche? Falta medirlo.',
        '¿Cuánto llevo aquí de pie? Ah… ¿Tanto?',
        'Las hojas salen enfrentadas. Eso creo. Volveré a mirar.',
        'Pasear ayuda a pensar. Es de lo poco que he comprobado.',
        'Tú por la izquierda, yo por la derecha. No hay motivo.',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Lluvia… Sí, lluvia. No me había dado cuenta.',
        'Me avisaron para que me pusiera esto. Ah, menos mal.',
        'Cada gota suena distinto al caer. Causa por determinar.',
        'No puedo escribir ahora. Lo apunto aquí, en la cabeza.',
        'La forma del charco delata el desnivel. El patio no es llano.',
        '¿Lloverá hasta la tarde? ¿En qué te basas?… Sí, las nubes.',
        'Con una gota se empaña la lupa. Así no se ve bien.',
        '¿Que estoy en un charco? Ah… Con razón tengo frío en los pies.',
        'La lluvia ayuda a concentrarse. A mí, por lo menos.',
        'Cuando escampe, veré qué ha brotado de la tierra.',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quisiera {item}. …Está comprobado.',
        'Mmm… {item}. No pienso en mucho más.',
        'Anoté {item} con tres interrogantes.',
        'Con {item} saldríamos de dudas. Creo.',
        'Je, me da apuro. Hoy me ronda {item}.',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Eh, que te pasas. Ese regalo lleva tu nombre.',
        'Llevo un buen rato guardándote el paquete del cordel azul. Ven a por él.',
        '¿Tienes las manos libres? Es tu regalo. No lo suelto hasta que lo sujetes bien.',
        'Me acuerdo del color que dijiste que te gustaba. Abre el regalo y verás.',
        'Aquí está tu regalo. Cuando lo recojas, voy a atender a los clientes.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Te he reconocido por los pasos. Siempre rozas dos veces el umbral al pasar.',
        'Dame la mano. Ya te enseñé este nudo, ¿no? …Venga, te lo enseño otra vez.',
        'La etiqueta azul va hacia fuera para que la vea quien lo lleve. Toma, ya he girado la tuya.',
        'La silla está libre. Siéntate, que solo de verte ahí de pie me duelen las piernas.',
        'Escribiste con una letra diminuta la otra vez. Menos mal que conozco tu letra.',
        '¡Mira cómo traes las suelas! Sécalas en el trapo de la puerta. No quiero que te caigas aquí.',
        'No te vayas aún, que la esquina pincha. La doblo hacia dentro… Listo, toma.',
        'No he leído la carta. El sello se estaba abriendo y solo lo apreté un poco.',
        'He probado el nudo que me enseñaste. Queda bien firme… Solo lo voy a decir una vez.',
        '¿Ya has vuelto? El té estaba muy caliente. Te lo he servido para que se enfríe.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Destinataria: Quili? …Ah, yo. Lo he leído por costumbre. Gracias.',
        'Me lo has puesto delante tan de repente que creía que era mercancía. Espera, que lo coja bien.',
        'Si lo dejo en el mostrador, lo toquetea todo el mundo. Ni hablar. Dámelo.',
        'Vale, vale, ya lo tengo. No corras. Aún me queda darte las gracias.',
        '¿Has dado todo ese rodeo para traérmelo? Pasa a beber agua antes de irte.',
        'Mmm, no tienes mal ojo. …Está muy bien, de hecho. Me lo llevaré a casa.',
        'Eh, ¿quién dice que no me gusta? Acabo de limpiar la mesa. Antes de ponerlo, que se seque.',
        '¿Lo has elegido tú? Con razón tiene otra pinta que lo del estante. Me gusta.',
        '¿Qué tiene de malo guardarlo en el cajón? Ahí pongo mis cosas personales.',
        'Ya tengo el regalo. ¿De qué te ríes? …Vale, a mí también me hace ilusión.',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Es eso! …¿He gritado tanto? Es que llevo días buscándolo.',
        'Lo mencioné una vez desde el mostrador. ¿Te acuerdas hasta de lo que dije entre dientes?',
        '¡Dámelo, no lo levantes tanto! Aquí delante tienes a quien lo quería.',
        'Ese hueco en el cajón era para esto. Vale, lo has adivinado. Llevaba tiempo esperándolo.',
        'Pensaba darte las gracias con calma. Mira, tengo hasta la etiqueta al revés.',
        'No preguntes si me gusta. Mírame, ¿no se me nota la sonrisa?',
        '¿Cómo lo has encontrado? ¿Qué tal el camino? …Acércate, quiero oírlo desde el principio.',
        'Ya puedo guardar la lista de deseos. Pondré tu nombre en el reverso.',
        'No lo cambio por nada. Lo has elegido para mí. ¿Qué más hay que decir?',
        'Sí, es lo que más quería. Gracias. …Eso sí que te lo digo otra vez.',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Te he guardado ese paquete. Llévatelo, que si no seguiré pendiente.',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'He dejado fuera el cabo del cordel. Tiras y se abre. …Si te gusta, dímelo luego.',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo al sol… No vagueo, que ya he atado los paquetes.',
        'Qué nudo tan feo en el redil. Lo he vuelto a atar.',
        'La lona de la vagoneta no cubre bien… Anda, voy yo.',
        'Vaya viento. Se te ha subido el cuello. Quieto, te lo bajo.',
        '¿Por qué me sigues?… Bueno, venga, vamos juntos.',
        '¿Quién tiene flores? Se huelen hasta en el mostrador.',
        'Esa piedra es el mejor asiento. No me digas que no lo sabías.',
        'Yo no te estaba esperando. Justo salía, y ya.',
        'Tengo un caramelo. Solo uno… Anda, toma.',
        'Esas cajas tienen la etiqueta torcida. No puedo ni mirarlas.',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ya tapé la mercancía antes de salir. No te preocupes tanto.',
        '¿Tengo la capucha torcida?… Podías haberlo dicho antes.',
        'Otra vez sin chubasquero. Hala, arrímate a mí.',
        'Con lluvia todo tarda. A ver qué les digo cuando me apuren.',
        'Vaya charcos. Pisa donde piso yo. No te quedes atrás.',
        'La lluvia sobre los paquetes… Se me encoge el estómago.',
        'Me até el cordón con doble nudo. ¿Y tú, qué?',
        'Suena bien la lluvia… No he dicho que quiera quedarme.',
        'Cámbiate los zapatos al volver, que te vas a resfriar.',
        '¿Un té en el mostrador cuando escampe? Ya que estamos…',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Qué va, no pienso en {item}… Bueno, algo.',
        'Aquí pone {item}. …¡Ni se te ocurra leerlo!',
        'Tengo un hueco en el cajón para {item}.',
        'Si me traen {item}, me esmero con el nudo.',
        '¿Que qué quiero? {item}. …No lo repito.',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Pásate antes de irte. Te prometí un regalo y ya lo tengo.',
        'El regalo está sellado. Tu nombre figura como destinatario.',
        'Tu regalo está bajo el mostrador. Ven y te lo doy en mano.',
        'Recibí tu regalo la última vez. Me he acordado de corresponderte.',
        'Tu regalo está listo. Ven cuando te venga bien. Aquí estaré.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ya estás aquí. Siéntate, te he guardado la silla.',
        'Habla con calma. Aún no cierro la carpeta.',
        'Esta mañana una señora habló media hora para pedir solo una bolsa de sal.',
        'Esta tarde va a llover. Voy a tensar otra vez la lona.',
        'Este pedido se ha mojado. Tengo que repasar los datos con el cliente.',
        'El envío de ayer llegó a tiempo. Me he quedado tranquilo.',
        'Ajá, dime. Te escucho.',
        'Un niño preguntó por su paquete. Aún no había llegado. Esperé un rato con él.',
        'Hoy hablas poco. ¿Te has cansado?',
        'Se ha acabado el lacre. Esta tarde tengo que reponerlo.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? …Gracias. Primero dejo la carpeta.',
        'Pensaba que venías a hacer un pedido. Gracias.',
        'Mmm, me lo quedo.',
        'Gracias. Lo pondré en el alféizar cuando llegue a casa.',
        'Lo has envuelto con cuidado. Yo también lo abriré con cuidado.',
        'Has hecho un viaje para venir. Siéntate un rato antes de irte.',
        'Gracias. …Seguramente sonreiré todo el camino a casa.',
        'Está muy bien. Gracias.',
        '¿Lo has elegido tú? …Me gusta mucho.',
        'Gracias. Recordaré que me lo regalaste tú.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Esto… ¿Cómo has…?',
        '¿Qué… qué iba a decir?',
        'Es eso. …Llevaba mucho tiempo esperándolo.',
        'Perdona, ahora mismo… no me salen las palabras.',
        'Solo lo mencioné una vez. Te has acordado.',
        'De pequeño hubo algo que no llegó. Esta vez… sí.',
        'Gracias. Yo… gracias.',
        'Deja que lo mire un rato. Solo un instante.',
        'Tengo que sentarme. …Siéntate tú también.',
        'Hoy me tomaré más tiempo con los pedidos.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'El regalo está sellado. Ven a por él.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ya lo tienes. …Bien.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Dejé la carpeta en el mostrador. Qué raro ir sin nada.',
        'No hay prisa. Si quieres contarme algo, te escucho.',
        'Veo salir la vagoneta y me acuerdo de qué lote toca enviar.',
        'Hay un barco allí. Volverá de hacer una entrega.',
        'Una oveja me baló. Esperé a que acabara y seguí andando.',
        'Por este camino pasan más carros que por los demás.',
        'Con sol podemos llevar la mercancía sin lona.',
        '¿Mucho trabajo últimamente? Acuérdate de descansar.',
        'Han sacado más cajas. La tarde estará entretenida.',
        'Junto al estanque hay calma para acabar de pensar una frase.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Llueve. Antes de salir revisé la lona dos veces.',
        'Llevas el cuello abierto. Te lo abrocho, si quieres.',
        'La lluvia retrasa las entregas. Avisaré con tiempo.',
        'Sin prisa. Con lluvia se anda despacio. Voy contigo.',
        'El carro salpica al pasar por charcos. Ponte más acá.',
        'Con la lluvia no te he oído bien. ¿Puedes repetirlo?',
        'Llueve sin pausa. No creo que escampe antes de la tarde.',
        'Hoy hay pocos pedidos. Acabaré los sellos de cera.',
        '¿Zapatos mojados? Hay un trapo seco tras el mostrador.',
        'Da gusto oírte bajo la lluvia. Hoy el patio está en calma.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Déjame decirlo entero. Quisiera {item}.',
        'Sin prisa. Si tienes tiempo, quisiera {item}.',
        'Llevo días esperando {item}.',
        '…{item}. Perdona, pensaba en voz alta.',
        'Con {item}, hoy sería un buen día.',
      ],
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Tu regalo! ¡Cógelo, que es gratis!',
        'Eh, te he guardado un regalo. No te cortes.',
        'Tu regalo está arriba del expositor. Lo de ese estante no se vende.',
        '¡Ven, ven, tu regalo! Esta vez pongo yo el dinero, ja, ja.',
        'Te he traído tu regalo del norte. ¡Rápido, cógelo!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ya estás aquí! ¿Qué buscas hoy? Te digo el precio de primeras.',
        '¿Esto? Te lo dejo a precio de coste. Que quede entre tú y yo.',
        'Alguien ha intentado colarme cobre por plata. Ja, ¿qué se cree, que no veo?',
        'Llevo tres días de camino. Tengo las suelas gastadas.',
        'Con esa mirada, algo te habrá gustado. ¡Cuéntame!',
        'Ha llovido mucho en el norte este año. Bastantes cosas han subido de precio.',
        '¿Vas a regatear? Vale, dime cuánto ofreces.',
        'Siéntate un rato. Me venía bien descansar los pies.',
        'Toca esta tela. Es de la buena. No te engaño.',
        '¡He abierto temprano y ya he cerrado tres tratos!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Ja, ¿tengo que darte cambio?',
        '¡Gracias! Vas de frente. Eso me gusta.',
        '¡Menudo regalo! Esto no va al expositor.',
        'Anda, es mejor que lo que tengo a la venta.',
        '¡Me lo quedo! La próxima vez te redondeo el precio a la baja.',
        '¡Gracias! Justo me faltaba esto. ¿Cómo lo sabías?',
        'Ja, ja, un regalo de repente. Tendré que ver si es auténtico.',
        'Vale, me lo quedo. No se vende.',
        'Gracias. Ha merecido la pena el viaje.',
        'Tienes buen ojo. Cuando puedas, ayúdame a elegir mercancía.',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Hala! ¡Era esto! ¿Dónde lo has encontrado?',
        '¡He pasado por tres pueblos y no lo encontré!',
        '¡Caray! ¡Encuentras mejores cosas que yo y eso que me dedico a esto!',
        'Espera, déjame ver… ¡Es auténtico! ¡De verdad!',
        '¡Esto no lo vendo por nada del mundo, paguen lo que paguen!',
        '¡Ja, ja, ja! ¡Cierro el puesto por hoy!',
        'E-esta vez sí que me has dejado de piedra.',
        '¿Te acordabas de aquello que dije? ¡Casi se me había olvidado!',
        'Vale, con gente como tú da gusto hacer amistad.',
        '¡Gracias! Tengo que guardarlo bien para que no se estropee por el camino.',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Tengo tu regalo! ¡Ven a por él!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Sujétalo bien! Tranquilo, es gratis.',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hay gente en el puesto. Voy a dar una vuelta y ver precios.',
        'Lo de este patio se vende bien en el pueblo. A buen precio.',
        'La lana de este año es buena. Lo veo de un vistazo.',
        '¿Qué trae ese barco? Voy a echarle el ojo antes que nadie.',
        'Eso de la vagoneta vale el doble en el norte. Palabra.',
        'No me sigas sin más. Si buscas algo, dilo.',
        'He rodado mucho mundo. Este patio está entre los mejores.',
        'Han querido regatearme. ¡Ja! Ni por asomo.',
        'Volveré por el este. Dicen que allí escasea el buen género.',
        'Con este sol, aireo el género y se le ve mejor el brillo.',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Llueve. Ya tengo el puesto tapado. No falta ni una pieza.',
        'Con lluvia se vende poco. Me viene bien para descansar.',
        'Cambié este chubasquero en el sur. No cala nada. Buen género.',
        'Con estos caminos dejaré el viaje para un par de días más.',
        '¿Sin chubasquero? Tengo uno barato para ti… Es broma.',
        'En cuanto llueve, suben algunos precios. Lo tengo calado.',
        'No pises charcos. Con los pies mojados no se llega lejos.',
        'Quien compra con lluvia va en serio. Le doy precio justo.',
        'De tanto viajar, he andado más con lluvia que con sol.',
        'Al escampar saco el género nuevo. Tú eliges primero.',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          '¡Mirad, mirad! ¡El buen género vuela!',
          '¡Eh, no solo miréis! ¡Tocad y veréis la calidad!',
          '¡Oye, tú, sí! ¡Acércate y mira!',
          '¡Precios a la vista y sin engaños!',
          'Para pregonar bien, voz clara y ojo avizor.',
          'Ya ha mirado tres veces. Ese viene seguro.',
          '¿Me ayudas a llamar a gente? Te doy tu parte. ¡Ja!',
          '¡Mercancía recién llegada del norte! ¡Solo queda esto!',
          'Aunque me duela el brazo, saludo. Así hay ambiente.',
          '¡Acercaos a mirar, compréis o no!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Voy al grano. ¡Hoy quiero {item}!',
        'Tres pueblos sin dar con {item}. ¿Tienes?',
        '¡Vi {item} y me decidí al instante!',
        'Al grano. ¿Tienes {item}? Me interesa.',
        'Me gustaría llevarme {item} a la vuelta.',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He pesado tu regalo. Va bien servido. Ven a por él.',
        'Tengo un regalo para ti. Gratis y sin regateo.',
        'Tu regalo está en la caja. Le he puesto la balanza encima.',
        'Ven a por tu regalo, que si pasa mucho tiempo me va a dar pena dártelo.',
        'El regalo está listo. Llévatelo cuando pases por aquí.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ya estás aquí. Acabo de limpiar la balanza. Mira cómo brilla.',
        'Buen tiempo. Las ventas… van tirando. Ja.',
        '¿Alguna vez te has pesado? …Es broma.',
        'Me pilló la lluvia por el camino. Me refugié bajo un árbol con la balanza.',
        '¿Te interesa esto? Sin prisa, míralo bien primero.',
        'Siéntate. Tengo té, aunque está frío.',
        'Ayer me quisieron colocar una pesa falsa en un trueque. Mandé al tipo a paseo.',
        'Llevo diez años con esta balanza. Es más precisa que yo.',
        '¿Qué quieres saber? Te cuento lo que sepa.',
        'Ja, otra vez por aquí. ¿Me echabas de menos a mí o a mi mercancía?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Habrá que pesarlo… Es broma. Gracias.',
        'Buen regalo. Gracias.',
        'Anda, no suelen regalarme nada. Hasta la balanza se ha quedado parada.',
        'Gracias. Al fondo de la caja. No se vende.',
        'Bien elegido. Tienes ojo para el comercio.',
        'Me lo quedo. La próxima vez te tendré el té caliente.',
        'Gracias. …Esta vez va en serio.',
        'Así voy a deberte un favor. De acuerdo, queda apuntado.',
        'Nada mal. El peso justo.',
        'Gracias. Lo guardaré y me lo llevaré de viaje.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ja… Esto, ¿de dónde lo has sacado?',
        'Llevaba años buscándolo. Lo encontraste a la primera.',
        'Normalmente tengo labia. Hoy no me sale nada.',
        'Voy a pesarlo… Mejor no. Me da pena soltarlo.',
        'Gracias. …Necesito un momento.',
        'Pensaba buscarlo en mi próximo viaje al sur.',
        '¿Te acordabas de lo que dije de pasada?',
        'Bien, bien. Hoy te invito a vino.',
        'Lo voy a colgar junto a la balanza para verlo todos los días.',
        'Vale, esta vez has ganado. No me queda nada que decir.',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está en la caja. Ven a por él.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sujétalo bien. Pesa lo suyo.',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'La balanza se queda al cargo. Voy a estirar las piernas.',
        'Esa oveja está bien cebada… Yo no compro animales vivos.',
        '¿Cuánto cabe en la vagoneta? A ojo casi lo clavo.',
        'Brisa salada. Toca limpiar la balanza de latón.',
        'Un paseo aquí sienta mejor que un día entero de camino.',
        'Ah, estás aquí. Quería comentarte… Vaya, se me ha ido.',
        'El cultivo está parejo. Se vende sin tener que escoger.',
        '¿Más género en el almacén? Se sabe por los pasos.',
        'Al sol se calienta hasta la balanza. Y se habla más suave.',
        'Despacio, a mi edad… Es broma, que aún no soy viejo.',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Llueve. Abrigué la balanza. Va más arropada que yo.',
        'Es viejo, con dos remiendos, pero aguanta bien.',
        'Con lluvia nadie sale. El negocio puede esperar un día.',
        'Mira qué parejo cae. Como cuando peso justo, ni más ni menos.',
        'Ve despacio, que resbala. Como caiga mi balanza, me da algo.',
        'Buena lluvia para charlar. Nadie tiene prisa, ni yo.',
        'El cielo queda bonito en el charco… Lástima que no se venda.',
        'Cambiará algún precio con la lluvia. Voy sopesándolo.',
        '¿Te has mojado? Ven al puesto. Debajo de la lona no cala.',
        'Tras la lluvia, que se seque el barro un par de días. Luego voy.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Ven, mira el género. Sin prisa, míralo bien primero.',
          'La balanza es precisa. Si lo dudas, prueba a pesar algo.',
          'Acércate sin miedo, que mirar no cuesta dinero.',
          'Buen viaje, buen viaje… ¿Y si vuelves a echar un vistazo?',
          'Llamar a la gente es como pulir la balanza. Pide paciencia.',
          'Género recién llegado. Esto es todo. Cuando vuele, voló. Ja.',
          'Tu cara me suena… Es broma. Ven a sentarte un rato.',
          'Tanto saludar y solo vienen los de siempre. También vale.',
          'Precio justo, peso generoso. Llevo diez años diciéndolo.',
          'Buen día y mucha gente. Esta mano no puede parar.',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'De pasada… Bueno, en serio: quiero {item}.',
        'Junto a la balanza hay sitio para {item}.',
        'Años buscando {item}. Hoy me he acordado.',
        'Sin regateos. Solo quiero {item}.',
        '¿Qué me quiero llevar? {item}. En serio.',
      ],
    },
  },
};
