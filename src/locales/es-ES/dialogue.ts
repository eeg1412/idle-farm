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
        '¡Oye, no corras tanto! Tu regalo va el primero en la lista de hoy.',
        'Tu regalo está justo debajo de los encargos, ¡anda, ven a por él!',
        'Hoy te toca a ti recibir algo, ¿eh? Pásate por aquí a recogerlo.',
        'Cuando acabes con eso, pásate a por tu regalo, no se te olvide.',
        'Ya tengo tu regalo bien envuelto, solo faltas tú para llevártelo.',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya estás aquí? Acabo de ordenar todo, pero si quieres colar algo, dime.',
        'Despacio, despacio, que traes cara de querer contarme tres cosas a la vez.',
        'No tengas prisa, bebe un poco de agua y dime qué es lo más urgente.',
        'Esta mañana chocaban dos encargos y me ha costado lo mío cuadrarlos.',
        'Dime la verdad, ¿ayer te colaste y empezaste antes por lo de después?',
        '¡Uy, ni toques ese montón! Como se líe, me tiro toda la mañana con ello.',
        'Menudo viento hace hoy, ¡me ha tocado perseguir dos hojas por medio patio!',
        '¿Que cambias de idea? Pues nada, dímelo y lo reorganizo en un momento.',
        'Mira qué letra tengo, cuando voy con prisas ni yo misma me entiendo.',
        '¿Ya has acabado? Bueno, aunque te quede algo, siéntate un ratito, anda.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Anda! ¿Es para mí? Si yo pensaba que traías otro encargo nuevo.',
        'Espera que suelte el boli un segundo… ¡Venga, dámelo!',
        'Mira que eres, ¿eh? Sin acabar lo tuyo y acordándote de mí.',
        'Me lo guardo y lo abro esta noche con calma, ¡y no te rías!',
        '¡Muchas gracias! Esta alegría va directita arriba del todo de la lista.',
        'Mmm… ¿qué te iba a decir yo? Bueno, ¡da igual, mil gracias!',
        '¡Por fin tengo en la mesa algo bonito que no sea trabajo!',
        '¿Lo has elegido tú? Qué mono, oye. Aquí mismo, sin tapar las notas.',
        '¡Vaya, te me has adelantado! Y yo pensando qué regalarte algún día.',
        'Pues me lo quedo encantada. Venga, no te quedes ahí de pie, siéntate.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Uy! ¿No es lo que comenté el otro día? ¿De verdad lo has buscado?',
        'Espera, espera, no digas nada todavía, ¡déjame mirarlo bien!',
        'Lo tenía apuntado al final de la lista para cuando sacara un rato…',
        '¡Ay, me has desmontado el horario entero por ser tan detallista!',
        '¿Pero cómo lo sabías? ¡Si solo lo solté de pasada una vez!',
        'Mira, hoy ya no organizo nada más, ¡me quedo aquí mirándolo!',
        'Hasta me tiemblan un poco las manos… ¡Anda, no me mires tanto!',
        'Tanto tiempo intentando hacerle hueco y vienes tú y me lo resuelves.',
        'Hay que buscarle un sitio bien majo. ¿Aquí? No, mejor más adentro.',
        'Después de esto, tu favor pasa directito al número uno de mi lista.',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo bien guardado por aquí, ven cuando acabes.',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Ya lo tienes? ¡Pues hala, punto tachado de la lista!',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo a que me dé el aire, ¡de tanto revisar listas ya veo borroso!',
        'Mira las ovejitas, hasta ellas hacen cola para beber. Qué majas son.',
        'He echado un ojo y hoy hay bastante más movimiento en el patio que ayer.',
        'Qué apetecible ese banco del estanque… en cuanto acabe me siento ahí.',
        'La vagoneta va como un reloj, ¡más puntual que algunos rezagados, ja, ja!',
        'Oye, no pises esa hierba, que los del campo avisaron esta mañana.',
        'Te cuento un secreto: llevo dos encargos más escondidos en el bolsillo.',
        'Con este solecito da gusto salir; luego la tarde me cundirá más.',
        '¿A que no adivinas qué puse lo primero hoy? Je, je, ¡no te lo digo!',
        'Con dar una vuelta al patio ya sé quién va liado y quién está libre.',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Que no se mojen los encargos! Los envolví en tres capas de papel encerado.',
        'Con la lluvia está todo más tranquilo y me cunde el doble ordenar listas.',
        '¡Ay, que he pisado un charco! No te rías y échame una mano, anda.',
        'Menudo chaparrón está cayendo, hoy tocará aplazar lo de fuera.',
        'Con tanto repiqueteo de lluvia parece que alguien me mete prisa, oye.',
        '¡Ay, pero si vas sin chubasquero! Venga, ponte bajo el alero que ya voy.',
        'Aunque llueva no me quedo quieta; estoy pensando qué poner mañana primero.',
        'Me gotea la visera y tengo que escribir de lado, ¡qué lata!',
        'Mira cómo ha subido el estanque, hoy en la zona de pesca tendrán jaleo.',
        'Cuando escampe búscame y nos repartimos los encargos atrasados, ¿vale?',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Por cierto, hoy me apetece un montón {item}, lo llevo en cabeza de lista.',
        '¿Adivinas qué apunté en secreto al final de la lista? Pues {item}.',
        'Si hoy me llegara {item}, ¡esta tarde organizaría todo de maravilla!',
        'Oye, solo te comento que quiero {item}, ¡no lo apuntes como encargo, eh!',
        'Esto no cuenta como encargo, ¿eh? Es un capricho mío: hoy quiero {item}.',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ya tengo listo tu regalo en el tercer cajón, pásate a por él.',
        'Oye, una cosilla personal: hoy ya puedes recoger tu regalo.',
        'Tu regalo sigue aquí guardado, ven cuando puedas a recogerlo.',
        'He apuntado tu regalo en el plan de hoy, pásate en cuanto tengas un hueco.',
        'Llevaba pendiente corresponderte, así que ven a por tu regalo, anda.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Hola! ¿Vienes por algún encargo o pasabas a saludar un momento?',
        'Dame un segundito que acabe esta línea… Vale, ya estoy. Dime.',
        'Oye, cuando dijiste «mañana», ¿te referías a primera hora o en todo el día?',
        'Uy, se ha corrido un poco la tinta; mejor lo paso a limpio y me quedo tranquilo.',
        'Revisé lo de ayer tres veces y resultó ser un lapsus mío… Qué apuro.',
        'Por cierto, cuando digas «eso», ¿me puedes señalar a cuál te refieres?',
        'Pasa y siéntate, anda. Fuera de las cuentas no soy tan serio como parezco.',
        'Vaya, este boli se está quedando seco… ¿No llevarás uno de sobra?',
        'Hoy vine un cuarto de hora antes y aun así casi no acabo con las cuentas.',
        'Ya dejé bien actualizado el cambio que me pediste la última vez.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Anda! ¿Es para mí? Perdona un segundo, que primero cierro el libro.',
        '¡Muchas gracias! Esto… ¿no hace falta apuntar la fecha, verdad? Qué manía.',
        'Bueno, recibido… ¡Ay, perdona! Quería decirte que muchas gracias.',
        'Qué bien envuelto viene, la verdad es que me encanta ver todo tan pulcro.',
        'Esto no entra en las cuentas de la finca, ¿eh? Me lo guardo para mí.',
        'No suelo recibir regalos… ¿No habrá quedado un poco tieso cómo lo he cogido?',
        'Mil gracias. Aunque no lo apunte, de este día me voy a acordar seguro.',
        'Uf, pensaba que venías a cambiar un encargo. Qué alegría que sea esto.',
        'Lo dejo en la esquina… Bueno, mejor me lo quedo en la mano, me fío más.',
        'Gracias de verdad por venir a propósito; este detalle no se me olvida.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Es justo el que mencioné! El diseño, el color… ¡no falla ni un detalle!',
        '¿De verdad te has acordado hasta de esos detallitos que comenté sin más?',
        'Déjame respirar y mirarlo bien… ¡Sí, es de verdad ese!',
        'La verdad es que lo apunté atrás en el cuaderno y luego lo taché por vergüenza.',
        'No suelo quedarme trabado hablando, pero… gracias, ¡gracias de verdad!',
        'Te has acordado mejor que yo mismo, hasta me da un poco de apuro.',
        'Pensaba dejarlo para el mes que viene, así que nada, ¡plan cancelado!',
        'Uy… ¿dónde habré dejado el boli ahora? Bueno, ¡qué más da el boli!',
        'Me he quedado sin palabras; haz como si te diera las gracias cien veces.',
        'A la página de hoy le doblo la esquina para acordarme siempre.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo bien preparado por aquí, pásate cuando puedas.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bueno, ya está en tus manos. Gracias por aceptarlo, de verdad.',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Estoy anotando el tiempo de hoy: sol, brisa suave… la verdad, muy agradable.',
        'Antes de salir cerré el libro; hay que desconectar un poco del trabajo.',
        '¿Te has fijado? La vagoneta tarda casi al segundo en cada ida y vuelta.',
        'Mira qué rectos han quedado esos surcos en el campo, da gusto verlos.',
        'Una oveja me ha seguido un buen trecho; bueno, esa no la apunto, ja, ja.',
        'Qué bien sienta pasear a esta hora mientras repaso el día en mi cabeza.',
        '¿También sales a despejarte? Qué bien, ¿vamos un tramo juntos?',
        'Las cajas del almacén están tan bien apiladas que me quedé mirándolas.',
        'Busco una piedra lisita para sentarme… y si puedo apoyar el bloc, mejor.',
        'Casi me da un vuelco pensando que me dejé un encargo… uf, ya estaba apuntado.',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Por si cala, me he abrochado el chubasquero hasta el último botón.',
        'Llevo el libro bien pegado al pecho por dentro, así no se moja ni una gota.',
        'Con tanta humedad la tinta se corre enseguida, así que hoy tiro de lápiz.',
        'Hay bastantes charcos; pisa por donde paso yo, que está más firme.',
        'Ha empezado a llover a las ocho en punto, ya lo dejé anotado al margen.',
        'Hoy tocará aplazar lo de fuera; luego iré ajustando fechas una por una.',
        'Cae tan fuerte que no te he oído bien, ¿te importa repetírmelo?',
        'El paraguas queda más fino, pero el chubasquero te deja las manos libres.',
        'El reflejo en los charcos sale todo torcido y aun así me cuesta no mirar.',
        'Quiero dar la vuelta de siempre antes de que pare; ya es pura costumbre.',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Por cierto, te pido un favor personal: hoy me gustaría mucho {item}.',
        'Lo que apunté en secreto atrás del bloc era {item}… me hace ilusión.',
        '¿Podemos abrir una excepción fuera de cuentas? Hoy quiero {item}.',
        'Si te viene bien, me encantaría {item}; y si no puedes, sin problema, ¿eh?',
        'Para ser precisos, hoy lo que me ronda la cabeza es {item}, nada más.',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Espera un momento, por favor; te he preparado un regalo y quería dártelo en mano.',
        'Tengo tu regalo guardado en el armario de los planos; siéntate, que voy a por él.',
        'Por fin me toca corresponderte a mí; pásate a saludar cuando tengas un rato.',
        'Tu regalo sigue presidiendo mi mesa; anda, hoy me toca darte uno a ti.',
        'Cuando acabes, pásate a tomar un té con calma y de paso te llevas tu regalo.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Pasa, pasa, que fuera pega el sol de lo lindo; ponte un rato a la sombra.',
        'Ay, otra vez se me han enredado las llaves… Dame un segundito que las desenredo.',
        'El chico nuevo trabaja estupendamente, aunque es algo tímido y habla poquito.',
        'Alguien me dejó los planos abiertos justo por aquí; qué detalle, me ahorro buscarlo.',
        '¿Has comido ya? No trabajes con el estómago vacío, que aún queda sopa caliente.',
        'Uno del equipo amaneció con dolor de espalda y lo mandé a descansar; la salud va primero.',
        'Siéntate con toda confianza, anda; acabo de preparar té calentito.',
        'La puerta del este últimamente cuesta abrirla; luego llamaré a alguien para arreglarla.',
        'Mira qué buena cara traes hoy, ¿te ha pasado algo bonito?',
        'Por cierto, ¿a ti qué te gusta más, el sol o la lluvia? A mí me encanta cuando llueve.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Ay! ¿Es para mí? Muchísimas gracias, déjame recogerlo con las dos manos.',
        'Qué detalle más bonito tienes, de verdad; me gusta muchísimo.',
        'Siempre soy yo quien prepara cosas para todos y ahora casi no sé dónde meterme.',
        'Lo has envuelto con tanto mimo que hasta me da penita abrirlo.',
        'Mil gracias, lo pondré en mi mesa para verlo nada más levantar la vista.',
        'Mira que soy torpe, ¡de la alegría casi se me escapan las llaves!',
        'Con un regalo tan cariñoso, luego tendré que presumir un poco ante el equipo.',
        '¡Qué preciosidad! Está claro que tienes bastante mejor ojo que yo.',
        'Gracias por acordarte siempre de mí; anda, tómate un té fresquito antes de salir.',
        'Me lo quedo encantada, pero la próxima no gastes; con que vengas a charlar basta.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Ay…! ¿No es aquello que comenté el otro día? Creía que nadie me había oído.',
        'Perdóname, pero es que de la alegría me he quedado sin saber qué decir.',
        'Lo busqué por varias tiendas y nada… ¿dónde has conseguido encontrarlo?',
        'Dame un momentito, por favor; quiero sentarme y mirarlo bien despacito.',
        '¿Cómo te voy a agradecer algo así…? Anda, no te quedes ahí sonriéndome.',
        'Es tal como me lo imaginaba… bueno, en persona es incluso más bonito.',
        'Y yo pensando que algún año, cuando sacara tiempo, ya lo buscaría con calma…',
        'Algo tan especial merece ir bien guardado en el armario con llave.',
        'Que te acuerdes hasta de un capricho mío así… qué apuro me da, de verdad.',
        'Hoy es un día precioso… Muchas gracias de todo corazón.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo listo desde hace rato, pásate cuando puedas.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ya está en tus manos; llévalo con cuidado por el camino, ¿vale?',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo a dar una vuelta para ver qué tal va todo; hoy se ve a todos con ganas.',
        'Han salido varias flores en el patio; luego corto un par para mi mesa.',
        'Con el tintineo de mis llaves, todos saben desde lejos que ya me acerco.',
        'En el campo pega fuerte el sol; acabo de mandarles té frío para que refresquen.',
        'Junto al estanque corre una brisa estupenda; si te cansas, descansa allí.',
        'Al abrir el álbum de la finca, este patio aún guarda el aire del día que llegaste.',
        'Qué paz me da escuchar las risas y el ajetreo de todos por la finca.',
        'Ve más despacito, anda; la finca no es enorme, pero cada rincón merece su calma.',
        'La puerta del almacén chirría un poco; ya tengo apuntado echarle aceite.',
        'Con lo agradable que está la tarde, ¿y si cenamos todos juntos en el patio?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Ya llueve! Bien sabes que desde pequeña me encantan los días así de finos.',
        'Este chubasquero tiene sus años y cala un poco por los puños, pero aguanta.',
        'Se han metido todos a cubierto y de pronto el patio parece otro de lo tranquilo.',
        'Escucha la lluvia sobre el tejado del almacén… suena mejor que cualquier música.',
        'Las losas resbalan mucho, agárrate a mí… ¡uy, perdón, mejor te sujeto yo!',
        'Hoy el campo se riega solo, así los del huerto pueden respirar media jornada.',
        'En la cocina hay una olla de caldo de jengibre para quien se haya mojado, ¿eh?',
        'Bajo la lluvia los colores se vuelven más hondos, como una lámina del álbum.',
        'Los cubos bajo el alero están ya llenos; mañana vienen genial para regar.',
        'No te quedes ahí mojándote, ven a mi lado que este alero abriga más.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Amontono estas hojas secas y luego van al campo para abono; aquí no se tira nada.',
          'Con el patio bien barrido, da mucho más gusto entrar y salir cada mañana.',
          'Fíjate qué diferencia entre este trozo barrido y el de allí, ¿a que se nota?',
          'Esta escoba es recién hecha; barre estupendamente y da gusto lo suave que va.',
          'Apártate un pasito, por favor, no vaya a mancharte los zapatos con el polvo.',
          'Barrer cada día con esmero hace que el patio se sienta cuidado de verdad.',
          'Cada vez que paso por esta losa me acuerdo de cuando llegué a la finca.',
          'Todos se ofrecen a quitarme la escoba, pero a mí me relaja hacerlo yo misma.',
          'Tener la entrada impecable da buena impresión cuando vienen visitas.',
          'En cuanto termine este tramo, entramos a tomar un té calentito, ¿te apetece?',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Me da un poquito de apuro decirlo… pero hoy me gustaría tener {item}.',
        'Si algún rato te viene bien, ¿podrías buscarme {item}, por favor?',
        'Me queda un hueco precioso en la mesa donde quedaría genial {item}.',
        'Siempre ando pendiente de los demás y hoy me ha dado el capricho de {item}.',
        'Con un día de lluvia, tener en casa {item} sería un gustazo enorme.',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Eh, quieto! Me tiré tres días eligiendo tu regalo, míralo bien antes de irte.',
        'Deja el mapa un momento y mira esto: ¡un regalo pensado a posta para ti!',
        '¡Venga, ven! Tengo aquí tu regalo, ¿a que no adivinas qué ojo he tenido?',
        'Recibir regalos sin corresponder me deja mal, hombre. ¡Toma, para ti!',
        'Tu regalo está listísimo, ¡pero quiero estar delante cuando lo abras, eh!',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Hombre, por fin apareces! Justo a tiempo, ayúdame a trazar este camino nuevo.',
        '¡Ey! ¿A que no adivinas cuánto mide la ladera norte? La medí esta mañana.',
        '¿Qué piensas montar en ese solar? Cuéntame y te suelto un par de ideas buenas.',
        'Ayer estuve media tarde charlando con los vecinos; ¡menudas noticias saqué!',
        '¡Jolín, otra vez el viento me enrolla el plano! Sujétame esta esquina, anda.',
        '¿En qué lío andas metido últimamente? Hace días que no te pasas a charlar.',
        '¡Ven, ven! Se me ha ocurrido una idea brillante, escúchala antes de decir que no.',
        'Tengo las piernas molidas de recorrer la ladera oeste y aún no he terminado.',
        '¡Anda, qué bien te sienta esa ropa! ¿En qué tienda la has pillado?',
        'Eh, no te quedes solo asintiendo, dime la verdad: ¿qué te parece mi plan?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Anda! ¿Para mí? Pues pienso abrirlo aquí mismo delante de ti, ¡claro que sí!',
        'Mira que no dices ni pío, pero bien que te acuerdas de mí, ¡ja, ja!',
        '¡Mil gracias! Hoy a todo el que me cruce le pienso presumir de este regalo.',
        '¡Qué bien elegido! Le da mil vueltas a lo que vi el otro día en el pueblo.',
        'Ja, iba a sacarte un plano nuevo y vas tú y te me adelantas con un regalo.',
        '¡Qué buen ojo tienes, oye! Si ya decía yo que tú y yo nos entendemos a la primera.',
        '¿Traído expresamente para mí? ¡Pues lo acepto encantado y con toda la razón!',
        '¡Esto es justo lo que necesitaba! Me faltaba un… sí, exactamente esto.',
        '¡Gracias, hombre! La próxima ronda corre de mi cuenta, ni se discute.',
        'Espera que haga hueco en la mesa, que la tengo hasta arriba de planos, ja, ja.',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Hala! ¿Cómo me has calado así? ¡Si solo te lo solté una vez de pasada!',
        '¡Es este, es este! Llevaba siglos detrás de él, ¡eres un fenómeno!',
        'Espera, espera, que lo mire de cerca… ¡Pues claro, no hay duda ninguna!',
        '¡Madre mía! Me has dejado sin el discurso de agradecimiento que tenía listo.',
        'Esta vez sí que te debo una gorda, ¡apúntamela en la cuenta, eh!',
        'Pensaba encargar a alguien que lo buscara el mes que viene y tú vas y te adelantas.',
        '¿Entonces sí que me hacías caso? ¡Y yo pensando que ni me escuchabas!',
        'Quietecito un segundo, que quiero grabar este momento… Vale, ¡gracias de verdad!',
        'Hoy pienso enseñárselo a toda la finca, ¡y ni se te ocurra pararme!',
        '¡Vale, vale, esta ronda la ganas tú! Dime qué parcela quieres que diseñe.',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo elegido desde hace rato, ¡ven a ver qué ojo tengo!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Qué tal, qué tal? No te he defraudado con mi elección, ¿verdad?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¡Hombre, tú también paseando! Qué casualidad, justo se me ha ocurrido algo.',
        'Mira desde aquí: campo, redil y estanque en línea. ¡Claro, el plano es mío!',
        'Oye, en serio, ¿qué tal si montamos un sombrajo en el claro junto a la mina?',
        'Ja, ja, le he contado mi plano a una oveja y ha movido el rabo pasando de mí.',
        'Qué raro… he vuelto a medir el patio a pasos y hoy me salen tres de diferencia.',
        '¡Mira esa nube sobre el mar! Tiene forma de mapa desplegado, ¿a que sí?',
        '¡Eh, no salgas corriendo todavía, que aún ni he empezado a contarte!',
        'Estoy pensando en ensanchar el sendero tras el almacén para ir más holgados.',
        'Hoy se te ve de un humor estupendo, ¡vas caminando con un brío tremendo!',
        'Ven, échame un ojo aquí: ¿dirías que este boceto me ha salido algo torcido?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Aunque llueva salgo a patrullar: ¡hay que ver con tus ojos si tragan las zanjas!',
        'Oye, creo que pillé este chubasquero una talla grande; ¡se infla como una vela!',
        '¡Uy, casi piso un charco enorme! Ja, ja, tranqui, el plano está a salvo.',
        'Con lluvia no puedo medir ni abrir planos sin empaparlos, ¡qué rabia me da!',
        '¿Ves lo encharcado que está ese camino? Habrá que echar grava para subirlo.',
        '¡Con este aguacero! ¿Me oyes si grito así? ¿Sí? ¡Estupendo!',
        'Aunque oye, un día así de lluvia pide un buen té y charlar sobre planos nuevos.',
        'El estanque está casi al borde; ¡voy a sacar la libreta para anotarlo ya!',
        'Jolín, esta capucha se me cae todo el rato, ¿me la colocas un segundito?',
        'Cuando escampe, el patio limpio va a parecer un plano recién salido de tinta.',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          '¡Eh, barrer también tiene ciencia! A favor del viento cuesta la mitad, ya verás.',
          'Al barrer se ve todo: mira, esta losa está levantada, hay que arreglarla.',
          '¡Ja! Barriendo se me acaba de ocurrir otro planazo, ¿te apetece oírlo?',
          '¡Eh, no pises que acabo de barrer!… Bueno, ya qué más da, ¡ja, ja!',
          '¿De qué árbol habrán caído estas hojas? Tengo que investigar por dónde entra el viento.',
          'Con el suelo despejado se ven clarísimas las marcas, así da gusto medir.',
          '¡Anda! ¿Te apuntas con una escoba? ¡A ver quién deja su tramo más limpio!',
          'La verdad es que barrer todo este patio cansa más que dibujar un mapa entero.',
          'Viendo cómo se amontonan las hojas en esta esquina, el viento entra hacia dentro.',
          'Dame un momento que acabe este trozo y te enseño el plano que hice anoche.',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'En serio te lo digo, ¡hoy no me quito de la cabeza {item}!',
        '¡Eh, adivina qué quiero hoy! Seguro que no aciertas: ¡{item}!',
        'Tengo un trato genial: tú me traes {item} y yo te rediseño una parcela.',
        'Después de tanto medir, ¡qué bien entraría ahora mismo {item}!',
        'No me des la razón sin escuchar, hombre: ¡hoy quiero {item} de verdad!',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Espera, espera, no te vayas! ¡Que todavía no te he dado tu regalo!',
        '¡Corre, corre! ¡Tengo tu regalo escondido detrás del forraje!',
        '¡El corderito te está guardando el regalo! ¡Venga, ven a por él!',
        '¡Hoy me toca regalarte a mí! Nada de decir que no, ¡cógelo, anda!',
        'Ya lo tengo envuelto, pero llevo al corderito en brazos; ¡ven a recogerlo!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Has venido! ¡Mira, mira, hoy el corderito ya se ha puesto de pie solito!',
        'Chist… este peque acaba de dormirse, vamos a hablar bajito, ¿vale?',
        '¡Me he levantado a las cuatro! ¡Los peques balaban muertos de hambre!',
        'Je, je, llevas briznas de hierba encima, ¿vienes de pasear por el campo?',
        '¡Acarícialo, anda! Muy suavecito… eso es, bajando la mano por el lomo.',
        'Hoy llegaron dos pequeñajos nuevos, ¿me ayudas a ponerles nombre, porfa?',
        '¡Ay, mi delantal nuevo! Me lo cambié esta mañana y ya me lo ha mordido el cordero.',
        'Dime la verdad: ¿te gustan más los corderitos o los terneros? ¡No vale decir ambos!',
        '¿Has oído ese balido? ¡Es que se alegra de verte y te está saludando!',
        '¡Ayer se escapó un pollito travieso y acabé rendida persiguiéndolo por el patio!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Hala! ¿De verdad es para mí? ¿Puedo abrirlo ya, porfa, porfa?',
        '¡Muchísimas gracias! ¡Mira, corderito, me han traído un regalo!',
        'Je, je, estoy súper contenta, ¡seguro que no puedo disimular la sonrisa!',
        'Espera que deje al corderito… ¡Uy, no quiere bajarse! ¡Mételo entre mis brazos!',
        '¡Hala, qué preciosidad! ¿De dónde has sacado una cosa tan bonita?',
        'Hoy andaba un poco chafada, ¡pero con esto me he venido arriba del todo!',
        '¡Gracias, gracias! Cuando crezca más el corderito, ¡serás el primero en verlo!',
        'Ay, qué apuro me da… si todavía ni te he preparado nada para corresponderte.',
        '¡Lo voy a poner en mi mesilla! Bueno no, ¡mejor al ladito del redil!',
        '¡Me lo quedo feliz de la vida! ¡Hoy sí que es un día redondo!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Aaaah! ¡Es ese, de verdad es ese! ¡Justo el que yo quería, ¿a que sí?!',
        '¡Hala, cómo lo has encontrado! ¡Si yo lo busqué mil veces y ni rastro!',
        'Ay, que casi me pongo a llorar… ¡no vale, que me mira el corderito!',
        '¿Solo lo comenté una vez de pasada y te has acordado? ¡Eres un sol!',
        '¡Espera un segundo que dé un par de saltitos! Ya está… ¡mil gracias!',
        '¡Mira, corderito, mira! ¡Se me ha cumplido el deseo, qué pasada!',
        '¿Te puedo dar un abrazo? Bueno, si te da corte, ¡abrazo fuerte al corderito!',
        '¡Madre mía, madre mía! ¡Con esta emoción hoy no pego ojo en toda la noche!',
        'Y yo pensando que tendría que ahorrar meses para poder comprarlo… ¡gracias!',
        '¡Esto es lo más bonito que me han regalado en todo el año, sin duda!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Tu regalo está aquí esperándote, ven corriendo a por él!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Ya lo tienes? ¿Te gusta, te gusta? ¡Dime si te gusta, anda!',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¡Salgo a dar un paseíto! El corderito quería venir, pero se tumbó a los dos pasos.',
        '¡Mira, mira esa nube tan redondita! ¿A que parece una oveja gordita?',
        'A todas mis ovejitas les puse nombre; ¿te los cuento? ¡Tardo un buen rato, eh!',
        '¡Los peces del estanque no dejan de mirarme! ¿Será que tienen hambre?',
        '¡Qué tierna se ve esa hierba del campo! Si la ven mis ovejitas se relamen.',
        '¡Me acaba de lamer la mano el corderito y me han dado unas cosquillas… ja, ja!',
        '¿Hueles qué rico huele el aire a hierba dulce? ¡Hace un día estupendo!',
        'Busco un trébol de cuatro hojas para ponérselo al corderito junto a la oreja.',
        '¡Menudo escándalo arma la vagoneta! Cada vez que pasa asusta a los corderitos.',
        'Luego tengo que volver al redil a echarles un ojo, ¿me acompañas, anda?',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Llueve, llueve! ¡Qué monadas están todas apelotonadas bajo el cobertizo!',
        'Mi chubasquero es amarillo chillón; el corderito seguro que cree que soy una flor.',
        '¡Uy, he pisado un charco! ¡Je, je, cómo salpica, voy a pisar otro!',
        'A los corderitos les dan mucho miedo los truenos; en nada vuelvo a hacerles compañía.',
        '¡Escucha cómo repiquetea la lluvia en la capucha! Suena supergracioso.',
        '¡Anda, pero si vas sin chubasquero! ¡Acércate, que compartimos mi capucha!',
        'Si se les moja la lana les pesa muchísimo, así que hoy se quedan a cubierto.',
        '¿A que la lluvia huele distinto a la hierba cuando hace sol? ¡Fíjate!',
        'Me pregunto si en el cobertizo los corderitos tendrán ganas de saltar charcos.',
        '¿Saldrá el arcoíris cuando pare? ¡Como salga, saco al corderito en brazos a verlo!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          '¡A comer, a comer! ¡En fila y sin empujar!… Ay, si es que no me hacen ni caso.',
          '¡Despacio, despacio, tragones, que hay de sobra y nadie os lo quita!',
          '¡Mira esa glotona, se ha llenado toda la cara de pienso, ja, ja, qué gracia!',
          'La chiquitina del rincón no llega… ¡le echo un buen puñado a escondidas!',
          'Hay que repartir bien el pienso o las gorditas se lo zampan todo y las flacas nada.',
          '¿Quieres probar a echar un puñado? ¡Abre la mano así y suéltalo suavecito!',
          'Cómo relaja oírlas masticar así… ¡me pasaría el día entero escuchándolas!',
          '¿Has oído ese balido? ¡Me está dando las gracias, que yo entiendo idioma oveja!',
          '¡Comed bien para poneros fuertes y regordetas, ¿a que sí?!',
          '¡Ay, deja de lamerme la palma que me haces cosquillas, ya no queda pienso!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Hoy me apetece muchísimo {item}! ¡Llevo pensándolo desde esta mañana!',
        '¡Dice el corderito que se le antoja {item}! Je, je, bueno… ¡en realidad a mí!',
        '¡Si hoy consiguiera {item}, daría tres vueltas dando saltos de alegría!',
        '¡Oye, oye, {item}! ¡Hoy solo tengo eso metido en la cabeza!',
        'Je, je, te cuento un secretito: hoy estoy deseando tener {item}.',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Te dejé el regalo colgado en la viga del cobertizo; pásate cuando te venga de paso.',
        'Te tengo un regalo guardado, hombre; sin prisas, ven cuando puedas.',
        'Oye, ¿todavía no has recogido tu regalo? Aquí sigue bien guardado, ¿eh?',
        'Todavía uso lo que me trajiste la otra vez; ahora me toca a mí, ven a por lo tuyo.',
        'El regalo ya está listo; cuando pases por el cobertizo, pégame una voz y listo.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Hombre, ya estás aquí! Siéntate donde te apetezca, que esa paja está blandita.',
        'Viejo Rubio se ha zampado dos comederos seguidos; ja, ja, menuda hambre gasta.',
        '¿Me sujetas un momento esta puerta? La bisagra se ha vuelto a aflojar.',
        'Con este calor los animales ni se mueven a la sombra; la verdad, yo haría igual.',
        '¿Has comido ya? Tengo patatas asadas bien calentitas en el fuego, coge una.',
        'Esta rienda la trencé yo en mis ratos libres; a que es suave, anda, tócala.',
        'Le acabo de cepillar el lomo y mira cómo gruñe de gusto; qué fácil de contentar es.',
        'Sin prisas, hombre; cuéntame con calma lo que quieras, que tengo tiempo de sobra.',
        'Con la lluvia de anoche me levanté tres veces a mirar el cobertizo; por suerte ni una gotera.',
        'Mira aquel del rincón, siempre pegado al borde; tiene un genio bien cabezota.',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Ja, ja! ¿También me has traído algo? Anda, con la confianza que hay no hacía falta.',
        'Deja que me limpie las manos antes, que acabo de echar pienso y huelo a heno.',
        '¡Oye, pero esto es cosa buena de verdad! Mil gracias, qué detallazo.',
        'Yo soy un tío sencillo y no sé soltar discursos, pero por dentro estoy encantado.',
        'Mira, hasta la vaca asoma la cabeza para cotillear qué me has traído, ¡ja, ja!',
        'Lo colgaré justo a la entrada del cobertizo para verlo todos los días, qué gusto.',
        'Anda ya, si yo solo cuido del ganado, ¿cómo te gastas esto en mí?',
        'Venga, pues me lo quedo sin hacerme de rogar. La próxima te hinchas a patatas asadas.',
        'Esto sí que es práctico y a mi gusto, me encanta de verdad.',
        '¡Muchas gracias! No te quedes ahí de pie, arrima un taburete y descansa un rato.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Ja, ja, ja! ¡Esto sí que es un regalo en condiciones, justo a mi medida!',
        '¡Anda ya! ¿Cómo has adivinado que llevaba días pensando en esto?',
        'Si solo lo dejé caer de pasada el otro día… ¡y va y te acuerdas!',
        'Mira qué sonrisa de oreja a oreja me has puesto, ¡hoy estoy de suerte!',
        'Y yo pensando en acercarme al mercado tras la cosecha a ver si había suerte.',
        'Esta noche le echo un puñado extra al ganado para que celebren conmigo.',
        'Amigos como tú valen su peso en oro, ¡qué tío más majo!',
        'Ahora mismo voy a enseñárselo a Viejo Rubio, seguro que se pone igual de contento.',
        'Mira que soy torpe con las palabras, pero me has dejado el cuerpo a gusto de verdad.',
        'Me has quitado esa espinita que llevaba tiempo rondándome; gracias de corazón.',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo por aquí guardado; pásate cuando te pille de paso.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Bien agarrado? Pues ve despacito y ten ojo donde pisas.',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo a que me dé el solecito en la espalda; hasta los huesos lo agradecen.',
        'Doy la vuelta al patio al mismo paso tranquilo que cuando saco al ganado, ja.',
        'Mira esas ovejas: comen a gusto y a tumbarse al sol. Viven mejor que yo.',
        'A la sombra junto al estanque se está de lujo; allí suelo sentarme a trenzar riendas.',
        'Sin prisas, vamos despacio; hoy los animales están tranquilos y todo va sobre ruedas.',
        'He encontrado esta piedra redondita; viene genial para limarle los cascos a Viejo Rubio.',
        'Qué lustrosa está la hierba junto al campo; con dos brazadas comen para días.',
        'Oye, respira hondo… qué bien huele el viento a heno recién secado.',
        'Al principio la vagoneta los sobresaltaba, pero ya ni se inmutan con el traqueteo.',
        '¿Te has cansado de andar? Ese montón de heno está mullidito, échate un rato.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ya empezó a llover; el ganado está recogido, así que salgo a echar un vistazo.',
        'Este chubasquero me tira un poco de hombros, pero ya el año pasado me apañé con él.',
        'Esta lluvia mansita viene de maravilla: empapa la tierra y luego brota buen pasto.',
        'Hace un par de días repasé las tejas del cobertizo, así que hoy no entra ni gota.',
        '¡Hombre, tú también paseando bajo la lluvia! Ja, ja, se ve que pensamos igual.',
        'Ve despacito que hay barro y resbala; un buen resbalón no le hace gracia a nadie.',
        'Con este sonidito de lluvia me entra un sueño… luego me echo una cabezadita.',
        'Cuando llueve apenas se mueven y comen menos, así que hoy me ahorro algo de faena.',
        'Luego cuando escampe te aso una patata bien caliente para entrar en calor.',
        'Mira cómo dibuja círculos la lluvia en el charco; da una calma tremenda.',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          '¡Venga, a comer! Despacito, no os atragantéis, que hoy hay forraje de sobra.',
          'Este puñado va más lejos para la cabezota que siempre se queda apartada.',
          'Escucha cómo crujen el pienso… con qué ganas comen, da gusto oírlas.',
          'Hoy les he mezclado un puntito de sal gruesa, por eso le entran con tantas ganas.',
          'Mira aquella, con la tripa llena y todavía colándose… ¡menuda glotona!',
          '¿Quieres echar un puñado? Sin prisas, suelta la muñeca y lánzalo suave.',
          'Me entra hambre a mí solo de ver con qué ganas comen, ¡ja, ja!',
          'No os apretujéis, que hay ración de sobra para todas, en orden.',
          'Después de comer bien, que salgan a tomar el sol; así crecen sanotas.',
          'Para echar el pienso fíjate en el viento y ponte a favor, no te entre en los ojos.',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Pues mira, estaba pensando que hoy me vendría de lujo tener {item}.',
        'Sin prisas, hombre; si algún día te pilla de paso, tráeme {item}.',
        'Hablando de {item}… je, solo de pensarlo ya me entra alegría.',
        'El ganado come a gusto y a mí hoy se me ha antojado {item}, ja, ja.',
        'Te confieso un capricho: quiero {item}. Qué a gusto me quedo diciéndolo.',
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Te he preparado un regalito y lo dejé en el cobertizo junto al campo.',
        'Tu regalo ya está listo; cuando vengas a por él, echamos un ojo a los brotes, ¿sí?',
        'Hoy me toca regalarte a mí; ¿esperamos a que vengas para abrirlo juntos?',
        'Tu regalo sigue bien guardado aquí conmigo, pásate cuando tengas un ratito.',
        'Me tiré un buen rato eligiendo tu regalo, ven a verlo cuando puedas.',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya estás aquí? Mira bien dónde pisas, que en este surco acaban de asomar brotes.',
        'Fíjate en esta hojita: ayer todavía estaba enrollada y hoy ya se ha abierto.',
        'El rocío de esta mañana aún no se ha secado; si entras, se te van a mojar los zapatos.',
        'El tercer surco se ve algo más bajito… estoy pensando si la tierra estará un poco seca.',
        'Estas plantas tienen las puntas algo amarillas… Tú dime primero, luego las miro bien.',
        'Qué solecito tan agradable hace hoy; los brotes se han estirado con mucha fuerza.',
        'Agáchate un poquito conmigo; desde aquí se ven las raíces nuevas que están saliendo.',
        'Anoche debió de colarse algún bichito, mira estos mordisquitos finos en el borde.',
        'Acabo de contarlos: han salido cuarenta y dos y solo faltan tres por asomar.',
        'Cuando pasa la brisa, el trigo susurra en olas… ¿a que suena precioso?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Uy! ¿Es para mí? Espera un segundito, que llevo las manos llenas de tierra.',
        'Muchas gracias… La verdad es que hacía muchísimo que nadie me regalaba nada.',
        'Me lo guardo con cuidado para mirarlo luego con las manos limpias, no lo manche.',
        'Qué bonito es… tiene casi el mismo tono que las florecillas recién abiertas del campo.',
        'Gracias de verdad; los brotes van de maravilla y encima esto, qué día tan bueno.',
        'Has acertado de lleno conmigo… ¿te costó mucho elegirlo en la tienda?',
        'Me lo quedo encantada; lo pondré en el alféizar para verlo cada mañana al despertar.',
        'Ay… me pongo tan contenta que no me salen las palabras, muchas gracias.',
        'Creía que hoy sería otro día tranquilo mirando brotes y mira qué sorpresa tan bonita.',
        'Que saques un ratito para venir a verme me deja una alegría muy cálida por dentro.',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…Es justo eso; lo he reconocido en cuanto lo he visto. Qué alegría.',
        'Pero si solo te lo comenté de pasada una vez junto al surco…',
        'Espera un momento, déjame mirarlo de cerca… ¡Ay, sí que es de verdad!',
        'Llevaba tanto tiempo deseándolo que ya casi ni me atrevía a pensarlo.',
        'Yo… no sé ni cómo dártelas, hasta se me están humedeciendo un poco los ojos.',
        'Así que sí te acordabas… de verdad guardaste lo que te dije.',
        'Pienso cuidarlo y mirarlo a diario, igual que hago con los brotes recién nacidos.',
        'Mil gracias; de toda esta temporada, hoy va a ser sin duda mi día más feliz.',
        'Pensaba buscarlo yo despacito en cuanto termináramos con esta cosecha…',
        'Tener entre las manos algo que quería tanto hasta me acelera un poquito el corazón.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Dejé tu regalo bien guardado en el cobertizo, acuérdate de venir a por él.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Bien sujeto? Cuando llegues a casa, míralo bien con calma.',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Cada vez que paso junto al campo me detengo sin querer… siempre quiero mirar los brotes.',
        'Escucha bien: el viento susurra distinto al pasar por el trigo que por las hojas.',
        'Al pasar junto al redil me fijé en que la tierra de allí es algo más oscura que la nuestra.',
        'Hace un momento se me posó una mariquita en la manga y me dio penita espantarla.',
        'Hoy las nubes son finitas y el sol cae muy suave, así no quema las hojas tiernas.',
        'El musgo de las piedras del estanque está tan mullido que me quedé mirándolo un rato.',
        '…Anda un poquito más despacio, por favor, así puedo seguir tu paso tranquila.',
        'Unas hojas de ese árbol del patio blanquean un poco por debajo; luego me acerco a ver.',
        'Voy paseando y pensando qué podríamos sembrar en esa parcela la próxima temporada.',
        '¿A ti también te gusta pasear así de despacio por el patio? Da muchísima paz.',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ya llueve… hoy me ahorro cargar agua y los brotes pueden beber a sus anchas.',
        'Esta capucha me queda algo grande y se me cae a la frente, casi no me deja ver el campo.',
        'Si escuchas con calma, la lluvia suena distinto sobre las hojas que sobre la tierra.',
        'Como siga arreciando, los surcos más bajos se van a encharcar; tendré que ir a mirar.',
        'Después de una buena lluvia siempre asoman brotes nuevos por todas partes, qué ilusión.',
        'Uy… se me han empapado los zapatos en el barro, pero bueno, la tierra también lo agradece.',
        'Con la lluvia han salido las lombrices a respirar; ten cuidado dónde pisas, ¿vale?',
        'Esta llovizna fina es la mejor para el campo: deja la tierra suelta para que calen las raíces.',
        'Me quedé un buen rato bajo el alero mirando cómo la lluvia dejaba las hojas relucientes.',
        'Los días de lluvia el campo suelta un aroma suave, como a tierra recién labrada.',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Hay que regar despacio al pie de la raíz y evitar mojar las hojas tiernas.',
          'Inclina la regadera poquito a poco para que la tierra vaya absorbiendo a gusto.',
          'Estos brotes deben de tener más sed, su tierra siempre se seca antes que la demás.',
          '…Mira, acabamos de regar y las hojas mustias ya están levantando cabeza.',
          'En cuanto termine de regar con calma este surco, se me vacía justo la regadera.',
          'La mejor hora para regar es bien temprano, antes de que apriete el sol y las queme.',
          'El agua filtrándose en la tierra suena tan bajito que hay que agacharse para oírlo.',
          'A esta de aquí le echo un poquito más, que ayer la vi algo decaída.',
          '¿Te animas a probar? Baja la boquilla y echa un chorrito suave para no tumbarlas.',
          'Mira cómo se oscurece la tierra al empaparse; eso señala que ya han bebido bastante.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…La verdad es que hoy me apetece un poquito tener {item}.',
        'Estuve pensándolo en el surco un buen rato… y sí, quiero {item}.',
        'Si tuviera {item}, lo pondría justo junto a la ventana donde se ven los brotes.',
        'No te rías de mí, ¿eh? Llevo ya varios días pensando en {item}.',
        'Los brotes hoy piden agua de lluvia, y yo… estoy deseando {item}.',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ya te tengo el regalo listo; no es caro, pero sí bien práctico, ven a por él.',
        'Te aparté un regalo, anda, ven a recogerlo antes de que se estropee.',
        'Tu regalo está junto a la cesta de semillas; cuando pases, llévatelo.',
        'No voy a recibir yo siempre sin dar nada, hombre. ¡Toma, para ti!',
        'El regalo lleva rato listo; pásate a recogerlo cuando tengas un hueco.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya estás aquí? Ojo dónde pones los pies, que acabo de echar semillas.',
        'El mango de la azada volvió a aflojarse, pero con dos vueltas de cuerda aún tira.',
        '¡Menuda rabia! Esta mañana se me cayó un puñado de semillas y me tiré un rato recogiéndolas.',
        '¿Comprar otra cesta? ¡Qué gasto tonto! Remiendo la vieja y aguanta tres años más.',
        'Oye, ese puño tuyo se está descosiendo; échale dos puntadas antes de que vaya a más.',
        'Estas semillas las guardé yo el año pasado; son mucho más recias que las compradas.',
        'Venga, siéntate. Si traes algún asunto dilo claro, y si no, descansa un rato.',
        '¡Eh, ni se te ocurra tirar ese trapo! Lavado sirve estupendamente para la azada.',
        'Con la pinta que trae el cielo va a caer agua; voy corriendo a meter las semillas.',
        'No tires ese trozo de pan duro, hombre; dámelo que desmigado viene genial para las gallinas.',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Traído para mí? Pero para qué gastas dinero a lo tonto… Bueno, vale, me lo quedo.',
        '¡Anda! Y encima te acuerdas de mí… pues muchas gracias, oye.',
        'Esto se nota bien robusto; tratándolo con cuidado me va a durar unos cuantos años.',
        'Descuida, pienso darle buen uso cada día; conmigo nada se queda cogiendo polvo.',
        '¡Eh, no rompas el papel de envolver! Alisado me viene de perlas para guardar semillas.',
        'Otra vez soltando monedas sin necesidad… Bueno, hoy te lo acepto, pero sin abusar.',
        'Cosa buena y útil de verdad, justo lo que me va; así que me lo quedo encantado.',
        '¡Gracias, hombre! Yo no soy de soltar halagos, pero el detalle te lo agradezco mucho.',
        'Mira, tienes buen tino eligiendo; es más resistente que lo que habría pillado yo.',
        'Lo guardo en la cesta de semillas, que ahí está seco y aireado y no se estropea.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Esto… lo miré varias veces en el mercado y nunca me animé a soltar el dinero.',
        '¡Anda! ¿Cómo te enteraste? ¡Si apenas lo refunfuñé una vez entre dientes!',
        'Mmm… pues está estupendo, oye. ¡Mil gracias, no se me olvida este detalle!',
        'Yo pensaba apretarme el cinturón hasta el año que viene y vas tú y me lo traes.',
        '¿Cuánto te habrá costado esto…? Bueno, mejor ni me lo digas o me duele por ti.',
        'Vaya memoria te gastas, hombre; si hasta a mí casi se me había pasado.',
        'Voy a buscar un trapo grueso para envolverlo bien y que no se lleve ni un golpe.',
        'Je, je… no te voy a engañar, hoy con esto me has dado una alegría de verdad.',
        'Por fin me quito de encima el runrún de quererlo; muchísimas gracias, de veras.',
        'Tranquilo, una pieza tan buena la pienso cuidar y usar toda la vida.',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo bien guardado aquí; pásate cuando puedas a por él.',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Guárdalo bien, ¿eh? Y ojo por el camino, no vayas a perderlo.',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo a estirar las piernas y de paso miro si se cayó alguna semilla por el linde.',
        'Mira qué ladrillo entero junto al campo; viene clavado para calzar la cesta contra la humedad.',
        'El estiércol de las ovejas ni se tira, ¿eh? Bien seco es un abono de primera.',
        'Qué de hierba crece en el borde del estanque; sacándola para compost ahorramos un pico.',
        'Hace un sol y un airecillo justos hoy; la humedad del suelo se va volando.',
        '¿Quién ha tirado este trozo de cuerda? ¡Si aún aguanta! Me lo llevo para la valla.',
        'La gravilla que suelta la vagoneta no la barráis al hoyo, que tapa baches de maravilla.',
        'Ya que doy una vuelta sin nada que hacer, miro en qué esquina cabe abrir otro surco.',
        '¡Oye, llevas el cordón desatado! Átatelo bien, no vayas a darte un costalazo.',
        'Con este solazo, esta tarde extiendo las semillas reservadas en la estera a secar.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Qué bien viene esta lluvia! Así riega el cielo y me ahorro acarrear agua a lomos.',
        'Este chubasquero me lo cosí con un saco viejo; será feo, pero no cala ni gota.',
        'Antes del primer trueno metí todos los sacos de semillas dentro; secos y a salvo.',
        'Tengo una fila de cubos bajo el alero cogiendo agua; mañana ahorramos agua del pozo.',
        'Con este barrizal no se puede labrar, así que aprovecho a repasar los mangos de las azadas.',
        'Por fin cala bien esta lluvia; con esto los brotes fuertes tienen agua para días.',
        'Ojo donde pisas, no te metas en el barro, que luego limpiar zapatos gasta agua.',
        'Esto arrecia de lo lindo; voy a por la pala para desaguar la boca de la acequia.',
        '¡Hombre, sin chubasquero bajo la lluvia! Toma esta lona mía y cúbrete la cabeza.',
        'Con la tierra reblandecida por la lluvia, mañana labrar costará la mitad de esfuerzo.',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'El agua va justo al pie de la raíz; aquí no se desperdicia ni una gota.',
          'Aunque sea agua de nuestro pozo y no cueste un duro, hay que ahorrarla igual.',
          'Mira el color del suelo, este surco ya ha bebido bastante; pasemos al siguiente.',
          'Regar tiene su punto: si te pasas pudres la raíz y si te quedas corto no vale nada.',
          'Esta regadera tenía un pinchazo en el fondo, pero con cera de abeja tira como nueva.',
          'Échate un pasito atrás, hombre, que te salpico los zapatos y luego toca lavarlos.',
          'Lo más listo es regar al caer la tarde; así el sol no se lleva el agua en vapor.',
          'Mira qué lozanos han tirado estos brotes; han valido la pena tantos madrugones.',
          '¡Vaya, se me fueron unas gotas al camino! Qué lástima desperdiciar buena agua.',
          'En cuanto remate este trozo de un tirón, nos sentamos en el linde a descansar.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'A decir verdad, hoy me gustaría tener {item}… solo me ronda eso.',
        'Me vendría muy bien {item}, pero me duele el bolsillo comprarlo yo mismo.',
        'Si en alguna vuelta te pilla de paso, ¿podrías traerme {item}?',
        'He mirado {item} un montón de veces y al final sigo con ganas de tenerlo.',
        'La cesta ya está remendada; ahora mismo lo único que tengo en mente es {item}.',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '…Te he guardado un regalo, ven a por él cuando puedas.',
        'Mmm, tengo una cosita para ti; acércate un momento.',
        'Dejé tu regalo justo bajo la lámpara; es todo tuyo.',
        '…Te he preparado un regalo; anda, quédatelo.',
        'Te estaba esperando por aquí, aún no te he dado tu regalo.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '…Mmm, ya has venido.',
        'Todas las lámparas de la mina alumbran bien, no te preocupes.',
        'Acabo de dar una vuelta por las galerías y está todo muy tranquilo.',
        '…Hoy también has venido a verme; qué alegría.',
        'Hoy se oye agua correr muy bajito entre las rocas.',
        'Llevas la cinta del casco algo suelta; ajústala bien, ¿vale?',
        '…Si escuchas en silencio, parece que hasta las piedras susurran.',
        'Si vienes cansado, siéntate un ratito; no hay prisa ninguna.',
        '…Acabo de cambiar la mecha de la lámpara y ahora alumbra mucho más.',
        'Tienes un poquito de polvo en la mejilla… deja que te lo quite.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '…¿Es para mí? Muchas gracias, de verdad.',
        '…Mmm, gracias; me gusta muchísimo.',
        'Lo guardaré con mucho cuidado, muchas gracias.',
        '…Qué detalle tan bonito, gracias por acordarte de mí.',
        'Lo pondré junto a mi lámpara para verlo cada vez que mire.',
        '…Tiene un color precioso, me gusta un montón.',
        'Gracias… quiero decir, me hace mucha ilusión.',
        '…Tranquilo, lo cuidaré muy bien.',
        'Mmm, se nota tan cálido en las manos… me encanta.',
        'Muchas gracias… otro día te llevo a ver los cristales que brillan dentro.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…¡Oh! De verdad es justo lo que quería.',
        'Es esto… llevaba pensando en ello un montón de tiempo.',
        '…Así que te acordabas todo este tiempo; muchas gracias.',
        'Llevaba tanto tiempo deseándolo… qué feliz estoy.',
        '…Déjame tenerlo un ratito entre las manos; qué alegría.',
        '…Gracias, muchísimas gracias de corazón.',
        'Luego me lo llevo bajo la lámpara para mirarlo bien despacio.',
        '…Me gusta mucho, incluso más de lo que imaginaba.',
        'Estoy tan contenta que no sé bien qué decir… gracias.',
        '…Esta alegría de hoy me va a durar muchísimo tiempo.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '…Ya te dejé el regalo preparado, ven a por él.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '…Mmm, sujétalo bien, no se te caiga.',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '…Qué clarito está aquí fuera; el sol da un calorcito muy agradable.',
        'Esta brisa tibia sienta mucho mejor en la cara que el aire de la mina.',
        '…La vagoneta vuelve a rodar tan constante; da gusto verla.',
        'El rumor lejano de las olas recuerda un poco al eco de la galería.',
        'Hace un momento una ovejita ladeaba la cabeza mirándome; qué maja era.',
        '…Salir a caminar sin prisa de vez en cuando despeja muchísimo.',
        'Brilla tanto el sol al salir de la mina que me hace entrecerrar los ojos.',
        'Las nubes se reflejan sobre el estanque, moviéndose despacito.',
        '¿Tú también das un paseo? …Pues caminemos un rato juntos, sin prisa.',
        '…Pisar esta hierba es tan blandito, nada que ver con la piedra de la mina.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '…Ya ha empezado a llover; qué fresquito se ha quedado el aire.',
        'La visera del chubasquero no para de soltar gotitas.',
        'Con esta lluvia, voy a acercarme a la entrada para vigilar el agua.',
        '…Si escuchas en calma, el sonido de la lluvia resulta muy bonito.',
        'Las losas están resbaladizas con el agua; camina despacito, ¿vale?',
        'Ya le puse la funda a mi lámpara, así no le entra ni una gota.',
        '…Ver correr el agua cuesta abajo me deja una calma muy agradable.',
        'Oye, has salido sin chubasquero… ponte a cubierto antes de empaparte.',
        'Aunque aquí fuera llueva tanto, dentro de la mina seguimos bien secos.',
        '…Uy, he pisado un charco sin darme cuenta; qué fresquita está el agua.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…Hoy me apetece muchísimo tener {item}.',
        'Por cierto, últimamente ando con ganas de {item}.',
        '…Si hoy pudiera tener {item}, estaría muy contenta.',
        'Junto a mi lámpara queda un huequito perfecto para {item}.',
        '…Esto, si algún rato puedes, ¿me traerías {item}?',
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Dejé tu regalo en el segundo estante de herramientas; cógelo cuando bajes.',
        'Te tengo un regalo guardado; cuando salgas de la mina, pásate a verme.',
        'Tu regalo ya está listo; ven a por él antes de acabar el turno, ¿vale?',
        'Hay que corresponder, así que ven un momento que te lo doy en persona.',
        'Tu regalo está sobre la mesa del cuarto de lámparas; está abierto, pasa sin más.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya bajas? Antes de entrar en galería, abróchate bien el casco, no te descuides.',
        'La galería tres tenía una filtración; la dejé cerrada, ni te acerques por ahí.',
        'Acabo de rellenar el aceite de todas las lámparas; alumbran de sobra para hoy.',
        'Dejaste las herramientas justo en su sitio la última vez; así da gusto, bien hecho.',
        'La junta del séptimo tramo de vía flojeaba, pero ya la apreté; está bien firme.',
        'En la boca de la mina sopla un viento frío; pasa dentro que no cojas frío.',
        'Hoy sacamos dos vagonetas de mineral más que ayer; vamos a buen ritmo.',
        'Acabo de revisar las galerías y paro a respirar; arrima un taburete y descansa.',
        '¿Estás durmiendo bien últimamente? Tienes ojeras, oye; no fuerces demasiado.',
        'El cristal de aquel farol tiene una grieta fina; esta tarde lo cambio sin falta.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Traído para mí? Muchas gracias; dame un segundo que cuelgue bien el farol.',
        'Me lo quedo; se nota que está bien rematado y es resistente, muy bueno.',
        'Gracias, lo dejaré en el cuarto de lámparas para que abajo no se lleve golpes.',
        'La verdad es que no me esperaba que te acordaras de traerme nada… gracias.',
        'Esto me va a venir de perlas en el día a día; gracias por el detalle.',
        'No hace falta que gastes la próxima vez, ¿eh? Aunque oye, me gusta mucho.',
        'Mil gracias; lo guardo bien y al acabar el turno lo miro con toda calma.',
        'Has acertado de pleno con mi gusto; tienes muy buen ojo, de verdad.',
        'Pues me lo quedo encantado; la próxima que bajes a lo hondo, te acompaño.',
        'Gracias, hombre; metido aquí todo el día, se agradece que alguien se acuerde.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Anda, ¿no es lo que mencioné el otro día? Así que de verdad te acordabas.',
        'Llevaba dos meses buscándolo sin suerte por todas partes… ¡mil gracias!',
        'Dame un segundo que respire hondo… Vale, qué alegría más grande me has dado.',
        'No soy de andar sonriendo todo el día, pero hoy toca hacer una excepción.',
        'Es clavado a lo que tenía en mente, y encima con un acabado estupendo.',
        '¿Has salido expresamente a buscármelo? Entonces sí que te debo unas buenas gracias.',
        '…Creía que un comentario al aire nadie lo iba a recordar; gracias de verdad.',
        'En cuanto acabe el turno esta tarde, lo primero será mirarlo bien a fondo.',
        'Déjame comprobarlo bajo el farol… Sí, no falla ni un detalle.',
        'Si te digo la verdad, me has dejado tan contento que no puedo ni quitar la sonrisa.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está en el cuarto de lámparas; recógelo antes de acabar el turno.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Listo, ya es tuyo; agárralo bien firme, ¿eh?',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo un rato a tomar el aire; recién salido de la mina, el sol aún deslumbra.',
        'Ya volvió la vagoneta llena; le llevo el tiempo y hoy va puntualísima.',
        'Mira bien el suelo al caminar, no solo al cielo, que en el patio también hay baches.',
        'Qué limpia sienta la brisa del mar comparada con las corrientes de la galería.',
        'Vi una tabla floja en el redil al pasar; ahora aviso para que la aseguren.',
        'De las faenas de fuera entiendo poco, pero ver a todos afanados tiene su encanto.',
        'Hay luz dentro del almacén; seguro que alguien anda haciendo inventario a fondo.',
        'Llevo el farol incluso de día por costumbre; sin él en la mano me falta algo.',
        '¿También das una vuelta? Muy bien, pero procura no acercarte a la boca de la mina.',
        'Pisar la tierra junto al campo se nota mucho más blando que la roca de la mina.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Con esta lluvia voy yo mismo a comprobar el desagüe de la boca; no hay que fiarse.',
        'Este chubasquero recio nos lo dan en la mina; aguanta el chaparrón más fuerte.',
        'Los raíles mojados resbalan mucho; ya avisé para que la vagoneta vaya más despacio.',
        'No te acerques a la boca de la mina al pasear; la lluvia afloja piedras sueltas.',
        'Ya le puse la cubierta al farol, así ni el viento ni el agua logran apagarlo.',
        'Abajo la lluvia suena apagada y sorda, pero aquí fuera se oye clarísima.',
        'Aunque ese charco parezca poco hondo, rodéalo; nunca sabes qué hoyo tapa.',
        'Hasta que escampe del todo me quedo vigilando cerca de la boca, más tranquilo.',
        'Bájate un poco la visera del chubasquero, que si no el viento te cuela agua al cuello.',
        'Con este tiempo la norma es bajar en pareja a revisar; así que bajo yo con ellos.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Por cierto, hoy me gustaría tener {item}, aunque sin prisas, cuando puedas.',
        'Te lo comento sin más: últimamente ando buscando {item}.',
        'Si al acabar el turno hoy me encontrara con {item}, el día sería redondo.',
        'Llevo un buen tiempo buscando {item} y hoy todavía me ronda la cabeza.',
        'En el cuarto de lámparas queda un hueco junto al farol que pide {item}.',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Eh, ven a por tu regalo! ¡Te aseguro que supera al que me diste tú!',
        'Ya tengo elegido tu regalo, ¡ven a por él y ni se te ocurra decir que no mola!',
        '¡Esta vez golpeo yo primero con regalo! ¡A ver si la próxima me ganas!',
        '¡Eh, alto ahí, no te marches todavía! ¡Que aún no has cogido tu regalo!',
        'Tu regalo está junto al vivero, ¡date brío antes de que vuele con una gaviota!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ey, ya estás aquí! Hoy saqué seis redes del tirón; adivina cuántas más que ayer.',
        '¡Eh, a ver si te atreves a echar un pulso a quién reconoce antes este pez!',
        '¡Aparta, que esto es cosa mía! Esa red pesa demasiado para ti, anda.',
        '¡Ja, ja! Ayer me ganó el viejo pescador del este, ¡pero hoy me he desquitado bien!',
        'Hoy hay buen oleaje, ¡afírmate bien, que si te vas al agua me parto de risa!',
        'Mira mis manos llenas de marcas de las redes… ¡ja, ja, medallas de honor!',
        '¡Qué puntual llegas! ¡Echa una mano y tira conmigo de este cabo del ancla!',
        'Los bancos de hoy vienen gordísimos, ¡prepárate para alucinar!',
        'Esta mañana me hice dos idas y vueltas a nado en el mar; ¿tú te atreverías?',
        '¿Pero quién ha amarrado tan torcido el barco? …¡Ja, ja, uy, si fui yo!',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí expresamente? ¡Así da gusto! ¡Me lo quedo sin pensarlo!',
        '¡Ja, ja! Quién iba a decir que se te da tan bien elegir regalos, ¡clavadísimo!',
        '¡Mil gracias! Esta ronda de regalos te la apuntas tú, ¡pero la próxima remonto!',
        '¡Oye, qué pasada! Luego me lo llevo al muelle a presumir delante de las chicas.',
        '¡Eh, si me sueltas un regalo así de golpe me dejas sin saber qué responder!',
        '¡Me lo quedo encantada! Prepárate, que la próxima te devuelvo uno todavía mejor.',
        'Vale, te lo reconozco: tienes un ojo tremendo, ¡me quito el sombrero!',
        '¡Muchas gracias! Llevo las manos empapadas, anda, métemelo en el bolsillo.',
        'Con tantos detalles casi me vas a sacar los colores… ¡ja, ja, qué va, es broma!',
        '¡Qué bueno, qué bueno! Me ha encantado de verdad, ¡menudo acierto!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Hala, es este, es este! ¡¿Pero de dónde narices lo has sacado?!',
        '¡Ja, ja, ja! Esta vez reconozco la derrota: ¡lo encontraste antes que yo!',
        'Espera, no me pares que tengo que soltar un grito al mar… ¡qué maravilla!',
        '¡Llevaba toda la temporada buscándolo por todas partes! ¡Eres la leche!',
        'Vale, me rindo: ¡en esto de acertar con los regalos me das mil vueltas!',
        '¡Eh, que no estoy llorando ni nada! ¡Es la brisa del mar que me pica en los ojos!',
        '¿En serio te acordaste? ¡Justo aquello que pedí a grito pelado el otro día!',
        '¡Qué pasada! ¡Esta noche la cena en el muelle la pago yo y nadie me discute!',
        'Pienso colgarlo bien visible en la proa para que lo vea todo el muelle entero.',
        '¡Mil gracias de verdad! …Jo, esta vez sí que me has dejado sin palabras.',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Tu regalo está aquí esperándote, ven pitando a por él!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Agárralo bien! ¡Y si te mola, dilo bien alto, ja, ja!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¡Hasta paseando toca competir! ¡A ver quién da antes la vuelta al patio, ya!',
        '¡Mira el mar hoy! Qué olas tan guapas rompe, ¡da subidón solo de verlo!',
        'Una gaviota caradura quiso birlarme la torta, ¡la espanté de una mirada, ja, ja!',
        'Al pez más grande del estanque le puse un nombre con garra: ¡Jefazo!',
        '¡Ja, ja! Acabo de echar una carrera con una oveja y ni con cuatro patas me gana.',
        'Qué solazo más bueno hace; en cuanto acabe me tiro al mar a nadar un buen rato.',
        '¡Eh! ¿Por qué vas tan a paso tortuga? ¿Haciendo el vago o pensando cosas serias?',
        'Mira lo lento que va esa vagoneta… ¡cargando un cesto de pescado corro más yo!',
        'En toda la finca nadie tiene la voz más potente que yo, ¡a ver quién se atreve!',
        'El viento viene directo del mar con ese olor a sal… ¡qué maravilla!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡El chubasquero es para cobardes! Bueno, vale… yo también me lo he puesto, ja, ja.',
        '¡Bah, esta llovizna no es nada comparada con las tormentas de alta mar!',
        '¡Mira qué charco enorme ahí delante! ¡A ver quién pega el salto más largo!',
        'Cuando llueve los peces suben a respirar; ¡habrá que esperar para recoger redes!',
        '¡Oye cómo chasquea la lluvia contra el mar! Parece que nos está aplaudiendo.',
        'Tranquilo, ya revisé y amarré bien todas las barcas del muelle; no se escapa ni una.',
        '¡Ja, ja, pero mira qué calado vas! ¡Vas peor que yo cuando salgo a faenar!',
        'Sin poder salir a navegar por la lluvia me subo por las paredes, ¡qué aburrimiento!',
        'El viento me ha volado la capucha dos veces; ¡a la tercera voy a buscarla al mar!',
        'Cuando escampe echamos un pique a ver quién recoge más conchas en la playa.',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          '¡A comer, a comer! ¡Nadad rápido, peques, a ver quién pilla el primer bocado!',
          '¡Mira ese listillo, primero otra vez! ¡Ja, ja, tiene el mismo brío que yo!',
          '¡Atento a este lanzamiento bien lejos! A que nadie tira el pienso más allá que yo.',
          '¡Eh, los rezagados de atrás, espabilad o luego no os quejéis si pasáis hambre!',
          '¡Madre mía, el agua llena de bocas abiertas! Hay más jaleo que en la lonja.',
          '¿Echas un puñado tú? ¡Venga, a ver a quién se le arriman más peces!',
          '¡Comed a gusto y poneos bien hermosos, que quiero presumir de estanque!',
          '¡Ja, ja, me ha soltado un coletazo y me ha empapado la cara! ¡Vaya genio!',
          'No eches todo de golpe, ¿eh? Hay que guardar un puñado para los tímidos del rincón.',
          'Mira con qué garra se pelean por la comida… ¡clavaditos a mí compitiendo!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          '¡Mira, se hunde la boya! …Uy, falsa alarma, era el viento. ¡Esta no cuenta!',
          'Jamás he perdido pescando y hoy tampoco pienso dejar escapar el primer puesto.',
          'Chist, ni mu… veo una sombra abajo, ¡seguro que se acerca un bicharraco!',
          'Con este viento de cara el hilo va torcidísimo, ¡así es como se demuestra oficio!',
          'Esperar a que piquen desespera más que esperar a alguien… ¡venga, muerde ya!',
          '¿Por qué no te traes otra caña? ¡A ver quién saca el primero, quien pierda invita!',
          '¡Hmph! Como esta tirada salga vacía, aquí me planto una hora más por mis narices.',
          '¡Ja, ja, ha picado! ¡Sujeta bien el cubo y no te quedes ahí mirando!',
          'Acabo de poner cebo fresquísimo; ¡en esta tanda arraso seguro!',
          '¡Qué fresquitas las olas en los pies! A ver si los peces de abajo espabilan ya.',
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Eh, hoy tengo echado el ojo a {item}! ¡Quien me lo traiga antes gana!',
        '¡Venga, un pique! A ver en cuánto tiempo logras conseguirme {item}.',
        '¡Hoy quiero {item} sí o sí! ¿Qué tal, se me oye bien fuerte o no?',
        'Si al terminar con las redes me esperara {item}, ¡sería la gloria!',
        'Te soy sincera: llevo todo el día pensando en {item}, me ha ganado la partida.',
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tengo tu regalo guardado; como tardes mucho, se lo acabo echando a los peces.',
        'Ven a llevarte tu regalo, anda, que de cargarlo ya se me dobla hasta el remo.',
        'Tu regalo está a buen recaudo en la cabina; ni una gota de sal, tranquilo.',
        'No te escondas, hombre, que el regalo es para ti; descuida, no muerde.',
        '¡Eh! Tu regalo está tomando el sol en mi cubierta, pásate a reclamarlo.',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Hombre, ya estás aquí! Hoy los peces andan incluso más vagos que yo, mira.',
        'Me aposté con la tripulación a que hoy bajabas al muelle… ¡je, je, he ganado!',
        '¡Uy, cuidado con el remo! …¿No te ha rozado? Menos mal, ja, ja.',
        'Sopla un viento tremendo hoy; por poco me devuelve a la orilla remando, ja.',
        'Mira qué porte tiene aquel barco; los compañeros llevan tres días cosiendo la vela.',
        'Ven, que te cuento un chiste nuevo… Bueno, pensándolo bien, ya cayó ayer.',
        '¡Anda, ha picado! …Eh, al tirar resulta que es un manojo de algas. Qué chasco.',
        '¿Te sale ya el nudo marinero del otro día? Trae las manos y lo repasamos, venga.',
        'Esta mañana me colaron medio pan caliente en el bolsillo; ¡qué buena gente tengo!',
        'Oye, ¿te has puesto más moreno? ¡Ja, ja, ya llevamos los dos el mismo color!',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Anda! ¿Es para mí? Está claro que hoy me levanté con el pie bueno.',
        '¡Gracias, gracias! La verdad, cuando me tratan tan bien hasta me quedo cortado.',
        'Deja que apoye el remo y lo coja con las dos manos, como se merece el detalle.',
        '¡Eh, nada mal! Mucho mejor que la bota vieja que pesqué la semana pasada.',
        'Muchas gracias; esta vez lo digo en serio, sin bromas… de verdad que sin bromas.',
        'Ya que me lo regalas tú, lo dejo bien puesto en la cabina para verlo cada día.',
        '¡Eh, muchachos, venid a ver qué regalazo me acaba de caer hoy!',
        '¡Ja, ja! Al verte venir pensé que venías a pedirme prestado; ¡menudo susto!',
        'Pues hala, me lo quedo encantado; gracias de verdad, hombre.',
        'Otra sopa de pescado que te debo; apúntalo en mi cuenta y ven cuando quieras.',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¿En serio, en serio? ¡¿De verdad es eso?! ¡¿De dónde lo has sacado, bribón?!',
        '¡Ay, madre! Con esta jugada me has dejado mudo y sin saber qué soltar.',
        'Qué raro, con la labia que tengo normalmente y hoy voy y me trabo entero…',
        '¡He dado tanto la lata con esto que la tripulación ya se lo sabe de memoria!',
        '¡Rápido, déjame verlo de cerca! …¡Madre mía, si de verdad es el que quería!',
        '¡Esta noche la sopa de pescado corre de mi cuenta para todo el muelle entero!',
        '¿Pero quieres hacerme llorar o qué? Que con el viento costero ya pican los ojos.',
        'Lo voy a colgar justo en la proa como amuleto para cada salida al mar.',
        'Venga, dejo las bromas a un lado y hablo en serio: muchísimas gracias de corazón.',
        'Mira qué risa floja me has puesto, ¡casi se me resbala el remo al agua!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo bien guardado en la cabina; pásate cuando puedas.',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Bien agarrado? ¡Pues cuidado al caminar, no te caigas al agua!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo a tierra a estirar las piernas; dejé el remo descansando a bordo, pobre.',
        '¡Eh, mira esa oveja junto a la valla! Pone la misma cara pasmada que mi compañero.',
        'Hoy el mar está tan plano que parece una torta recién hecha; dan ganas de morderlo.',
        'Oye, ahí vuelve la vagoneta con su traqueteo… más puntual que mis chistes malos, ja.',
        'Qué firme se camina aquí en el patio comparado con el meneo de la cubierta, ¡ja, ja!',
        'Al pasar por el estanque los peces me miraban fijamente, como si les debiera dinero.',
        'Se me acaba de ocurrir un chiste buenísimo, pero aún me falta el remate; luego cae.',
        'Ve tú delante marcando el paso, no me despiste y acabe volviendo al mar sin querer.',
        'Aprovecho este solecito para despejarme y luego coser las redes con mejor cara.',
        'Vaya bronca tienen esas dos gaviotas en el muelle… ¿intervengo? Mejor no, me ganan.',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Ya llueve! Los peces en el agua y yo bajo el agua… al final todos empapados, ja.',
        'Este chubasquero me lo prestó un compañero y huele a salazón; no te acerques mucho.',
        'Con este tiempo nadie zarpa; seguro que están todos en la cabina echando cartas.',
        '¡Uy, esta capucha tiene una fuga y me llueve un hilito justo por el cuello!',
        'Escucha cómo cae el aguacero: suena igual que si tiraran alubias sobre cubierta.',
        '¿Saltar charcos? ¡Si ya piso bastante agua en el mar! Mejor los rodeamos.',
        'Aunque arree bien la lluvia, amarré cada barca con nudo doble; ni se mueven.',
        'Los días de lluvia son ideales para mis chistes malos: si nadie se ríe, lo tapa el agua.',
        '¿Sin paraguas? Venga, métete bajo mi chubasquero… ¡uy, igual no cabemos los dos!',
        'Cuando escampe vamos a por conchas a la playa; me sé de memoria dónde salen más.',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          '¡A comer, a comer! En fila todos y sin abusar del tamaño para colarse, ¿eh?',
          'Otra vez se ha adelantado el gordito… hombre, que habría que vigilar la línea.',
          'Con echar un puñadito al agua, ¡mira cómo hierve el estanque entero, ja, ja!',
          'Mira cómo abren la boca en fila… clavadito a mí cuando suena la campana de comer.',
          'Tragad despacito, anda, que si os atragantáis aquí nadie puede daros palmaditas.',
          'Oye, este pienso nuevo lo probé antes yo mismo… ¡es broma, cómo lo voy a probar!',
          'Los tímidos del rincón no se atreven a salir; les tiro un par de puñados aparte.',
          'Comed bien y pegad el estirón; cuando seáis grandes acordaos de quien os alimenta.',
          '¿Quieres echarles tú? No bajes demasiado la mano al agua, que con las prisas pican.',
          'La verdad es que los del estanque son más dóciles que los del mar: silbas y vienen.',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Mira, se hunde la boya… uy, qué chasco, era solo el meneo de las olas.',
          'Pescar parece un ejercicio de paciencia, ¡pero en el fondo es para ganarse la cena!',
          'Con el vendaval que sopla hoy, ¡el viento casi me pesca el gorro de la cabeza, ja!',
          'El otro día pesqué una bota vieja con mucho esfuerzo; hoy toca buscarle la pareja.',
          'Chist, los peces tienen muy buen oído ahí abajo; hablemos bajito por si acaso.',
          'El sedal ya está en el agua; ahora que se pongan nerviosos los peces, no yo.',
          'Siéntate en aquella roca más alta, que está seca y allí no llegan las olas.',
          'Esta caña me la encasquetó un compañero; si hoy no pican, la culpa es de la caña.',
          'Esperar a que piquen es el momento ideal para contar chistes; ¿te apetece uno?',
          'Si hoy tengo suerte y saco uno bien gordo, ¡la mitad de la sopa es para ti!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Te cuento un chiste: anoche soñé que gritaba {item}… ¡je, y es verdad!',
        'Si hoy me llegara {item}, me reiría tanto que hasta se mecería el barco.',
        'Toda la tripulación sabe ya que sueño con {item}, ¡solo faltabas tú por enterarte!',
        'Pensar en {item} me alegra incluso más que pescar un pez enorme de golpe.',
        'Por una vez te hablo sin bromas, en serio: hoy me gustaría mucho tener {item}.',
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Oye, tu regalo está en la mesa de trabajo! ¡Pásate a por él!',
        '¡Venga, corre a por tu regalo, que enseguida tengo que vigilar el siguiente lote!',
        'Tu regalo lleva rato listo y está a dos pasos, ¡anda, llévatelo de paso!',
        'Toma, te he preparado este regalo; lo he medido yo misma, ¡te va a encajar clavado!',
        '¡Eh, que tu regalo está aquí! ¡No me hagas ir detrás de ti para encasquetártelo!',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya estás aquí? Espera que mida esta pieza… ¡Listo! Venga, dime qué pasa.',
        'La máquina dos se ha vuelto a poner cabezota, ¡pero a base de desmontarla ya entra en vereda!',
        'Quieto, quieto, que esta medida no me cuadra nada… ¡aquí faltan dos rayitas!',
        'Oye, al grano, anda, ¡que tengo tres faenas urgentes esperando!',
        '¿Pero quién me ha mangado el calibre ahora? ¡Encima ni lo devuelven a su sitio!',
        'Mira este diente, está comido entero; luego hay que cambiarlo sí o sí.',
        '¡Uy, por los pelos! Casi me pillo el dedo ahora mismo, ¡qué susto!',
        '¿Comer? ¡Qué va, aún ni he podido! En cuanto saque este lote ya veremos.',
        '¿Ves? Esta tuerca ni la habían apretado bien; ¡aquí no se puede ir a lo loco!',
        '¡Hombre, qué oportuno! ¡Venga, échame una mano y sujétame esta tabla!',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Anda! ¿Es para mí? ¡Pues oye, mil gracias!',
        '¡Uy, llevo las manos perdidas de grasa! Déjalo ahí un segundo que me las limpie.',
        '¡Eh, pues está genial! Solo con verlo ya se nota que es bien práctico.',
        '¡Gracias, gracias! ¡Venga, que lo abro ahora mismo!',
        'Anda, qué buena pinta tiene esto; ¡muchas gracias, de verdad!',
        '¡Qué fuerte! ¿Pero cómo sabías que justo me hacía falta esto?',
        '¡Gracias! La próxima vez que te pases te enseño a ajustar engranajes, ¿vale?',
        '¡Venga, me lo quedo encantada! Y no te quedes ahí pasmado, ¡échame un cable!',
        '¡Ja, y encima te pasas con regalo! ¡Pero qué falta hacía tanta ceremonia conmigo!',
        'Lo guardo bajo llave en la caja de herramientas, ¡que ahí no le pasa nada!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Sí, sí, es justo este! Lo tenía medido y encaja al milímetro, ¡qué pasada!',
        '¿Pero cómo te has enterado? ¡Si solo lo solté una vez de pasada!',
        '¡Quieto, quieto, que me limpie la grasa de las manos!… ¡Listo, dámelo ya!',
        '¡Hala, qué maravilla! ¡Llevaba siglos detrás de una cosa así!',
        'Vale, retiro lo dicho, ¡y yo creyendo que ni me hacías caso!',
        '¡Venga, hoy paro el taller cinco minutos solo para disfrutarlo bien!',
        '¡Mil gracias! ¡Vaya viaje que me acabas de ahorrar!',
        '¡Ja, ja, es que no sé ni dónde meter las manos de lo contenta que estoy!',
        '¡Vale, vale, me rindo! Esta vez te has lucido de verdad.',
        '¡Qué gozada! ¡Esta misma noche lo pongo a trabajar!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo lleva rato listo, ¡venga, pásate a por él!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Ya lo tienes? ¡Estupendo, pues a por la siguiente faena!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo a estirar un poco las piernas y vuelvo volando, ¡que hay faena de sobra!',
        '¿Cuánto medirá este camino? A ojo un metro veinte… luego salgo a medirlo.',
        'Esa rueda de la vagoneta va algo torcida, ¿no oyes el traqueteo?',
        'Mira qué torcido está el marco del redil; qué rabia da verlo así, hay que enderezarlo.',
        '¡Venga, mete un poco de ritmo! ¡Que hasta para pasear hay que tener brío!',
        'Tomo el sol dos minutos y me vuelvo; ya me pican las manos por coger herramientas.',
        'Me han dicho que han sacado material nuevo del almacén; ¡voy a echarle un ojo!',
        '¡Menudo viento hace junto al mar! Por poco me vuela el plano de las manos.',
        'A ver si ese lindero está recto… pues oye, bastante apañado, casi ni se desvía.',
        '¡No te quedes ahí mirándome! ¡Venga, sígueme y charlamos sobre la marcha!',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Ya llueve! Hay que cerrar bien las ventanas de Procesado, ¡que la madera no puede calarse!',
        '¡Qué largas son estas mangas del chubasquero! Les di dos vueltas y siguen estorbando.',
        '¡Vaya charco se ha montado aquí! Habrá que ensanchar un poco la zanja.',
        'Llevo el plano bien metido bajo el chubasquero; ¡como se moje una esquina me da algo!',
        'Con la lluvia todo va a paso de tortuga y me pongo mala; salgo a airearme un poco.',
        '¡Eh, no pises ese charco, que te cubre todo el empeine! Lo tengo medido.',
        'Mira cómo cae a mares; me da a mí que esto va para rato.',
        '¡Con este aguacero no se oye nada! ¡Habla más alto, anda!',
        'Llevo los zapatos empapados; luego me pongo unos secos y a seguir, ¡sin perder tiempo!',
        'Con la lluvia las máquinas se oxidan enseguida; toca darles otra mano de aceite, ¡apuntado!',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Yo voy al grano: ¡hoy lo que quiero es {item}!',
        '¡Solo me falta {item} para dejar la faena niquelada!',
        '¡{item}! Lo tengo medido y todo, ¡es justo lo que falta!',
        'Te lo digo sobre la marcha: hoy quiero {item}, ¡no se te olvide, eh!',
        '¡Con {item} a mano te aseguro que curro el doble de rápido!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ya te he terminado el regalo; pásate a por él cuando tengas un ratito.',
        'Te he guardado un regalo por aquí, justo al lado del banco de trabajo.',
        'Tu regalo ya está listo; sin prisas, ven con calma cuando te venga bien.',
        'Cuando te pases la próxima vez, acuérdate de llevarte tu regalo, ¿vale?',
        'Tengo un regalito que quiero darte en mano; aquí te espero con calma.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya has llegado? Siéntate un momento mientras doy este último golpecito.',
        'Mira esta junta: con dos golpes suaves más queda cerradita del todo.',
        'Este paso no admite prisas, ¿eh? Vamos despacito y fíjate bien.',
        'La madera de hoy viene algo húmeda; conviene dejarla orear antes de tocarla.',
        'Si quieres aprender, sin agobios: empezamos por coger bien el mazo, con la mano suelta.',
        'Vaya, esta pieza se ha torcido un poco… Bueno, no pasa nada, volvemos a empezar.',
        'Esta mañana afilé bien la cuchilla y ahora va como la seda, ya verás.',
        'Escucha el sonido al golpear: suena un poco apagado, eso es que aún no ha asentado.',
        'Esta espiga la repetí tres veces con paciencia; a la tercera por fin me dejó contento.',
        'Si llevas mucho trote, descansa un rato, anda; acabo de preparar té calentito.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Es para mí? Muchas gracias, deja que suelte primero el mazo.',
        'Vaya, qué trabajo tan fino tiene esto… ¿está hecho a mano?',
        'Muchas gracias de verdad; seguro que le voy a dar muchísimo uso.',
        'Siempre aciertas con lo que eliges, tienes muy buen gusto; me encanta.',
        'Dame un segundito, anda, que me sacuda el serrín de las manos.',
        'Gracias… la verdad es que recibo pocos regalos y no se me da muy bien expresarme.',
        'Lo dejo junto al banco de trabajo, así lo veo nada más levantar la vista.',
        'Mmm, es una pieza estupenda, de verdad. Muchísimas gracias.',
        '¿Has venido solo para traérmelo? Qué detalle; siéntate y descansa un rato.',
        'Pues me lo quedo encantado; la próxima vez te haré yo algo a mano.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Pero si es justo lo que comenté de pasada! ¿De verdad te acordabas?',
        'Llevaba tanto tiempo detrás de esto… no sé ni cómo agradecértelo.',
        'No te vayas todavía, anda, déjame mirarlo despacio y de cerca.',
        'Mira qué bien rematado está; se nota a primera vista que es cosa fina.',
        'Y yo pensando que tendría que ir ahorrando poco a poco para comprarlo… qué sorpresa.',
        'Vaya… me ha hecho tanta ilusión que hasta me he quedado sin palabras.',
        'Dejemos la faena aparcada un ratito, que quiero disfrutar mirándolo.',
        '¿Cómo has dado con él? Seguro que te ha costado lo tuyo encontrarlo.',
        'Lo voy a cuidar como oro en paño, de verdad; mil gracias.',
        'Esta alegría supera hasta la de terminar una pieza redonda con tus propias manos.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo en el banco de trabajo; pásate cuando puedas.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sujétalo bien, ¿eh? Y cuidado por el camino de no darle ningún golpe.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo a dar un paseíto; soltar la faena un rato aclara mucho las ideas.',
        'Fíjate en aquella valla, qué pareja está; quien la hizo tenía buena mano y paciencia.',
        'Las ruedas de la vagoneta son de madera forrada en hierro; siempre he querido verlas por dentro.',
        'Cuando sopla brisa del mar la madera coge humedad enseguida; conviene tenerlo presente.',
        'Vamos sin prisas, anda, que el patio no se va a mover de aquí.',
        'Qué buena rama tiene ese árbol para un mango de mazo… aunque todavía no toca cortarla.',
        'Oye, ahora caminas con paso mucho más firme que cuando llegaste a la finca.',
        'Ese gozne del almacén chirría un poco, pero solo le falta aceite, no está roto.',
        'Al pasear suelo contar mis pasos por lo bajo; así, sin darme cuenta, me sereno.',
        'Han mordisqueado una esquina de la valla del redil; hasta las ovejas distinguen la buena madera.',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ya está lloviendo; menos mal que ayer dejé bien tapada la madera en Procesado.',
        'El chubasquero nuevo está un poco tieso, pero con el uso cede, igual que un mazo nuevo.',
        'Escucha un momento: la lluvia sobre la madera y sobre la piedra suenan totalmente distinto.',
        'Con tanta humedad hoy no merece la pena cepillar madera; mejor me pongo con faena fina.',
        'Ve despacito, ¿eh? Las losas tienen musgo y con la lluvia resbalan bastante.',
        'Fíjate cómo el agua tira hacia el este; señal de que ese lado queda algo más bajo.',
        'Con una lluvia tan fina da gusto sentarse y contar una historia desde el principio, sin prisas.',
        'Se me ha mojado un poco el bajo del chubasquero, pero nada, luego lo seco junto a la estufa.',
        '¿No tienes algo de fresco? Tengo la estufita encendida; pásate cuando quieras a entrar en calor.',
        'Tras la lluvia la madera aún se hincha un poco; mejor esperar un par de días para encolar.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Vayamos por partes: la verdad es que hoy me gustaría mucho {item}.',
        'Siempre he querido echarle un buen vistazo a cómo está hecho {item}.',
        'Entre golpe y pausa, hoy solo me ronda la cabeza {item}.',
        'Sin ninguna prisa, ¿eh? Si hoy tienes hueco, ¿podrías traerme {item}?',
        'Pues mira, hoy me apetece {item}… así de sencillo.',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ya te tengo el regalo envuelto e impecable; pásate cuando quieras a recogerlo.',
        'Te he preparado un regalo, ¿vale? Eso sí, lávate bien las manos antes de cogerlo.',
        'Tu regalo está en la balda de arriba, sin ni una mota de polvo; ven a por él.',
        'Ya dejé tu regalo bien guardado por aquí; acuérdate de pasar cuando tengas un hueco.',
        'He dejado tu regalo bien tapado; cuando vengas, solo tienes que destaparlo.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Quédate ahí para hablar, anda, no te acerques al horno que se te pegará el polvo.',
        'Por fin he dejado la encimera reluciente; mírala, brilla tanto que casi te ves en ella.',
        'El lote de hoy viene sorprendentemente limpio; qué maravilla, no suele pasar.',
        'Uy, llevas polvo en la manga… por favor, no te lo sacudas aquí dentro, ¿eh?',
        'Otra vez se me han empañado las gafas; dame un segundo que las limpie bien.',
        'La hornada de esta mañana salió algo turbia y no pude soportarlo; la tiré y vuelta a empezar.',
        'Mmm, ¿vienes por algo en concreto? Dime, te escucho.',
        '¿Te has lavado las manos antes de entrar? Si están bien limpias, acércate a ver.',
        'Fíjate qué color tan cristalino ha quedado; la verdad es que estoy encantada.',
        'Este trapo ya no recupera el blanco ni frotando; toca estrenar uno nuevo.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Es para mí? Viene envuelto con mucho esmero y bien limpio; gracias.',
        'Vaya, la verdad es que me gusta muchísimo; muchas gracias.',
        'Gracias, ahora mismo lo guardo en el armario, que allí no le cae ni una mota.',
        'Espera un momentito, anda, que me quite los guantes con polvo antes de tocarlo.',
        '¿Lo has elegido expresamente para mí? Pues oye, tienes muy buen gusto.',
        'Muchas gracias; no se me dan bien las florituras, pero me hace mucha ilusión.',
        'Qué tono tan bonito tiene; se ve tan puro y limpio que da gusto mirarlo.',
        'Acércamelo un poco que lo vea bien… Mmm, ni un solo defecto, nada mal.',
        'Mmm… la verdad es que es precioso, me gusta un montón.',
        'Gracias; la próxima vez que te pases te dejo ver cómo saco una tanda del horno.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Pero… ¡si es justo lo que llevaba tantísimo tiempo deseando tener!',
        'No le encuentro ni una sola pega; ¿de dónde has sacado uno tan impecable?',
        'Espera, no me lo des todavía, que primero tengo que dejarme las manos impolutas.',
        'Lo voy a colocar en la balda más limpia del armario, y aquí no lo toca nadie.',
        'Si solo lo comenté una vez sin darle importancia… ¿de verdad te quedaste con ello?',
        'Mira cómo brilla al trasluz, tan transparente como me lo imaginaba.',
        'Bah, fuera gafas por hoy; esto hay que admirarlo tal cual, sin nada por medio.',
        '¿Que me he sonreído? …Bueno, vale, puede que no haya podido evitarlo.',
        'Esta joya la voy a proteger bien; que ni se le ocurra a nadie ponerle un dedo encima.',
        'Mil gracias, de verdad; hoy paso de encender el horno, solo quiero mirarlo con calma.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ya dejé tu regalo bien limpio y preparado; pásate a por él cuando quieras.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sujétalo bien, ¿vale? Y ten cuidado de que no se te ensucie por el camino.',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Llevo toda la mañana frotando en Fabricación, así que salir a airearme sienta genial.',
        'El patio está bastante curioso, la verdad… aunque esa hoja del rincón me da rabia.',
        'La vagoneta levanta una polvareda tremenda al pasar; mejor no vayamos detrás.',
        'La brisa marina siempre arrastra salitre; luego me tocará repasar bien las gafas.',
        'Las ovejas son una monada, eso sí, pero siempre acaban con la lana llena de barro.',
        'Qué clara está el agua del estanque; da gusto ver algo tan limpio y cristalino.',
        'Uy, llevas barro en la suela… haz el favor de no pisar por donde acabo de pasar.',
        'Con el solazo que hace hoy aprovecho para airearme un poco y secar bien el trapo.',
        'Solo doy una vuelta corta para despejarme, que luego tengo que ordenar Fabricación.',
        'Fíjate qué lisa es esa losa; si alguien la frotara bien, serviría hasta de espejo.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Qué bien que llueva! Así se limpia todo el polvo del aire y se respira de maravilla.',
        'Este chubasquero es nuevo y anoche lo repasé a fondo por dentro y por fuera.',
        '¡Ay, ya me han saltado gotitas de barro al bajo! En cuanto vuelva lo limpio.',
        'Con tanta humedad enseguida salen cercos de agua; tendré que darle otra pasada al horno.',
        'Oye, hay un charco delante, ni se te ocurra pisarlo… sí, te lo digo a ti.',
        'Esta lluvia cae bastante limpia; voy a recoger un poco para enjuagar los cacharros.',
        'Tengo las gafas perdidas de gotas y vaho; así apenas veo por dónde piso.',
        'Mmm, la verdad es que el sonido tranquilo de la lluvia no me disgusta nada.',
        'Al final se me ha pegado algo de barro; tendré que poner un felpudo en Fabricación.',
        'Cuando escampe, el patio quedará lavadito y reluciente; qué ganas de verlo.',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Por cierto, hoy me gustaría tener {item}, pero bien limpio e impecable, ¿eh?',
        'Tengo la balda más limpia libre, guardada justo para {item}.',
        'Seguro que {item} al trasluz brilla de una forma preciosa.',
        'Acabo de dejar el horno como una patena y ahora no me quito de la cabeza {item}.',
        'Si consigues {item}, protégelo bien y no dejes que nadie lo toquetee, ¿vale?',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tu regalo lleva rato listo; lo he elegido yo mismo, así que no tiene fallo.',
        'Pásate a por tu regalo, anda, que ya le di el visto bueno a la calidad.',
        'Te he dejado el regalo junto al filtro; ven a por él cuando quieras.',
        'Toma, aquí tienes tu regalo; llévatelo tranquilo, que es género de ley.',
        'Oye, que yo también te he preparado un regalo; ¡venga, ven a recogerlo!',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya estás aquí? Perfecto, ¡abre bien los ojos y mira cómo regulo este fuego!',
        'Mira bien este filtrado: ¿lo ves limpio o no? A ver si vas afinando el ojo.',
        'Esta jarra ha salido todavía mejor que la de ayer; ¿notas ya dónde está el truco?',
        'Vaya por Dios, otro boquete en los guantes; luego tocará remendarlos.',
        'Ayer un aficionado soltó que mi oficio es pura suerte… ¡bah, qué sabrá ese!',
        '¿Quieres aprender de verdad? ¡Pues manos quietas y quédate viendo cómo lo hago tres veces!',
        'Con que se te vaya el fuego un pelín, el sabor cambia de la noche al día, ¿eh?',
        'Llevo quince días dándole vueltas a esta mezcla y aún le falta el punto exacto.',
        'Aquella duda que me soltaste la otra vez la resolví anoche; luego te la explico bien.',
        'Acércate un poco, hombre, que desde este ángulo es como se aprecia el color de verdad.',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Mmm, ¡pues tiene una pinta estupenda!',
        '¡Gracias! Pues sin rodeos, me lo quedo encantado.',
        '¡Ja, ja, así sí! Se nota que vas afinando el ojo cada día más.',
        'Espera un segundo que me quite los guantes… ¡Ahora sí, venga, dámelo!',
        'Esto es cosa seria, ¿eh? Luego me pondré a examinar el acabado con lupa.',
        'Muchas gracias, oye; me viene como anillo al dedo.',
        'Mmm, esto ya es otra cosa: buena elección y bien rematado.',
        '¿Lo has traído a posta para mí? Vale, este detalle no se me olvida.',
        'Esto no está cogido a la ligera; mis ojos viejos lo calan a la primera.',
        '¡Gracias! La próxima vez que te pases te enseño un par de trucos de maestro.',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Caramba…! ¡Sí, sí, es justo la maravilla que yo andaba buscando!',
        '¡Bien jugado! ¡Esta vez sí que has dado con el auténtico de verdad!',
        'Lo busqué por medio mundo y ni rastro… ¿de dónde demonios lo has sacado?',
        '¡Ja, ja, qué maravilla, así da gusto! ¡Muchísimas gracias!',
        'Déjame echarle buen ojo… Mmm, de primera calidad, ni una sola tacha.',
        'Solo solté un comentario al vuelo y te acordaste… ¡oye, menuda cabeza tienes!',
        '¡Ja, ja, hoy me tienes contento! Venga, que te enseño otro truco de los míos.',
        'Que espere el filtro por hoy; ¡ahora mismo solo quiero admirar esto bien!',
        'Una pieza así merece cuidarse bien y pasarla a la siguiente generación.',
        'Gracias de verdad… ya sabes que no soy de adornar las palabras, te lo digo tal cual.',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo lleva rato listo; ¡venga, pásate a por él!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Agárralo firme, ¿eh? Te aseguro que es género de ley.',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo a estirar las piernas; si el filtro necesita reposar, yo también, hombre.',
        'Mira las capas de color del mar; ¡igualito que un buen filtrado en su punto!',
        'Con echarle un vistazo de lejos a la vagoneta ya sé de qué pie cojea la piedra.',
        'El agua del estanque está clara, sí, pero a mi juicio aún podría quedar más pura.',
        'Pasear también es entrenar el oficio: descansa la vista, pero afina el olfato.',
        'Todo lo bueno que sale de esos campos acaba pasando tarde o temprano por mi filtro.',
        '¿Mirando a todos lados para pillarme la maña? ¡Bien hecho, así se aprende!',
        'Qué luz tan estupenda hace hoy para juzgar el color; lástima dejarme las muestras.',
        'Me quito un rato los guantes para airear las manos, que de tanto rato ya blanquean.',
        'Por ahí dicen que no salgo del filtro… ¡bah, claro que sé darme un buen paseo!',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'El agua de lluvia engaña: parece muy clara, pero trae impurezas, ¡ni se te ocurra beberla!',
        'Esta tela del chubasquero la elegí yo mismo; bien tupida, ¡no cala ni gota!',
        'Con la humedad de la lluvia toca vigilar el fuego de Fabricación con doble cuidado.',
        'Fíjate en ese charco: cuando el poso baja al fondo, arriba aclara. ¡Es la misma ley!',
        'Con este aguacero nadie molesta; es el momento perfecto para darle vueltas al oficio.',
        'Mira qué constante cae la lluvia; me da a mí que esto no escampa en un buen rato.',
        'Los guantes empapados cuestan horrores de quitar, así que hoy paso de llevarlos.',
        'El suelo resbala bastante; pisa por mis huellas, que ahí ya comprobé que agarra bien.',
        'Qué fresco huele el aire cuando llueve; recuerda a un paño de filtro recién lavado.',
        'Cuando escampe recojo una jarra de lluvia para que veas cuánta impureza arrastra.',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Te lo digo sin rodeos: hoy quiero {item}, ¡pero de los buenos de verdad!',
        '¿Serás capaz de dar con {item} auténtico? Venga, esta vez me fío de ti.',
        'Mientras reposa el filtro, a mí no se me va de la cabeza {item}.',
        'Si hoy me traes {item}, ¡te prometo que te enseño otro truco bueno!',
        '¡Bah, yo también tengo mis caprichos! Hoy lo que quiero es {item}.',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Eh, tu regalo está en la estantería tres, segundo hueco! No vayas a coger otro, ¿eh?',
        'Aquí sigue tu regalo bien guardado; llevo contando los días hasta que aparezcas.',
        'Tu regalo está aquí a buen recaudo; ven a por él y firma aquí… ¡es broma, hombre!',
        'No te preocupes, aparté tu regalo para que no se mezcle con el resto de cajas.',
        '¡Venga, ven a recoger tu regalo, que como tardes más te cobro almacenaje!',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Hombre, ya estás aquí! ¿Vienes a por género o a buscarme a mí?',
        'Clic… caja cuarenta y siete, ¡listo! Venga, dispara, ¿qué necesitas?',
        'Esta mañana entraron dos carros enteros; casi saco chispas al contador de tanto darle.',
        'Antes vino uno jurando que faltaban tres cajas… al repasar, ¡se había liado él solito!',
        '¡Oye! ¿Qué llevas ahí en la mano? ¿Lo has apuntado ya en el registro?',
        'El contador vuelve a ir un poco duro; luego tendré que echarle una gotita de aceite.',
        '¿Adivinas cuántas cajas hay hoy en el almacén? Si aciertas, te invito a un té.',
        '¡Ja, con esa carita seguro que vienes a pedirme algo! Venga, sin rodeos.',
        '¡Ni se te ocurra apoyarte en esa pila! La acabo de cuadrar y como caiga me oyes.',
        '¿Que si voy liada? Lo normal, vamos. Anda, dime qué te trae por aquí.',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? ¡Oye, qué detalle, mil gracias!',
        'Esto… no hace falta meterlo en inventario, ¿verdad? Genial, ¡me lo quedo yo!',
        '¡Vaya, quién lo diría! Resulta que sabes quedar de maravilla, ¿eh?',
        '¡Gracias! A ver, clic… una unidad exacta. ¡Listo, ni más ni menos!',
        '¡Anda, qué buena pinta tiene! Se nota que tienes buen ojo.',
        '¿Un regalo así porque sí? A ver que haga cuentas… ¿qué favor me vas a pedir?',
        'Recibido y fichado, ¡gracias! Ahora mismo va bajo llave a mi cajón.',
        '¿Lo has elegido tú? Con razón es mucho más bonito de lo que me compraría yo.',
        '¡Mil gracias! La próxima vez que vengas a por algo te dejo colarte.',
        '¡Qué acierto! Me pega muchísimo, de verdad que me encanta.',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Espera, espera… ¡¿pero no es justo lo que comenté el otro día?!',
        '¿Pero cómo te has enterado? ¡Si apenas solté prenda delante de nadie!',
        '¡Ja, me quito el sombrero! Esta vez sí que no me la veía venir.',
        '¡Madre mía…! Me has dejado tan pillada que hasta se me ha olvidado darle al contador.',
        '¡Llevaba siglos buscándolo! Casi pongo el almacén patas arriba por su culpa.',
        '¡Muchísimas gracias! Con este subidón hoy me veo capaz de contar otro carro entero.',
        'Hecho: este favorazo queda apuntado en la primera página de mis cuentas.',
        'Con lo rápido que suelo hablar y ahora voy y me quedo cortada de la alegría.',
        'Con ese ojo de lince que tienes, ¡vente al almacén a elegir género conmigo!',
        'Lo voy a colocar en el hueco más visible para verlo cada día nada más entrar.',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Aquí tengo tu regalo bien guardado; ¡venga, pásate a por él!',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Ya lo tienes? ¡Clic, salida registrada y cuenta saldada!',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Clic… duodécima oveja en el patio. Je, por no tener las manos quietas.',
        'Me traigo el contador hasta de paseo; si no le doy un par de clics me falta algo.',
        '¿A que no sabes cuántos viajes lleva hoy la vagoneta? Yo lo llevo al día, ¡prueba!',
        'Todo lo que sale del campo acaba en mi almacén, así que vengo a ir fichándolo.',
        'Por puro vicio te he ido contando los pasos que diste ahora mismo; ¿quieres saber cuántos?',
        '¿Cuántos peces habrá en el estanque? Mira, ahí me rindo, ¡no paran quietos ni un segundo!',
        'Tomar un poco el sol también es descanso oficial; ¡ni se te ocurra quitarme el sitio!',
        'He contado tres veces la tripulación de ese barco en la costa: cinco personas exactas.',
        '¿Quién ha apilado así esas cajas en la puerta? Están torcidísimas, luego me toca rehacerlo.',
        'A mitad del paseo me ha venido una cuenta a la cabeza… tranqui, aquí no se escapa ni una.',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Ya llueve! Voy volando a revisar que no haya ni una gotera en el almacén.',
        'Llevo el contador bien metido en el bolsillo; como se moje, adiós clic.',
        'Clic… quinto charco. ¡Madre mía, hoy salen charcos por todas partes!',
        'Con lluvia entra poco género, así que aprovecho el respiro para dar una vuelta.',
        '¡Eh, no te plantes justo en la puerta del almacén, que como salpique dentro me oyes!',
        'Cae tan cerrado que no hay quien cuente las gotas… vale, ¡esta vez me rindo!',
        'Ni te preocupes, dejé todas las cajas levantadas del suelo; no les llega ni una gota.',
        'Me pillé este chubasquero enorme y con el viento parezco una caja inflada, ¡ja, ja!',
        'Los días de lluvia anda menos gente por medio y las cuentas cuadran el doble de rápido.',
        'Cuando escampe te pasas a echarme una mano con unas cajas, ¿trato hecho? ¡Nada de escaquearse!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Clic… hoy en mi lista de deseos solo apunto una cosa: ¡{item}!',
        'He revuelto el almacén entero y ni rastro de {item}; ¿tú tienes por ahí?',
        'Ya tengo hechas mis cuentas y hoy solo me falta {item}.',
        'Oye, me ronda la cabeza {item}… ¿me dejas apuntarlo a tu cuenta?',
        '¡No te rías, anda! Lo he comprobado tres veces y sigo queriendo {item}.',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Esto… tu regalo sigue aquí guardado, te lo he cuidado bien.',
        'Te he preparado un detallito; pásate a recogerlo cuando tengas un hueco.',
        'Lo tengo en la tercera fila del este… si quieres, te acompaño a por él.',
        'Bueno, verás… tengo un regalo para ti, ojalá te guste.',
        'Ya dejé tu regalo bien preparadito; puedes venir a por él cuando quieras.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ah, hola… ¿vienes a buscar alguna cosa en el almacén?',
        'Esto… alguien torció unas cajas en la quinta fila, pero ya las dejé rectas.',
        'Mmm, acabo de dar una vuelta y hoy están todas las cajas justo en su sitio.',
        '¿Qué necesitas encontrar? Dime el nombre y ya está, me sé dónde va cada cosa.',
        'Hola, buenos días… hoy también vamos poco a poco, ¿vale?',
        'Esta caja acaba de llegar y todavía estoy pensando qué rincón le viene mejor.',
        'Perdona, qué apuro… no estaba en las nubes, es que iba contando cajas por lo bajo.',
        'Oye, no hace falta que hables bajito por mí, ¿eh? Estoy cerca y te oigo bien.',
        'Alguien movió unas cajas del lado oeste… ojalá me hubieran avisado antes.',
        'Hace un tiempo muy agradable hoy en el patio, ¿a ti también te lo parece?',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Ay! ¿De verdad es para mí? Muchísimas gracias, qué detalle.',
        'Uy… recibir algo tan bonito de golpe me deja sin saber cómo agradecértelo.',
        'Mmm, lo voy a guardar con mucho cariño; gracias de verdad.',
        'Luego lo guardo en mi estante personal; ahí estará limpito y a salvo.',
        'Qué bonito es… solo de mirarlo ya te deja una sensación calentita.',
        'Muchas gracias… casi nunca recibo regalos y me hace muchísima ilusión.',
        'Esto, perdona que pregunte… ¿puedo abrirlo ahora mismo con cuidadito?',
        'Sí, no te preocupes, te prometo que lo pondré en un sitio bien seguro.',
        '¿Lo has elegido expresamente para mí? Qué detallazo has tenido.',
        'Gracias… ay, ¿a que me he puesto un poco rojo? Qué vergüenza.',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Ay, pero si es justo lo que llevaba tanto tiempo deseando tener!',
        '¿De verdad te has acordado? Si solo lo comenté una vez casi en voz baja…',
        'Muchísimas gracias, estoy tan contento que hasta noto calor en las manos.',
        'Ay, perdona… es que cuando me emociono me tiemblan un poquito las manos.',
        'Siempre me había hecho ilusión tenerlo, pero me daba mucho corte pedirlo…',
        'Lo voy a guardar en el hueco más resguardado del fondo como un tesoro.',
        'Mmm… me pica un poquito la nariz, pero no es tristeza, ¿eh?, es pura alegría.',
        '¿Cómo has sabido lo que quería? De verdad que no sé ni qué decir…',
        'Muchas gracias; sin duda es el mejor regalo que he recibido en todo el año.',
        'Esto… ¿puedo darle un abrazo? ¡Ay, digo al regalo, claro!',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Esto… tengo tu regalo por aquí guardado; pásate cuando puedas.',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Lo llevas bien sujeto? Qué alivio, entonces ve despacito, ¿vale?',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ah, qué casualidad; yo también salía a tomar un poco el aire y estirar las piernas.',
        'Mira aquellas cajas apiladas… incluso desde aquí lejos se ven bien ordenaditas.',
        'Uy, se acerca una oveja despacito… parece maja, ¿verdad que no embiste?',
        'Qué grande es el patio por fuera; comparado con el almacén hasta me impresiona un poco.',
        'El traqueteo de la vagoneta al pasar se oye hasta dentro del almacén, ¿sabes?',
        'El mar no se acaba nunca… las cosas que no se pueden contar me ponen un poco nervioso.',
        '¿También estás dando una vuelta? Si no te importa mi paso lento, ¿vamos juntos un rato?',
        'Anda, esta piedra del suelo parece movida; ayer no estaba exactamente ahí.',
        'El sol pega un poquito hoy, así que me quedo un rato fresquito aquí a la sombra.',
        'Junto al estanque se está tan tranquilo y corre una brisa tan rica… me encantan sitios así.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ya llueve, pero dejé todas las cajas bien guardadas dentro, así que no pasa nada.',
        'Este chubasquero me queda un poquito amplio y las mangas se me resbalan todo el rato.',
        'La lluvia suena bastante fuerte… hablando así bajito, ¿me oyes bien?',
        'No te preocupes, metí hace rato las cajas de la entrada y no se han mojado nada.',
        'Voy rodeando los charcos con cuidado; si chirrían los zapatos mojados me da mucho corte.',
        'Igual te sorprende, pero me gustan los días de lluvia: hay poca gente y mucha calma.',
        'Uy, pero si vas sin chubasquero… no te mojes, ¿quieres que vaya dentro a traerte uno?',
        'Antes vi que goteaba un puntito del alero del almacén; ya lo dejé apuntado en mi bloc.',
        'Las gotitas cayendo en el chubasquero suenan como si alguien llamara suavemente a la puerta.',
        'Mientras siga lloviendo me quedo un ratito bajo este alero; ponte aquí conmigo, anda.',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Esto… qué apuro decirlo, pero hoy me gustaría tener {item}.',
        'La verdad es que siempre me ha hecho ilusión {item}, ¿puedo contártelo?',
        'Si consiguiera {item}, lo guardaría bien resguardado en mi hueco del fondo.',
        'Sin ninguna prisa, ¿eh? Con tener {item} cuando te venga bien me sobra.',
        'Te lo digo bajito una vez: {item}… ¿me has oído bien?',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Tu regalo ya está listo! ¡Venga, ven y adivina qué he elegido!',
        '¡Pásate ya a por tu regalo, anda, que me muero por ver tu cara al abrirlo!',
        'Lo dejé en el tercer estante, ¿vale? ¡Eso sí, cuidado con los frascos de al lado!',
        'Mira, lo subrayé en mi cuaderno: ¡tienes un regalo esperando a que lo recojas!',
        '¡Aquí tienes tu regalo! En cuanto lo cojas, cuéntame si te gusta, ¿eh?',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Hala, ya estás aquí! ¡Mira, mira, este frasco acaba de cambiar de color!',
        'Oye, ¿por qué salen las lombrices siempre tras llover? ¡Llevo toda la mañana intrigada!',
        'Espera, espera, que apunte esto… ¡Listo! Venga, cuéntame, ¿qué pasa?',
        '¡El tercer ensayo volvió a fallar, pero no sabes qué resultado más fascinante ha dado!',
        'Mmm… ¡qué olor tan fresquito traes encima! ¿Acabas de recoger un cultivo nuevo?',
        'Chist… ¡ni toques ese frasco de vidrio, que justo está reposando el poso!',
        'Anoche soñé con un experimento y nada más abrir el ojo salté a apuntarlo en el cuaderno.',
        'Oye, échame un ojo aquí: ¿tú ves esto más tirando a azul o a morado?',
        '¡Ay, ya volví a llenar el cuaderno entero! Luego tendré que ir a por otro nuevo.',
        '¿Ha pasado algo curioso últimamente por el patio? ¡Anda, cuéntamelo todo!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Hala! ¿De verdad es para mí? ¿Qué habrá dentro, qué será?',
        '¡Qué pasada! ¿Cómo demonios se hace esto? ¿Tú lo sabes?',
        '¡Mil gracias! ¿Puedo dibujarlo en mi cuaderno? ¡Prometo ocupar solo un huequito!',
        '¡Qué preciosidad! ¿Cómo habrán sacado un tono así de bonito?',
        '¡Ay, cómo se te ocurrió traerme justo esto! ¡Qué sorpresón tan chulo!',
        '¡Muchas gracias! Lo dejo al ladito del cuaderno para verlo todos los días.',
        'Déjame olerlo de cerca… Mmm, ¡qué bien huele! ¡Muchísimas gracias!',
        'Espera que haga un huequito, ¡tengo la mesa a rebosar de botes y frascos!',
        '¡Ay, qué ilusión más grande! ¿Volverás pronto a hacerme otra visita?',
        '¡Gracias! Voy pitando a la ventana a ver cómo brilla a la luz del sol.',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Hala, es este, es este! ¡¿Pero de dónde has conseguido sacarlo?!',
        '¡Lo dibujé mil veces en el cuaderno! ¡Mira, mira, justo en esta página!',
        'Espera, que respire hondo para calmarme… ¡Qué va, imposible contenerme!',
        '¿Cómo sabías que lo quería? ¡¿Será que me fui de la lengua hablando en sueños?!',
        '¡Qué maravilla, qué maravilla! ¡Voy a anotar cada detalle antes de que se me pase!',
        '¡Lo pienso poner en todo el centro de la mesa de ensayos como mi tesoro número uno!',
        'Llevaba tantísimo tiempo buscándolo… ¡jamás imaginé tenerlo delante de mis ojos!',
        '¡Muchísimas gracias! ¡Hoy aparco todos los experimentos y me dedico solo a esto!',
        '¡Ay, qué rápido me late el corazón! ¿Anoto también esta emoción en el cuaderno?',
        'Confiesa, ¿me has espiado el cuaderno? ¿No? ¡Pues eres increíble, oye!',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Tengo tu regalo bien guardado por aquí! ¡Ven a recogerlo!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Lo has abierto ya? ¡Anda, dime enseguida si te gusta!',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¡Salir a pasear también es trabajo de campo! Mira esa hormiga, ¡carga más que su tamaño!',
        'Oye, ¿por qué salen ondas en el estanque? ¿Son burbujas de los peces o es el viento?',
        'He recogido unas hojas supercuriosas por el camino; luego las prenso en el cuaderno.',
        '¿Por qué pastan las ovejas mirando todas hacia el mismo lado? ¿Tú sabes por qué?',
        '¡Entre las piedras que saca la vagoneta seguro que hay algo que nunca he visto!',
        'El mar cambia de azul a verde cada dos por tres… ¡qué pasada, tengo que apuntarlo!',
        '¡Hala, esta florecilla es nueva!… ¡Uy, qué va, ya la conocía, era solo el ángulo!',
        '¡Mira hacia abajo! Tu sombra se ha encogido un montón desde primera hora de la mañana.',
        'Acabo de afinar el oído y en el patio suenan al menos siete ruidos distintos a la vez.',
        '¡Chist, no te muevas! ¡Tienes en el hombro un bichito precioso que no había visto nunca!',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Llueve, llueve! ¡Han salido todas las lombrices y voy a contarlas una por una!',
        '¡Mira cómo cada gota dibuja anillos dentro de otros en el charco! Qué maravilla.',
        'Llevo el cuaderno bien protegido dentro, ¡pero me muero de ganas de sacarlo y apuntar!',
        '¿A qué sabrá la lluvia? Mmm… pues a casi nada, ¡hala, apuntado mentalmente!',
        '¡Fíjate en esa hoja! ¿Por qué se quedan las gotas tan redonditas al rodar? ¡Qué curioso!',
        '¡Qué calor da este chubasquero! Pero si no me lo pongo se empapa el cuaderno, qué remedio.',
        'Con la lluvia han salido todos los caracoles; ¿adónde irán con la casa a cuestas?',
        'Acabo de llenar un botecito de lluvia; luego lo miro bien a ver qué trae dentro.',
        '¿Cuántos segundos han pasado entre el rayo y el trueno? ¡Que los estaba contando!',
        '¿Saldrá arcoíris cuando escampe? ¡Me encantaría medir de punta a punta cuánto ocupa!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Me muero de ganas de estudiar {item} hoy mismo!',
        'Ya dibujé {item} en el cuaderno, ¡pero nunca lo he visto en persona!',
        '¡Qué curiosidad por saber qué tacto tiene {item} en las manos!',
        '¡Si hoy consigo ver {item}, mi mesa de ensayos queda redonda!',
        '¡Ay, espera, se me acaba de encender la bombilla: hoy quiero {item}!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¿Mmm? Ah, sí, tu regalo; lo dejé justo junto a mis apuntes, pásate a por él.',
        'Tu regalo lleva rato listo… espera un segundo, ¿no me habré equivocado de día?',
        'Tengo un regalo para ti; acabo de comprobarlo y sí, era el tuyo sin duda.',
        '¿Dónde dejé tu regalo…? Ah, mira, si lo tengo aquí al lado; ven a recogerlo.',
        'Te he preparado un regalo; cuando pases por aquí, acuérdate de recogerlo, ¿vale?',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Mmm… ¡ah, perdona, ya estás aquí! Es que estaba dándole vueltas a un asunto.',
        '¿Que fue casualidad? Qué raro… entonces ¿por qué ha salido lo mismo tres veces seguidas?',
        'Je, espera un momento, que esta serie de cifras me chirría un poco…',
        'Mira por la lupa: los nervios de esta hoja en realidad se bifurcan, ¿ves?',
        'Acabo de echar abajo mi propia hipótesis de ayer; je, menos mal que le di otra vuelta.',
        '¿Eh? ¿Qué decías ahora? Je… perdóname, me volví a ir por las ramas.',
        'Llevo tres días enteros dándole vueltas a este misterio y todavía no le veo la punta.',
        '¿Y eso tiene alguna base? Si no estamos seguros del todo, mejor lo comprobamos bien.',
        'Ya voy por la última página de este cuaderno tan gordo y aún me queda medio mar de dudas.',
        'Siéntate, anda… bueno, quiero decir que ahí tienes una silla libre, no te quedes de pie.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Eh? ¿De verdad es para mí? Vaya, muchísimas gracias.',
        'Je, casi ni me entero de lo metido que estaba en las notas; mil gracias.',
        'A ver, déjame verlo de cerca… Mmm, la verdad es que está estupendo.',
        'Muchas gracias; dame un segundito que deje el cuaderno en sitio seguro.',
        '¿Cómo te dio por traerme justo esto? Bueno, mejor no busco explicaciones: ¡gracias!',
        'Qué trabajo más minucioso tiene esto; luego saco la lupa para mirarlo con calma.',
        'Muchas gracias, y perdona el despiste, que andaba perdido en mis cosas.',
        'Pues me lo quedo encantado… je, en serio, me ha hecho mucha ilusión.',
        'Esto me va a venir de maravilla en el día a día; gracias de verdad.',
        '¿De verdad te has acordado de mí? …Quiero decir, gracias por el detallazo.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Anda, pero si es exactamente aquello que estuve comentando el otro día!',
        'Espera, déjame mirarlo dos veces… Je, sin lugar a dudas, ¡es este!',
        'Je, je… qué apuro, es que me ha dado tal alegría que no pude contener la risa.',
        'Pensaba ponerme a buscarlo yo mismo en cuanto rematara esta investigación.',
        'Qué curioso, ¿cómo lo has sabido? Si juraría que solo lo apunté en mi cuaderno.',
        'Menuda sorpresa… dame un momentito para respirar y poner en orden las ideas.',
        'Llevaba un buen tiempo detrás de esto; te lo agradezco muchísimo.',
        'Mira, hoy aparcamos los quebraderos de cabeza; ahora ya no puedo pensar en otra cosa.',
        'Vaya, estoy tan contento que ni me sale una frase decente… ¡gracias de verdad!',
        'Mmm, mil gracias, de corazón; te aseguro que lo guardaré como se merece.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está aquí junto a mis apuntes; pásate cuando puedas.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Ya lo tienes bien guardado? Je, entonces me quedo tranquilo.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Bueno, digo que salgo a pasear, pero la verdad es que sigo dándole vueltas a todo.',
        'Qué curioso, esa oveja siempre se tumba en el mismo sitio… ¿será casualidad?',
        'Escucha el ritmo entre ola y ola… Je, perdona, ya me puse a contar sin darme cuenta.',
        '¿Que a qué me recuerda esa nube? A mí me tiene toda la pinta de un enigma sin resolver.',
        'Las marcas de la vagoneta están algo más hondas que ayer; luego saldré a medirlas.',
        '¿Cuántos grados cambiará el estanque del alba a la noche? Llevo tiempo queriendo medirlo.',
        'Anda, ¿cuánto rato llevo aquí plantado sin moverme? …Ah, ¿tanto ya?',
        'Diría que las hojas de esa hierba del campo salen enfrentadas… luego vuelvo a mirarla.',
        'Pues sí, salir a caminar despeja mucho la cabeza; ya lo he comprobado varias veces.',
        'Tú por la izquierda y yo por la derecha… je, sin ningún motivo especial, por costumbre.',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Anda, si está lloviendo… iba tan metido en mis cosas que ni me había enterado.',
        'Me puse este chubasquero porque alguien me avisó de pasada… je, menos mal.',
        'Unas gotas suenan secas y otras más huecas al caer… qué curioso, ¿por qué será?',
        'Con el cuaderno guardado dentro no puedo escribir, así que lo voy memorizando todo.',
        'Mira la forma de ese charco; está claro que el suelo del patio no es del todo llano.',
        '¿Crees que lloverá hasta la tarde por el grosor de las nubes? Mmm, tiene todo el sentido.',
        'En cuanto cae una gota en la lupa se empaña entera; qué faena para observar detalles.',
        '¿Que estoy plantado en medio de un charco? Je, con razón notaba los pies fresquitos.',
        'Oír la lluvia fuera ayuda mucho a concentrarse, al menos a mí me funciona de maravilla.',
        'Cuando pare de llover quiero acercarme al campo a ver qué asoma de la tierra húmeda.',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Después de darle muchas vueltas, hoy lo que más me apetece es {item}.',
        'Mmm… llevo todo el paseo dándole vueltas a {item}, la verdad.',
        'Apunté {item} en el cuaderno, y hasta le puse tres interrogantes al lado.',
        'Con {item} a mano igual hasta resuelvo la duda que traigo entre manos.',
        'Je, qué apuro decirlo, pero hoy no me quito de la cabeza {item}.',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Eh, que te pasas de largo! ¿No piensas llevarte el regalo que lleva tu nombre?',
        'Llevo media tarde guardándote el paquete del cordel azul, ¡anda, ven ya a por él!',
        '¿Tienes las manos libres? Toma tu regalo; hasta que no lo agarres firme no suelto, ¿eh?',
        'Bien que me acordé del color que te gustaba; ábrelo y ya verás.',
        'Aquí tienes tu regalo; en cuanto lo recojas me voy a atender a los clientes.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Solo con oír los pasos ya sé que eres tú; ¡siempre rozas el umbral al entrar!',
        '¡Trae la mano! ¿No te enseñé ya este nudo? …En fin, venga, te lo repito otra vez.',
        'La etiqueta azul va por fuera para que se vea a la primera; toma, ya te la giré yo.',
        'Esa silla está libre, ¡siéntate de una vez, que me duelen las piernas solo de verte!',
        '¡Qué letra más enana pusiste la otra vez! Menos mal que yo sí te entiendo.',
        '¡Pero cómo traes las suelas tan mojadas! Sécalas en el trapo antes de resbalarte.',
        '¡No tengas tanta prisa, que esa esquina pincha! Deja que la doble… ¡hala, toma!',
        '¡Bah, ni que yo fuera a cotillear la carta! Solo apreté el sello porque se despegaba.',
        'Probé el nudo que me enseñaste y queda bastante firme… ¡y no me pidas que lo repita!',
        '¿Ya estás de vuelta? El té quemaba demasiado, así que te serví una taza para que templara.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Destinataria: Quili? …¡Uy, si soy yo! Qué manía de leer de corrido. ¡Gracias!',
        '¡Me lo sueltas así de golpe y creí que era un envío! Espera, que lo coja como es debido.',
        'En el mostrador lo va a sobar todo el mundo y ni hablar; ¡anda, dámelo ya!',
        '¡Vale, vale, me lo quedo! ¿Adónde vas tan rápido, si todavía no te he dado las gracias?',
        '¿Has dado todo ese rodeo solo para traérmelo? Anda, pasa y bebe agua antes de irte.',
        'Mmm, bueno, no está mal del todo… ¡vale, es muy bonito, me lo llevo a casa!',
        '¡Eh, quién ha dicho que no me guste! Acabo de pasar el trapo y quiero que seque primero.',
        '¿Lo has elegido tú? Con razón tiene otro aire que lo del estante… oye, me encanta.',
        '¿Y qué pasa si lo meto en el cajón? ¡Ahí guardo solo mis cosas especiales!',
        '¡Ya está guardado! ¿De qué te ríes tú tanto? …Bueno, vale, sí que me hace ilusión.',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Ay, es justo este! …¿Que he gritado mucho? ¡Pues normal, llevaba días buscándolo!',
        '¡Solo lo mascullé una vez desde el mostrador! ¿De verdad pillaste hasta eso?',
        '¡Dámelo ya, deja de levantarlo tanto, que quien lo quería está aquí delante!',
        'Ese hueco del cajón era suyo desde hace tiempo… ¡vale, sí, me moría de ganas!',
        'Quería darte las gracias haciéndome la tranquila… ¡y mírame, con la etiqueta al revés!',
        '¡Deja de preguntar tonterías! ¿Con esta sonrisa de oreja a oreja no te queda claro?',
        '¿Dónde has dado con él? ¿Estaba muy lejos? Anda, acércate y cuéntamelo todo.',
        'Por fin puedo guardar la nota de deseos… y pienso apuntar tu nombre por detrás.',
        '¡Bah, no lo cambio por nada del mundo! Lo has traído tú para mí, ¿qué más quiero?',
        'Sí, era justo lo que más deseaba; muchas gracias… ¡y esta frase sí te la repito!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Te guardé ese paquete por aquí; ¡llévatelo ya o seguiré pendiente todo el día!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Dejé el cabo del cordel fuera para que se abra de un tirón; si te gusta, dímelo luego, ¿eh?',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo a que me dé un poco el sol… ¡y nada de vaguear, que dejé todos los paquetes atados!',
        'Menudo churro de nudo tenía la puerta del redil; me puso de los nervios y lo rehíce.',
        'La lona de la vagoneta va medio suelta… ay, no tienen remedio, ya voy yo a taparla.',
        'Con este viento de la costa llevas el cuello levantado; ¡no te muevas, que te lo coloco!',
        '¿Por qué me sigues en vez de ir a tu aire? …Bueno, venga, caminemos juntos.',
        'No sé de quién serán esas flores, pero con la brisa llega el aroma hasta mi mostrador.',
        'Esa piedra grande del estanque es el mejor asiento de todos; no me digas que no lo sabías.',
        '¡Qué va, yo no te estaba esperando aquí! Solo salí a dar una vuelta y coincidimos, ¿vale?',
        'Mira, llevaba un caramelo suelto en el bolsillo y es el último… anda, quédatelo tú.',
        'Esas cajas del almacén llevan las etiquetas pegadas de cualquier manera; ¡qué rabia me da!',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Dejé toda la mercancía bien tapada antes de salir, así que deja de preocuparte por mí.',
        '¿Que llevo la capucha torcida? …¡Anda ya, podrías habérmelo dicho antes!',
        '¡Mira que eres, otra vez por ahí sin chubasquero! ¡Venga, pégate a mí de una vez!',
        'Con la lluvia todo se retrasa y luego me llueven las prisas; ya estoy pensando cómo calmarlos.',
        'Está todo lleno de charcos; pisa por donde paso yo y no te cales los zapatos, anda.',
        'Oír la lluvia golpeando los paquetes me pone un nudo en el estómago.',
        'Yo me até el chubasquero con nudo doble para que aguante el viento; ¿y tú lo llevas bien?',
        'Oye, pues suena agradable esta lluvia… ¡y no he dicho que quiera quedarme más rato, eh!',
        'Nada más volver te cambias esos zapatos húmedos, ¿me oyes? Ni se te ocurra resfriarte.',
        'Cuando escampe nos tomamos un té caliente en el mostrador… ¡solo porque pilla de paso!',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Qué va, yo no pienso en {item}! …Bueno, vale, un poquito sí.',
        'En la nota de deseos pone {item}… ¡eh, ni se te ocurra leerlo en voz alta!',
        'Tengo un hueco vacío en el cajón reservado solo para {item}.',
        'Al que me traiga {item} le haré el nudo más bonito de todos, ¡hala!',
        '¿Que qué quiero hoy? Pues {item}… ¡y no te lo vuelvo a repetir!',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Pásate un momento antes de irte; ya tengo listo el regalo que te prometí.',
        'Ya dejé tu regalo bien sellado, con tu nombre puesto como destinatario.',
        'Tengo tu regalo a buen recaudo bajo el mostrador; ven y te lo entrego en mano.',
        'Desde tu último detalle llevaba muy presente corresponderte; aquí tienes tu regalo.',
        'Tu regalo lleva rato preparado; pásate cuando mejor te venga, aquí te espero.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Hola, ya estás aquí! Siéntate, anda, que esa silla siempre la tengo reservada para ti.',
        'Sin prisas, cuéntamelo con toda la calma del mundo; aún no cierro la carpeta.',
        'Esta mañana una abuelita charló media hora conmigo solo para pedirme una bolsita de sal; qué entrañable.',
        'Tiene pinta de que esta tarde caerá agua; luego salgo a tensar bien la lona.',
        'Se ha corrido la tinta en este pedido por la humedad; tendré que repasarlo con el cliente.',
        'Todos los envíos de ayer llegaron puntuales; la verdad es que me quedo mucho más tranquilo.',
        'Sí, sigue con calma, que te estoy escuchando con toda atención.',
        'Antes vino un chiquillo a preguntar por su paquete; como aún no llegaba, esperé un rato con él.',
        'Hoy te noto algo más en silencio de lo normal… ¿llevas demasiado ajetreo encima?',
        'Justo se me ha terminado el lacre para sellar; esta tarde tengo que acordarme de reponerlo.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Es para mí? Muchísimas gracias; deja que apoye primero la carpeta con cuidado.',
        'Y yo pensando que venías a hacer un pedido… qué alegría tan inesperada, gracias.',
        'Pues lo acepto encantado; muchísimas gracias de verdad.',
        'Gracias; en cuanto llegue a casa lo pondré en la ventana para verlo todos los días.',
        'Lo has envuelto con tanto mimo que luego lo abriré igual de despacito.',
        'Qué detalle venir expresamente a traérmelo; siéntate un ratito a descansar antes de marcharte.',
        'Muchas gracias… me parece que hoy volveré a casa con una sonrisa todo el camino.',
        'Me encanta, de verdad; gracias por acordarte siempre de mí con tanto cariño.',
        'Lo has elegido tú, ¿verdad? Se nota a la primera; me gusta muchísimo.',
        'Gracias de corazón; siempre recordaré que este regalo vino de tus manos.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Pero… ¿cómo has conseguido dar justo con esto? Qué sorpresa tan bonita.',
        'Vaya, me ha dado tal alegría que se me ha borrado de golpe lo que iba a decirte.',
        'Sí, es justo este… llevaba tantísimo tiempo deseando tener uno así.',
        'Perdona, de verdad… siento tanto calorcito por dentro que ahora mismo no me salen las palabras.',
        'Si solo lo comenté una vez sin darle importancia… qué bonito que lo recordaras.',
        'De pequeño hubo algo que esperé y nunca llegó; esta vez… por fin ha llegado.',
        'Muchas gracias… tengo mil cosas que decirte, pero ninguna sale más sincera que esta.',
        'Déjame mirarlo en silencio un momentito más, solo un poco; me hace demasiada ilusión.',
        'Necesito sentarme un segundo para asimilarlo… anda, siéntate tú también conmigo.',
        'Con una alegría así, hoy me tomaré los pedidos todavía con más mimo y calma.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ya dejé tu regalo bien sellado; pásate a por él cuando mejor te venga.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ya está en tus manos; qué tranquilidad saber que te ha llegado bien.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hoy dejé la carpeta en el mostrador para pasear; qué ligero se va con las manos libres.',
        'Pasear es para ir sin prisas; si te apetece contarme algo, aquí me tienes.',
        'Cada vez que veo salir la vagoneta me viene solo a la cabeza qué envío toca preparar.',
        'Mira aquel barco que asoma por el horizonte; tiene pinta de volver de un reparto.',
        'Al pasar me baló una oveja y me quedé esperando a que terminara antes de seguir.',
        'De todos los caminos del patio, por este pasan más carros de carga que por ningún otro.',
        'Con el cielo tan despejado de hoy, al menos los envíos no necesitan esa lona tan pesada.',
        'Últimamente llevas mucho trote, ¿verdad? Aunque tengas mil cosas, acuérdate de descansar.',
        'Están sacando más cajas grandes del almacén; parece que esta tarde tendremos movimiento.',
        'Junto al estanque hay una paz estupenda para terminar de ordenar lo que uno quiere decir.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ya llueve, pero no te preocupes: antes de salir revisé la lona dos veces con calma.',
        'Uy, llevas el cuello del chubasquero algo suelto; quédate ahí, que te lo abrocho.',
        'Con lluvia los envíos tardan un poco más, así que siempre aviso antes a los clientes.',
        'No corras, anda, que las losas resbalan con la lluvia; vamos despacito, yo te acompaño.',
        'Los carros salpican barro al pasar por los charcos; mejor caminemos un poco más pegados adentro.',
        'Suena bastante fuerte la lluvia; si se me escapa algo, dímelo otra vez sin problema, ¿vale?',
        'Mira qué fina y constante cae; tiene pinta de seguir así hasta que caiga la tarde.',
        'Hoy entran menos pedidos por la lluvia, así que aprovecharé para dejar listos los sellos de cera.',
        '¿Se te han mojado los zapatos? Detrás del mostrador tengo un trapo seco por si lo necesitas.',
        'Con la lluvia el patio se queda tan en calma… me encanta escucharte hablar así, sin prisas.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Llevaba tiempo queriendo decírtelo entero: me gustaría mucho tener {item}.',
        'Sin ninguna prisa, ¿eh? Cuando tengas un hueco, ¿podrías traerme {item}?',
        'La verdad es que llevo ya unos cuantos días deseando conseguir {item}.',
        '…{item}; perdona, no te rías, solo lo decía en voz alta para mí.',
        'Si hoy apareciera {item}, para mí ya sería un día estupendo.',
      ],
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Aquí tienes tu regalo! Ni un céntimo, palabra; venga, llévatelo sin miedo.',
        '¡Ey, que llevo rato guardándote un regalo! Pásate a por él y déjate de cumplidos.',
        'Lo tengo arriba del todo en el expositor, con el cartel de no se vende: ¡es solo para ti!',
        '¡Venga, ven a por tu regalo! Este trato me sale a perder, ¡ja, ja!',
        'Toma, te lo he traído a posta desde el norte; ¡anda, échale un vistazo ya!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Hola, ya estás aquí! ¿Qué buscas hoy? Te digo el precio a las claras, sin inflar nada.',
        '¿Te ha gustado este? Te lo dejo a precio de coste de verdad, ¡pero ni una palabra fuera!',
        'Hace un rato uno intentó colarme cobre por plata… ¡ja, pero qué se cree, que nací ayer!',
        'Llevo tres días pateando caminos sin parar; ¡tengo las suelas hechas polvo!',
        '¡Anda, con esos ojillos que pones seguro que ya le echaste el ojo a algo bueno! Dime.',
        'Este año no ha parado de llover en el norte y han subido bastante los precios.',
        '¿Quieres regatear? ¡Me parece estupendo! Venga, suelta una cifra seria y hablamos.',
        '¡Eh, no te vayas corriendo! Siéntate un rato a charlar, que así descanso yo también.',
        'Toca esta tela, anda; es género de primera, ¡conmigo no hay gato encerrado!',
        'Hoy abrí bien tempranito y ya llevo tres ventas redondas cerradas, ¡qué racha!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Anda! ¿Es para mí? ¡Ja, ja! Entonces de esta no hace falta que te dé cambio, ¿no?',
        '¡Mil gracias! Así da gusto, con gente tan franca y generosa.',
        '¡Vaya joyita me traes! ¡Ni loca pienso poner esto en el expositor!',
        '¡Hala, si tiene mejor pinta que la mitad de mi género! Muchísimas gracias.',
        '¡Pues me lo quedo encantada! La próxima vez que compres te hago una rebaja buena.',
        '¡Gracias, de verdad! Justo me hacía falta esto, ¿cómo has afinado tanto?',
        '¡Ja, ja, un regalo gratis de golpe! Tendré que revisarlo bien por costumbre, ¿eh?',
        '¡Trato hecho, me lo guardo para mí y no está en venta ni por todo el oro!',
        '¡Gracias, gracias! Solo por este detalle ya ha merecido la pena todo el viaje.',
        '¡Menudo ojo clínico tienes! Cuando quieras te vienes conmigo a elegir mercancía.',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Hala, es este, es este! ¡¿Pero dónde demonios has dado con él?!',
        'Me recorrí tres pueblos enteros sin verlo ni en pintura, ¡y vas tú y me lo traes!',
        '¡Vaya tela! ¡Resulta que encuentras mejores tesoros que yo, que me recorro medio mundo!',
        'Espera, déjame comprobarlo bien… ¡Auténtico de pura cepa, sin duda ninguna!',
        '¡Esta maravilla no la vendo ni por todo el oro del mundo, pague quien pague!',
        '¡Ja, ja, ja, qué gustazo! ¡Hoy recojo el puesto antes de hora y se acabó vender!',
        '¡Madre mía, con todos los años que llevo rodando mundo y vas tú y me dejas de piedra!',
        'Si solo lo comenté de pasada y ya casi ni me acordaba yo… ¡menuda memoria tienes!',
        '¡Así se hace! Desde hoy cuentas conmigo para lo que haga falta, palabra de Celin.',
        '¡Mil gracias! Voy a envolverlo a conciencia para que no sufra ni un rasguño en el camino.',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Aquí te tengo guardado tu regalo! ¡Venga, pásate a por él!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Agárralo bien! Y sin preocupaciones, que no te cobro ni un duro.',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ahora que está calmado el puesto salgo a dar una vuelta y ver cómo andan los precios.',
        'Todo lo que sale de esta finca se vende de maravilla en el pueblo, palabra.',
        'La lana de este año viene brillante de verdad; ¡lo calé en cuanto pasé por delante!',
        '¿Qué rarezas traerá ese barco que acaba de atracar? ¡Voy volando a echar un ojo!',
        'Lo que saca la vagoneta vale el doble en el norte, ¡te doy mi palabra!',
        '¡Eh, no me sigas en silencio! Si le has echado el ojo a algo, dilo sin rodeos.',
        'Con todo lo que llevo viajado, en variedad y calidad esta finca está en lo más alto.',
        'Hace un rato quiso apretarme el precio un listillo… ¡ja, ni por asomo!',
        'A la vuelta tiro por el este; me han soplado que allí escasea el buen género.',
        'Con este sol tan limpio saco el género a airear y brilla todavía más.',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Ya llueve! Menos mal que eché bien la lona; no se me ha mojado ni una sola pieza.',
        'Con lluvia afloja la venta, así que aprovecho el parón para descansar un poco los pies.',
        'Este chubasquero lo cambié en el sur; ¡género del bueno, no cala ni una gota!',
        'Con los caminos hechos un barrizal, mejor dejo el siguiente viaje para dentro de dos días.',
        '¿Sin chubasquero? Yo llevo de sobra y te dejo uno tirado de precio… ¡es broma!',
        'En cuanto cae agua así, varias cosas suben de precio al momento; lo tengo caladísimo.',
        '¡Ojo con los charcos! Con los pies empapados no aguantas ni medio camino.',
        'Quien viene a comprar bajo la lluvia es cliente de verdad; ¡a esos les hago precio amigo!',
        'Después de tantos años de ruta, creo que he pateado más caminos con lluvia que con sol.',
        'En cuanto escampe saco lo mejor que acabo de traer y te dejo elegir antes que a nadie.',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          '¡Pasad a mirar, que lo bueno vuela! ¡Como tardéis os quedáis sin nada!',
          '¡No os quedéis solo mirando! ¡Tocadlo y veréis qué calidad trae!',
          '¡Ey, tú de ahí, sí, contigo hablo! ¡Venga, acércate a echar un vistazo!',
          '¡Todos los precios claritos a la vista, sin trampa ni cartón!',
          'Pregonar bien tiene su arte: hace falta buena voz y tener el ojo bien despierto.',
          '¿Ves? Ya ha mirado tres veces hacia mi puesto; ¡ese cae fijo!',
          'Ya que estás ahí sin hacer nada, ¿me ayudas a llamar gente? ¡Te doy comisión, ja, ja!',
          '¡Género recién bajado del norte! ¡Aprovechad, que solo quedan estas piezas!',
          'Aunque se me duerma el brazo sigo saludando; ¡donde hay ambiente entra la gente!',
          '¡No paséis de largo! ¡Acercaos a curiosear aunque solo sea por ver!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hablemos claro y sin rodeos: ¡hoy lo que quiero es {item}!',
        'He pasado por tres pueblos sin dar con {item}; seguro que tú tienes, ¿a que sí?',
        '¡En cuanto vi {item} supe al instante que lo quería!',
        'Al grano: ¿tienes {item} por ahí? ¡Que ando buscándolo!',
        'Antes de volver a la ruta me encantaría llevarme {item} conmigo.',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ya te he pesado tu regalo y va bien servido; pásate a por él cuando quieras.',
        'Te tengo guardado un regalo por aquí: gratis total y sin necesidad de regatear.',
        'Tu regalo está en la caja y le dejé mi balanza encima para que no se mueva.',
        'Ven pronto a por tu regalo, que como tarde un par de días más me va a dar pena dártelo.',
        'Tu regalo lleva rato listo; cualquier día que pases por aquí te lo llevas sin más.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Hombre, ya estás aquí! Acabo de sacar brillo a mi balanza de latón; ¿a que reluce?',
        'Hace un día estupendo, la verdad; en cuanto a las ventas… ¡ja, ja, van tirando!',
        'Oye, ¿alguna vez te has subido a una balanza para ver cuánto pesas? …Es broma, anda.',
        'Hace un par de días me pilló un chaparrón y acabé abrazado a la balanza bajo un árbol.',
        '¿Le has echado el ojo a eso? Sin prisas, cógelo con calma y míralo bien antes.',
        'Siéntate un rato a descansar, hombre; tengo té por aquí, aunque ya se habrá quedado frío.',
        'Ayer uno intentó colarme una pesa trucada; le invité a marcharse con toda educación.',
        'Llevo diez años de camino con esta balanza y, si te digo la verdad, es más exacta que yo.',
        'Pregunta lo que quieras sin reparo; todo lo que sepa te lo cuento tal cual.',
        '¡Hombre, otra vez tú! Confiesa: ¿hoy vienes por verme a mí o por mi mercancía?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Pues habrá que pasarlo primero por la balanza… ¡es broma, mil gracias!',
        'Mmm, es una pieza estupenda de verdad; muchísimas gracias.',
        '¡Vaya, qué raro que alguien me regale algo así! Hasta mi balanza se ha quedado pasmada.',
        'Gracias; esto va directito al fondo de mi caja como tesoro, ni hablar de venderlo.',
        'Qué buen ojo has tenido; con ese tino has nacido para el comercio, oye.',
        'Me lo quedo encantado; la próxima vez te prometo tenerte el té bien calentito.',
        'Muchas gracias… y te lo digo totalmente en serio, esta vez sin broma ninguna.',
        '¿Buscas que te deba un favor? Pues oye, encantado de debértelo.',
        'Mmm, tiene el peso justo en la mano, se nota bueno; ¡gracias!',
        'Gracias de verdad; lo guardaré bien para que me haga compañía en los viajes.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Caramba…! Menuda joya tan difícil de ver; ¿de dónde has sacado algo así?',
        'Llevo años recorriendo caminos sin ver ni rastro, ¡y vas tú y das con él a la primera!',
        'Mira que suelo tener labia para todo, pero hoy me has dejado sin palabras.',
        'Iba a pesarlo en la balanza… pero quita, me da hasta pena soltarlo en el platillo.',
        'Muchas gracias… dame un segundito para respirar hondo y digerir esta alegría.',
        'Pensaba probar suerte en mi próximo viaje al sur… ¡qué sorpresón me has dado!',
        'Si solo fue un comentario suelto sin importancia… ¿de verdad lo tenías presente?',
        '¡Estupendo, maravilloso! Hoy ni se te ocurra decir que no: al cerrar te invito a una copa.',
        'Lo voy a colgar junto a mi balanza de latón para verlo a diario vaya adonde vaya.',
        'Vale, vale, esta vez me has ganado por goleada; me quito el sombrero.',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está aquí bien guardado en la caja; pásate cuando puedas.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Agárralo firme, ¿eh? Te aseguro que va bien cumplido de peso.',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Dejo la balanza vigilando el puesto mientras salgo a estirar las piernas sin prisas.',
        'Mira qué hermosa está aquella oveja… no te asustes, que yo animales vivos no compro.',
        '¿Cuánto peso moverá esa vagoneta en cada viaje? A ojo casi te lo clavo al gramo.',
        'Con esta brisa cargada de salitre luego me tocará repasar bien la balanza de latón.',
        'Dar una vuelta tranquila por este patio sienta mejor que cualquier jornada de ruta.',
        '¡Hombre, si estás aquí! Quería contarte una cosa… ¡vaya, se me acaba de ir de la cabeza!',
        'Qué parejos salen los cultivos de aquí; en el mercado se venden sin tener ni que escoger.',
        '¿Han descargado género nuevo en el almacén? Sin acercarme, ya se nota por el trasiego.',
        'Con este solecito entramos en calor la balanza y yo, y hasta se charla más a gusto.',
        'Ve más despacio, anda, que mis huesos ya… ¡ja, ja, es broma, todavía estoy hecho un chaval!',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ya llueve; envolví la balanza en tres capas de tela, ¡va más abrigada que yo!',
        'Este chubasquero tiene sus años y dos remiendos, pero para el agua sigue respondiendo de lujo.',
        'Con lluvia no asoma nadie por los caminos; tampoco pasa nada por tomarse el día libre.',
        'Mira qué pareja cae el agua: igual que cuando peso yo, ni un gramo de más ni de menos.',
        'Ve despacio que resbala; uno se levanta de un golpe, ¡pero como se rompa la balanza me da algo!',
        'Los días de lluvia son ideales para un té y buena charla: nadie tiene prisa, y yo menos.',
        'Qué estampa tan bonita hace el cielo en el charco… lástima que no se pueda meter en una caja.',
        'Con cada aguacero se mueven un poco los precios; ya voy haciendo mis cálculos mentales.',
        '¡Uy, te has calado! Vente bajo la lona de mi puesto, que allí hay sitio de sobra.',
        'Cuando escampe dejaré que se seque el barro un par de días antes de volver a la ruta.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          '¡Venid, echad un ojo sin prisas! Miradlo todo bien antes de decidiros.',
          'Sin miedo, que mi balanza no miente; ¡si dudas, prueba a pesar tú mismo!',
          '¡Acércate sin corte, hombre, que mirar todavía es gratis!',
          'Que vaya bien, que vaya bien… ¡eh!, ¿seguro que no quieres echar otro vistacito?',
          'Atraer clientes es como pulir la balanza: sin prisas, todo a base de paciencia.',
          '¡Cajas recién abiertas con piezas contadas! Cuando vuele esto, se acabó lo que se daba.',
          '¡Oye, tu cara me suena un montón! …Ja, ja, es broma, anda, siéntate a charlar un rato.',
          'Tanto saludar y al final solo se acercan los de siempre… bueno, así también da gusto.',
          'Precio honrado y peso cumplido: llevo diez años repitiéndolo con la cabeza bien alta.',
          '¡Con este sol y tanta gente pasando hoy no puede parar esta mano ni un segundo!',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Te lo suelto como quien no quiere la cosa, pero en serio: hoy quiero {item}.',
        'Justo al lado de mi balanza me queda un hueco ideal para {item}.',
        'Ahora que lo pienso, llevo años buscando {item} y hoy me ha vuelto el antojo.',
        'Esta vez nada de regateos: simplemente me gustaría conseguir {item}.',
        '¿Adivinas qué es lo que más quiero llevarme de este viaje? ¡{item}, palabra!',
      ],
    },
  },
};
