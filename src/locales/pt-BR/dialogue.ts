// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。
// 管理员对白：各角色男女两套外观的问候、收礼致谢、心愿致谢、回礼提示与签收台词，以及夜班代工机器人的指引前缀与任务页开场。
// 台词池为字符串数组，随机选择与「下一句」轮换都按数组下标进行：各语言必须保持每个池的长度与顺序与简体中文一致。
// 气泡上限按 320 逻辑像素竖屏下管理员横幅气泡计算：气泡文字宽约 165px，基准 14px 字；超出 3 行时整体缩小字号。
// 角色名、称号与简介见 managers.js；帮助与引导正文见 help.js。
export default {
  robot: {
    // 用途：夜班代工机器人讲解任务与订单说明时加在台词前的前缀，{text} 为原台词｜上限：前缀部分全角 5／半角 10；整句每行全角 11／半角 21，最多 3 行
    guided: 'Guia OK. {text}',
    // 用途：夜班代工机器人在任务页开场依次说出的三句（引导浮层气泡），顺序固定｜上限：每行全角 11／半角 21，最多 3 行
    taskPage: [
      'Tarefas prontas. Cumpra as iniciais em ordem e ganhe prêmios.',
      '「Abrir Lavoura」 e afins levam ao local. 「?」 explica a tarefa.',
      'Instruções prontas. Execute a primeira tarefa.',
    ],
    female: {
      // 用途：穗序有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Presente embalado. Confirme o recebimento.', 'Pacote detectado. Retirada disponível.'],
      // 用途：穗序问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Robô Sui online. Troca de turno concluída.',
        'Inspeção concluída. Registros carregados.',
        'Modo noturno ativo. Aguardando instruções.',
        'Áudio normal. Operações disponíveis.',
        'Registros sincronizados. Podemos começar a noite.',
        'Registros recebidos. Escolha uma operação.',
        'Sacos de sementes conferidos. Guia em espera.',
        'Bem-vindo de volta. Registros do turno disponíveis.',
        'Áudio calibrado. Aguardo instruções.',
        'Terminal noturno ativo. Sui de plantão.',
      ],
      // 用途：穗序收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Presente recebido. Registro pessoal atualizado. Obrigada.',
        'Destinatária confirmada. Compartimento pessoal aberto.',
        'Módulo emocional registra alegria. Obrigada pelo presente.',
        'Item guardado. Vou examiná-lo depois do turno.',
        'Presente registrado. Já reservei espaço.',
        'Presente conferido. Seu nome foi registrado.',
        'Presente recebido. Registro emocional de Sui atualizado.',
        'Compartimento pessoal atualizado. Obrigada pelo presente.',
        'Leitura tátil concluída. Seu carinho foi recebido.',
        'Gravação concluída. Marcado como presente.',
      ],
      // 用途：穗序收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Desejo confirmado. Prioridade no compartimento pessoal.',
        'Conferência concluída. Era o item que eu esperava. Obrigada.',
        'Desejo atualizado. Este presente terá um registro próprio.',
        'Correspondência perfeita. Desejo concluído.',
        'Desejo de hoje recebido. Obrigada pela execução.',
        'Busca concluída. Você encontrou o item certo.',
        'Registro salvo. Desejo marcado como alegria.',
        'Amostra confirmada. Estado de alegria mantido.',
        'Arquivo pessoal atualizado. O horário também será salvo.',
        'Luz indicadora em modo de celebração. Obrigada.',
      ],
      // 用途：穗序回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Presente de retribuição embalado. Pode retirar.',
      // 用途：穗序资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Recebimento confirmado. Registro atualizado.',
    },
    male: {
      // 用途：衡尺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Presente conferido. Aguardando retirada.', 'Pacote pronto. Confirme o recebimento.'],
      // 用途：衡尺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Heng online. Terminal sincronizado.',
        'Inspeção noturna concluída. Diagnóstico normal.',
        'Turno assumido. Selecione uma operação.',
        'Registros do último turno lidos. Terminal em espera.',
        'Monitoramento ativo. Aguardo instruções.',
        'Painel calibrado. Dados do posto carregados.',
        'Escala noturna atualizada. Heng de plantão.',
        'Autoteste concluído. Canal de interação aberto.',
        'Sinal recebido. Painel de operações pronto.',
        'Troca de turno concluída. Aguardando acesso.',
      ],
      // 用途：衡尺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Item registrado como presente pessoal. Obrigado.',
        'Recebimento confirmado. Diagnóstico: alegria.',
        'Embalagem conferida. Presente incluído no arquivo pessoal.',
        'Presente lido. Transferido para o bolso privativo da bolsa.',
        'Origem confirmada. Obrigado pela atenção.',
        'Guardado na minha bolsa como presente pessoal.',
        'Entrada inesperada. Confirmado: presente. Obrigado.',
        'Medição concluída. Presente guardado.',
        'Presente recebido. Registro permanente.',
        'Recebido. Obrigado por reservar um para Heng.',
      ],
      // 用途：衡尺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Item da lista de desejos. Marcado como prioridade.',
        'Desejo verificado. Obrigado pela precisão.',
        'Correspondência de 100%. Um desvio agradável da previsão.',
        'Item confere com o desejo. Registro fixado no topo.',
        'Item esperado entregue. Busca encerrada.',
        'Está na minha lista de desejos. Confirmado. Obrigado.',
        'Correspondência perfeita. Módulo emocional agradece de novo.',
        'Desejo confirmado. Esvaziei meu compartimento para guardá-lo.',
        'Item guardado. Posso ficar com a embalagem?',
        'Desejo atendido. Registro permanente.',
      ],
      // 用途：衡尺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Presente embalado. Interface de retirada pronta.',
      // 用途：衡尺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Retirada confirmada. Registro arquivado.',
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, não vai ainda não! Pus sua retribuição no topo da lista!',
        'Sua retribuição tá embaixo das fichas, viu? Vem pegar!',
        'Hoje é sua vez de ganhar presente, né? Passa aqui!',
        'Quando terminar aí, lembra de vir buscar seu presente, tá?',
        'Já embrulhei tudo direitinho, só falta você vir pegar!',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou! Acabei a fila de hoje, mas dá pra encaixar mais uma!',
        'Calma aí, mal entrou e já parece ter três coisas pra dizer!',
        'Sem pressa, toma uma água primeiro! Qual é a mais urgente?',
        'Bateram duas tarefas cedo, puxa, custei pra acertar a ordem!',
        'Fala sério, ontem você fez a última tarefa antes de novo, né?',
        'Ai, não mexe nessa pilha não! Se bagunçar, perco a manhã toda!',
        'Que ventania hoje! Corri o pátio todo atrás de duas fichas!',
        'Ué, mudou de ideia? Beleza, me avisa que eu refaço a fila!',
        'Olha só minha letra… quando corro, nem eu mesma entendo!',
        'Já acabou tudo? Mesmo se não acabou, senta um pouquinho!',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ai, é pra mim? Achei que fosse mais uma tarefa nova!',
        'Espera eu largar a caneta… pronto, pode passar pra cá!',
        'Olha você, nem arrumou suas coisas e já lembrou de mim!',
        'Vou abrir com calma de noite, tá? E nada de rir de mim!',
        'Obrigada! Essa alegria vai direto pro topo da lista de hoje!',
        'Ué, o que eu ia te falar mesmo? Ah, deixa! Muito obrigada!',
        'Que beleza, finalmente algo na mesa que não é trabalho!',
        'Você que escolheu? Ficou lindo! Só não tampa as fichas, tá?',
        'Opa, passou na minha frente! Eu que queria te dar um presente!',
        'Aceito toda feliz! E não fica aí em pé não, senta um pouco!',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ué, é aquilo que eu falei da outra vez?! Você achou mesmo!',
        'Espera, espera, não fala nada! Deixa eu olhar direitinho!',
        'Anotei no fim da lista pra comprar quando desse tempo…',
        'Ai, bagunçou minha agenda toda! Culpa sua por ser tão legal!',
        'Como você sabia?! Eu só comentei isso uma vezinha!',
        'Chega de fila por hoje! Vou ficar aqui só admirando isso!',
        'Minha mão tá até tremendo… ai, para de ficar me olhando!',
        'Tentei encaixar isso faz tempo, e você já resolveu pra mim!',
        'Onde eu deixo bem à vista? Aqui? Ah, melhor mais pro canto!',
        'Desse jeito, minha dívida com você vai pro topo da fila, viu!',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente tá bem guardado aqui, vem pegar quando der!',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou direitinho? Beleza, já posso riscar da lista!',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Saí pra respirar um pouco, já tava vendo fichas dobradas!',
        'Olha lá no curral, até as ovelhinhas fazem fila pra beber água!',
        'Dei uma contada agora: hoje o pátio tá bem mais animado!',
        'Aquele banco do viveiro tá tão bom… depois da fila eu vou lá!',
        'Esse carrinho da mina é mais pontual que certas pessoas, haha!',
        'Ei, não pisa nessa grama não! O pessoal da lavoura pediu cedo.',
        'Segredo nosso, tá? Ainda tô com duas fichas no bolso!',
        'Pegando esse solzinho, a fila da tarde vai fluir bem melhor!',
        'Adivinha o que pus no topo antes de sair? Hihi, não conto!',
        'Dou uma volta no pátio e já saco quem tá livre ou ocupado!',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Enrolei as fichas em três camadas pra não molhar no bolso!',
        'Com chuva o pátio acalma, até organizo a fila bem melhor!',
        'Ai, pisei na poça! Para de rir e me dá a mão logo!',
        'Puxa, que chuva forte! O serviço lá fora vai ter que esperar.',
        'Esse barulho da chuva parece gente me cobrando ficha, credo!',
        'Ué, cadê sua capa? Corre pro beiral que eu já vou aí!',
        'Nem na chuva eu paro, viu? Já tô pensando na fila de amanhã.',
        'O capuz pinga tanto que tenho que escrever de cabeça torta!',
        'Olha o nível do viveiro subindo! Hoje o pessoal lá vai ralar.',
        'Quando a chuva parar, me procura pra gente dividir as fichas!',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Olha, hoje eu tô doida por {item}, já pus no topo da lista!',
        'Adivinha o que anotei lá no fim da lista? {item}, hihi!',
        'Se eu ganhar {item} hoje, a fila da tarde vai render demais!',
        'Ah, tô querendo {item}, mas não é tarefa oficial não, viu?',
        'Isso não é tarefa não, tá? É só vontade minha de ter {item}!',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Já separei sua retribuição na terceira gaveta, vem pegar!',
        'Olha, um assunto pessoal: sua retribuição já tá pronta hoje!',
        'Sua retribuição tá guardadinha aqui, passa pra conferir!',
        'Anotei seu presente na agenda de hoje, vem buscar quando der!',
        'Fiquei devendo a retribuição da última vez, vem buscar, tá?',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oi! Veio tratar de alguma tarefa ou só dar uma passadinha?',
        'Só um minutinho pra fechar esta linha… pronto, pode falar!',
        'Ah, quando disse “amanhã”, seria logo cedo ou ao longo do dia?',
        'Puxa, a tinta borrou um pouquinho… melhor passar a limpo logo.',
        'Conferi ontem três vezes e o erro era meu… que vergonha, né?',
        'Olha, quando falar “aquilo”, dá pra apontar qual item é?',
        'Pode sentar! Fora dos livros, eu não sou tão sério assim não.',
        'Opa, minha caneta tá falhando… você tem uma reserva aí?',
        'Cheguei quinze minutos antes e quase terminei de fechar tudo!',
        'Aquele item que você pediu pra mudar? Já atualizei direitinho!',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ué, é pra mim? Só um segundo, deixa eu fechar o caderno!',
        'Obrigado! Não precisa pôr a data, né? Haha, mania minha!',
        'Certo, recebido… opa, quer dizer, muito obrigado mesmo!',
        'Que capricho na embalagem! Eu adoro coisa arrumadinha assim.',
        'Esse não entra no livro oficial não, vou guardar só pra mim!',
        'Quase nunca ganho presente… será que fiquei meio travado?',
        'Muito obrigado! Mesmo sem anotar, vou lembrar bem deste dia.',
        'Ufa, achei que você vinha mudar tarefa! Que surpresa boa!',
        'Deixa aqui no canto… ah, melhor eu mesmo segurar direitinho!',
        'Obrigado por vir até aqui! Vou lembrar desse carinho, viu?',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É exatamente o que eu falei! Até o modelo e a cor batem!',
        'Você guardou até aqueles detalhes que eu comentei por alto?',
        'Deixa eu respirar e olhar de novo… nossa, é ele mesmo!',
        'Anotei no verso do caderno, mas fiquei sem jeito e risquei.',
        'Eu quase nunca perco as palavras assim… muito obrigado mesmo!',
        'Você lembrou melhor do que eu! Fico até meio encabulado, viu?',
        'Ia deixar pro mês que vem… bom, plano cancelado com alegria!',
        'Ué, onde foi parar minha caneta? Ah, deixa a caneta pra lá!',
        'Fiquei tão feliz que travei… considere mil obrigados, tá?',
        'Vou até dobrar a ponta desta página pra guardar de lembrança!',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Já deixei sua retribuição pronta, passa aqui quando puder!',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pronto, agora fico tranquilo! Obrigado por aceitar, viu?',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Anotando o tempo de hoje: sol, brisa leve… tudo bem agradável.',
        'Fechei o caderno antes de sair… preciso descansar a cabeça, né?',
        'Já reparou que o carrinho da mina faz cada volta no mesmo tempo?',
        'Olha como os sulcos da lavoura estão retinhos… dá gosto de ver!',
        'Uma ovelhinha me seguiu um trecho… bom, dessa vez eu não anoto.',
        'Que delícia caminhar à tarde, até clareia as ideias de hoje!',
        'Também saiu pra tomar ar? Que bom, vamos andar um trecho juntos!',
        'As caixas do armazém estão tão alinhadas que parei pra admirar!',
        'Procuro uma pedra lisinha pra sentar e fazer umas anotações.',
        'Achei que tinha esquecido uma tarefa… ufa, já tava anotada!',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Na chuva não dá pra vacilar, abotoei a capa até o último botão!',
        'Guardei o caderno por dentro da capa, assim não molha nada!',
        'Com essa umidade a tinta borra toda, então hoje vou de lápis!',
        'Tem muita poça, pisa onde eu pisei que tá mais firme, tá?',
        'A chuva começou às oito em ponto… já deixei anotado na margem!',
        'O serviço lá fora vai atrasar, depois preciso ajustar as datas.',
        'A chuva tá bem forte, não ouvi… pode repetir, por favor?',
        'Prefiro capa a guarda-chuva, sabe? Deixa as duas mãos livres.',
        'O reflexo na poça fica todo torto, mas sempre dou uma espiada.',
        'Quero dar minha volta de sempre antes da chuva parar, é hábito!',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Olha, um pedido pessoal… hoje eu queria muito {item}, sabe?',
        'No verso do caderno anotei {item} escondido… queria muito!',
        'Dá pra abrir uma exceção? Queria {item} hoje, fora dos livros!',
        'Se não for incômodo, queria {item}… mas sem pressa nenhuma, tá?',
        'Pra ser bem sincero, hoje eu só penso em {item}, viu?',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Espera um pouquinho! Quero te dar sua retribuição em mãos.',
        'Seu presente tá no armário dos álbuns, senta aí que eu pego!',
        'Hoje é minha vez de retribuir! Passa aqui quando puder, tá?',
        'Seu presente ainda tá na minha mesa… agora é a minha vez!',
        'Quando der uma folga, vem tomar um chá e levar seu presente!',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Pode entrar! Esse sol tá forte demais, vem aqui pra sombra.',
        'Ai, as chaves se enrolaram de novo… espera eu soltar, tá?',
        'O rapaz novo trabalha direitinho, só é tímido pra puxar papo.',
        'Quem será que abriu o álbum nessa página? Até me poupou busca!',
        'Já comeu? Não vai trabalhar de barriga vazia, tem sopa quente!',
        'Um ajudante tava com dor nas costas, mandei ir descansar logo.',
        'Senta aqui, fica à vontade! O chazinho acabou de ficar pronto.',
        'A porta do lado leste tá meio emperrada, vou chamar alguém.',
        'Nossa, você tá com uma cara ótima hoje! Aconteceu coisa boa?',
        'Me diz uma coisa: você prefere sol ou chuva? Eu adoro chuva!',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ai, é pra mim? Muito obrigada, deixa eu segurar com cuidado!',
        'Que gentileza a sua! Pra falar a verdade, eu amei demais!',
        'Vivo cuidando dos outros, ganhar presente me deixa sem jeito!',
        'Que capricho nesse embrulho! Dá até dó de abrir, viu?',
        'Obrigada mesmo! Vou deixar na mesa pra ver toda hora, tá?',
        'Ai, olha só… fiquei tão feliz que quase derrubei as chaves!',
        'Vou contar pro pessoal todo desse seu presente tão carinhoso!',
        'Que lindo! Você tem bem mais bom gosto do que eu, viu?',
        'Obrigada por lembrar de mim! Toma um chá gelado antes de sair.',
        'Aceito com carinho, mas da próxima só sua visita já basta, tá?',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Puxa… é o que eu comentei outro dia? Achei que ninguém ouviu!',
        'Ai, desculpa… fiquei tão feliz que nem sei o que dizer!',
        'Procurei isso em tanta loja e nada… onde você achou, hein?',
        'Espera um pouquinho, quero sentar e admirar com toda calma!',
        'Como é que eu vou te agradecer… ai, não fica só rindo de mim!',
        'É igualzinho ao que eu sonhava… não, é ainda mais bonito!',
        'Eu pensava em procurar isso só quando sobrasse tempo um dia…',
        'Um tesouro desses eu vou guardar lá no armário trancado, viu?',
        'Você lembrou até desse meu desejo… fico toda encabulada!',
        'Hoje virou um dia maravilhoso… obrigada de coração, viu?',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição já tá prontinha aqui, passa buscar quando der!',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Prontinho, tá com você! Segura firme pelo caminho, tá?',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Saí pra dar uma olhada no pessoal… hoje tá todo mundo animado!',
        'Abriu tanta flor no pátio! Depois corto uns ramos pra mesa.',
        'Minhas chaves tilintam tanto que já sabem de longe que cheguei!',
        'O sol tá forte na lavoura, mandei levar chá gelado pro pessoal!',
        'Bate uma brisa gostosa no viveiro… se cansar, descansa lá, tá?',
        'No álbum, o pátio ainda guarda o jeitinho de quando você chegou.',
        'Ouvir o pessoal rindo pela fazenda dá uma paz no coração, né?',
        'Vai mais devagar! A fazenda é pequena, mas cada canto tem graça.',
        'A porta do armazém tá meio dura… já anotei de passar óleo lá.',
        'Que tempo lindo! Que tal a gente jantar juntos no pátio hoje?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Olha a chuvinha… você sabe que esse é o meu tempo favorito, né?',
        'Essa capa já é velhinha e entra água no punho, mas nem faz mal.',
        'Todo mundo correu pro abrigo, o pátio ficou tão sossegado!',
        'Escuta a chuva no telhado do armazém… parece música, né?',
        'O chão tá liso, segura em mim… ai, não, eu é que te seguro!',
        'Hoje a chuva rega a lavoura, e o pessoal ganha uma folguinha!',
        'Fizemos caldo de gengibre quentinho pra quem tomou chuva, viu?',
        'Na chuva a fazenda fica tão bonita, parece pintura de álbum!',
        'Os baldes no beiral já encheram! Ótimo pras flores amanhã.',
        'Não fica aí tomando chuva não! Vem cá pro beiral comigo!',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Junto essas folhas todas pra virar adubo… nada se desperdiça!',
          'Com o pátio limpinho assim, dá gosto ver o pessoal passando!',
          'Olha só: aqui já varri e ali falta… dá pra notar de cara, né?',
          'Essa vassoura nova é tão levinha e varre que é uma beleza!',
          'Dá um passinho pro lado, tá? Pra poeira não sujar seu sapato!',
          'Varrendo todo dia, dá pra ver que o pátio é bem cuidado, né?',
          'Toda vez que varro essa laje, lembro do meu começo na fazenda.',
          'O pessoal sempre quer varrer, mas eu faço questão de fazer!',
          'Entrada limpinha sempre recebe melhor quem chega de visita, né?',
          'Só termino esse cantinho e já te convido pra um chá quente, tá?',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Até fico meio sem jeito de pedir… hoje eu queria {item}, sabe?',
        'Se tiver um tempinho, será que você acha {item} pra mim?',
        'Sobrou um cantinho na mesa que ia ficar lindo com {item}!',
        'Sempre cuido de tudo pro pessoal… hoje queria {item} pra mim!',
        'Num dia de chuva, ter {item} em casa ia ser tão gostoso, né?',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, levei três dias escolhendo isso! Olha direito antes de ir!',
        'Larga o mapa um segundo! Olha só a retribuição que eu trouxe!',
        'Vem cá, vem cá! Adivinha o que eu escolhi de retribuição?',
        'De tanto ganhar presente seu, fiquei sem graça! Toma o meu!',
        'Tá tudo pronto! Quero ver sua cara na hora de abrir, hein!',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa, até que enfim! Me ajuda a bolar essa estrada nova aqui?',
        'Ei, adivinha quanto deu a encosta norte? Duvido você acertar!',
        'O que você vai fazer naquele terreno? Conta que eu dou ideias!',
        'Papei um tempão com a fazenda vizinha ontem, só notícia boa!',
        'Opa, o vento enrolou o mapa de novo! Segura essa ponta aqui?',
        'No que anda aprontando, hein? Sumiu faz dias sem bater papo!',
        'Vem cá, tive uma ideia genial! Escuta antes de negar, vai!',
        'Minhas pernas já tão moídas e nem acabei a encosta oeste!',
        'Opa, que visual caprichado hoje! Onde você arrumou essa roupa?',
        'Ei, para de só balançar a cabeça! Fala sério, curtiu a ideia?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Opa, é pra mim mesmo?! Beleza, vou abrir bem na sua frente!',
        'Você não fala nada, mas sempre lembra de mim, né? Haha!',
        'Valeu demais! Hoje vou contar desse presente pra todo mundo!',
        'Mandou muito bem! Bem melhor que o daquela loja na cidade!',
        'Haha, eu ia te puxar pro mapa novo e você passou na frente!',
        'Que bom gosto! Eu bem que disse que a gente se entende!',
        'Trouxe só pra mim? Então aceito sem cerimônia nenhuma, beleza!',
        'Opa, boa! Eu tava precisando… isso mesmo, justo de um desses!',
        'Valeu mesmo! Da próxima, a bebida é por minha conta, fechado?',
        'Espera eu abrir espaço… essa mesa tá entupida de mapa, haha!',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa, como acertou em cheio?! Só falei disso uma vez!',
        'É esse mesmo! Queria faz tempo, você manda muito bem, viu?',
        'Espera, deixa eu ver de pertinho… pois é, é ele certinho!',
        'Puxa, ensaiei um discurso inteiro e agora perdi até a fala!',
        'Essa eu fiquei te devendo das grandes! Pode cobrar, beleza?',
        'Eu ia procurar mês que vem, e você já passou na minha frente!',
        'Você prestou atenção mesmo?! Achei que nem tinha ligado!',
        'Ei, fica quietinho pra eu guardar essa cena… pronto, valeu!',
        'Hoje vou sair me gabando pra todo mundo, nem tenta me parar!',
        'Beleza, você ganhou! Qual terreno quer que eu planeje hoje?',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Já escolhi sua retribuição! Vem conferir o meu bom gosto!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'E aí, e aí? Meu bom gosto não decepcionou, né?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Opa, dando uma volta? Olha só, acabei de ter uma ideia nova!',
        'Olha lavoura, curral e viveiro alinhadinhos… fui eu que bolei!',
        'Fala sério, um toldo lá na boca da mina não ia ficar ótimo?',
        'Haha, fui falar de planos pra ovelha e ela nem me deu bola!',
        'Ué, medi o pátio de novo e deu três passos de diferença!',
        'Olha aquela nuvem no mar! Parece um mapão aberto, né?',
        'Ei, não corre não! Eu mal comecei a contar minha ideia!',
        'Quero alargar a trilha atrás do armazém pra ficar bem ampla!',
        'Tá de bom humor hoje, hein? Andando até mais leve pelo pátio!',
        'Vem cá dar uma olhada: esse meu rascunho saiu torto, né?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chovendo ou não, tenho que ver se as valetas tão escoando bem!',
        'Ei, essa capa ficou gigante… tá pegando vento igual vela!',
        'Opa, quase caí na poça! Haha, tranquilo, salvei o mapa!',
        'Na chuva não dá pra abrir mapa nem medir nada, que agonia!',
        'Olha a poça naquela trilha! Depois a gente põe cascalho lá.',
        'Com essa chuva toda, tá me ouvindo?! Tá? Beleza então!',
        'Dia de chuva é ótimo pra tomar um chá e falar dos meus planos!',
        'A água do viveiro quase chegou na borda! Deixa eu anotar!',
        'Puxa, esse capuz não para quieto! Segura aqui um segundo?',
        'Quando a chuva passar, o pátio vai parecer um mapa novinho!',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Até varrer tem truque, viu? A favor do vento rende o dobro!',
          'Olha só, varrendo já achei uma laje solta! Depois eu arrumo.',
          'Haha, varrendo aqui tive outra baita ideia! Quer ouvir?',
          'Ei, não pisa que acabei de varrer! … Ah, já pisou, haha!',
          'Ué, de que árvore veio tanta folha? Vou conferir o vento!',
          'Chão limpinho deixa as marcas à vista, bem melhor pra medir!',
          'Opa, pegou vassoura também? Bora ver quem varre mais rápido!',
          'Fala sério, varrer esse pátio todo cansa mais que desenhar mapa!',
          'Pelo monte de folha no muro, já saquei de onde sopra o vento!',
          'Só acabo esse pedaço e já te mostro o mapão novo de ontem!',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Fala sério, hoje eu só consigo pensar em {item}!',
        'Ei, adivinha o que eu quero hoje? Duvido acertar: {item}!',
        'Tive uma ideia: você me traz {item} e eu planejo seu terreno!',
        'Depois de tanto medir terreno, {item} ia cair bem demais!',
        'Para de só sorrir, tô falando sério: hoje quero {item}!',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Espera, espera! Não vai embora sem sua retribuição não!',
        'Vem logo, vem logo! Escondi seu presente atrás do feno!',
        'O cordeirinho tá cuidando do seu presente, vem pegar!',
        'Agora é minha vez de te presentear! Não recusa não, tá?',
        'Embrulhei tudo, mas tô com o cordeiro no colo! Vem pegar!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou! Olha, olha, o cordeirinho ficou de pé sozinho hoje!',
        'Psiu… esse fofinho acabou de dormir, vamos falar baixinho!',
        'Acordei às quatro! Os bichinhos tavam berrando de fome!',
        'Hihi, tem palha na sua roupa! Veio lá da Lavoura, né?',
        'Faz carinho nele! Bem de levinho… isso, pelas costas!',
        'Chegaram mais dois fofinhos hoje! Me ajuda a dar nomes?',
        'Ai, meu avental! Troquei hoje cedo e o cordeiro já roeu!',
        'Fala a verdade: prefere cordeirinho ou bezerrinho? Só um!',
        'Viu o barulhinho que ele fez? Tá te dando oi todo feliz!',
        'Ontem um pintinho sapeca fugiu e me fez correr o pátio todo!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Nossa, é pra mim mesmo?! Posso abrir agora? Por favorzinho!',
        'Obrigada! Olha aqui, cordeirinho, eu ganhei um presente!',
        'Hihi, tô tão feliz que nem consigo esconder o sorriso, né?',
        'Deixa eu pôr o cordeiro no chão… ai, não quer! Põe no colo!',
        'Uau, que coisa mais linda! Onde você achou isso, hein?',
        'Eu tava meio murchinha hoje, mas agora animei todinha!',
        'Obrigada, obrigada! Quando o cordeiro crescer, te mostro!',
        'Ai, que vergonha… eu nem preparei nada pra te dar ainda!',
        'Vai ficar do lado da cama! Opa, melhor perto do curral!',
        'Aceito toda feliz! Que dia mais incrível hoje, eba!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aaaah, é ele mesmo! Não tô sonhando não, é o que eu queria!',
        'Nossa, como você achou?! Procurei tanto tempo e nada!',
        'Ai, vou chorar… não posso, o cordeirinho tá me olhando!',
        'Só falei disso uma vez e você lembrou?! Você é demais!',
        'Espera, deixa eu dar uns pulinhos… pronto, muito obrigada!',
        'Olha, cordeirinho! Meu desejo virou realidade, eba!',
        'Posso te abraçar?! Tá bom, então vou esmagar o cordeirinho!',
        'Meu Deus, meu Deus! Hoje eu nem vou conseguir dormir!',
        'Achei que ia juntar moeda por tanto tempo… muito obrigada!',
        'É o meu presente favorito do ano inteiro, sem dúvida!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente tá guardadinho aqui comigo, vem logo buscar!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou? Gostou, gostou? Me conta logo se gostou!',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Saí pra passear! O cordeiro quis vir, mas logo deitou no chão.',
        'Olha, olha! Aquela nuvem gordinha não parece uma ovelhinha?',
        'Dei nome pra cada ovelha! Quer ouvir? Só aviso que demora!',
        'Os peixinhos do viveiro não param de me olhar… será que é fome?',
        'Que graminha bonita na lavoura! As ovelhas iam amar demais!',
        'O cordeirinho lambeu minha mão agora! Deu tanta cócega, hihi!',
        'Sentiu esse cheirinho doce de grama no vento? Que dia lindo!',
        'Tô catando trevo de quatro folhas pro meu cordeirinho, viu?',
        'Que barulhão desse carrinho! As ovelhas sempre levam susto!',
        'Depois vou voltar pro curral… vem ver as ovelhinhas comigo, tá?',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva! As ovelhinhas tão todas juntinhas no abrigo, que fofura!',
        'Minha capa amarela faz as ovelhas acharem que sou uma flor!',
        'Ai, pisei na poça! Hihi, que divertido, vou pular em outra!',
        'Elas morrem de medo de trovão, já vou voltar pra ficar lá!',
        'Escuta as gotinhas batendo no capuz… toc, toc, que gostoso!',
        'Ué, cadê sua capa?! Vem cá, divido meu capuz grandão com você!',
        'Lã molhada pesa demais, então hoje as ovelhas ficam no abrigo!',
        'Na chuva o cheirinho da grama muda todinho, você reparou?',
        'Será que lá no abrigo as ovelhas também querem pular poça?',
        'Se sair arco-íris depois, levo o cordeirinho correndo pra ver!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Hora da boia! Em fila, sem empurrar! … Puxa, ninguém me ouve!',
          'Devagar, devagarinho! Tem bastante no cocho, ninguém vai roubar!',
          'Olha essa gulosa, tá com a cara toda suja de feno! Hahaha!',
          'A menorzinha não alcança… vou jogar um montão só pra ela, shh!',
          'Tem que espalhar bem, senão as gordinhas comem tudo sozinhas!',
          'Quer jogar um pouquinho? Abre a mão e joga bem de leve, assim!',
          'Esse crec-crec delas comendo é tão bom… ouviria o dia inteiro!',
          'Ouviu o mééé? Ela tá dizendo obrigada, eu entendo ovelhês!',
          'Comam direitinho pra ficarem bem gordinhas e fortes, tá bom?',
          'Ai, para de lamber minha mão, dá cócega! Já acabou a ração!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nossa, hoje eu quero muito {item}! Tô pensando nisso desde cedo!',
        'O cordeirinho disse que quer {item}! … Hihi, tá bom, sou eu!',
        'Se eu ganhar {item} hoje, vou dar três rodopios de alegria!',
        'Escuta, escuta! Hoje eu só consigo pensar em {item}, viu?',
        'Hihi, segredo nosso, tá? Hoje tô esperando por {item}!',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Pendurei sua retribuição no galpão, pega quando passar, tá?',
        'Guardei um presente pra você… sem pressa, passa quando der!',
        'Opa, esqueceu sua retribuição, né? Tá guardadinha aqui!',
        'Ainda uso o que você me deu! Agora é minha vez, vem pegar!',
        'Tá tudo pronto aqui, viu? Quando passar no galpão, me chama!',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa, chegou? Fica à vontade aí, esse feno tá bem macio!',
        'O Amarelão limpou dois cochos hoje cedo! Haha, que apetite!',
        'Dá uma seguradinha na porta pra mim? A dobradiça soltou.',
        'Que solão! Os bichos já deitaram na sombra, dá até vontade!',
        'Já comeu? Assei batata agora mesmo, quer uma quentinha?',
        'Trancei essas rédeas à toa… ficaram macias, né? Pode pegar!',
        'Acabei de escovar o pelo dele, tá até roncando de feliz!',
        'Sem pressa nenhuma, pode ir contando com calma que eu ouço.',
        'Choveu à noite e fui olhar o galpão três vezes… nem pingou!',
        'Olha aquele lá no canto, só fica na dele… bichinho teimoso!',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Haha, trouxe presente até aqui? Ô, não precisava disso tudo!',
        'Deixa eu limpar a mão no pano… tá cheirando a feno puro!',
        'Opa, mas isso é coisa boa demais! Valeu mesmo, viu?',
        'Não sou bom de discurso bonito, mas fiquei felizão, viu?',
        'Olha só, até o boizão chegou perto pra dar uma espiada, haha!',
        'Vou pendurar na entrada do galpão pra ver todo dia, beleza!',
        'Puxa, eu só cuido dos bichos… nem mereço um agrado desses!',
        'Beleza, aceito sim! Na próxima, tem batata assada à vontade!',
        'Puxa, isso aí é útil demais! Gostei pra caramba, viu?',
        'Valeu mesmo! Puxa um banquinho e descansa antes de ir, tá?',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hahaha! Nossa, isso aí é bom demais da conta!',
        'Eita, como você adivinhou que eu tava doido por isso?!',
        'Falei disso da boca pra fora outro dia e você levou a sério!',
        'Olha só, tô com um sorrisão de orelha a orelha hoje!',
        'Eu ia procurar na feira só depois da colheita de outono!',
        'Hoje os bichos vão ganhar ração extra pra festejar comigo!',
        'Que baita amizade a nossa, viu? Você é gente fina demais!',
        'Vou mostrar pro Amarelão! Ele vai ficar todo feliz também!',
        'Sou ruim de palavra, mas ó… que alegria boa no peito!',
        'Eu guardava essa vontade fazia tempo e você realizou… valeu!',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente tá aqui comigo, pega quando passar por perto!',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Guardou direitinho? Vai com calma e olha por onde pisa, viu?',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim pegar um solzinho nas costas… até os ossos agradecem!',
        'Dar essa voltinha devagar lembra levar o gado pra andar, haha!',
        'Olha aquela ovelha: come e deita… sabe viver melhor que eu!',
        'Na sombra do viveiro bate um ventinho bom pra trançar rédeas!',
        'Sem pressa nenhuma… hoje os bichos tão mansos, tudo tranquilo!',
        'Achei uma pedra certinha pra aparar os cascos do Amarelão!',
        'Olha que capim bonito na lavoura… rende comida pra vários dias!',
        'Respira fundo… que cheirinho bom de feno no vento, né?',
        'No começo o carrinho assustava, mas o gado já até acostumou!',
        'Deu uma cansada? Aquele feno tá macio, bora descansar lá!',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Olha a chuva! Os bichos tão no abrigo, só vim dar uma espiada.',
        'Essa capa aperta um pouco no ombro, mas ainda quebra o galho!',
        'Chuvinha mansa assim é ótima… a terra bebe e o capim cresce!',
        'Arrumei o telhado do galpão outro dia, agora não vaza nada!',
        'Opa, também saiu na chuva? Haha, a gente pensa igual mesmo!',
        'Vai devagar nessa lama, tá escorregadio e tombo dói, viu?',
        'Esse barulhinho de chuva dá um sono… já já tiro um cochilo!',
        'Na chuva os bichos comem menos, e eu até dou uma folguinha!',
        'No abrigo eu asso uma batata quentinha pra aquecer sua mão!',
        'Olha as ondinhas na poça… dá uma calma danada, né?',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Chega aí, hora da boia! Com calma que hoje tem de sobra!',
          'Essa vai mais longe, pro teimosinho que fica lá no canto!',
          'Escuta esse crec-crec delas comendo… dá gosto de ouvir, né?',
          'Misturei um salzinho hoje, por isso tão comendo com vontade!',
          'Olha aquela de barriga cheia furando fila… que gulosa, haha!',
          'Quer jogar um punhado? Sem pressa, é só soltar de levinho!',
          'De ver elas comendo assim, até minha barriga roncou! Haha!',
          'Sem empurrar, pessoal! Hoje tem farto pra todo mundo, viu?',
          'Depois de comer bem, de tarde elas vão curtir um solzinho!',
          'Joga sempre a favor do vento, viu? Senão vai tudo no olho!',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tava pensando aqui… hoje ia ser bom demais ter {item}, né?',
        'Sem pressa nenhuma, viu? Se der, me traz {item} qualquer hora.',
        'Falando em {item}… opa, só de pensar eu já abro um sorriso!',
        'Os bichos comem bem, e eu fico sonhando com {item}! Haha!',
        'Vou te contar um desejo: queria {item}… pronto, até aliviou!',
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Separei uma retribuição pra você lá no galpãozinho da Lavoura.',
        'Seu presente já tá pronto… quando vier, vê os brotinhos novos!',
        'Agora é minha vez de te dar algo! A gente abre juntos, tá?',
        'Sua retribuição tá guardadinha comigo, passa quando der, viu?',
        'Pensei bastante até escolher seu presente… vem ver quando der!',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Você chegou! Cuidado onde pisa, essa fileira acabou de brotar.',
        'Olha essa folhinha… ontem tava enroladinha, hoje já abriu!',
        'O orvalho ainda não secou direito, vai molhar seu sapato, viu?',
        'A terceira fileira tá mais baixinha… será que a terra secou?',
        'As pontinhas tão meio amarelas… mas pode falar, vejo depois!',
        'Que sol gostoso hoje… até as mudinhas se aprumaram todas!',
        'Agacha um pouquinho aqui… dá pra ver as raizinhas novas!',
        'Passou bichinho à noite, olha as mordidinhas na folha.',
        'Acabei de contar: brotaram quarenta e duas, faltam só três!',
        'Quando o vento passa, o trigo sussurra baixinho… ouviu só?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ai, é pra mim? Espera um pouquinho que minha mão tá de terra!',
        'Obrigada mesmo… sabe que fazia tempo que eu não ganhava nada?',
        'Vou olhar direito depois que lavar as mãos, pra não sujar!',
        'Que lindo… tem bem a cor da florzinha que abriu hoje, viu?',
        'Obrigada! Brotos lindos e ainda esse presente, duas alegrias!',
        'Escolheu tão bem… você ficou olhando um tempão antes, né?',
        'Vou deixar na janela pra ver todo dia assim que acordar, tá?',
        'Puxa, fiquei tão contente que nem acho palavras… obrigada!',
        'Achei que ia ser só mais um dia olhando mudas… que surpresa!',
        'Você arrumou um tempinho pra vir me ver… aquece o coração!',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '… É isso mesmo! Reconheci de primeira, que alegria!',
        'Eu só comentei disso uma vezinha na beira da Lavoura…',
        'Espera, deixa eu olhar de pertinho… ai, é ele mesmo!',
        'Queria isso há tanto tempo que nem ousava mais pensar nisso…',
        'Nem sei como agradecer… meus olhos tão até querendo encher!',
        'Você guardou no coração o que eu falei… lembrou mesmo!',
        'Vou cuidar dele todo dia, igualzinho faço com meus brotos!',
        'Muito obrigada! Hoje é o dia mais feliz da estação toda!',
        'Eu ainda pensava em procurar depois da colheita… obrigada!',
        'Só de segurar já dá um friozinho bom no peito… obrigada!',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deixei sua retribuição no galpãozinho, passa lá quando der!',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou direitinho? Depois olha com calma em casa, tá bom?',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Sempre que passo pela lavoura eu paro… não resisto aos brotos!',
        'Escuta só… o trigo sussurra baixinho e as árvores balançam!',
        'Reparei perto do curral que a terra lá é um pouco mais escura.',
        'Uma joaninha pousou na minha manga e achei tão fofa que deixei!',
        'Nuvens fininhas assim deixam o sol suave, ótimo pras folhas!',
        'O musgo no viveiro tá todo fofinho, fiquei um tempão olhando!',
        'Se você andar um pouquinho mais devagar, eu consigo acompanhar!',
        'As folhas da árvore do pátio tão meio claras, vou lá conferir.',
        'Andando aqui já tô pensando no que plantar ali na próxima safra…',
        'Você também gosta de andar sem pressa aqui? É tão calminho, né?',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Olha a chuvinha… hoje as mudas bebem à vontade sem dar trabalho!',
        'Esse capuz é grande demais pra mim, vive tampando minha vista!',
        'Escuta bem: a chuva na folha faz um som diferente do da terra!',
        'Se apertar mais, alaga a parte baixa… vou lá dar uma olhada!',
        'Depois de uma boa chuva sempre sai um monte de broto, que bom!',
        'Ai, molhei o sapato na lama… mas tudo bem, a terra tá adorando!',
        'As minhocas saíram todas na chuva! Cuidado pra não pisar, tá?',
        'Garoa mansa deixa a terra bem macia pras raízes irem fundo!',
        'Do beiral vi a chuva lavar as folhas… ficaram verdinhas!',
        'Na chuva o campo fica com um cheirinho gostoso de terra nova!',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Tem que regar pertinho da raiz, tá? Evita molhar as folhinhas.',
          'Despeja bem devagarinho, pra terra ir absorvendo com calma.',
          'Essas aqui devem ter sede, a terra seca mais rápido por aqui!',
          'Olha só, mal reguei e as folhinhas já deram uma levantada!',
          'Só rego mais essa fileira e o regador já fica certinho vazio.',
          'Regar cedinho é o melhor, antes do sol esquentar e queimar tudo.',
          'Se agachar pertinho, dá pra ouvir a água entrando na terra!',
          'Essa aqui tava meio murcha ontem, hoje dei um pouquinho mais!',
          'Quer regar um pouco? Abaixa bem o bico pra não machucar o broto!',
          'Olha a terra escurecendo devagar… sinal de que beberam bem!',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Sabe… hoje eu tava com uma vontadezinha de ter {item}, viu?',
        'Pensei um tempão lá no canteiro… ainda quero muito {item}!',
        'Queria deixar {item} bem na janela, de frente pros brotos!',
        'Não ri de mim não, tá? Faz dias que ando querendo {item}…',
        'Os brotos esperam pela chuva, e eu… fico esperando {item}!',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Separei sua retribuição! Não é cara, mas serve demais, vem!',
        'Tem retribuição sua aqui, vem pegar logo antes que estrague!',
        'Deixei seu presente junto do cesto de sementes, passa lá!',
        'Só receber não dá, né? Também tenho um pra você, toma aí!',
        'Deixei tudo arrumadinho pra você, passa buscar quando der!',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou? Olha onde pisa aí, não vai amassar as sementes novas!',
        'O cabo da enxada soltou, mas uma cordinha resolve e aguenta!',
        'Derrubei semente no sulco cedo… que dó, catei uma por uma!',
        'Comprar cesto novo pra quê?! Remendo o velho e dura três anos!',
        'Ô, esse punho descosturou! Costura logo antes que rasgue!',
        'Guardei essas sementes ano passado, são bem mais fortes!',
        'Senta aí! Se tiver assunto manda, senão só descansa um pouco.',
        'Ei, joga esse pano fora não! Lavado serve pra limpar a enxada!',
        'Vai cair água logo… vou correr e guardar os sacos de semente!',
        'Não joga esse pão seco fora não! Me dá que eu dou pras galinhas!',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Pra quê sair gastando… ah, tá bom, eu aceito, vai!',
        'Opa, lembrou mesmo de mim, hein? Valeu demais, viu!',
        'Pelo peso, isso é bem feito! Cuidando bem, dura muitos anos.',
        'Pode deixar que vou usar todo dia, aqui nada junta poeira!',
        'Rasga esse papel não! Vou alisar pra embrulhar semente depois!',
        'Gastou moeda à toa de novo, né? … Tá, aceito só desta vez!',
        'Coisa firme e bem útil! Então vou aceitar sem cerimônia!',
        'Valeu, valeu! Não sei falar bonito, mas fico bem grato, viu?',
        'Olho bom o seu, viu? Melhor que o que eu pegaria na feira!',
        'Vou guardar no cesto de sementes, lá é sequinho e bem seguro!',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Olha só… namorei isso na feira mil vezes e não tive coragem!',
        'Ué, como sabia que eu queria?! Só resmunguei disso uma vez!',
        'Puxa… que coisa boa! Muito obrigado mesmo, não vou esquecer!',
        'Eu ia juntar dinheiro até ano que vem… e você trouxe antes!',
        'Custou caro, né? … Melhor nem dizer pra eu não ter dó!',
        'Sua memória tá bem melhor que a minha, eu já tava esquecendo!',
        'Vou enrolar num pano grosso agora mesmo pra não arranhar!',
        'Haha… não vou mentir não, hoje eu fiquei feliz pra valer!',
        'Agora sim posso sossegar a cabeça! Muito obrigado, viu?',
        'Pode deixar que vou cuidar disso com zelo pra vida inteira!',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá bem guardada comigo, passa buscar logo!',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Guarda direito, viu? Olha bem no caminho pra não perder!',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Saí pra esticar as pernas e ver se sobrou semente caída no chão!',
        'Olha esse tijolo inteiro! Dá certinho pra calçar o cesto seco!',
        'Esterco de ovelha não se joga fora! Seco vira um adubo e tanto!',
        'Olha quanta planta no viveiro… dá um adubo ótimo e de graça!',
        'Solzinho e vento na medida certa! A terra seca bem mais rápido.',
        'Ué, jogaram essa corda boa fora?! Vou levar pra amarrar a cerca!',
        'Pedrinha caída do carrinho não se perde: serve pra trilha!',
        'Já que tô de folga, vou ver onde dá pra abrir mais um sulco!',
        'Ô, seu cadarço soltou aí! Amarra logo antes de levar um tombo!',
        'Com esse solão, à tarde ponho as sementes pra secar bem!',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuvinha abençoada! Poupa minhas costas de carregar tanta água!',
        'Fiz essa capa de saco velho… pode ser feia, mas segura a chuva!',
        'Mal trovejou já guardei as sementes! Nenhuma gota chegou lá.',
        'Pus os baldes no beiral pra juntar chuva… amanhã economizo água!',
        'Na lama não dá pra plantar, vou aproveitar pra arrumar a enxada!',
        'Essa chuva molhou fundo, viu? As mudas aguentam vários dias!',
        'Desvia da lama aí! Lavar sapato sujo gasta água demais, pô!',
        'A chuva apertou de vez! Vou pegar a pá pra escoar a vala lá!',
        'Ué, saiu sem capa?! Toma essa lona aqui pra cobrir a cabeça!',
        'Depois da chuva a terra amolece e amanhã cavar rende o dobro!',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Água é direto na raiz, viu? Aqui não se perde nem uma gota!',
          'Água do poço é de graça, mas nem por isso eu saio esbanjando!',
          'Pela cor da terra, essa fileira já tá boa! Bora pra próxima!',
          'Água demais apodrece a raiz, de menos não adianta nada, né?',
          'Esse regador furou outro dia, tapei com cera e tá novinho!',
          'Chega um pouco pro lado! Se molhar a meia vai dar trabalho!',
          'Regar no fim da tarde é esperto, o sol não rouba a água toda!',
          'Olha como essas cresceram firmes! Valeu madrugar por elas!',
          'Puxa, respingou no caminho! … Que desperdício de água boa!',
          'Só acabo esse pedaço e já sento na beira pra tomar fôlego!',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Pra falar a verdade, hoje eu só tô querendo {item} mesmo…',
        'Tô precisando de {item}, mas dá dó de abrir a carteira, né?',
        'Se você passar por lá de caminho, traz {item} pra mim?',
        'Já namorei {item} tantas vezes… no fundo eu quero mesmo!',
        'Já remendei o cesto velho… agora só falta mesmo {item}!',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '… Separei uma retribuição pra você, vem pegar.',
        'Ah, tenho uma coisinha pra você… vem cá.',
        'Deixei sua retribuição debaixo da luz, pode levar.',
        '… Preparei um presente pra você, aceita, tá?',
        'Tô te esperando aqui… ainda não te dei seu presente.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '… Ah, você chegou.',
        'As lamparinas lá dentro tão bem acesas, fica em paz.',
        'Acabei de conferir o túnel… tá tudo bem firme.',
        '… Você veio hoje também, que bom.',
        'Hoje dá pra ouvir água na rocha… bem baixinho.',
        'A tira do capacete tá meio solta… prende bem, tá?',
        'Se ouvir em silêncio, até as pedras fazem barulhinho…',
        'Se cansou, senta um pouquinho… não tem pressa.',
        '… Troquei o pavio da lamparina, ficou bem mais clara.',
        'Tem poeirinha no seu rosto… deixa que eu limpo.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '… É pra mim mesmo? Muito obrigada.',
        '… Ah, obrigada, eu gostei bastante.',
        'Vou guardar com todo cuidado… obrigada, viu?',
        '… Que bom, obrigada por lembrar de mim.',
        'Vou deixar perto da lamparina pra ver sempre.',
        '… Que cor bonita, eu adorei de verdade.',
        'Obrigada… quer dizer, eu fiquei feliz mesmo.',
        '… Vou cuidar bem disso, pode deixar.',
        'É tão gostoso de segurar… gostei muito.',
        'Obrigada… da próxima te mostro os cristais que brilham.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '… Ah! É mesmo o que eu queria!',
        'É esse… era bem nesse que eu vivia pensando.',
        '… Você lembrou o tempo todo, né? Obrigada.',
        'Queria isso fazia tanto tempo… que alegria.',
        '… Deixa eu ficar olhando mais um pouquinho, tá?',
        '… Obrigada, muito obrigada mesmo.',
        'Depois vou olhar bem de perto sob a lamparina.',
        '… Gostei demais, mais do que eu imaginava.',
        'Fiquei tão feliz que nem sei o que falar… obrigada.',
        '… Vou guardar a alegria de hoje por muito tempo.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '… Sua retribuição tá separada aqui, vem pegar.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '… Segura bem firme, tá?',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '… Lá fora tá bem claro, o sol aquece gostoso.',
        'Esse ventinho tá bem mais quentinho que lá na mina.',
        '… O carrinho da mina tá indo firme de novo, que bom.',
        'O som das ondas ao longe lembra o eco lá da mina…',
        'Uma ovelhinha ficou me olhando de lado… tão mansinha.',
        '… Que bom sair pra caminhar devagar, até alivia.',
        'O sol tá forte… saindo da mina, até aperto os olhos.',
        'As nuvens tão balançando refletidas na água do viveiro…',
        'Também saiu pra andar? … Vamos caminhar juntos um pouco.',
        '… A grama é tão macia, bem diferente das pedras da mina.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '… Começou a chover, o ar ficou bem fresquinho.',
        'A aba do meu capuz não para de pingar…',
        'Com essa chuva, vou conferir a água na boca da mina.',
        '… Ouvir a chuva cair em silêncio é bem gostoso, né?',
        'O chão molhado ficou liso… anda devagar, tá?',
        'Já protegi a lamparina direito, não vai molhar não.',
        '… Ver a chuva escorrendo pela ladeira dá uma paz.',
        'Ah, você saiu sem capa… vai se abrigar logo, tá?',
        'Aqui fora tá chovendo, mas lá na mina continua sequinho.',
        '… Pisei numa poça sem querer, que água geladinha.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '… Hoje eu tava querendo tanto {item}, sabe?',
        'Pensando bem… eu ando querendo {item}.',
        '… Ia ser bem bom ter {item} hoje, né?',
        'Perto da lamparina sobra espaço pra {item}…',
        '… Se der tempo, você me traz {item}, por favor?',
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sua retribuição tá na prateleira de ferramentas, pega lá!',
        'Separei uma retribuição pra você, me chama ao sair da mina!',
        'Seu presente tá pronto aqui, passa antes do fim do turno!',
        'Também separei um presente pra você… vem que entrego em mãos.',
        'Deixei na mesa da sala das lamparinas, tá aberto, pode pegar!',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou? Ajusta bem esse capacete antes de entrar, sem vacilo!',
        'Vedei uma água na galeria três agora, evita passar lá, viu?',
        'Completei o óleo das lamparinas todas, aguenta o dia inteiro.',
        'Você guardou as ferramentas direitinho no lugar… mandou bem!',
        'O sétimo trecho do trilho folgou, mas já apertei tudo firme.',
        'Tá ventando forte aqui fora… entra lá pra gente conversar.',
        'Saíram dois carrinhos de minério a mais hoje, ritmo excelente!',
        'Acabei a ronda agora e vou dar uma pausa… senta aqui também.',
        'Anda dormindo direito? Tá com olheira, não força demais não!',
        'O vidro da lanterna trincou um pouco, à tarde eu já troco.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Obrigado! Espera só eu pendurar a lamparina firme.',
        'Valeu mesmo! Bem reforçado isso aqui, gostei de verdade.',
        'Obrigado! Vou guardar na sala das lamparinas pra não bater.',
        'Olha, não esperava presente não… muito obrigado mesmo, viu?',
        'Isso vai ser útil demais no dia a dia, valeu pela atenção!',
        'Não precisava gastar assim… mas falando sério, gostei muito!',
        'Obrigado! Vou guardar aqui e olhar com calma depois do turno.',
        'Acertou bem no meu jeito, viu? Você tem ótimo olho!',
        'Aceito com prazer! Na próxima descida fundo, eu vou junto.',
        'Valeu! Aqui embaixo o dia todo, é raro lembrarem de mim.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Opa, é justo o que eu falei antes?! Você lembrou mesmo, hein?',
        'Procurei isso por dois meses e nada… muito obrigado mesmo!',
        'Me dá um segundo pra respirar… pronto, fiquei feliz demais!',
        'Eu quase não sou de abrir sorriso assim, mas hoje é exceção!',
        'É exatamente como eu imaginava, e com acabamento de primeira!',
        'Você saiu procurando só pra mim? Então vale obrigado em dobro!',
        '… Achei que ninguém ia guardar um comentário solto. Valeu!',
        'Assim que o turno acabar hoje, é a primeira coisa que vou ver!',
        'Deixa eu conferir na luz da lanterna… beleza, é ele certinho!',
        'Pra falar a verdade, ganhei o dia… tô quase rindo à toa aqui!',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deixei sua retribuição na sala das lamparinas, passa lá!',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Beleza, tá entregue! Segura firme aí, viu?',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Saí pra respirar um pouco… a luz do sol até ofusca no começo!',
        'O carrinho voltou cheio! Contei o tempo e hoje tá tudo em ponto.',
        'Olha onde pisa, viu? Até no pátio tem buraco pra tropeçar.',
        'Essa brisa do mar faz bem demais, bem mais limpa que a da mina!',
        'Vi uma tábua solta no curral agora… vou lá avisar o pessoal.',
        'Não entendo muito do serviço aqui fora, mas é legal ver tudo.',
        'A luz do armazém tá acesa, devem estar conferindo o estoque.',
        'Carrego o lampião até de dia… sem ele na mão fico estranho!',
        'Também saiu pra andar? Ótimo, só evita a entrada da mina, tá?',
        'A terra aqui da lavoura é bem mais macia que o chão do túnel!',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Começou a chover, vou conferir a vala na boca da mina agora!',
        'Essa capa da mina é bem grossa, pode cair temporal que segura!',
        'Na chuva o trilho fica liso, já mandei o carrinho ir devagar!',
        'Não chega perto da boca da mina hoje, a chuva solta pedra, viu?',
        'Já pus a tampa no lampião, nem ventania com chuva apaga ele!',
        'Lá na mina a chuva soa abafada, aqui fora fica bem nítida, né?',
        'Mesmo poça rasa engana, desvia que pode ter buraco embaixo!',
        'Enquanto a chuva não parar, fico de olho perto da mina mesmo.',
        'Abaixa um pouco a aba do capuz pra água não escorrer no pescoço!',
        'Com chuva a ronda pede mais gente na mina… então eu vou junto.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Olha, hoje eu tava querendo {item}… mas sem pressa, viu?',
        'Só comentando por alto: ando procurando {item}, sabe?',
        'Se eu encontrar {item} depois do turno, fecho o dia com chave!',
        'Faz tempo que procuro {item}, hoje ainda tô pensando nisso.',
        'Do lado do lampião ainda tá faltando certinho {item}!',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, vem pegar sua retribuição! Aposto que ganha da sua!',
        'Já escolhi seu presente! Vem buscar e nem ousa não gostar!',
        'Desta vez eu saí na frente! Quero ver me bater na próxima!',
        'Ei, para aí! Vai fugir sem pegar sua retribuição, é?',
        'Deixei do lado da rede! Corre antes que a gaivota leve!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa, chegou! Puxei seis redes cedo, adivinha quantas a mais?',
        'Ei, topa apostar quem reconhece esse peixe primeiro?!',
        'Sai da frente que é comigo! Essa rede tá pesada demais!',
        'Haha, ontem perdi pro velho do leste, hoje já dei o troco!',
        'As ondas tão bravas hoje! Se cair na água, eu vou rir!',
        'Olha as marcas da rede nas minhas mãos… pura honra, haha!',
        'Chegou na hora! Bora puxar essa corda da âncora comigo!',
        'Os peixes de hoje tão enormes, espera só pra você ver!',
        'Nadei duas voltas no mar cedo! E aí, encara fazer igual?',
        'Ué, quem amarrou esse barco torto?! … Haha, fui eu mesma!',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'É pra mim mesmo?! Aí sim, aceito na hora sem cerimônia!',
        'Haha, você manda bem escolhendo presente! A minha cara!',
        'Valeu! Essa rodada é sua, mas na próxima eu dou o troco!',
        'Opa, beleza pura! Vou levar no cais pra me gabar pras amigas!',
        'Ei, chegar dando presente assim de surpresa? Até travo!',
        'Beleza, adorei! Se prepara que na próxima eu supero esse!',
        'Puxa, que olho certeiro o seu… tá bom, dessa eu tiro o chapéu!',
        'Valeu demais! Tô com a mão molhada, põe no meu bolso, vai!',
        'Desse jeito eu fico até sem graça… haha, te peguei!',
        'Show de bola! Curti pra valer esse presente, viu?',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa, é ele mesmo!! Onde foi que você achou isso, hein?!',
        'Hahaha! Perdi feio dessa vez, você achou antes de mim!',
        'Espera, deixa eu gritar pro mar… QUE MARAVILHA!!',
        'Rodei a estação inteira atrás disso e nada! Você é fera!',
        'Tá bom, eu me rendo! Pra dar presente você ganha de mim!',
        'Ei, eu não tô chorando não, viu?! É o vento do mar no olho!',
        'Você guardou mesmo?! Aquela vez que eu gritei que queria!',
        'Aí sim! Hoje o jantar no cais é por minha conta, sem briga!',
        'Vou pendurar bem na proa pro cais inteiro ver e babar!',
        'Obrigada mesmo! … Ei, dessa vez fiquei sem palavras mesmo!',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá aqui comigo, vem logo buscar!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segura firme! E se gostou, elogia bem alto, haha!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Até passeio vira disputa! Bora ver quem dá a volta antes!',
        'Olha esse marzão! As ondas estão tão bonitas que dão ânimo!',
        'Uma gaivota tentou roubar meu bolinho… encarei e ela fugiu!',
        'Batizei o maior peixão do viveiro de Chefão! Combina, né?',
        'Haha, corri com a ovelha agora e ela perdeu feio pra mim!',
        'Esse sol tá no ponto! Acabando aqui eu caio no mar pra nadar!',
        'Ei, que passo mole é esse? Tá fazendo corpo mole ou pensando?',
        'Esse carrinho da mina é tão lento que eu passo carregando peixe!',
        'Ninguém tem a voz mais alta que a minha aqui! Duvida? Bora ver!',
        'Esse vento vem direto do mar… que cheirinho bom de sal, né?',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Capa é pra medroso… tá bom, eu vesti a minha também, haha!',
        'Fala sério, isso lá é chuva? Queria ver tempestade no mar!',
        'Olha o tamanho daquela poça! Bora ver quem pula mais longe!',
        'Na chuva os peixes sobem tudo! Só puxo a rede quando acalmar.',
        'Escuta a chuva batendo no mar… parece aplauso pra gente!',
        'Relaxa, já conferi cada nó no cais! Nenhum barco sai do lugar!',
        'Haha, pegou mais água que eu quando volto do alto-mar!',
        'Sem poder sair de barco na chuva, fico me coçando de vontade!',
        'O vento derrubou meu capuz de novo! Mais uma e eu corro atrás!',
        'Quando parar a chuva, bora apostar quem acha mais conchas!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Hora da boia! Bora nadar rápido pra ver quem abocanha primeiro!',
          'Olha lá, o espertinho ganhou de novo! Haha, puxou a mim!',
          'Olha esse arremesso… beleza, duvido alguém jogar mais longe!',
          'Ei, os lentinhos lá atrás! Se ficarem com fome, nem reclamem!',
          'Nossa, só dá boquinha na água! Mais agitado que o cais cedo!',
          'Quer jogar também? Aposto que os peixes vêm pro meu lado!',
          'Comam à vontade! Peixe gordo e forte é orgulho meu, viu!',
          'Haha, espirrou água bem na minha cara! Peixe invocado esse!',
          'Não joga tudo de vez, guarda um punhado pros tímidos do canto!',
          'Olha a briga pela ração! Igualzinha a mim quando tô competindo!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'A boia afundou! … Ah, foi o vento! Essa aí não valeu, viu?',
          'Nunca perdi numa pescaria, e hoje continuo no primeiro lugar!',
          'Psiu, faz silêncio! Tem uma sombra ali, vem um grandão!',
          'O vento entorta a linha toda… ótimo, assim que testa quem sabe!',
          'Esperar peixe morder dá mais agonia que esperar gente! Anda!',
          'Pega uma vara aí! Quem fisgar por último paga a janta, fechou?',
          'Hmpf, se não morder agora, fico aqui mais uma hora firme!',
          'Haha, fisgou!! Segura o balde logo, para de ficar só olhando!',
          'Troquei pra isca fresquinha… agora é minha vez de vencer!',
          'A onda molhou meu pé, que geladinha boa! Acorda aí, peixada!',
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ei, hoje tô de olho em {item}! Quem trouxer primeiro ganha!',
        'Bora apostar! Quero ver quão rápido você acha {item} pra mim!',
        'HOJE EU QUERO {item}!! E aí, deu pra ouvir bem alto?',
        'Depois de puxar a rede, ter {item} ia ser bom demais!',
        'Fala sério, pensei em {item} o dia todo… perdi feio pra vontade!',
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tô guardando sua retribuição… se demorar, jogo pros peixes!',
        'Vem buscar seu presente logo, até meu remo já tá cansando!',
        'Sua retribuição tá na cabine, sequinha sem sal, vem pegar!',
        'Sai do esconderijo! Seu presente é todo seu e nem morde!',
        'Ei, sua retribuição tá aqui tomando sol no convés comigo!',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa, chegou! Olha, hoje os peixes tão mais preguiçosos que eu.',
        'Apostei com a turma do barco que você vinha… haha, ganhei!',
        'Opa, cuidado com o remo! … Não acertou, né? Ufa, haha!',
        'Que ventania! Remei um tempão e quase voltei pra areia, haha!',
        'Olha aquele barcão: três dias remendando a vela… ficou show!',
        'Deixa eu contar uma piada nova… opa, acho que contei ontem!',
        'Opa, mordeu a isca!! … Ah, puxei só alga, que alarme falso!',
        'Pegou o jeito do nó de marinheiro? Dá a mão, bora treinar!',
        'A turma botou meio bolinho quente no meu bolso… baita amigos!',
        'Pegou um solzinho bom, né? Haha, já estamos da mesma cor!',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Opa, pra mim?! Hoje eu saí de casa com o pé direito mesmo!',
        'Valeu, valeu! Olha, eu me derreto quando me tratam tão bem.',
        'Espera eu largar o remo pra pegar com as duas mãos, respeito!',
        'Que beleza! Bem melhor que a bota furada que pesquei outro dia!',
        'Obrigado mesmo! Sem piada desta vez… juro, tô falando sério.',
        'Se veio de você, vai direto pra cabine pra eu ver todo dia!',
        'Ei, turma do barco, chega aqui ver o presentão que eu ganhei!',
        'Haha, achei que você vinha pedir grana emprestada! Que alívio!',
        'Beleza, aceito com gosto! Muito obrigado mesmo, viu?',
        'Agora tô te devendo uma sopa de peixe caprichada, pode cobrar!',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Fala sério, é ele mesmo?! Onde foi que você descolou isso?!',
        'Puxa vida, essa me pegou de jeito… fiquei até sem saber falar!',
        'Ué, eu sempre falo pelos cotovelos e hoje travei de emoção…',
        'Falei tanto disso que a turma do barco já não aguentava mais!',
        'Deixa eu ver de pertinho… eita, é exatamente o que eu sonhava!',
        'Hoje a sopa de peixe é por minha conta pro cais inteiro, haha!',
        'Quer me fazer chorar, né? Esse vento do mar já arde os olhos!',
        'Vou pendurar bem na proa do barco pra virar meu amuleto!',
        'Chega de piada, falando sério agora: muito obrigado mesmo!',
        'Olha só, tô rindo tanto que quase deixei o remo cair na água!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá guardadinha na cabine, passa buscar lá!',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou firme? Vai com calma pra não escorregar no mar, hein!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim esticar as pernas em terra… deixei até o remo tirar folga!',
        'Olha aquela ovelhinha viajando… tem a cara do meu parceiro!',
        'O mar tá lisinho igual panqueca hoje, dá vontade de morder!',
        'Lá vem o carrinho da mina… mais pontual que minhas piadas, haha!',
        'Andar em chão firme é moleza perto do convés balançando, haha!',
        'Passei no viveiro e os peixes me encararam como se eu devesse!',
        'Bolei uma piada ótima, só falta o final… depois eu te conto!',
        'Vai na frente guiando, senão me distraio e acabo lá na praia!',
        'Pegando esse solzinho pra ganhar ânimo antes de remendar a rede!',
        'Duas gaivotas brigando ali… separar? Ah não, capaz de eu perder!',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Peixe na água, eu na chuva… no fim tá todo mundo molhado, haha!',
        'Capa emprestada… cheira a peixe salgado, nem chega perto, haha!',
        'Dia de chuva assim, a turma já tá jogando baralho na cabine!',
        'Eita, esse capuz tá vazando… tá chovendo até no meu pescoço!',
        'Escuta esse barulhão! Parece alguém jogando feijão no convés!',
        'Pular poça? Já pisei em água demais no mar, vou é desviar!',
        'A chuva apertou, mas dei nó duplo em cada barco… tudo seguro!',
        'Chuva é ótima pra piada ruim: o barulho disfarça o silêncio!',
        'Sem guarda-chuva? Vem pra minha capa… opa, acho que não cabe!',
        'Quando parar, bora catar concha! Sei onde escondem as melhores!',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Hora da boia! Em fila direitinho, sem gordinho furando, hein!',
          'O rechonchudo ganhou de novo! Ô chapa, bora segurar o apetite?',
          'Joguei um punhadinho e a água já ferveu igual panela! Hahaha!',
          'Olha esse monte de boca aberta… igualzinho eu na hora do almoço!',
          'Devagar aí! Se engasgar, não tem ninguém pra bater nas costas!',
          'Olha, provei essa ração nova agora… haha, brincadeira, né!',
          'Os tímidos do canto ficam acanhados… vou jogar um extra pra lá!',
          'Comam bem pra crescer! Depois não esqueçam quem alimentou!',
          'Quer alimentar também? Só não baixa muito a mão, senão beliscam!',
          'Peixe do viveiro é manso demais, viu? Basta chamar que já vêm!',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Olha a boia afundando… opa, alarme falso, era só a onda!',
          'Pescar treina a paciência… e, com sorte, já garante a janta!',
          'Com esse ventão, daqui a pouco o mar é que pesca meu chapéu!',
          'Outro dia pesquei uma bota velha… hoje tô atrás do outro pé!',
          'Psiu, os peixes têm ouvido bom demais… vamos falar baixinho!',
          'Linha na água! Agora é a vez dos peixes ficarem ansiosos, haha!',
          'Senta naquela pedra mais alta, lá é seco e a onda não alcança!',
          'Parceiro me deu essa vara… se não pescar nada, a culpa é dela!',
          'Esperar peixe é o melhor momento pra contar piada! Quer ouvir?',
          'Se eu fisgar um peixão hoje, divido a sopa de peixe com você!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quer rir? Sonhei chamando por {item}… opa, pior que é verdade!',
        'Se eu ganhar {item} hoje, vou rir até o barco balançar todo!',
        'O cais inteiro já sabe que eu quero {item}… só faltava você!',
        'Pensar em {item} me anima mais do que fisgar um peixão, viu!',
        'Sem brincadeira nenhuma agora: hoje eu queria muito {item}!',
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, deixei sua retribuição na bancada, vem pegar logo!',
        'Anda logo buscar seu presente, tenho outro lote pra ver!',
        'Sua retribuição tá pronta faz tempo, dá um pulo aqui!',
        'Toma sua retribuição! Medi pessoalmente, serve certinho!',
        'Ei, seu presente tá aqui! Não me faça correr atrás, hein!',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou? Só deixa eu medir essa peça… beleza, manda ver!',
        'A máquina dois travou de teimosa, mas já botei na linha!',
        'Opa, peraí! Essa medida tá errada, faltam dois milímetros!',
        'Ei, fala rápido que ainda tenho três serviços urgentes!',
        'Quem levou meu paquímetro?! Usa e nem guarda no lugar!',
        'Olha esse dente todo gasto… vou ter que trocar já já!',
        'Eita, quase prendi o dedo agora! Essa foi por um triz!',
        'Almoço? Nem deu tempo! Acabo esse lote e depois eu vejo!',
        'Tá vendo? Essa porca nem tava firme, sem vacilo, viu?',
        'Opa, chegou na hora certa! Segura essa tábua aqui pra mim!',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Opa, é pra mim? Aí sim, valeu demais!',
        'Tô com graxa na mão! Põe aí do lado que já já eu pego!',
        'Opa, coisa boa, hein? Dá pra ver que é bem útil!',
        'Valeu, valeu! Já vou abrir agora pra ver o que é!',
        'Nossa, que acabamento bonito! Obrigada mesmo, viu?',
        'Fala sério, como você sabia que eu tava precisando disso?',
        'Valeu! Na próxima que vier, te ensino a ajustar engrenagem!',
        'Beleza, tá aceito! Agora para de olhar e vem dar uma mão!',
        'Haha, trouxe presente só pra mim? Pra que tanta cerimônia!',
        'Vou trancar na minha caixa de ferramentas, lá é mais seguro!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Isso, isso mesmo! Eu medi e bate certinho, sem erro!',
        'Ei, como você soube?! Só soltei isso uma vez sem querer!',
        'Peraí, não mexe! Deixa eu limpar a graxa… pronto, passa cá!',
        'Nossa, show demais!! Eu tava de olho nisso faz um tempão!',
        'Tá, retiro o que disse! Achei que você nem tava ouvindo!',
        'Beleza, pausa de cinco minutos hoje só pra eu curtir isso!',
        'Valeu demais! Me poupou uma baita viagem, sabia?',
        'Haha, nem sei onde enfio as mãos de tanta alegria!',
        'Beleza, você mandou bem demais! Dessa vez tiro o chapéu!',
        'Bom demais! Hoje à noite mesmo já boto isso pra trabalhar!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá pronta faz tempo, vem buscar logo!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou firme? Beleza, bora pro próximo serviço!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim esticar o corpo e já volto, tem muito serviço me esperando!',
        'Qual a largura dessa trilha… um metro e vinte? Depois eu meço!',
        'A roda do carrinho tá torta, viu? Ouve só esse tec-tec!',
        'O batente do curral tá tortíssimo, que agonia! Alguém arruma!',
        'Ei, aperta o passo aí! Até passeio precisa de ritmo, né?',
        'Pego um solzinho e já volto, minha mão tá coçando pelas chaves!',
        'Soube que saiu lote novo no armazém, vou lá conferir de perto!',
        'Que ventania do mar! Quase levou meu desenho técnico embora!',
        'Essa borda da lavoura tá reta? … Tá bem firme, quase sem desvio!',
        'Para de ficar só olhando e vem! A gente conversa andando!',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva! Fecha bem as janelas da oficina pra madeira não mofar!',
        'Essa manga da capa é gigante! Dobrei duas vezes e ainda estorva!',
        'Opa, que poça funda! Vamos ter que alargar a vala, viu?',
        'Enfiei o desenho dentro da capa… se molhar uma ponta, eu surto!',
        'Na chuva o serviço empaca e me dá nervoso… vim dar uma volta!',
        'Ei, não pisa nessa poça não! É mais funda que seu pé, eu medi!',
        'Olha esse aguaceiro fechado… tão cedo essa chuva não para!',
        'Que barulheira de chuva! Fala mais alto que não tô ouvindo!',
        'Encharquei o sapato! Troco por um seco e volto já pro serviço!',
        'Na chuva as máquinas enferrujam fácil, já anotei pra pôr óleo!',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Papo reto: hoje eu tô querendo mesmo {item}!',
        'Só falta {item} aqui pra esse serviço deslanchar!',
        '{item}! Já tirei a medida, só tá faltando isso!',
        'Falo andando: hoje eu quero {item}, guarda aí, viu?',
        'Com {item} na mão, meu serviço rende o dobro!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Terminei sua retribuição! Passa pegar quando tiver um tempo.',
        'Deixei uma retribuição pra você bem na beira da bancada, viu?',
        'Seu presente tá prontinho aqui, pode vir com calma, sem pressa.',
        'Da próxima vez que passar por aqui, já leva seu presente, tá?',
        'Tô com uma retribuição separada pra você… fico te esperando.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou? Senta aí um pouco, só vou dar essa última martelada.',
        'Tá vendo essa fresta? Mais duas batidinhas e fecha certinho.',
        'Essa parte não aceita pressa, viu? Vamos devagar, olha bem.',
        'A madeira hoje tá meio úmida, precisa secar um pouco antes.',
        'Quer aprender? Sem pressa: primeiro segura o malho bem leve.',
        'Puxa, essa peça saiu torta… tudo bem, a gente faz de novo.',
        'Afiei a plaina cedo e agora tá deslizando bem mais macia!',
        'Escuta esse som abafado… tá vendo? Ainda não encaixou bem.',
        'Fiz esse encaixe três vezes com calma, só na terceira gostei.',
        'Se cansou da correria, descansa um pouco… passei chá quente!',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'É pra mim mesmo? Muito obrigado, deixa só eu pousar o malho.',
        'Puxa, que acabamento caprichado… foi feito à mão, né?',
        'Muito obrigado mesmo! Com certeza vou usar todo dia, viu?',
        'Você sempre escolhe na medida certa, sabe? Eu adorei!',
        'Só um minutinho, deixa eu sacudir a serragem das mãos antes.',
        'Obrigado… quase não ganho presente e nem sei agradecer bem.',
        'Vou deixar do lado da bancada pra olhar sempre que levantar!',
        'Olha, que coisa boa mesmo… muito obrigado de coração!',
        'Veio até aqui só pra me entregar? Senta aí e toma um fôlego!',
        'Então aceito com gosto! Da próxima faço algo à mão pra você.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Puxa, é bem aquilo que comentei por alto… você lembrou mesmo!',
        'Eu queria isso fazia tanto tempo… nem sei como agradecer!',
        'Não vai embora ainda não, deixa eu olhar bem de pertinho!',
        'Olha que feitio firme! De cara dá pra ver que é especial.',
        'Achei que ia ter que juntar aos poucos… que surpresa boa!',
        'Puxa… fiquei tão feliz que até perdi as palavras agora.',
        'Vou deixar o serviço de lado um pouco só pra admirar isso.',
        'Como foi que você achou? Deve ter dado um baita trabalho, né?',
        'Vou guardar isso com todo carinho pra sempre, obrigado mesmo!',
        'Essa alegria supera até terminar uma peça perfeita à mão!',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá aqui na bancada, passa buscar quando der!',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segura firme, viu? Cuidado no caminho pra não bater nada.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Saí pra andar um pouco… longe da bancada a cabeça clareia bem.',
        'Olha aquela cerca toda certinha… quem fez teve muita paciência!',
        'A roda do carrinho é madeira com ferro, doido pra abrir e ver!',
        'A brisa do mar umedece a madeira rapidinho, bom sempre lembrar.',
        'Vamos devagar, sem pressa… o pátio não vai fugir daqui, né?',
        'Que galho bom pra cabo de malho… mas ainda não é hora de cortar.',
        'Seu passo tá bem mais firme hoje do que quando você chegou, viu?',
        'A porta do armazém range só por falta de óleo, nem tá quebrada!',
        'Quando ando, vou contando os passos em silêncio… acalma a mente.',
        'Roeram o curral… até a ovelha sabe qual madeira é boa, viu?',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Começou a chover… ainda bem que cobri a madeira ontem mesmo!',
        'Capa nova é durinha mesmo, mas logo amacia igual malho novo.',
        'Escuta só: a chuva na madeira soa bem diferente da pedra, né?',
        'Tá úmido demais pra aplainar hoje… vou focar nos acabamentos.',
        'Vai devagar, viu? Tem musgo nas pedras e escorrega fácil!',
        'Olha a água correndo pro leste… sinal de que lá é mais baixo.',
        'Chuvinha boa pra sentar e contar uma história bem do comecinho!',
        'A barra da capa molhou um pouco… nada demais, depois eu seco.',
        'Tá sentindo frio? Acendi o fogãozinho lá, vem se aquecer!',
        'Depois da chuva a madeira incha um pouco, bom esperar pra colar.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Começando do começo… hoje eu queria muito {item}, sabe?',
        'Sempre quis olhar bem de perto o feitio de {item}, viu?',
        'Entre uma batida e outra, só fico pensando em {item}!',
        'Sem pressa, tá? Se der tempo hoje, traz {item} pra mim?',
        'Falando nisso, hoje eu queria {item}… simples assim!',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Embrulhei sua retribuição bem limpinha, pode vir pegar!',
        'Separei um presente pra você… só limpa bem a mão antes, tá?',
        'Deixei na prateleira de cima, sem um grão de pó, pode ir lá!',
        'Sua retribuição tá separadinha aqui, vem pegar quando der!',
        'Cobri seu presente com a tampa… quando vier, é só levantar!',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Pode falar daí mesmo, viu? Perto do forno pega poeira fácil.',
        'Acabei de lustrar a bancada… olha, dá até pra se ver nela!',
        'O material desse lote veio limpíssimo hoje… coisa rara, né?',
        'Opa, tem pó na sua manga… só não vai sacudir aqui dentro, tá?',
        'Meus óculos embaçaram de novo… espera só eu limpar bem, tá?',
        'A mistura cedo ficou turva… não aguentei, refiz tudo do zero!',
        'Ah, precisava falar comigo de alguma coisa? Pode dizer, tá?',
        'Lavou as mãos antes de entrar? Então chega mais perto pra ver!',
        'Olha como essa cor tá límpida e pura… fiquei tão satisfeita!',
        'Esse pano nem clareia mais lavando… hora de pegar um novo, né?',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'É pra mim mesmo? E embrulhado bem limpinho… obrigada, viu?',
        'Olha, eu gostei bastante disso aqui… obrigada mesmo, viu?',
        'Obrigada! Vou guardar no armário, lá não entra nem um pó.',
        'Só um instante, deixa eu tirar as luvas com pó antes de pegar.',
        'Escolheu pensando em mim? Mandou bem, combinou demais comigo!',
        'Obrigada… não levo jeito pra elogio, mas adorei de verdade!',
        'Que cor mais linda e limpinha… dá gosto de olhar, tão pura!',
        'Chega mais perto… olha, não tem uma única manchinha, ótimo!',
        'Nossa… é bonito mesmo, eu gostei muito de verdade!',
        'Obrigada! Na próxima vez, deixo você ver eu abrir o forno!',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa… isso é exatamente o que eu tava desejando faz tempo!',
        'Nem um único defeito! Onde você achou algo tão impecável?!',
        'Espera, não entrega ainda! Preciso limpar bem as mãos antes!',
        'Vai direto pro nicho mais limpo do armário, ninguém encosta!',
        'Eu só soltei um comentário à toa e você guardou mesmo?!',
        'Contra a luz fica tão transparente… igualzinho eu sonhei!',
        'Quer saber, vou tirar os óculos pra enxergar melhor ainda!',
        'Ué, eu sorri agora? … Tá bom, acho que não consegui segurar!',
        'Vou proteger essa belezinha direito… ninguém mais encosta!',
        'Obrigada mesmo! Hoje nem ligo o forno, só vou ficar olhando!',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Limpei e deixei sua retribuição guardada, pode vir buscar!',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segura bem direitinho, tá? Não vai deixar pegar pó no caminho!',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Passei a manhã limpando a oficina… sair pra tomar ar faz bem!',
        'O pátio até que tá bem limpo… só aquela folha ali me incomoda!',
        'Esse carrinho levanta poeira demais, melhor não andar atrás!',
        'O vento do mar traz sal… vou ter que limpar os óculos depois!',
        'As ovelhinhas são bem fofas, né? Pena que sempre sujam a lã!',
        'A água do viveiro tá tão clarinha… amo coisa limpa assim!',
        'Eita, tem lama no seu sapato! Não pisa onde eu passei, viu?',
        'O sol tá ótimo hoje… aproveitei pra pegar sol e secar o pano!',
        'Só vim dar uma voltinha rápida, já volto pra arrumar a oficina!',
        'Olha que pedra lisinha… se lustrar bem, vira até um espelho!',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Que bom essa chuva, lavou toda a poeira do ar… dá até alívio!',
        'Essa capa é novinha, ontem à noite até limpei por dentro e fora!',
        'Puxa, respingou lama na barra da capa… volto e limpo já já!',
        'A umidade deixa mancha de água, vou ter que repassar a bancada!',
        'Não vai pisar nessa poça aí… é, tô falando com você mesmo!',
        'Essa água da chuva tá bem limpinha, dá até pra enxaguar peças!',
        'Os óculos encheram de gotinha, tá tão embaçado que mal enxergo!',
        'Esse barulhinho calmo de chuva… olha, até que eu gosto, viu?',
        'Ainda peguei lama na sola… preciso pôr um tapete na oficina!',
        'Quando a chuva parar, o pátio vai estar um brinco… mal espero!',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Olha, hoje eu queria {item}… mas bem limpinho, tá?',
        'O nicho mais limpo da estante tá só esperando por {item}!',
        'Quero ver como {item} brilha contra a luz… deve ser lindo!',
        'Lustrei o forno todo e agora não tiro {item} da cabeça!',
        'Se tiver {item}, protege bem pra ninguém encostar, viu?',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sua retribuição tá pronta! Eu mesmo escolhi, pode confiar!',
        'Vem buscar seu presente! Já conferi a qualidade pessoalmente!',
        'Deixei sua retribuição do lado do filtro, chega aí pra pegar!',
        'Toma sua retribuição! Pode levar que é coisa de primeira!',
        'Separei uma retribuição pra você também, vem logo buscar!',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou na hora! Fica de olho em como eu regulo esse fogo!',
        'Olha esse filtrado… tá cristalino ou não tá? Diz aí!',
        'Essa fornada saiu ainda melhor que ontem! Sacou o segredo?',
        'Puxa, minha luva furou de novo… vou ter que remendar já já!',
        'Ontem um curioso falou que era sorte… haha, entende de nada!',
        'Quer aprender mesmo? Segura a mão e me olha fazer três vezes!',
        'Passou um dedinho do ponto no fogo, o sabor já muda tudo, viu?',
        'Tô há quinze dias nessa mistura… falta um triz pra ficar fera!',
        'Matei a charada do que você perguntou ontem! Já já te conto!',
        'Chega mais perto, ué! Só desse ângulo você vê a cor real!',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim mesmo? Opa, só de bater o olho já vi que é bom!',
        'Valeu demais! Então vou aceitar sem cerimônia nenhuma!',
        'Haha, aí sim! Seu faro pra coisa boa tá afiado, hein?',
        'Espera eu tirar as luvas… beleza, pode mandar pra cá!',
        'Coisa fina de verdade! Depois vou estudar esse acabamento!',
        'Obrigado, viu? Isso aqui vai quebrar um galhão pra mim!',
        'Aí sim, agora falou bonito! Bem firme e feito no capricho!',
        'Trouxe só pra mim? Beleza, vou guardar essa consideração!',
        'Isso não foi escolhido no chute não, meu olho velho saca logo!',
        'Valeu! Na próxima que vier, te passo uns macetes secretos!',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Opa, espera… isso, isso mesmo! É exatamente essa joia!',
        'Aí sim, mandou bem demais! Achou um dos legítimos mesmo!',
        'Rodei vários cantos atrás disso e nada! Onde você garimpou?!',
        'Haha, maravilha pura!! Muito obrigado mesmo, viu?',
        'Deixa eu dar uma olhada… opa, autêntico demais, sem defeito!',
        'Falei uma vez de passagem e você guardou? Aí tem respeito!',
        'Haha, ganhei o dia! Vou te ensinar mais um truque de mestre!',
        'Deixa o filtro esperando aí! Agora só quero admirar isso aqui!',
        'Peça boa desse nível tem que passar adiante um dia, viu?',
        'Obrigado de verdade… não sei enfeitar discurso, fico nisso!',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá pronta faz tempo, chega aí pra pegar!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segura firme aí! Pode ter certeza que é coisa de primeira!',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim dar uma volta… o filtro precisa assentar e eu também, né?',
        'Olha as cores desse mar… igualzinho um filtrado bem feito!',
        'De longe eu já bato o olho na pedra do carrinho e sei se presta!',
        'A água do viveiro é limpa, mas olha… ainda dá pra clarear mais!',
        'Passear também é treino, viu? A vista descansa, mas o faro não!',
        'Tudo de bom que sai da lavoura acaba passando pelo meu filtro!',
        'Tá reparando em tudo igual eu? Aí sim, gostei da disposição!',
        'Luz perfeita pra ver a cor do líquido… pena esquecer a amostra!',
        'Tirei as luvas pra ventilar… a manhã toda lá deixa o dedo branco!',
        'Acham que só fico grudado no filtro? Haha, também sei dar rolê!',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Água da chuva engana: parece limpa, mas tem sujeira, não bebe!',
        'Eu mesmo escolhi essa capa! Tecido fechado, não passa uma gota!',
        'Chuva traz umidade demais… na oficina o fogo precisa ficar firme!',
        'Olha a poça: o barro decanta e a água clareia… a mesma regra!',
        'Esse som de chuva traz uma paz… ótimo pra pensar nas receitas!',
        'Chuva mansa desse jeito… tão cedo ela não vai embora não, viu?',
        'Luva molhada gruda demais pra tirar… na chuva eu nem uso!',
        'O chão tá liso, viu? Vem nas minhas pegadas que tá garantido!',
        'Que ar fresquinho de chuva… cheira igual pano de filtro lavado!',
        'Depois pego um jarro de chuva pra você ver quanta impureza tem!',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Falando sério: tô querendo {item}, e dos legítimos, viu?',
        'Consegue achar {item} de verdade? Tô confiando em você!',
        'Enquanto o filtro assenta, eu só fico pensando em {item}!',
        'Se pintar {item} hoje, te ensino mais um truque de brinde!',
        'Haha, até eu tenho meus desejos… tô querendo {item}!',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, seu presente tá na estante três, nicho dois! Não troca!',
        'Guardei sua retribuição e tô contando os dias pra você vir!',
        'Seu presente tá aqui! Assina o recibo pra levar… brincadeira!',
        'Relaxa, separei sua retribuição longe das cargas grandes!',
        'Vem logo buscar seu presente, senão vou cobrar armazenagem!',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa, chegou! Veio atrás de mercadoria ou veio me ver, hein?',
        'Clic! Caixa quarenta e sete, fechou! Manda aí, o que foi?',
        'Chegaram duas cargas cedo, quase saiu faísca do contador!',
        'Juraram que sumiram três caixas… conferi e erraram a conta!',
        'Ei, o que tá carregando aí? Já registrou a saída direitinho?',
        'Meu contador tá meio emperrado de novo… precisa de um óleo!',
        'Adivinha quantas caixas tem hoje! Se acertar, pago um chá!',
        'Haha, conheço essa carinha: veio pedir favor, né? Sem rodeio!',
        'Não encosta nessa pilha! Acabei de alinhar, caiu é culpa sua!',
        'Ocupada? Dá pra dar conta! Fala aí, o que você precisa?',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim mesmo? Aí sim, mandou bem demais, valeu!',
        'Isso não entra no registro, né? Beleza, vou confiscar pra mim!',
        'Opa, quem diria, você sabe mesmo como agradar, hein?',
        'Valeu! Deixa eu marcar: clic! Uma peça certinha, sem erro!',
        'Opa, que beleza! Você tem olho bom demais, viu?',
        'Presente do nada? Tô fazendo as contas… quer um favor, né?',
        'Recebido, valeu! Já vou trancar direto na minha gaveta!',
        'Você mesmo escolheu? Bem mais bonito do que eu pegaria!',
        'Valeu demais! Da próxima no armazém, deixo você furar fila!',
        'Beleza, acertou em cheio no meu gosto! Adorei mesmo!',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Peraí, peraí! Não é exatamente aquilo que eu comentei?!',
        'Ei, como você descobriu?! Nem contei direito pra ninguém!',
        'Haha, você é fera! Essa aqui eu nem tinha botado na conta!',
        'Nossa… fiquei tão surpresa que até esqueci de clicar aqui!',
        'Virei o armazém do avesso atrás disso e você trouxe pra mim!',
        'Obrigada mesmo! Desse jeito hoje eu conto mais uma carga!',
        'Fechou, anotei esse favorzão na primeira folha da conta!',
        'Sempre tenho resposta na ponta da língua, mas hoje travei!',
        'Com esse olho afiado, vem pro armazém selecionar carga comigo!',
        'Vai pro nicho mais visível daqui pra eu ver todo santo dia!',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá guardadinha comigo, vem logo buscar!',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou firme? Clic! Saída registrada com sucesso!',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Clic! Décima segunda ovelha no pátio… tô só contando à toa!',
        'Trouxe o contador pro passeio… sem clicar minha mão estranha!',
        'Sabe quantas viagens o carrinho deu hoje? Eu sei! Adivinha!',
        'Tudo que sair da lavoura vai pro meu armazém, já tô de olho!',
        'Tava contando seus passos agorinha… quer saber quantos deu?',
        'Quantos peixes tem nesse viveiro? Impossível, não param quietos!',
        'Pegar um solzinho também é folga, hein? Não rouba meu canto!',
        'Contei três vezes aquele barco no cais: tem cinco lá dentro!',
        'Quem empilhou aquelas caixas tortas na porta?! Já já arrumo!',
        'Lembrei de uma conta no meio da volta… relaxa, já tá anotada!',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Começou a chover! Vou correndo ver se tem goteira no armazém!',
        'Guardei o contador no bolso da capa… se molhar, adeus clique!',
        'Clic! Quinta poça já! Tá brotando poça por todo lado hoje!',
        'Com chuva chega menos carga… aproveitei pra dar uma voltinha!',
        'Ei, não fica parado na porta do armazém! Se molhar, eu cobro!',
        'Gota demais caindo de uma vez… tá bom, dessa vez eu desisto!',
        'Relaxa, calcei todas as caixas! Pode alagar que não molha!',
        'Peguei uma capa grande demais… o vento infla e viro uma caixa!',
        'Com chuva circula menos gente, ótimo pra fechar as contas!',
        'Quando parar, me ajuda com umas caixas? Combinado, sem fugir!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Clic! Na lista de desejos de hoje só tem {item}!',
        'Virei o estoque todo e nada de {item}… você tem aí?',
        'Já fiz as contas: hoje só tá faltando mesmo {item}!',
        'Tô de olho em {item}… posso botar na sua conta?',
        'Ri não! Conferi três vezes e continuo querendo {item}!',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ah… deixei uma retribuição guardadinha aqui pra você, tá?',
        'Preparei um presentinho pra você… passa pegar quando der!',
        'Deixei na terceira fileira do leste… quer que eu te leve lá?',
        'Olha, tenho uma retribuição pra você… espero que goste, viu?',
        'Já arrumei sua retribuição certinho, pode vir quando quiser!',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ah, oi… você veio procurar alguma coisa aqui no armazém?',
        'Esbarraram na quinta fileira agora, mas já ajeitei de volta!',
        'Dei uma conferida agora… todas as caixas tão no lugar certo!',
        'O que você precisa? É só dizer que eu lembro bem onde tá!',
        'Bom dia… vamos levando o serviço com calma hoje também, né?',
        'Essa caixa acabou de chegar… tô pensando no cantinho ideal.',
        'Desculpa, eu não tava viajando não… só contando as caixas!',
        'Nem precisa falar baixinho assim, eu ouço direitinho de perto.',
        'Moveram as caixas do oeste… seria tão bom se avisassem antes.',
        'O tempo lá no pátio tá tão gostoso hoje… você também acha?',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Puxa, é pra mim mesmo? Muito obrigado de verdade, viu?',
        'Nossa… algo tão bom assim de repente, nem sei como agradecer!',
        'Vou guardar com todo cuidado… muito obrigado mesmo, viu?',
        'Já vou pôr no meu nicho particular, lá fica bem limpinho!',
        'Que coisa linda… só de olhar já dá um quentinho bom, né?',
        'Obrigado… quase nunca ganho presente, tô tão feliz agora!',
        'Desculpa perguntar… será que eu posso abrir devagarinho agora?',
        'Pode deixar que vou guardar num lugar bem firme e seguro!',
        'Você escolheu pensando em mim? Puxa, deu trabalho, né?',
        'Obrigado… opa, acho que fiquei meio vermelho, né? Desculpa!',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa, é exatamente o que eu tava desejando faz tempo!',
        'Você lembrou mesmo?! Eu só comentei baixinho uma única vez…',
        'Muito obrigado mesmo! Fiquei tão feliz que a mão até suou!',
        'Desculpa… fiquei tão emocionado que a mão tá até tremendo!',
        'Sempre quis tanto isso, mas ficava com vergonha de pedir…',
        'Vou guardar lá no fundo do meu nicho como um tesouro, viu?',
        'Ai… deu vontade de chorar, mas não é tristeza, é alegria!',
        'Como você adivinhou? Fiquei tão sem jeito que nem sei falar…',
        'Obrigado… com certeza é o melhor presente do meu ano todo!',
        'Posso dar um abraço? … Opa, digo, abraçar o presente, tá!',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ah… sua retribuição tá aqui comigo, passa pegar quando der!',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segurou bem direitinho? Que alívio… vai com calma, tá?',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ah, que coincidência! Também vim tomar um ar e caminhar!',
        'Olha aquelas caixas lá longe… até daqui estão bem alinhadas!',
        'Opa, uma ovelhinha tá vindo pra cá… ela é mansa, não bate, né?',
        'O pátio é bem mais amplo que o armazém… até estranho andar aqui!',
        'Esse barulho do carrinho da mina dá pra ouvir lá do armazém!',
        'O mar não tem fim… quando não dá pra contar, fico meio aflito.',
        'Também saiu pra caminhar? Se não se importar, vamos juntos?',
        'Ué, tiraram essa pedrinha do lugar… ontem não tava bem aqui.',
        'O sol tá meio forte, né? Vou ficar aqui na sombrinha um pouco.',
        'Perto do viveiro é tão calmo e fresquinho… adoro ficar aqui.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Começou a chover, mas as caixas tão todas guardadas lá dentro!',
        'Essa capa ficou meio grandinha… as mangas vivem escorregando.',
        'A chuva tá fazendo um barulhão… dá pra me ouvir direitinho?',
        'Já botei pra dentro as caixas da porta, nenhuma gota pegou!',
        'Desvio das poças… sapato molhado faz barulho, fico sem graça!',
        'Na chuva tem pouca gente e fica calmo… confesso que até gosto!',
        'Puxa, você tá sem capa! Quer que eu corra pegar uma pra você?',
        'Notei uma goteira escondida no beiral do armazém e já anotei!',
        'A chuva batendo na capa parece alguém batendo baixinho na porta!',
        'Vou esperar aqui no beiral até passar… vem se abrigar também!',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Desculpa incomodar… mas hoje eu queria tanto {item}, sabe?',
        'Na verdade eu sempre quis {item}… posso te contar isso?',
        'Se eu tiver {item}, guardo bem lá no fundo do meu nicho!',
        'Sem pressa nenhuma, tá? Só se você achar {item} quando der!',
        'Vou falar bem baixinho: {item}… deu pra ouvir, né?',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sua retribuição tá pronta! Vem adivinhar o que eu escolhi!',
        'Corre buscar seu presente! Quero muito ver sua cara abrindo!',
        'Tá na terceira estante! Cuidado com os frascos do lado, tá?',
        'Olha, marquei no caderno: sua retribuição tá te esperando!',
        'Seu presente tá bem aqui! Depois me conta se gostou, viu?',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Uau, você chegou! Olha só, esse frasco mudou de cor agora!',
        'Ei, por que minhoca sai na chuva? Fiquei pensando nisso hoje!',
        'Peraí, deixa eu anotar isso… pronto, fechei! Conta, o que foi?',
        'O terceiro teste falhou de novo… mas foi uma falha genial!',
        'Snif… que cheirinho fresco em você! Colheu cultura nova, né?',
        'Psiu! Não mexe naquele frasco agora, tá decantando direitinho!',
        'Sonhei com um experimento ontem e acordei correndo pra anotar!',
        'Me ajuda aqui! Essa cor no copo tá mais pra azul ou pra roxo?',
        'Puxa, lotei mais um caderno inteiro! Preciso pegar um novo!',
        'Aconteceu alguma coisa curiosa no pátio hoje? Me conta tudo!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Uau, é pra mim mesmo?! O que tem aí dentro, o que é?!',
        'Que incrível! Como será que fizeram isso, você sabe?!',
        'Obrigada demais! Posso desenhar no caderno? Só uma linhazinha!',
        'Que lindo!! Como será que chegaram nessa cor tão bonita?!',
        'Nossa, como teve ideia de me dar isso? Que surpresa boa!',
        'Obrigada! Vou deixar do lado do caderno pra ver todo dia!',
        'Deixa eu cheirar de pertinho… nossa, que cheirinho bom, valeu!',
        'Peraí, deixa eu abrir espaço… minha mesa tá lotada de frasco!',
        'Ai, fiquei tão feliz!! Você vai voltar pra me visitar, né?',
        'Valeu demais! Já vou levar na janela pra ver como fica no sol!',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Uau!! É esse, é esse mesmo!! Onde foi que você achou?!',
        'Desenhei isso mil vezes no caderno! Olha só, nessa página!',
        'Espera, deixa eu respirar fundo… ah, não consigo me acalmar!',
        'Como sabia que eu queria?! Será que eu falei dormindo?!',
        'Demais, demais!! Preciso anotar cada detalhe agora mesmo!',
        'Vai ficar bem no meio da bancada como meu tesouro número um!',
        'Procurei isso por tanto tempo… nem acredito que tá aqui!',
        'Obrigada demais! Hoje largo tudo só pra estudar isso aqui!',
        'Meu coração tá disparado! Posso anotar essa emoção também?',
        'Confessa, espiou meu caderno?! Não?! Então você é incrível!',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Escondi sua retribuição bem aqui comigo, vem logo buscar!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Já abriu pra ver? Conta logo, conta logo: você gostou?!',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Passear também é pesquisa! Olha a formiga levando algo enorme!',
        'Por que dão ondinhas no viveiro? Será peixe ou será o vento?',
        'Catei umas folhas bem diferentes, vou prensar no meu caderno!',
        'Por que as ovelhas pastam pro mesmo lado? Você sabe por quê?',
        'Aposto que nessas pedras da mina tem algo que eu nunca vi!',
        'O mar muda de azul pra verde toda hora! Incrível, vou anotar!',
        'Uau, nunca vi essa flor! … Opa, já vi sim, só mudei de ângulo!',
        'Olha pro chão: sua sombra diminuiu um montão desde cedo, né?',
        'Fiquei ouvindo e contei pelo menos sete sons juntos no pátio!',
        'Psiu, não mexe! Pousou um insetinho lindo e raro no seu ombro!',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva, chuva! As minhocas saíram todas, vou contar uma por uma!',
        'Olha as gotas na poça fazendo círculos sem parar… que lindo!',
        'Enfiei o caderno na capa, mas tô doida pra anotar agora mesmo!',
        'Que gosto será que tem a chuva? … Nenhum! Anotado, anotado!',
        'Olha a folha! Por que as gotas ficam tão redondinhas? Incrível!',
        'Que calor nessa capa, mas sem ela meu caderno molha tudo, né?',
        'Na chuva os caracóis saem todos devagar… pra onde eles vão?',
        'Peguei um frasquinho de chuva pra ver bem o que tem lá dentro!',
        'Quantos segundos entre o raio e o trovão? Tô contando certinho!',
        'Será que sai arco-íris depois? Quero medir a largura dele!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tô doida pra estudar {item} de perto… quero hoje mesmo!',
        'Já desenhei {item} no caderno, mas nunca vi ao vivo!',
        'Que curiosidade de sentir como é segurar {item} na mão!',
        'Se eu conseguir {item} hoje, minha bancada fica perfeita!',
        'Opa, peraí, tive um estalo agora: hoje eu quero {item}!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hum? Ah, sua retribuição! Tá do lado do caderno, vem pegar.',
        'Sua retribuição já tá pronta… peraí, acertei o dia, né?',
        'Tem uma retribuição sua aqui… conferi agora e é sua mesmo.',
        'Onde eu pus seu presente… opa, tá bem aqui do lado, vem cá!',
        'Separei uma retribuição pra você, passa pegar quando der!',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hum… opa, você chegou? Desculpa, eu tava no meio de uma ideia.',
        'Coincidência? Que curioso… por que deu igual três vezes?',
        'He, só um instante… esse número aqui tá meio estranho, viu?',
        'Olha pela lupa: a nervura dessa folha se divide em duas!',
        'Acabei de derrubar minha teoria de ontem… he, ainda bem!',
        'Hum? O que você disse mesmo? He… desculpa, viajei de novo.',
        'Tô quebrando a cabeça nisso há três dias e ainda nada, viu?',
        'Tem alguma pista disso? Na dúvida, bora investigar mais!',
        'Cheguei na última folha do caderno e metade ainda é mistério!',
        'Senta aí… opa, digo, tem uma cadeira livre ali do lado!',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hum? É pra mim mesmo? Puxa, muito obrigado, viu?',
        'He, quase nem vi de tão preso no livro… obrigado mesmo!',
        'Deixa eu olhar de pertinho… olha só, é muito bom mesmo!',
        'Obrigado! Espera só eu deixar esse caderno bem apoiado.',
        'Como lembrou de me dar isso? He, melhor nem investigar, valeu!',
        'Que acabamento caprichado… depois vou ver tudo na lupa!',
        'Muito obrigado! Eu tava distraído agora, que falta de jeito.',
        'Então vou aceitar, tá? … He, falando sério, fiquei bem feliz.',
        'Isso vai me quebrar um galhão no dia a dia… obrigado mesmo!',
        'Você lembrou de mim? … Digo, obrigado pelo carinho, viu?',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ué, não é exatamente aquilo que eu tava comentando antes?!',
        'Peraí, deixa eu conferir direito… he, sem dúvida, é ele!',
        'He, hehe… desculpa, fiquei tão feliz que nem segurei o riso!',
        'Eu ia procurar depois de acabar a pesquisa… que surpresa!',
        'Que curioso, como você soube? Só anotei isso no meu caderno!',
        'Que surpresa… me dá um segundo pra pôr a cabeça no lugar!',
        'Eu esperava por isso fazia um tempão… muito obrigado mesmo!',
        'Os mistérios de hoje podem esperar… agora só penso nisso!',
        'Puxa, fiquei tão feliz que nem acho palavras… obrigado mesmo!',
        'Muito obrigado de verdade… vou guardar isso pra sempre, viu?',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deixei sua retribuição do lado do caderno, passa buscar!',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou tudo direitinho? He, então fico tranquilo!',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim dar uma volta, mas quase o tempo todo tô pensando em algo!',
        'Que curioso, aquela ovelha para sempre ali… coincidência?',
        'O intervalo entre essas ondas… he, desculpa, voltei a contar!',
        'Com o que parece aquela nuvem? Pra mim, um enigma sem resposta!',
        'O rastro do carrinho tá mais fundo que ontem… depois vou medir!',
        'Quanto muda a água do viveiro de manhã pra noite? Quero medir!',
        'Ué, há quanto tempo tô parado bem aqui? … Caramba, tanto assim?',
        'As folhas daquela erva nascem aos pares, né? Vou conferir!',
        'Pois é, andar um pouco destrava mesmo a mente… já testei muito!',
        'Você na esquerda e eu na direita… he, nada demais, só costume!',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ué, começou a chover? Eu tava tão avoado que nem percebi!',
        'Só vesti a capa porque me avisaram… he, ainda bem que ouvi!',
        'Cada gota faz um som diferente no chão… por que será? Curioso!',
        'O caderno tá guardado na capa… por enquanto, anoto na cabeça!',
        'Olha onde a água junta… sinal de que o pátio é meio inclinado!',
        'Chuva até o fim da tarde pelas nuvens? Pois é, faz todo sentido!',
        'Na chuva a lupa embaça toda… ruim demais pra ver os detalhes!',
        'Opa, tô dentro de uma poça? He, por isso meu pé ficou gelado!',
        'O barulho da chuva me ajuda muito a concentrar… comigo funciona!',
        'Quando parar, vou olhar a lavoura pra ver o que brota no barro!',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Pensando bem, o que eu mais queria hoje é {item} mesmo!',
        'Hum… tô com {item} na cabeça o caminho inteiro, sabia?',
        'Anotei {item} no caderno com três interrogações do lado!',
        'Com {item} em mãos, acho que mato aquela dúvida hoje!',
        'He, meio sem graça dizer, mas hoje só penso em {item}!',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, passou direto! Não quer o presente com seu nome não?!',
        'Guardei o pacote de cordão azul faz horas, vem logo pegar!',
        'Tá de mão livre? Só solto sua retribuição se segurar bem!',
        'Lembrei da cor que você gosta… abre seu presente e vê!',
        'Sua retribuição tá aqui! Pega logo que preciso atender!',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Já sabia que era você! Sempre raspa o pé nessa soleira, né?',
        'Dá a mão! Já não ensinei esse nó? … Tá bom, ensino de novo!',
        'Etiqueta azul pra fora pro pessoal ver… pronto, já virei!',
        'A cadeira tá livre, senta logo! Dá agonia te ver aí em pé!',
        'Sua letra tava minúscula da última vez! Só eu entendo mesmo!',
        'Que sapato molhado! Seca no pano da porta pra não cair aqui!',
        'Calma aí, essa ponta espeta! Deixa eu dobrar… pronto, toma!',
        'Hmpf, não espiei carta nenhuma! Só apertei o lacre solto!',
        'Testei o nó que você ensinou e segura bem… só elogio uma vez!',
        'Voltou? O chá tava pelando, deixei uma xícara esfriar aí!',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Destinatária: Cili? … Opa, sou eu! Li no embalo… valeu!',
        'Entregou do nada, achei que era envio! Pera, deixa eu pegar!',
        'No balcão todo mundo vai mexer, nem pensar! Passa logo pra cá!',
        'Tá bom, eu aceito! Mas espera, ué, nem terminei de agradecer!',
        'Fez esse voltão todo só por mim? Entra e toma água antes!',
        'Até que escolheu bem… tá, eu adorei e vou levar pra casa!',
        'Ei, quem disse que não gostei?! A mesa tá molhada ainda, ué!',
        'Você mesmo escolheu? Bem diferente da prateleira… adorei!',
        'Que mal tem pôr na gaveta?! É onde guardo minhas coisas!',
        'Já guardei! Tá rindo de quê?! … Tá bom, fiquei feliz, sim!',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ah, é ele!! … Gritei alto demais? Eu procurei por dias, ué!',
        'Só resmunguei isso uma vez no balcão… você guardou mesmo?!',
        'Passa pra cá, levanta tanto não! Quem quer tá bem aqui!',
        'Guardei aquele canto só pra ele… tá, acertou! Esperei muito!',
        'Ia agradecer bem calma, mas olha: até virei a etiqueta errada!',
        'Para de perguntar o óbvio! Olha meu sorriso, não tá na cara?!',
        'Onde você achou?! Foi difícil? Senta aqui perto e conta tudo!',
        'Posso guardar o bilhete do desejo… vou pôr seu nome no verso!',
        'Hmpf, não troco por nada! Você escolheu pra mim, nem duvida!',
        'Era tudo o que eu queria! Obrigada… essa eu topo repetir!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deixei aquele pacote pra você! Leva logo pra eu sossegar!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Deixei o cordão pra fora pra puxar! Depois diz se gostou!',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim pegar um solzinho… não é preguiça, já amarrei tudo, viu?',
        'Que nó torto no curral! Não aguentei e refiz de passagem!',
        'A lona do carrinho tá toda aberta… ah, que povo, já vou lá!',
        'Olha esse vento virando sua gola! Fica quieto que eu ajeito!',
        'Vai passear direito, tá me seguindo por quê?! … Tá, vem junto!',
        'Que flor será que abriu? O cheirinho chega até lá no balcão!',
        'Aquela pedra do viveiro é ótima pra sentar! Já sentou lá, né?',
        'Hmpf, eu lá ia ficar te esperando! Só saí pra andar por acaso!',
        'Sobrou uma bala no bolso… só essa! Toma, deu sorte hoje!',
        'As etiquetas daquelas caixas tão todas tortas… que agonia!',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Cobri todas as cargas antes de sair, para de se preocupar!',
        'Opa, meu capuz tá torto?! Poxa, por que não avisou antes?!',
        'Saiu sem capa de novo?! Anda logo, chega mais perto aqui!',
        'Na chuva a entrega atrasa e o cliente cobra… já vou pensando!',
        'Cheio de poça aqui! Pisa onde eu pisei e não fica pra trás!',
        'Escutar a chuva batendo nos pacotes me dá um aperto no peito!',
        'Dei nó duplo na minha capa, nem vento solta! E a sua, tá firme?',
        'Esse som de chuva até que é bom… mas não disse pra ficar aqui!',
        'Chega lá e troca esse sapato molhado logo! Não vai resfriar!',
        'Quando parar, bora tomar chá no balcão? … Só de passagem, tá!',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hmpf, nem tô pensando em {item}… tá bom, só um pouquinho!',
        'Anotei {item} no bilhete… ei, não lê em voz alta não!',
        'Aquele canto da gaveta tá vazio só esperando por {item}!',
        'Se pintar {item} pra mim, prometo caprichar no laço, viu?',
        'O que eu quero? {item}, ué… e só falo essa vez, viu?!',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Passa aqui antes de ir, tá? Sua retribuição já tá pronta!',
        'Lacrei sua retribuição certinho, já tá com seu nome nela!',
        'Guardei embaixo do balcão pra te entregar pessoalmente, viu?',
        'Não esqueci do seu carinho não… separei sua retribuição!',
        'Sua retribuição tá pronta! Vem quando puder, fico esperando.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou? Senta aí, deixei essa cadeira guardada pra você!',
        'Sem pressa, pode falar com calma… deixo a pasta aberta aqui.',
        'Uma senhora bateu papo meia hora cedo… só queria um salzinho!',
        'Parece que chove à tarde… já já vou esticar a lona bem firme.',
        'A água borrou esse pedido… vou confirmar tudo com o cliente.',
        'O lote de ontem chegou todo no prazo! Que alívio bom, viu?',
        'Pode continuar com calma, tô ouvindo tudinho com atenção!',
        'Uma criança veio ver o pacote… como não chegou, esperei junto.',
        'Você tá mais quietinho hoje… será que andou se cansando muito?',
        'A cera de lacre acabou certinho agora… preciso repor à tarde.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'É pra mim mesmo? Muito obrigado… deixa eu apoiar a pasta!',
        'Achei que você vinha fazer pedido! Que surpresa boa, obrigado!',
        'Então aceito com todo carinho… muito obrigado mesmo, viu?',
        'Obrigado! Vou pôr na janela de casa pra ver todo santo dia.',
        'Embrulhou com tanto capricho… vou abrir bem devagarinho!',
        'Veio até aqui só pra me trazer isso? Senta um pouco antes!',
        'Obrigado… hoje eu volto pra casa sorrindo o caminho inteiro!',
        'Acertou em cheio no meu gosto… obrigado por lembrar de mim!',
        'Escolheu com carinho pra mim, né? Notei na hora, amei demais!',
        'Muito obrigado… vou lembrar sempre que foi presente seu, viu?',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa… como você conseguiu achar justo isso?! Que surpresa!',
        'Puxa, fiquei tão feliz que até esqueci o que eu ia dizer!',
        'É exatamente isso… esperei por isso tanto tempo, sabia?',
        'Desculpa… tô com o coração tão quentinho que fiquei mudo!',
        'Só comentei uma vez sem pretensão e você lembrou mesmo!',
        'O que eu quis criança nunca veio… mas dessa vez chegou!',
        'Muito obrigado… tenho tanto a dizer que só me sai isso!',
        'Deixa eu ficar olhando em silêncio só um pouquinho… amei!',
        'Preciso sentar pra absorver isso… senta comigo também, tá?',
        'Com um presente desses, vou fazer cada pedido com mais zelo!',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Lacrei sua retribuição com cuidado, vem pegar quando puder!',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Entregue direto nas suas mãos… agora sim fico tranquilo!',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Deixei a pasta no balcão pra andar… que bom ter as mãos livres!',
        'Passeio não combina com pressa… se quiser conversar, eu ouço!',
        'Ver o carrinho da mina já me lembra qual entrega sai depois!',
        'Olha um barco vindo lá do mar… deve tá voltando de entrega!',
        'Uma ovelhinha berrou pra mim e eu esperei ela terminar antes!',
        'Entre todas as trilhas, essa é a mais usada pelas carroças!',
        'Dia limpinho assim, as cargas podem sair sem a lona pesada!',
        'Andou trabalhando bastante, né? Lembra de descansar um pouco!',
        'Saíram mais caixas do armazém… nossa tarde vai ser corrida!',
        'Perto do viveiro é tão calmo… ótimo pra organizar o que dizer!',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Começou a chover, mas conferi a lona duas vezes antes de sair!',
        'Opa, a gola da sua capa soltou… fica quietinho que eu abotoo!',
        'Na chuva a entrega atrasa um pouco… já aviso os clientes antes.',
        'Sem pressa, o chão fica liso na chuva… vou devagar com você!',
        'As carroças espirram água das poças, vem mais pro cantinho!',
        'A chuva tá forte demais… se eu perder algo, pode repetir, tá?',
        'Chuva mansa e firme desse jeito… deve ir até o fim da tarde!',
        'Com chuva chegam menos pedidos, bom pra repor os lacres de cera.',
        'Molhou o sapato? Tem um pano sequinho atrás do balcão pra você!',
        'O pátio fica tão quietinho na chuva… adoro te ouvir assim!',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Queria te dizer por inteiro: ando querendo muito {item}!',
        'Sem pressa, tá? Quando der, traz {item} pra mim?',
        'Sabe, já faz um tempão que tô torcendo pra achar {item}!',
        '… {item}. Não ri não, só falei alto sem querer, viu?',
        'Se eu encontrar {item} hoje, meu dia já tá ganho demais!',
      ],
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Olha sua retribuição! É por minha conta, pode levar firme!',
        'Ei, guardei seu presente aqui! Vem pegar sem cerimônia!',
        'Tá no alto da estante, fora de venda… reservado só pra você!',
        'Chega aí pegar seu presente! Essa conta eu assumo, haha!',
        'Trouxe sua retribuição lá do norte, vem logo dar uma olhada!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou! O que vai levar hoje? Papo reto: aqui o preço é justo!',
        'Curtiu esse? Te faço no preço de custo, mas segredo nosso!',
        'Quiseram me passar cobre por prata… haha, acharam o quê?!',
        'Três dias direto na estrada… até a sola do sapato gastou!',
        'Opa, olha esse brilho no olho! Gostou de algo, né? Fala logo!',
        'Choveu demais no norte esse ano… muita coisa encareceu, viu?',
        'Quer pechinchar? Bora! Manda sua oferta honesta que eu ouço!',
        'Ei, não corre não! Senta e bate papo enquanto descanso o pé!',
        'Passa a mão nesse tecido! Qualidade real, sem enganação!',
        'Abri cedinho hoje e já fechei três vendas redondinhas!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Opa, é pra mim?! Haha, então não precisa de troco, né?',
        'Valeu demais! Adoro gente assim, direta e de coração aberto!',
        'Nossa, coisa finíssima! Essa não vai pra estante nunca!',
        'Uau, tá até mais bonito que os da minha banca… valeu mesmo!',
        'Beleza, aceito feliz! Na próxima te dou um descontão, viu?',
        'Obrigada! Tava precisando justo disso, como acertou assim?!',
        'Haha, presente grátis do nada? Vou até conferir se é real!',
        'Fechou, guardo com carinho… e não vendo por nada, viu?',
        'Valeu, valeu! Só por isso essa viagem longa já compensou!',
        'Que olho afiado o seu! Qualquer dia vem garimpar comigo!',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa!! É ele, é ele mesmo!! Onde foi que você garimpou?!',
        'Rodei três vilas atrás disso e nada… e você conseguiu achar!',
        'Eita, você garimpa ainda melhor que eu, que vivo na estrada!',
        'Peraí, deixa eu ver de perto… é legítimo mesmo! Sem dúvida!',
        'Essa joia eu não vendo por dinheiro nenhum nesse mundo!',
        'Hahaha, que maravilha! Hoje eu fecho a banca mais cedo!',
        'Puxa vida, tanto tempo na estrada e você me deixou sem fala!',
        'Soltei isso tão à toa que até eu esqueci… e você lembrou!',
        'Show! A partir de hoje você é amigo de fé da Celine, viu?',
        'Obrigada demais! Vou embrulhar bem pra aguentar a estrada!',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Guardei sua retribuição aqui comigo, chega logo pra pegar!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segura firme! É presente de graça mesmo, relaxa, haha!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'A banca deu uma acalmada, vim dar uma volta e sondar os preços!',
        'Tudo que sai daqui do pátio vende num preço ótimo lá na cidade!',
        'A lã desse ano tá linda demais! Bati o olho passando e já vi!',
        'Atracou barco lá no cais… vou correr ver que novidade trouxeram!',
        'O que sai dessa mina vale o dobro lá no norte, palavra minha!',
        'Ei, para de só andar atrás de mim! Fala logo o que quer levar!',
        'Já rodei estrada demais, mas em qualidade esse pátio dá show!',
        'Um espertinho tentou derrubar meu preço agora… haha, nem sonha!',
        'Na volta vou passar pelo leste, dizem que lá falta produto bom!',
        'Sol bonito assim é ótimo pra arejar as peças e realçar a cor!',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Choveu, mas puxei a lona bem firme! Nenhuma peça molhou, não!',
        'Na chuva o movimento cai… ótimo pra eu descansar as pernas!',
        'Troquei essa capa lá no sul… não passa uma gota, baita peça!',
        'Estrada de lama não rende nada… vou adiar minha próxima viagem!',
        'Cadê sua capa? Te vendo uma no precinho… haha, brincadeira!',
        'Choveu assim, uns produtos já já sobem de preço… tô ligada!',
        'Desvia das poças aí, viu? Com sapato molhado ninguém anda longe!',
        'Quem compra debaixo de chuva merece o preço mais camarada!',
        'Nessa vida de estrada, já andei muito mais na chuva que no sol!',
        'Assim que parar, abro o lote especial e você escolhe primeiro!',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Chega mais pra ver! Coisa boa acaba voando, não perde a vez!',
          'Não fica só olhando não! Pega na mão pra sentir a qualidade!',
          'Ei, você aí mesmo! Isso, tô chamando você! Vem dar uma olhada!',
          'Tudo com preço claro na etiqueta! Justo pra todo mundo, bora!',
          'Chamar freguês é arte, viu? Tem que ter gogó forte e olho vivo!',
          'Tá vendo? Já olhou três vezes pra cá… já já vem fechar negócio!',
          'Ajuda a chamar o povo aí! Te dou dez por cento na venda, haha!',
          'Novidade quentinha direto do norte! Só restam essas peças aqui!',
          'O braço cansa, mas sigo acenando! Banca animada chama freguês!',
          'Quem tá passando, chega aí! Olhar não paga nada, pode vir!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Papo reto e sem rodeio: hoje eu tô querendo {item}!',
        'Rodei três vilas atrás de {item}… aqui você tem, né?',
        'Bati o olho em {item} e já fiquei doida pra levar!',
        'Sem enrolação: tem {item} aí? Tô querendo demais!',
        'Antes de pegar estrada, queria tanto levar {item}!',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Já pesei sua retribuição… tá caprichada no peso, vem pegar!',
        'Separei seu presente… é de graça e nem precisa pechinchar!',
        'Tá lá no caixote, com a minha balança vigiando por cima!',
        'Vem logo buscar seu presente, antes que eu me apegue demais!',
        'Sua retribuição já tá pronta… passa pegar quando der, tá?',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa, chegou! Lustrei minha balança agora… tá brilhando, né?',
        'O tempo tá uma beleza hoje… já os negócios, haha, vão indo!',
        'Por acaso já se pesou numa balança dessas? … Brincadeira, viu?',
        'Peguei um toró na estrada e abriguei a balança junto comigo!',
        'Gostou dessa peça? Sem pressa, olha direitinho antes de levar.',
        'Senta e descansa um pouco! Tem chá aqui… só esfriou um tico.',
        'Tentaram negociar com peso falso ontem… convidei a se retirar!',
        'Essa balança roda comigo há dez anos… é mais precisa que eu!',
        'Quer saber de alguma coisa? Pode perguntar que falo a real!',
        'Opa, você de novo! Fala a verdade: saudade de mim ou da banca?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim?! Deixa eu pôr na balança antes… brincadeira, valeu!',
        'Olha, que peça rara e boa mesmo… muito obrigado, viu?',
        'Opa, presente de graça? Até minha balança arregalou o olho!',
        'Obrigado! Vai pro fundo do meu caixote… essa não tá à venda!',
        'Que escolha certeira! Você nasceu pra comerciante, sabia?',
        'Aceito com gosto! Da próxima já deixo o chá bem quentinho!',
        'Muito obrigado… falando sério, sem nenhuma piada dessa vez.',
        'Querendo me deixar em dívida? Pois anoto esse favor com gosto!',
        'Olha que peso gostoso na mão… na medida exata, valeu mesmo!',
        'Obrigado! Vou guardar com zelo e levar comigo nas viagens.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Opa… que raridade linda! Onde foi que você achou isso, hein?',
        'Rodei anos atrás disso e nada… você trouxe num estalar!',
        'Eu que sempre tenho conversa pronta… hoje fiquei até mudo!',
        'Ia até pesar na balança… mas dá dó só de encostar no prato!',
        'Obrigado mesmo… me dá um segundo pra respirar e cair a ficha!',
        'Eu ia tentar a sorte lá no sul na próxima… que surpresa boa!',
        'Só soltei isso num papo à toa e você guardou direitinho?!',
        'Maravilha!! Fechando a banca hoje, o brinde é por minha conta!',
        'Vou pendurar do lado da balança pra ver onde quer que eu vá!',
        'Tá bom, tá bom, dessa vez você venceu de lavada! Me rendo!',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá no caixote aqui, passa buscar quando der!',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segura firme aí! Pode ter certeza que o peso tá caprichado!',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Deixei a balança tomando conta da banca pra esticar as pernas!',
        'Olha que ovelha forte… relaxa, animal vivo eu não compro não!',
        'Quanto pesa uma carga da mina? Só batendo o olho eu quase acerto!',
        'Essa brisa do mar traz muito sal… vou ter que lustrar a balança!',
        'Dar uma volta aqui descansa mais que um dia inteiro de viagem!',
        'Opa, você tá aí! Ia te contar uma coisa… eita, deu branco agora!',
        'A colheita daqui sai tão parelha que vende sem precisar escolher!',
        'Chegou lote novo no armazém, né? Só pelo passo eu já saquei!',
        'Esse solzinho aquece a mim e à balança… até a voz fica mansa!',
        'Vai devagar que minhas costas… haha, brincadeira, tô inteirão!',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Enrolei a balança em três panos… tá mais protegida do que eu!',
        'Essa capa velha tem dois remendos, mas segura chuva firme!',
        'Chuva espanta a estrada… bom pra tirar um dia calmo de folga!',
        'Olha essa chuva certinha… igual na balança, na medida exata!',
        'O chão tá liso, calma! Eu levanto se cair, mas e minha balança?!',
        'Chuva combina com chá e boa prosa… ninguém tem pressa hoje!',
        'O céu na poça fica lindo demais… pena que não dá pra vender!',
        'Com chuva o preço das coisas mexe… já tô pesando tudo de cabeça!',
        'Se molhou todo? Vem pra debaixo da minha lona, cabe tranquilo!',
        'Quando parar, ainda espero a lama secar bem antes de viajar!',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Chega aí pra ver as peças! Sem pressa, olha tudo com calma!',
          'Fica tranquilo que minha balança é exata! Pode pesar você mesmo!',
          'Não precisa de vergonha não! Chega perto, olhar não custa nada!',
          'Vai com calma… opa, certeza que não quer dar mais uma olhadinha?',
          'Chamar freguês é igual polir balança: tudo vai na paciência!',
          'Acabei de abrir caixa nova! Só essas raridades… acabou, já era!',
          'Você aí tem uma cara conhecida… haha, brincadeira, vem sentar!',
          'Acenei um tempão e só chegou gente amiga… bom demais assim!',
          'Preço honesto e peso certo! Falo essa verdade há dez anos, viu?',
          'Sol bonito e movimento bom… hoje minha mão nem para de acenar!',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Papo à toa, mas falando sério: hoje eu queria {item}!',
        'Sobrou um cantinho do lado da balança… certinho pra {item}!',
        'Faz anos que procuro {item}, e hoje bateu saudade de novo!',
        'Sem pechincha dessa vez: só tô querendo mesmo {item}!',
        'Adivinha o que quero levar dessa vez? {item}, juro!',
      ],
    },
  },
};
