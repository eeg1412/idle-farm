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
        'Ei, espera. Sua retribuição é a primeira da lista de hoje.',
        'Seu presente ficou embaixo das fichas. Vem pegar.',
        'Hoje é sua vez de ganhar um presente. Vem cá.',
        'Quando acabar o que está fazendo, passa aqui.',
        'Já embrulhei seu presente. Só falta você pegar.',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou! Arrumei a fila de hoje. Dá pra encaixar mais uma.',
        'Calma, você mal entrou e já parece ter três coisas pra dizer.',
        'Beba uma água. Agora me conta, qual é a mais urgente?',
        'Duas tarefas bateram de manhã. Custei a acertar os horários.',
        'Ontem você fez a última primeiro de novo, né? É só um palpite.',
        'Não mexa nessa pilha. Se bagunçar, perco a manhã arrumando.',
        'O vento levou duas folhas hoje. Corri até o meio do pátio.',
        'Mudou de ideia? É só avisar que eu reorganizo.',
        'Olha minha letra. Quando escrevo rápido, nem eu entendo.',
        'Já acabou? Se ainda falta, senta um pouquinho mesmo assim.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Achei que alguém tinha trazido uma tarefa.',
        'Espera, deixa eu largar a caneta… Pronto, pode me dar.',
        'Nem organizou suas próprias coisas e já pensou em mim.',
        'Vou guardar pra abrir com calma à noite. Não ri de mim.',
        'Obrigada! Esta vai pro topo da lista de hoje.',
        'Hmm… O que eu ia dizer mesmo? Deixa. Obrigada.',
        'Finalmente tem algo na mesa que não é trabalho!',
        'Você escolheu? Que bonito! Põe aqui sem cobrir as fichas.',
        'Você chegou primeiro! Eu queria te dar algo um dia desses.',
        'Aceito. E não fica aí de pé, senta.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É… aquilo que eu falei da outra vez? Você foi mesmo atrás?',
        'Espera, não diz nada ainda. Deixa eu ver.',
        'Anotei no fim da lista, pra comprar quando sobrasse tempo…',
        'Ah, bagunçou todos os meus planos de hoje. Culpa sua!',
        'Como você sabia? Eu só falei disso uma vez!',
        'Pronto, chega de organizar. Hoje só quero admirar isso.',
        'Minha mão está até tremendo… Não fica me olhando.',
        'Tentei encaixar isso na lista por tanto tempo. E você resolveu!',
        'Preciso achar um lugar bom… Aqui? Não, aqui.',
        'Agora o que eu te devo vai ter que subir na lista.',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está comigo. Vem buscar quando terminar.',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou? Então posso riscar isso da lista!',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Saí pra tomar ar. A fila até me embaralhou a vista.',
        'Olha só, até as ovelhas fazem fila pra beber água!',
        'Já contei. Hoje passou mais gente no pátio que ontem.',
        'Aquele banco do viveiro é ótimo. Vou lá quando acabar.',
        'O carrinho da mina é mais pontual que certas pessoas!',
        'Ei, não pisa nessa grama! O pessoal da lavoura avisou.',
        'Segredo nosso, tá? Trouxe duas fichas no bolso.',
        'Um pouco de sol e já resolvo a fila da tarde.',
        'Adivinha qual tarefa pus no topo? Não conto!',
        'Uma volta no pátio e já sei quem tá ocupado.',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Três camadas nas fichas do bolso. Tomara que não molhem!',
        'Na chuva o pátio esvazia. Até organizo melhor a fila.',
        'Ai, pisei na poça! Para de rir e me dá a mão!',
        'Com esse aguaceiro, o trabalho lá fora fica pra depois.',
        'Plá, plá, plá! Parece gente me cobrando uma tarefa.',
        'Cadê sua capa? Vai pro beiral. Eu te espero!',
        'Nem na chuva paro. O que será que vai na frente amanhã?',
        'O capuz pinga tanto que escrevo com a cabeça torta.',
        'A água do viveiro subiu! Vai dar trabalho pro pessoal.',
        'Me procura quando passar. A gente divide o que ficou.',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hoje quero {item}. Já pus no topo da lista!',
        'Adivinha o que tá no fim da lista? {item}!',
        'Com {item}, a lista da tarde flui melhor.',
        'Ah, {item}… É só um comentário, viu?',
        'Pedido da lista? Não. Eu é que quero {item}.',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Seu presente está na terceira gaveta. Vou registrar a retirada.',
        'Um assunto pessoal. Você já pode pegar seu presente.',
        'Aqui está o presente. Confirme se é você o destinatário.',
        'Incluí seu presente na lista de hoje. Passe aqui para retirar.',
        'Seu último presente ficou pendente. Venha pegar a retribuição.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Olá. Veio entregar uma tarefa ou só… está de passagem?',
        'Um instante, só falta esta linha… Pronto, pode falar.',
        'Quando diz “amanhã”, é de manhã ou ao longo do dia?',
        'A tinta borrou nesta página. Vou ter de copiá-la de novo.',
        'Conferi ontem três vezes. Era um erro de escrita. Meu.',
        'Quando diz “aquilo”, aponte o que quer dizer.',
        'Sente-se. Fora dos registros, sou menos sério.',
        'A tinta desta caneta está acabando. Tem uma com você?',
        'Cheguei quinze minutos mais cedo e ainda falta conferir as contas.',
        'Já atualizei o item que você alterou da última vez.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'É… para mim? Um instante, vou fechar o livro.',
        'Obrigado. Registro a data?… Não precisa. É o hábito.',
        'Recebido. Quer dizer… obrigado.',
        'Você embrulhou com capricho. Gosto disso.',
        'Este não entra no livro oficial. Vou guardá-lo comigo.',
        'Raramente recebo presentes. Nem sei se peguei direito.',
        'Obrigado. Vou lembrar a data que ficou nesta página.',
        'Achei que você vinha alterar uma tarefa. Que bom que não.',
        'Pode pôr aqui… Melhor, eu seguro.',
        'Obrigado por vir de propósito. Fico te devendo essa.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É exatamente o que eu disse. Até o modelo e a cor.',
        'Você… lembrou até dos detalhes que comentei?',
        'Um instante. Preciso conferir… É mesmo.',
        'Anotei no verso do caderno, mas acabei riscando.',
        'Normalmente eu termino minhas frases… Obrigado. Obrigado.',
        'Você lembrou melhor do que eu. Fico até sem jeito.',
        'Eu ia comprar no mês que vem. O plano está cancelado.',
        '… Onde pus a caneta? Deixa pra lá.',
        'Faltam as palavras certas. Considere que agradeci muitas vezes.',
        'Vou dobrar o canto desta página.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está pronto. Passe para retirar.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Entrega concluída… Obrigado por aceitar.',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Estou anotando o tempo no pátio. Sol, brisa, tudo normal.',
        'Fechei o livro-caixa. Tento não pensar nele no passeio.',
        'O carrinho da mina leva quase o mesmo tempo a cada volta.',
        'Veja como os sulcos estão retos. É de se admirar.',
        'Uma ovelha me acompanhou. Não registrei a visita.',
        'A esta hora, posso repassar mentalmente os itens de hoje.',
        'Também veio caminhar? Certo. Vamos na mesma direção?',
        'As caixas do armazém estão tão alinhadas que olhei de novo.',
        'Procuro uma pedra plana para apoiar o papel.',
        'Lembrei de uma tarefa sem registro. Ufa, foi só um susto.',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Abotoei a capa de chuva até o último botão.',
        'Livro-caixa por dentro da capa, junto ao peito. Fica seco.',
        'A tinta borra na chuva. Hoje só escrevo a lápis.',
        'Há poças. Pise onde eu pisei, por favor. O chão é firme.',
        'Começou a chover às oito. Está anotado.',
        'As tarefas externas ficam para depois. Vou mudar as datas.',
        'A chuva está forte. Pode repetir, por gentileza?',
        'Guarda-chuva? Prefiro a capa. Fico com as mãos livres.',
        'O reflexo na poça sai torto. Mesmo assim, fico olhando.',
        'Quero dar a volta antes de a chuva passar. É hábito.',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Um assunto pessoal. Gostaria de {item}.',
        'No verso do caderno anotei {item}. Eu quero.',
        'Vou anotar: {item}. Pra hoje. Uso pessoal.',
        'Se puder, gostaria de {item}. Sem pressão.',
        'Para ser preciso, quero {item}. Só isso.',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Um momento. Preparei um presente e quero entregar em mãos.',
        'Seu presente está no armário dos álbuns. Aguarde, vou buscar.',
        'Hoje me cabe retribuir. Passe aqui, por favor.',
        'Seu presente ficou na minha mesa. Agora é minha vez.',
        'Venha me visitar quando puder e leve seu presente.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Entre. O sol está forte, venha para a sombra.',
        'As chaves se enroscaram de novo… Um instante, vou separar.',
        'O ajudante novo é ágil. Só não é de muita conversa.',
        'Quem abriu o álbum nesta página? Poupou minha busca.',
        'Já comeu? Ainda temos sopa na cozinha.',
        'Um ajudante está com dor nas costas. Mandei-o descansar.',
        'Sente-se, fique à vontade. O chá acabou de sair.',
        'A porta do lado leste emperrou. Vou chamar alguém para consertar.',
        'Está com uma ótima aparência hoje. Alguma boa notícia?',
        'Prefere sol ou chuva? Eu prefiro chuva.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'É para mim?… Obrigada. Deixe que eu mesma pegue.',
        'Quanta gentileza. Gostei muito.',
        'Sempre preparo coisas para os outros. Nem sei como receber.',
        'Você embrulhou com tanto capricho que dá pena abrir.',
        'Obrigada. Vou deixá-lo na mesa, sempre à vista.',
        'Veja só, deixei cair até as chaves.',
        'Vou contar ao pessoal sobre este presente.',
        'Que bonito. Você tem mais bom gosto do que eu.',
        'Obrigada por lembrar de mim. Tome um chá antes de sair no calor.',
        'Eu aceito. Da próxima vez, sua visita já basta.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É… o que mencionei aquele dia? Achei que ninguém tinha ouvido.',
        'Com licença. Fiquei sem palavras.',
        'Procurei em várias lojas. Onde você encontrou?',
        'Um instante. Quero me sentar e olhar com calma.',
        'Como vou te agradecer?… Não ria de mim.',
        'É igual ao que imaginei. Até melhor.',
        'Eu pensava em procurar quando sobrasse tempo, algum dia.',
        'Vou guardá-lo naquele armário trancado.',
        'Você até lembrou do meu desejo. Fico sem jeito.',
        'Hoje é mesmo… um dia feliz. Obrigada.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Preparei seu presente. Venha buscar.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Agora é seu. Segure bem pelo caminho.',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim ver o pessoal. Hoje estão todos bem-dispostos.',
        'As flores abriram. Depois corto uns ramos para a mesa.',
        'As chaves tilintam a cada passo. Todos sabem que cheguei.',
        'O sol está forte na lavoura. Mandei chá gelado pra lá.',
        'Há uma brisa no viveiro. Se cansar, sente-se por lá.',
        'No álbum, este pátio ainda está como quando você chegou.',
        'Que sossego nos sons da fazenda hoje. Até me acalma.',
        'Vá com calma. O pátio é pequeno, mas vale olhar bem.',
        'A porta do armazém precisa de óleo. Está anotado.',
        'Que tempo bom. Que tal jantar no pátio?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Tá chovendo. Você sabe que é meu tempo favorito.',
        'A capa é velha. Entra água pelo punho, mas tudo bem.',
        'O pessoal se abrigou. O pátio ficou tão quieto.',
        'Ouça a chuva no telhado do armazém. Parece música.',
        'Está liso. Apoie-se em mim… Ou melhor, eu seguro você.',
        'Com a chuva, a lavoura ganha meio dia de descanso.',
        'Tem caldo de gengibre na cozinha pra quem tomou chuva.',
        'A fazenda na chuva fica escura, como tinta fresca no álbum.',
        'Os baldes do beiral encheram. Ficam para amanhã.',
        'Venha para cá. Debaixo do beiral você fica a salvo.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Junto as folhas. Mais tarde viram adubo na lavoura.',
          'Com o pátio limpo, o pessoal passa mais à vontade.',
          'Veja. Já varri aqui. Ali ainda falta. Dá pra notar?',
          'A vassoura é nova. Faz um chiado gostoso e varre bem.',
          'Pode se afastar um pouco? A poeira vai sujar seu sapato.',
          'Varro todo dia. Assim se vê que alguém cuida do pátio.',
          'Esta laje me lembra do meu primeiro ano na fazenda.',
          'O pessoal se oferece, mas eu gosto de varrer pessoalmente.',
          'A entrada limpa recebe bem as visitas.',
          'Acabo este trecho e convido você para um chá.',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Até fico sem jeito… Hoje queria {item}.',
        'Se tiver tempo, pode buscar {item} pra mim?',
        'Na mesa há espaço de sobra pra {item}.',
        'Sempre cuido dos outros. Hoje queria {item}.',
        'Com essa chuva, bem que eu queria {item}.',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, passei três dias escolhendo. Olhe bem antes de ir embora.',
        'Esquece o mapa um instante. Olha o presente que trouxe pra você.',
        'Venha! Seu presente está aqui. Adivinha o que escolhi?',
        'De tanto ganhar coisa sua, fiquei sem jeito. Toma, é pra você.',
        'Seu presente está pronto! Quero estar junto quando abrir.',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa, chegou! Me ajuda a entender por onde passa este caminho.',
        'Adivinha quanto mede a encosta norte. Não vai acertar!',
        'O que pretende fazer com aquele terreno? Posso dar ideias.',
        'Conversei um tempão com o pessoal da fazenda vizinha. Aprendi muito.',
        'O vento enrolou o mapa de novo. Segura uma ponta pra mim?',
        'No que anda mexendo? Faz dias que você não aparece.',
        'Tive uma ideia. Pode balançar a cabeça depois que eu contar.',
        'Minhas pernas já afinaram e nem terminei de medir a encosta oeste.',
        'Gostei dessa roupa. Onde comprou?',
        'Não fique só assentindo. O que você achou de verdade?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Opa, pra mim? Vou abrir na sua frente!',
        'Você não diz nada, mas lembra de mim, hein?',
        'Valeu! Vou contar pra todo mundo hoje.',
        'Boa escolha. Melhor do que o daquela loja.',
        'Eu ia te puxar pra ver o mapa, mas você chegou primeiro!',
        'Bom gosto. Eu bem que disse que a gente se dava bem.',
        'Pra mim? Então aceito sem cerimônia.',
        'Boa! Justo o que eu estava precisando.',
        'Obrigado. Da próxima vez, eu pago a bebida.',
        'Espera, preciso de espaço. Tem mapa espalhado por toda parte.',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa! Como sabia? Só te contei uma vez!',
        'É esse! Faz tempo que quero um. Você é demais!',
        'Espera, espera, deixa eu ver… É ele mesmo!',
        'Puxa, ensaiei um discurso à toa.',
        'Agora eu te devo um favor dos grandes, pode cobrar.',
        'Eu ia procurar no mês que vem. Você foi mais rápido.',
        'Você ouviu mesmo? Achei que tinha entrado por um ouvido e saído pelo outro.',
        'Não se mexe. Quero lembrar deste momento… Pronto, valeu!',
        'Vou me gabar pra todo mundo hoje. Nem tente impedir.',
        'Você ganhou. Qual terreno quer que eu te ajude a ver?',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Escolhi seu presente. Venha admirar meu bom gosto.',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'E aí, escolhi bem, né?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Opa, também saiu pra andar? Tive uma ideia agora mesmo!',
        'Lavoura, curral, viveiros… Tudo certinho. Eu que desenhei!',
        'O que acha de um toldo naquele espaço na boca da mina?',
        'Puxei papo com uma ovelha. Nem bola ela me deu.',
        'Medi de novo. Deu três passos de diferença. Estranho.',
        'Viu aquela nuvem no mar? Parece um mapa!',
        'Ei, não anda tão rápido! Ainda nem terminei de falar.',
        'Quero alargar um pouco a trilha atrás do armazém.',
        'Tá de bom humor hoje, hein? Anda até mais leve.',
        'Vem cá, me ajuda. Esse desenho ficou torto?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chovendo ou não, preciso ver se as valetas dão conta!',
        'Essa capa é um número maior. Parece que vai inflar!',
        'Opa, uma poça!… Tudo bem, salvei o mapa.',
        'Não dá pra medir nem abrir o mapa na chuva. Que agonia!',
        'Olha a água naquela trilha. Vou ter que elevar o piso.',
        'Com essa chuva você me escuta? Escuta? Ótimo!',
        'É um bom dia pra sentar e conversar sobre meus planos.',
        'A água do viveiro quase chegou à borda. Vou anotar.',
        'Meu capuz não para no lugar. Pode segurar pra mim?',
        'Depois da chuva, o pátio fica igual a um desenho novo.',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Até varrer tem truque. A favor do vento dá bem menos trabalho.',
          'Vou varrendo e olhando. Esta laje levantou. Vou consertar.',
          'Ha! Tive outra ideia enquanto varria. Quer ouvir?',
          'Não pisa! Acabei de varrer!… Bom, agora já pisou.',
          'De que árvore vieram essas folhas? Vou descobrir.',
          'Sem folhas, dá pra ver as linhas e tirar as medidas.',
          'Pega uma vassoura! Vamos ver quem varre mais rápido.',
          'Varrer o pátio cansa mais que desenhar um mapa.',
          'Olha o canto do muro. Dá pra ver de onde vem o vento.',
          'Deixa eu acabar aqui e te mostro meu mapa novo.',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Sabe o que não me sai da cabeça? {item}!',
        'Adivinha o que eu quero? Duvido: {item}!',
        'Me arranja {item} e eu meço o seu terreno!',
        'Depois de medir, cai bem ter {item}!',
        'Nada de só fazer que sim! Quero {item}.',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Espera, espera! Ainda não te dei seu presente!',
        'Vem logo! Escondi seu presente atrás da pilha de feno!',
        'O cordeirinho está de guarda. Vem pegar seu presente!',
        'Agora é minha vez! Nem precisa dizer nada. Aceita!',
        'Prontinho! Não consigo pegar com uma mão. Vem me ajudar!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Você veio! Olha! O cordeirinho se levantou sozinho hoje!',
        'Psiu… Este acabou de dormir. Vamos falar baixinho.',
        'Levantei às quatro. Os bichinhos estavam gritando de fome!',
        'Tem palha na sua roupa! Ha, veio direto da Lavoura, né?',
        'Faz carinho nele! De leve, isso, do dorso pra baixo.',
        'Chegaram mais dois hoje. Quer ajudar a escolher os nomes?',
        'Ai, meu avental! Acabei de trocar e já roeram a ponta.',
        'Prefere cordeirinhos ou bezerrinhos? Não vale dizer os dois!',
        'Ouviu o barulhinho? Ele te deu oi!',
        'Um pintinho fugiu ontem. Cansei de correr atrás dele!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim?! Nossa, posso abrir agora? Agora mesmo?',
        'Obrigada! Olha, cordeirinho, ganhei um presente!',
        'Hihi, tô tão feliz! Dá pra ver, né?',
        'Vou largar o cordeirinho… Ele não quer descer. Põe no meu colo!',
        'Nossa, que lindo! Onde comprou?',
        'Hoje eu estava toda murcha, mas agora passou!',
        'Obrigada, obrigada! Quando o cordeiro crescer, você vê primeiro!',
        'Puxa, eu nem preparei nada pra você…',
        'Vai pra cabeceira! Opa, melhor do lado do aprisco!',
        'Recebi! Que dia maravilhoso!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aaaah! É isso! É isso mesmo, né?',
        'C-como achou? Faz tanto tempo que estou procurando!',
        'Vou chorar… Não posso, o cordeirinho está olhando.',
        'Eu só falei uma vez e você lembrou? Que coisa mais linda!',
        'Espera, preciso dar um pulo… Pronto! Obrigada!',
        'Olha, cordeirinho! Meu desejo virou realidade!',
        'Posso te abraçar? Se não, eu abraço o cordeirinho!',
        'Meu Deus, meu Deus! Hoje eu não vou conseguir dormir!',
        'Achei que ia ter de juntar dinheiro por tanto tempo…',
        'É o melhor presente que ganhei este ano, disparado!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está comigo! Vem logo buscar!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou? Você gostou? Gostou?',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tô passeando! O cordeirinho veio atrás e já deitou.',
        'Olha, olha! Aquela nuvem não parece uma ovelha gorda?',
        'Dei nome a todas as ovelhas! Quer ouvir? Vai demorar!',
        'Até os peixes estão me olhando! Será que têm fome?',
        'A grama da lavoura tá tão bonita! As ovelhas iam amar.',
        'O cordeirinho lambeu minha mão! Deu tanta cócega!',
        'Sentiu? Cheiro de grama! Que dia lindo pras ovelhas!',
        'Tô catando trevo de quatro folhas pro cordeirinho!',
        'Que barulho esse carrinho! As ovelhas sempre se assustam.',
        'Depois vou ao curral. Vem ver as ovelhinhas comigo!',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva! As ovelhinhas se juntaram no abrigo. Que fofas!',
        'Minha capa é amarela. As ovelhas acham que é uma flor!',
        'Ui, pisei na poça! Hehe, agora vou pisar em outra!',
        'Elas têm medo de trovão. Vou voltar logo pra fazer companhia.',
        'As gotas fazem toc-toc no capuz! Que som gostoso!',
        'Sem capa? Vem! Divido meu capuz com você!',
        'Lã molhada pesa! Hoje as ovelhinhas ficam no abrigo.',
        'Chuva e grama têm cheiros diferentes. Sentiu?',
        'Será que as ovelhas também querem pular nas poças?',
        'Se sair arco-íris, vou levar as ovelhinhas pra ver!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Hora da boia! Em fila, sem brigar!… Ninguém me ouve.',
          'Devagar, devagar! Ninguém vai tomar de você!',
          'Olha a cara dela, cheia de ração! Hahaha!',
          'A menor não chegou. Vou jogar mais um punhado só pra ela.',
          'Espalha bem! Senão as gordinhas comem tudo!',
          'Quer jogar um pouco? Abre a mão, assim!',
          'Eu ouvia esse crec-crec delas mastigando o dia todo!',
          'Mééé! É assim que elas dizem obrigada!',
          'Comam bem pra ficar bem fortes, né? Né?',
          'Ei, não lambe! Não tem mais ração na minha mão!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quero tanto {item}! Pensei a manhã toda!',
        'O cordeirinho quer {item}! Tá, sou eu.',
        'Com {item}, dou três voltas de alegria!',
        'Escuta, escuta! Quero {item} hoje!',
        'Hehe, segredo: tô esperando {item}, viu?',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Seu presente está pendurado no galpão. Pegue quando passar.',
        'Deixei um presente pra você. Sem pressa, passe qualquer dia.',
        'Ei, ainda não pegou seu presente, né? Está comigo.',
        'Ainda uso o que você me deu. Agora é minha vez. Vem pegar.',
        'O presente está pronto. Me dá um grito quando chegar.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa, chegou. Senta onde quiser. O feno é macio.',
        'O Amarelão comeu dois cochos hoje. Ha, que apetite!',
        'Segura a porta pra mim? A dobradiça afrouxou de novo.',
        'Que calor. Os bichos estão todos deitados. Dá até vontade.',
        'Já comeu? Tenho batata assada. Quer uma?',
        'Fiz essas rédeas eu mesmo. Macias, né? Pode tocar.',
        'Acabei de escovar esse aí. Tá até resmungando de tão feliz.',
        'Sem pressa. Conta com calma, estou ouvindo.',
        'Choveu à noite. Fui ver o galpão três vezes. Nem vazou.',
        'Olha aquele ali. Só quer ficar na beirada. É teimoso.',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ha, trouxe algo pra mim? Que gentileza.',
        'Deixa eu limpar as mãos. Estão cheirando a ração.',
        'Coisa boa! Valeu, valeu.',
        'Nem sei o que dizer quando ganho presente. Só sei que fiquei feliz.',
        'Olha, até a vaca veio espiar. Ha!',
        'Vou pendurar no galpão pra ver todo dia.',
        'Puxa, eu só cuido dos bichos. Não precisava disso tudo.',
        'Aceito. Na próxima visita, vai ter batata assada à vontade.',
        'Isso é bem útil. Gostei.',
        'Valeu! Senta um pouco antes de ir.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ha, ha, ha! Isso é bom demais!',
        'Puxa, como sabia que eu queria isso?',
        'Falei por falar e você levou a sério mesmo.',
        'Olha só, nem consigo parar de sorrir.',
        'Eu ia dar uma olhada na feira depois da colheita de outono.',
        'Hoje os bichos vão ganhar ração extra pra celebrar comigo.',
        'Valeu a pena fazer amizade com você.',
        'Vou mostrar pro Amarelão. Ele vai ficar feliz também.',
        'Eu sou ruim com palavras, mas… que maravilha!',
        'Eu guardava essa vontade comigo. Você realizou. Obrigado.',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está comigo. Pegue quando passar.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou? Vai com calma pelo caminho.',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim pegar um sol. Até os ossos agradecem.',
        'Dar a volta aqui é lento que nem levar o gado pra passear. Ha.',
        'Come e deita. Aquela ovelha sabe viver melhor que eu.',
        'É fresquinho no viveiro. Sento lá pra trançar rédeas.',
        'Sem pressa. Hoje o trabalho tá indo bem.',
        'Achei uma boa pedra pra aparar os cascos do Amarelão.',
        'O capim da lavoura tá alto. Rende dias de comida.',
        'Sente só. Cheirinho de feno no vento. Que sossego.',
        'O carrinho faz barulho, mas o gado já se acostumou.',
        'Cansou? O feno é macio. Vamos descansar lá.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Olha a chuva. O gado tá no abrigo. Só vim dar uma olhada.',
        'A capa aperta, mas serviu ano passado. Ainda dá.',
        'Chuvinha boa. A terra bebe e o capim cresce.',
        'Remendei o telhado outro dia. Desta vez não pinga.',
        'Você também saiu na chuva? Ha, à toa como eu.',
        'Vai devagar, tá liso. Tomar um tombo não é bom.',
        'Esse barulho dá sono. Vou tirar um cochilo depois.',
        'Na chuva o gado come menos. Até poupo esforço.',
        'Já já asso uma batata no abrigo pra esquentar sua mão.',
        'Olha as ondas na poça. Dá uma paz, né?',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Venham comer. Devagar, tem de sobra.',
          'Vou jogar mais longe pro teimoso ali do lado.',
          'Escuta esse crec-crec. Que vontade de comer.',
          'Misturei um pouco de sal. Elas gostam assim.',
          'A que já comeu voltou pra frente. Que gulosa.',
          'Quer jogar um punhado? Sem pressa, é só soltar.',
          'De ver elas comendo, bateu fome em mim também. Ha.',
          'Sem empurrar. Tem pra todas.',
          'Depois da comida, elas vão pegar um solzinho à tarde.',
          'Sinta o vento e jogue a ração na direção dele.',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Andei pensando… Hoje seria bom ter {item}.',
        'Sem pressa. Se der, me traz {item}.',
        '{item}… Ê, só de pensar eu já sorrio.',
        'O rebanho come bem. Eu queria {item}. Ha!',
        'Meu desejo? {item}. Pronto, até aliviou.',
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Preparei um presente pra você. Está no galpão perto da Lavoura.',
        'Seu presente está pronto. Quando vier, veja as mudas novas.',
        'Desta vez eu que dou um presente. Abra quando chegar, tá?',
        'Seu presente está comigo. Passe quando quiser.',
        'Levei um bom tempo para escolher. Venha ver.',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Você veio. Cuidado onde pisa. Esta fileira acabou de brotar.',
        'Veja esta folha. Ontem estava dobrada. Hoje abriu.',
        'Ainda tem orvalho da manhã. Vai molhar seus sapatos.',
        'A terceira fileira está mais baixa. Será que é o solo?',
        'Estas plantas estão amareladas… Pode falar, vou ver depois.',
        'Com esse sol, até as mudas se aprumaram.',
        'Agache um pouquinho. Daqui dá pra ver as raízes novas.',
        'Passaram uns insetos à noite. Tem dentadinhas nas folhas.',
        'Aqui brotaram quarenta e duas. Faltam três.',
        'O vento faz ondas no trigo. Deu pra escutar?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Para mim? Um instante, minhas mãos estão sujas de terra.',
        'Obrigada. Fazia tempo que eu… não ganhava um presente.',
        'Vou olhar com calma em casa. Aqui posso sujar.',
        'Que bonito. Tem a cor da flor que acabou de abrir.',
        'Obrigada. As mudas também cresceram bem. Duas alegrias hoje.',
        'Você ficou um tempão olhando antes de escolher?',
        'Vou pôr no peitoril pra ver todos os dias.',
        'Ah… o que posso dizer? Obrigada.',
        'Achei que hoje ia ser só mais um dia cuidando das mudas.',
        'Fico feliz que lembrou de vir me ver.',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '… É isso. Reconheci de cara.',
        'Só te falei disso uma vez, na beira da Lavoura.',
        'Espera, deixa eu olhar direito… É mesmo.',
        'Queria um fazia tanto tempo que nem ousava mais pensar nisso.',
        'Eu… não sei o que dizer. Meus olhos estão ardendo.',
        'Você lembrou. Lembrou mesmo.',
        'Vou olhar todo dia, como faço com as mudas.',
        'Obrigada. Foi meu melhor dia desta estação.',
        'Eu ia procurar depois da colheita.',
        'Só de segurar já sinto o coração acelerado.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está no galpão. Lembre de pegar.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aqui está. Olhe bem quando chegar em casa.',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Quando chego na lavoura, paro… Só pra olhar os brotos.',
        'Ouça… O trigo sussurra. As folhas fazem mais barulho.',
        'A terra perto do curral é um pouco mais escura.',
        'Uma joaninha pousou na minha manga. Deixei ficar.',
        'Nuvens finas. O sol está bom. Não queima as folhas.',
        'O musgo do viveiro cresceu. Fiquei ali olhando.',
        '… Se for mais devagar, eu consigo acompanhar.',
        'As folhas da árvore do pátio clarearam por baixo.',
        'O que será que eu planto ali na próxima estação?',
        'Você também gosta de andar aqui? É tão quieto.',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva… Hoje os brotos bebem sozinhos.',
        'O capuz é grande. Mal consigo ver a lavoura.',
        'Ouça. A chuva soa diferente na folha e na terra.',
        'Se chover demais, alaga lá embaixo. Vou ver.',
        'Depois da chuva vêm os brotos. Quero ver de perto.',
        '… Molhei os sapatos. Tudo bem. A terra também molhou.',
        'As minhocas saíram. Cuidado pra não pisar nelas.',
        'Garoa é melhor. Terra macia, raízes fundas.',
        'Fiquei no beiral. A chuva fez as folhas brilharem.',
        'Na chuva, o campo cheira a terra recém-revolvida.',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Água na raiz. Evite molhar a folha.',
          'Despeje devagar. A terra absorve aos poucos.',
          'Estas bebem rápido. A terra daqui seca logo.',
          '… Olhe. As folhas se levantaram.',
          'Mais esta fileira e o regador fica vazio.',
          'Melhor regar cedo, antes de o sol ficar forte.',
          'Agache… Dá pra ouvir a água entrando na terra.',
          'Esta ganha mais um pouco. Ontem murchou.',
          'Quer tentar? Bico baixo, longe dos brotos.',
          'A terra escureceu. Já bebeu o bastante.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '… Hoje eu queria {item}. Só um pouquinho.',
        'Pensei no canteiro… Ainda quero {item}.',
        'Queria deixar {item} à vista dos brotos.',
        'Não ri… Faz dias que penso em {item}.',
        'Os brotos querem água. Eu… quero {item}.',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Preparei um presente. É barato e útil.',
        'Tem um presente pra você. Pega antes que estrague.',
        'Seu presente está do lado da cesta de sementes. Pega quando passar.',
        'Também tenho um pra você. Toma.',
        'Está pronto. Vem buscar.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou. Cuidado pra não pisar nas sementes.',
        'O cabo da enxada afrouxou. Dá pra usar se amarrar com corda.',
        'Derrubei sementes no sulco. Demorei pra catar.',
        'Cesta nova? Não compro. A velha dura mais três anos se remendar.',
        'Precisa costurar o punho dessa roupa.',
        'Guardei essas sementes do ano passado. Melhores que as compradas.',
        'Se tem assunto, fala. Se não, senta um pouco.',
        'Não joga esse pano fora. Dá pra limpar a enxada.',
        'Vai chover. Preciso guardar os sacos de sementes.',
        'Não joga o pãozinho fora. Me dá que eu levo pras galinhas.',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Pra que gastar?… Tá, eu aceito.',
        'Hum. Valeu.',
        'É resistente. Vai durar muitos anos.',
        'Vou usar. Não vai ficar juntando poeira.',
        'Não joga fora o papel. Vou embrulhar sementes nele.',
        'Gastou à toa, né?… Só desta vez.',
        'É bom. Vou guardar.',
        'Obrigado. Não sou de falar bonito.',
        'Bom. Melhor que o que eu compraria.',
        'Põe na cesta de sementes. Lá é seco.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Olhei isso várias vezes. Nunca tive coragem de comprar.',
        'Como soube? Eu só resmunguei uma vez.',
        'Hum… hum. Certo. Obrigado.',
        'Eu ia juntar dinheiro até o ano que vem.',
        'Quanto custou?… Deixa, nem precisa dizer.',
        'Sua memória é melhor que a minha.',
        'Vou embrulhar com um pano pra proteger.',
        'He… Desta vez fiquei mesmo feliz.',
        'Agora posso sossegar. Obrigado.',
        'Vou usar a vida toda.',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está comigo. Vem buscar.',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segura bem. Não vai perder.',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vou dar uma volta e ver se caiu alguma semente.',
        'Esse tijolo dá pra calçar o cesto de sementes.',
        'Esterco de ovelha. Secou, vira adubo.',
        'Tem planta sobrando no viveiro. Dá pra fazer adubo.',
        'Sol bom. A terra vai secar rápido.',
        'Jogaram essa corda fora? Ainda serve. Vou guardar.',
        'As pedras que caem do carrinho servem pro caminho.',
        'Já que estou à toa, vou ver onde cabe mais um sulco.',
        'Seu cadarço soltou. Amarra pra não tropeçar.',
        'Sol bom. De tarde eu espalho as sementes pra secar.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva boa. Poupa o trabalho de carregar água.',
        'A capa era um saco de estopa. Segura bem a chuva.',
        'Guardei os sacos de sementes. Não vão molhar.',
        'Baldes no beiral. Água pra regar amanhã.',
        'Com chuva não vou pra lavoura. Vou arrumar a enxada.',
        'Molhou bem. Os brotos têm água pra vários dias.',
        'Evita a lama. Lavar o sapato gasta água.',
        'Apertou a chuva. Vou escoar a água da vala.',
        'Sem capa? Toma esse pano. Cobre a cabeça.',
        'Depois da chuva fica mais fácil revirar a terra.',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Água na raiz. Não se perde uma gota.',
          'A água do poço é de graça. Mesmo assim, economizo.',
          'Pronto. Este sulco já bebeu. Próximo.',
          'Demais apodrece a raiz. De menos é perda de tempo.',
          'Tapei o furo do regador com cera. Ainda serve.',
          'Sai daí. Vai molhar o sapato.',
          'No fim da tarde, a água demora mais pra secar.',
          'Essas cresceram bem. Valeu o trabalho.',
          'Caiu água no caminho?… Que desperdício.',
          'Acabo esta parte e faço uma pausa.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quero {item}. … Só isso.',
        'Hum. Preciso de {item}, mas quero poupar.',
        'Se for passar por lá, me traz {item}.',
        'Já olhei várias vezes. Ainda quero {item}.',
        'Cesto remendado. Agora só quero {item}.',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '… Um presente. Pra você.',
        'Vem. Tem uma coisa.',
        'O presente, sob a luz.',
        '… Leva.',
        'Estou esperando. É o presente.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '… Hum.',
        'A lamparina está acesa.',
        'Lá dentro, acabei de conferir.',
        '… Você veio.',
        'Hoje, dá pra ouvir água.',
        'A tira do capacete. Bem presa.',
        '… As pedras fazem barulho.',
        'Senta.',
        '… Troquei o pavio.',
        'Você. Seu rosto tem poeira.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '… Pra mim?',
        '… Hum. Obrigada.',
        'Aceito.',
        '… Certo.',
        'Põe ao lado da lamparina.',
        '… É bonito.',
        'Obrigada. … De verdade.',
        '… Vou guardar.',
        'Hum. Gostei.',
        '… Da próxima vez, te mostro os cristais.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…!',
        'Isso. … É isso.',
        '… Você lembrou.',
        'Eu queria há tempos.',
        '… Deixa eu olhar um pouco.',
        '… Obrigada. Obrigada.',
        'Vou ver de novo sob a luz.',
        '… Gostei. Muito.',
        'Eu… não sei dizer.',
        '… Vou lembrar de hoje.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '… Seu presente. Vem buscar.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '… Hum. Segura bem.',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '… Lá fora. Claro.',
        'Vento. Mais quente que na mina.',
        '… Carrinho. Andando.',
        'O mar. Faz barulho. Como a mina.',
        'Ovelha. … Me olhando.',
        '… Saí. Pra andar.',
        'Sol. Olhos apertados.',
        'Viveiro. … Tem sombra.',
        'Você. Também andando.',
        '… Grama. Macia.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '… Chuva.',
        'Capa. Pingando.',
        'Entrada da mina. Ver a água.',
        '… Som da chuva. Bom.',
        'Liso. Devagar.',
        'Lamparina. Protegida.',
        '… Água. Corre pra baixo.',
        'Você. Sem capa.',
        'Chuva. Mina seca.',
        '… Pisei na água.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '… {item}. Quero.',
        'Eu… quero {item}.',
        '{item}… Hoje. Quero.',
        'À luz da lamparina… pôr {item}.',
        '… Ah. {item}. Pra mim, por favor.',
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Seu presente está na segunda prateleira de ferramentas. Pegue ao descer.',
        'Tenho um presente pra você. Me procure quando sair da mina.',
        'Seu presente está pronto. Pegue antes do fim do turno.',
        'Também tenho um presente. Vou entregar em mãos.',
        'Deixei seu presente na sala das lamparinas. A porta está aberta.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Já desceu? Ajuste bem o capacete primeiro.',
        'Vedei uma infiltração na galeria três. Evite aquele lado.',
        'Reabasteci o óleo. Dá para o dia todo.',
        'Você devolveu as ferramentas no lugar certo. Muito bem.',
        'O sétimo trecho dos trilhos afrouxou. Acabei de apertar.',
        'Venta na entrada. Vamos conversar lá dentro.',
        'Dois carrinhos de minério a mais hoje. Bom trabalho.',
        'Terminei a inspeção. Vou descansar. Sente-se também.',
        'Anda dormindo bem? Está com olheiras.',
        'O vidro da lanterna trincou. Vou trocar à tarde.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Obrigado. Deixe eu pendurar a lamparina.',
        'Recebi. É muito bem feito.',
        'Obrigado. Vou deixar na sala das lamparinas para não bater nas pedras.',
        'Não esperava. … Obrigado.',
        'Vai me servir. Muito obrigado.',
        'Não precisava gastar. Gostei muito.',
        'Obrigado. Vou olhar com calma depois do turno.',
        'Boa escolha. Você tem bom gosto.',
        'Aceito. Na próxima descida, acompanho você um trecho.',
        'Obrigado. É raro alguém lembrar de mim.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É… aquilo que mencionei. Você lembrou.',
        'Procurei dois meses e nada. Obrigado.',
        'Um instante, preciso de um tempo. … Pronto.',
        'Raramente fico tão feliz. Hoje é uma exceção.',
        'É como eu imaginava. E bem feito.',
        'Foi procurar de propósito? Tenho ainda mais a agradecer.',
        '… Achei que ninguém lembraria.',
        'Vai ser a primeira coisa que vou olhar quando acabar o turno.',
        'Vou ver sob a luz de novo. … É isso mesmo.',
        'Pra falar a verdade, estou quase sorrindo.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está na sala das lamparinas. Pegue antes do fim do turno.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aqui está. Segure firme.',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Saí pra tomar ar. A luz incomoda um pouco no começo.',
        'O carrinho voltou. Todas as viagens no horário hoje.',
        'Cuidado onde pisa. Também há buracos no pátio.',
        'A brisa do mar faz bem. É mais limpa que o ar da mina.',
        'A cerca do curral está solta. Vou avisar o pessoal.',
        'Não conheço o trabalho lá fora. É bom ver como fazem.',
        'A luz do armazém está acesa. Estão contando mercadoria.',
        'Trago o lampião até de dia. Fico mais tranquilo assim.',
        'Também saiu pra andar? Evite a entrada da mina.',
        'A terra da lavoura é bem mais macia que a do túnel.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Começou a chover. Vou conferir a vala na boca da mina.',
        'A capa da mina é grossa. Não passa água.',
        'O trilho molha na chuva. O carrinho tem de ir devagar.',
        'Evite a boca da mina. A chuva pode soltar pedras.',
        'Pus a proteção no lampião. A chuva não vai apagá-lo.',
        'A chuva soa abafada na mina. Aqui fora soa clara.',
        'Evite a poça, mesmo rasa. Pode ter um buraco embaixo.',
        'Vou ficar perto da entrada da mina até a chuva passar.',
        'Abaixe a aba do capuz pra água não entrar pelo pescoço.',
        'Na chuva, é preciso mais alguém na mina. Eu vou.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Gostaria de {item}. Quando tiver tempo.',
        'Preciso dizer algo: ando procurando {item}.',
        'Com {item} depois do turno, fecho bem o dia.',
        'Faz tempo que procuro {item}. Ainda quero.',
        'Ao lado da lamparina, há lugar pra {item}.',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei! Seu presente está aqui. É melhor que o último que você me deu!',
        'Escolhi seu presente. Vem pegar e nem diga que não gostou!',
        'Desta vez eu dei primeiro. Quero ver você ganhar na próxima!',
        'Pare aí! Ainda não pegou seu presente!',
        'Deixei perto do tanque-rede. Venha antes que a gaivota leve!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou? Fiz seis lances de rede. Adivinha quantos a mais que ontem?',
        'Ei, vamos ver quem reconhece este peixe primeiro?',
        'Deixa comigo! Essa rede é pesada demais pra você.',
        'Ontem perdi pro velho do lado leste. Hoje dei o troco!',
        'As ondas estão fortes. Se cair, eu vou rir!',
        'Olha as marcas nas minhas mãos. Ha, são marcas de honra!',
        'Chegou na hora certa. Me ajuda a puxar esta corda!',
        'Os peixes estão bem gordos hoje. Você vai ver.',
        'Nadei duas vezes de ida e volta. Você consegue?',
        'Quem amarrou o barco torto?… Ah, fui eu. Ha!',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Que beleza! Aceito!',
        'Ha, você sabe escolher, hein!',
        'Valeu! Você ganhou esta rodada.',
        'Que beleza! Vou mostrar pras outras só pra me gabar.',
        'Um presente assim, de surpresa? Até fiquei sem fala.',
        'Aceito! Da próxima vez eu te dou um melhor.',
        'É, você tem bom gosto. Admito.',
        'Valeu! Minha mão está molhada. Põe no meu bolso?',
        'Vou até ficar sem jeito… Te enganei! Ha, ha!',
        'Muito bom! Gostei!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É esse! Como você achou?',
        'Ha, ha, ha! Perdi! Você achou primeiro!',
        'Espera, preciso gritar… Que maravilha!',
        'Procurei a estação inteira e nada. Você é demais!',
        'Me dou por vencida. Você é melhor em dar presentes!',
        'E-eu não tô chorando. É o vento do mar!',
        'Você lembrou? Daquela vez em que eu gritei que queria um?',
        'Boa! Hoje é por minha conta! Nem venham disputar!',
        'Vou pendurar na proa pra todo mundo do cais ver!',
        'Obrigada!… Agora eu fiquei mesmo sem palavras.',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está comigo. Vem logo pegar!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segura firme! Se gostou, fala alto!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Até passeio vira corrida! Uma volta no pátio. Preparar!',
        'Olha o mar! Que ondas bonitas hoje, hein?',
        'Uma gaivota quis roubar meu bolinho. Encarei e ela fugiu!',
        'Chamei o peixão do viveiro de Chefão!',
        'Nem as ovelhas correm mais que eu! Ha, acabei de testar!',
        'Sol no ponto! Daqui a pouco dou um mergulho no mar!',
        'Tá andando devagar por preguiça ou tá pensando na vida?',
        'Até carregando peixe eu passo aquele carrinho da mina!',
        'Minha voz é a mais alta do pátio! Duvida? Vamos ver!',
        'O vento vem do mar. Que cheirinho bom de sal!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Capa é pra quem tem medo!… Tá, eu também tô de capa.',
        'Isso lá é chuva? Queria ver você lá no mar!',
        'Uma poça! Quero ver quem pula mais longe!',
        'Os peixes sobem na chuva! Só recolho a rede depois.',
        'Escuta a chuva no mar! Parece que tá me aplaudindo!',
        'Conferi as amarras! Nenhum barco saiu do lugar!',
        'Tá mais encharcado que eu quando volto do mar!',
        'Sem sair pro mar eu fico me coçando de vontade!',
        'O vento levou meu chapéu de novo! Da próxima eu mergulho!',
        'Quando parar, vamos ver quem acha mais conchas na praia!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Hora da boia! Quem nada mais rápido?',
          'Esse ganhou de novo! Hahaha, puxou a mim!',
          'Olha só! Ninguém joga ração mais longe que eu!',
          'Se os lentos ficarem com fome, a culpa não é minha!',
          'Só vejo bocas! Mais movimento que lá no cais!',
          'Quer jogar? Aposto que os peixes vêm mais pro meu lado!',
          'Comam, comam! Peixe gordo me dá moral!',
          'Ha! Espirrou bem na minha cara! Que peixe invocado!',
          'Guarda um punhado pros peixes daquele canto!',
          'Brigam pela ração como eu brigo pra ganhar!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'A boia mexeu!… Era o vento. Não vale!',
          'Nunca perdi na pescaria. Não vai ser hoje!',
          'Psiu! Quietinho. O grandão tá chegando.',
          'O vento entorta a linha! Melhor, aí dá pra ver quem sabe.',
          'Esperar peixe é pior que esperar gente. Morde logo!',
          'Pega uma vara! Quem fisgar por último paga a janta!',
          'Se não pegar nada, fico aqui mais um tempão!',
          'Fisguei! Segura o balde pra mim! Anda!',
          'Troquei a isca. Agora é a minha vez de ganhar!',
          'A onda gelou meus pés! Será que acordou os peixes?',
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quero {item}! Quem trouxer primeiro ganha!',
        'Duvido que você consiga achar {item} rápido!',
        '{item}! EU QUERO! Deu pra ouvir bem?',
        'Depois de puxar a rede, que tal {item}?',
        'Pensei em {item} o dia todo! Perdi feio!',
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Guardei seu presente. Se demorar mais, vou dar aos peixes.',
        'Vem pegar seu presente. Meu remo mal consegue carregar.',
        'Seu presente está na cabine, sequinho. Fique tranquilo.',
        'Pode sair do esconderijo. Seu presente não morde.',
        'Ei, seu presente está aqui tomando sol comigo.',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa, veio. Os peixes estão mais preguiçosos do que eu.',
        'Apostei com o pessoal do barco que você vinha. Ganhei.',
        'Cuidado com o remo!… Não pegou em você? Ainda bem.',
        'O vento quase me soprou de volta pra terra. Ha!',
        'Olha aquele barco. Costuraram a vela por três dias. Bonita, né?',
        'Vou te contar uma piada… Deixa, já contei ontem.',
        'Mordeu a isca!… Ah, era alga.',
        'Aprendeu o nó? Me dá a mão, vamos de novo.',
        'O pessoal do barco me guardou meio bolinho. Que bondade.',
        'Tá bronzeado, né? Estamos da mesma cor.',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Opa, pra mim? Saí de casa com o pé direito hoje.',
        'Valeu, valeu! Não resisto quando me tratam tão bem.',
        'Vou pôr o remo de lado e pegar com as duas mãos, pra mostrar respeito.',
        'Bonito! Melhor que a bota furada que pesquei da outra vez.',
        'Obrigado. Desta vez sem piada. … Sem piada mesmo.',
        'Se foi você que deu, deixo na cabine pra ver todo dia.',
        'Ei, pessoal do barco! Olha o que eu ganhei!',
        'Ha, achei que vinha me pedir dinheiro emprestado.',
        'Pronto, aceitei. Obrigado.',
        'Agora te devo uma sopa de peixe. Pode anotar.',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Não acredito! É ele mesmo? Onde você achou?',
        'Puxa, agora não sei o que dizer.',
        'E-eu normalmente falo sem tropeçar…',
        'Falei tanto nisso que o pessoal do barco cansou de ouvir.',
        'Depressa, deixa eu ver… É de verdade!',
        'Hoje a sopa de peixe é por minha conta! Pro cais inteiro!',
        'Você quer me fazer chorar? Já venta tanto aqui no mar.',
        'Vou pendurar na proa. Vai ser meu amuleto.',
        'Agora vou falar sério. Muito obrigado.',
        'Estou rindo tanto que quase deixei cair o remo. Olha só.',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está na cabine. Lembre de pegar.',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segura firme! Não deixa cair na água.',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim esticar as pernas. Meu remo também tirou folga.',
        'Aquela ovelha tá com a cara do meu parceiro de barco.',
        'O mar tá liso feito biscoito. Dá vontade de morder.',
        'Lá vem o carrinho. Mais pontual que minhas piadas.',
        'Andar no pátio é bem mais fácil que no barco. Ha!',
        'Os peixes me olham como se eu devesse dinheiro.',
        'Pensei numa piada nova. Só falta o final.',
        'Vai na frente. Senão eu me perco e vou parar no mar.',
        'Um solzinho pra criar ânimo antes de remendar a rede.',
        'As gaivotas tão brigando. Vou apartar? Melhor não.',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Tá chovendo. Peixe na água, eu na chuva. Tudo molhado.',
        'A capa é emprestada. Cheira a peixe salgado. Nem chega.',
        'Na chuva o pessoal do barco joga baralho na cabine.',
        'Meu capuz vaza. Tem uma garoa caindo no meu pescoço.',
        'Ouve só. Parece feijão caindo no convés.',
        'Pular poça? Já pisei em água demais na vida. Desvia.',
        'A chuva apertou. Dei nó duplo nos barcos. Tudo certo.',
        'Piada na chuva é ótimo. O barulho cobre a risada.',
        'Sem guarda-chuva? Cabe na minha capa… Ou não.',
        'Depois da chuva, sei onde achar mais conchas na praia.',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Hora de comer! Em fila, sem furar, hein?',
          'O gorducho ganhou de novo. Pega leve, meu chapa.',
          'Um punhado e a água já ferve. Hahaha!',
          'Abrem a boca que nem eu quando chamam pra comer.',
          'Devagar! Se engasgar, ninguém vai dar tapa nas costas.',
          'Provei a ração… Brincadeira. Nem provei.',
          'Os do canto são tímidos. Vou jogar mais pra lá.',
          'Comam e cresçam. Depois não esqueçam de mim.',
          'Quer dar ração? Não baixa a mão, senão mordiscam.',
          'Os do viveiro são mais mansos. Basta chamar.',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'A boia tá afundando… Ah, é a onda.',
          'Pesco paciência. Com sorte, pesco a janta também.',
          'O vento vai acabar fisgando meu chapéu.',
          'Pesquei uma bota velha da outra vez. Hoje quero o par.',
          'Psiu, os peixes estão ouvindo. Fala baixo.',
          'Linha na água. Agora é a vez do peixe ficar inquieto.',
          'Senta naquela pedra. A onda não chega lá.',
          'Meu parceiro me deu a vara. Se não pegar, a culpa é dela.',
          'Esperar peixe é ótimo pra contar piada. Quer ouvir?',
          'Se pegar um grandão, divido a sopa de peixe com você.',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quer rir? Sonhei gritando {item}. Juro.',
        'Com {item}, rio até o barco balançar.',
        'Meus colegas de barco sabem: quero {item}.',
        'Prefiro {item} a fisgar um peixão!',
        'Falando sério, eu queria {item}.',
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Seu presente! Está na bancada. Leva!',
        'Vem buscar seu presente. Ainda tenho um lote pra acompanhar.',
        'Seu presente está pronto. É logo ali, vem pegar.',
        'Medi seu presente. Tem o tamanho certinho.',
        'Ei, seu presente! Não me faça correr atrás de você.',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou? Só deixa eu medir esta peça… Pronto, fala.',
        'A máquina dois travou. Já desmontei e montei várias vezes.',
        'Espera, essa medida está errada. Faltam dois milímetros.',
        'Fala rápido, ainda tenho três coisas pra fazer.',
        'Quem pegou meu paquímetro? Não guardou no lugar!',
        'Veja este dente. Está gasto, tem que trocar.',
        'Ha, quase prendi o dedo. Foi por pouco.',
        'Almoço? Nem comi. Depois que eu acabar, vejo isso.',
        'Olha, esta porca está frouxa.',
        'Chegou na hora certa. Segura esta tábua pra mim.',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Boa, valeu!',
        'Minha mão está engordurada. Põe aí que eu pego daqui a pouco.',
        'Bom, bem útil.',
        'Obrigada! Vou abrir agora, tá?',
        'Bonito. Muito bom. Obrigada.',
        'Como sabia que eu precisava disso?',
        'Valeu! Da próxima vez, te ensino a ajustar engrenagens.',
        'Aceito. Não fique aí de pé, dá uma mão.',
        'Ha, até trouxe um presente! Que gentileza.',
        'Vou guardar na caixa de ferramentas. Lá é mais seguro.',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É isso! Eu medi, é exatamente deste tamanho!',
        'Como sabia? Falei disso uma vez só!',
        'Espera, vou limpar as mãos… Pronto, me dá!',
        'Nossa, que maravilha! Faz tempo que eu queria isso!',
        'Eu me enganei. Achei que você nem estava ouvindo.',
        'Certo, pausa de cinco minutos no trabalho!',
        'Obrigada, obrigada! Você me poupou uma viagem!',
        'Nem sei onde pôr as mãos, ha, ha!',
        'É, você é bom nisso. Admito.',
        'Vou usar hoje mesmo à noite!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está pronto. Vem pegar!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou? Certo, próximo!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Uma voltinha e eu volto. Tem serviço pela metade.',
        'Quanto mede essa trilha?… Já já venho medir.',
        'A roda do carrinho tá torta. Ouve esse toc-toc.',
        'O batente do curral tá torto. Alguém tem que endireitar.',
        'Anda logo! Até pra passear dá pra ser eficiente.',
        'Um solzinho e eu volto. Já tô com saudade das ferramentas.',
        'Saiu material do armazém. Vou ver se o lote é bom.',
        'O vento do mar quase levou meu desenho técnico!',
        'O limite da lavoura tá reto?… Tá, quase não desviou.',
        'Em vez de ficar olhando, vem. A gente fala andando.',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva! Fecha as janelas da oficina! Nada de madeira úmida.',
        'Enrolei as mangas da capa. Ainda atrapalham.',
        'A poça tá funda assim? Tem que alargar a valeta.',
        'Desenho dentro da capa. Ai dele se molhar uma ponta!',
        'Na chuva o serviço atrasa. Saí pra esfriar a cabeça.',
        'Não pisa na poça. É funda. Eu medi.',
        'Chuva pesada assim demora a passar.',
        'Não dá pra ouvir com essa chuva. Fala mais alto!',
        'Molhei o sapato. Troco por outro e volto ao serviço.',
        'Chuva pede mais óleo nas máquinas. Anotado.',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Sem rodeios: quero {item}!',
        'Só preciso de {item} pra fechar o serviço!',
        '{item}! Já medi. É só o que falta!',
        'Falo andando: hoje quero {item}. Gravou?',
        'Com {item}, termino o serviço num piscar!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Seu presente está pronto. Pegue quando tiver tempo.',
        'Deixei um presente pra você na bancada.',
        'O presente está pronto. Venha com calma, sem pressa.',
        'Quando vier, aproveite para levar seu presente.',
        'Quero te dar um presente. Fico te esperando.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou. Sente-se, só falta esta martelada.',
        'Vê esta fresta? Mais duas batidas e ela fecha.',
        'Aqui não dá pra ter pressa. Observe com calma.',
        'A madeira está úmida. Precisa secar antes de usar.',
        'Quer aprender? Primeiro, segure o malho com a mão relaxada.',
        'Hum, estraguei esta peça. Tudo bem, faço outra.',
        'Afiei a lâmina de manhã. Agora ficou mais fácil.',
        'Escute. O som abafado mostra que ainda não encaixou.',
        'Fiz este encaixe três vezes. Só gostei na terceira.',
        'Descanse um pouco se cansar. Tem chá aqui.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Obrigado. Deixe eu pousar o malho.',
        'Hum, que acabamento fino. Alguém fez à mão, né?',
        'Obrigado. Vou usar com frequência.',
        'Você sabe escolher sem exagero. Gostei.',
        'Um instante, vou tirar a serragem das mãos.',
        'Obrigado. … Raramente ganho presentes. Fico sem jeito.',
        'Vou pôr do lado da bancada, onde posso ver.',
        'É bom. Obrigado.',
        'Você veio só pra entregar? Que atenção. Sente-se um pouco.',
        'Eu aceito. Da próxima vez, também faço algo pra você.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É… aquilo de que falei. Você lembrou.',
        'Faz tempo que eu queria. … Obrigado.',
        'Um instante, deixe eu examinar com calma.',
        'Que trabalho bem feito. Dá pra ver de cara.',
        'Achei que eu mesmo teria de juntar dinheiro aos poucos.',
        '… Fiquei sem saber o que dizer.',
        'Vou deixar o trabalho de lado um pouco.',
        'Como encontrou? Deve ter dado trabalho.',
        'Vou guardar pra sempre.',
        'Fiquei mais feliz do que quando termino um bom trabalho.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está na bancada. Pode buscar.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segure firme. Cuidado para não bater.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim caminhar. Longe da bancada, penso melhor.',
        'Olhe a cerca. Tudo bem espaçado. Fizeram com paciência.',
        'A roda é de madeira com ferro. Queria desmontar pra ver.',
        'Vento do mar traz umidade pra madeira. É bom lembrar.',
        'Sem pressa. O pátio não vai sair daqui.',
        'Bom galho pra cabo de malho. Mas ainda não vou cortar.',
        'Seu passo está mais firme que quando chegou.',
        'A dobradiça do armazém range. Só falta óleo.',
        'Conto os passos quando ando. Aquieta a cabeça.',
        'Roeram a cerca. Até a ovelha sabe qual madeira é boa.',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva. Cobri a madeira da oficina ontem mesmo.',
        'Capa dura amacia com o uso. Como um malho novo.',
        'Ouça a chuva na madeira. Na pedra soa bem diferente.',
        'Muito úmido pra aplainar. Hoje só faço os acabamentos.',
        'Devagar. Tem musgo nas lajes. Escorrega.',
        'A água corre pro leste. O terreno é mais baixo lá.',
        'Com essa chuva, dá pra sentar e contar do começo.',
        'A barra da capa molhou. Depois seco junto ao fogo.',
        'Está com frio? Venha se sentar perto do meu fogão.',
        'A madeira vai inchar. Espero uns dias antes de colar.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Do começo… Hoje eu gostaria de {item}.',
        'Quero ver bem o acabamento de {item}.',
        'Bato, paro… Só penso em {item}.',
        'Sem pressa. Se tiver tempo, traga {item}.',
        'Quero {item}. … Hum, é só isso.',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Embrulhei seu presente. Está limpo, pode pegar.',
        'Tem um presente pra você. Limpe as mãos antes de pegar.',
        'Seu presente está na prateleira de cima, sem poeira.',
        'Preparei um presente. Venha buscar.',
        'Seu presente está sob a tampa. Pode levantar quando vier.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Fique por aí. Não chegue tão perto do forno.',
        'Acabei de limpar. Veja como brilha.',
        'O material deste lote está limpo. É raro.',
        'Tem pó na sua manga. … Não bata aqui.',
        'Os óculos embaçaram de novo. Um instante.',
        'A mistura de manhã ficou turva. Joguei fora.',
        'Hum. Precisa de algo?',
        'Lavou as mãos? Então chegue mais perto.',
        'Viu como a cor é límpida? Estou satisfeita.',
        'Preciso trocar este pano. Nem lavando eu tiro as manchas.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim?… Bem limpinho. Obrigada.',
        'Hum. Gostei disso.',
        'Obrigada. Vou guardar no armário, longe da poeira.',
        'Um instante, vou tirar as luvas.',
        'Você escolheu? É bem bonito.',
        'Obrigada. Não sou boa com outras palavras.',
        'Que cor bonita. Bem pura.',
        'Chegue mais perto. … Hum, não tem nenhuma falha.',
        '… Hum, gostei muito.',
        'Obrigada. Da próxima vez, vou deixar você ver o forno abrir.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É… aquilo que eu sempre quis.',
        'Não tem uma falha. Como encontrou?',
        'P-primeiro preciso limpar as mãos.',
        'Vou guardar no compartimento mais limpo.',
        'Lembrou que eu comentei?',
        'Contra a luz, dá pra ver através. Como imaginei.',
        'Os óculos… Deixa, vou olhar sem eles.',
        'Eu sorri?… Talvez tenha sorrido.',
        'Ninguém mais vai tocar neste aqui.',
        'Obrigada. Hoje não vou acender o forno.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Guardei seu presente. Venha buscar.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segure bem. Não deixe pegar pó.',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim tomar ar. Limpei a oficina a manhã toda.',
        'O pátio… está limpo. Tirando aquela folha.',
        'O carrinho levanta pó. Evite passar atrás.',
        'Vento salgado. Vou limpar os óculos quando voltar.',
        'As ovelhas… são fofas. Um pouco sujas.',
        'A água do viveiro é limpa. Gosto de coisas limpas.',
        'Lama no seu sapato. … Evite pisar onde passei.',
        'Um pouco de sol. Para mim e para o pano.',
        'Hum. Uma volta e já retorno.',
        'Aquela laje é plana. Se polir, vira espelho.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva. Levou toda a poeira do ar. Ótimo.',
        'A capa é nova. Limpei ontem à noite.',
        'Lama na capa… Limpo quando voltar.',
        'Está úmido. Vou limpar a bancada mais uma vez.',
        'Não pise na poça. … Falo com você.',
        'Chuva limpa. Dá para guardar um pouco para lavar.',
        'Gotas nos óculos. Mal consigo ver.',
        'Hum. O som da chuva é calmo. Até gosto.',
        'Lama na sola. Falta um tapete na porta da oficina.',
        'O pátio vai ficar limpo quando passar. Estou esperando.',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quero {item}. Sem pó.',
        'Deixei o nicho limpo. Pra {item}.',
        'Quero ver o brilho de {item} contra a luz.',
        'Limpei o fogão. Agora só quero {item}.',
        'Se tiver {item}, que ninguém toque.',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Seu presente está pronto. Eu escolhi, pode confiar.',
        'Venha pegar seu presente. Conferi a qualidade pessoalmente.',
        'Seu presente está ao lado do filtro. Pode pegar.',
        'Seu presente. Aceite, é coisa boa.',
        'Também preparei um para você. Vem.',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou? Ótimo, veja como eu ajusto o fogo.',
        'Olhe o líquido filtrado. Está límpido? O que acha?',
        'A mistura saiu melhor que ontem. Reparou?',
        'A luva furou de novo. Preciso remendar.',
        'Ontem um principiante me disse que era sorte. Hum.',
        'Quer aprender? Mãos quietas. Veja eu fazer três vezes.',
        'Um pouco a mais de fogo e o sabor muda por completo.',
        'Estou há quinze dias estudando esta mistura. Ainda falta algo.',
        'Pensei no que você perguntou e já sei a resposta.',
        'Chegue mais perto. Daqui dá pra ver bem a cor.',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Hum, que boa peça.',
        'Valeu. Eu aceito.',
        'Seu gosto está melhorando, ha, ha!',
        'Deixe eu tirar as luvas. … Pronto, me dá.',
        'Muito bom. Vou examinar o acabamento em casa.',
        'Obrigado. Vai ser útil.',
        'Boa escolha. É bem firme, bem feito.',
        'Trouxe só pra mim? Certo, vou lembrar disso.',
        'Dá pra ver que você escolheu com cuidado.',
        'Obrigado. Na próxima vez, te ensino algo novo.',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É… isso mesmo!',
        'Ótimo! Desta vez encontrou um de verdade!',
        'Procurei em vários lugares e nada. Onde você achou?',
        'Ha, ha! Que maravilha! Obrigado!',
        'Deixe eu ver. … Hum, qualidade autêntica.',
        'Lembrou do que falei? Que atenção.',
        'Estou feliz hoje. Vou ensinar mais um truque.',
        'Que espere o filtro. Primeiro quero olhar isto.',
        'Vou passar isso adiante um dia.',
        'Obrigado. … Sou ruim com palavras, fico por aqui.',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está pronto. Vem pegar.',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segure firme. É coisa boa.',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Uma volta. O filtro precisa descansar. Eu também.',
        'Veja as cores do mar. Camadas de um bom filtrado.',
        'Reconheço de longe a qualidade da pedra no carrinho.',
        'O viveiro é límpido? Diria que… pode melhorar.',
        'Passear faz parte. Descanso a vista, mantenho o faro.',
        'O que sai da lavoura acaba no meu filtro, cedo ou tarde.',
        'Está aprendendo comigo a reparar nas coisas? Ótimo.',
        'Luz ideal pra ver a cor do líquido. Pena estar sem amostra.',
        'Tirei as luvas pra tomar ar. Dedos brancos de ficar nelas.',
        'Só sei cuidar do filtro? Hum. Também sei passear.',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'A chuva parece limpa, mas tem impurezas. Não beba.',
        'Eu escolhi a capa. Trama fechada, nem uma gota passa.',
        'Chuva traz umidade. Fogo firme é ainda mais importante.',
        'Veja a poça. O barro assenta e a água clareia. É a regra.',
        'A chuva faz barulho. Em paz pra pensar, enfim.',
        'Chuva mansa. Tão cedo não acaba.',
        'Luva molhada é ruim de tirar. Na chuva, nem uso.',
        'Está liso. Siga meus passos que o chão é firme.',
        'O ar da chuva cheira a pano de filtro recém-lavado.',
        'Depois me traga uma jarra. Vai ver o que tem na água.',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quero {item}. De primeira, viu?',
        'Acha {item} de verdade? Vou confiar em você.',
        'O filtro descansa. Eu penso em {item}.',
        'Hoje, com {item}, te ensino outro truque.',
        'Hum, eu também tenho desejos: {item}.',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, seu presente! Estante três, segundo nicho. Não se engane.',
        'Guardei seu presente. Estou contando os dias pra você vir.',
        'Seu presente está comigo. Vem assinar a retirada. Brincadeira!',
        'Separei seu presente. Não está misturado com a mercadoria.',
        'Vem buscar seu presente ou vou cobrar armazenagem.',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa, chegou. Veio atrás de mercadoria ou de mim?',
        'Clique. Caixa quarenta e sete. Certo, pode falar.',
        'Chegaram dois carregamentos. Passei a manhã contando.',
        'Disseram que faltavam três caixas. Conferi, era erro de anotação.',
        'O que está levando aí? Já registrou?',
        'O contador travou de novo. Precisa de um pouco de óleo.',
        'Adivinha quantas caixas temos hoje. Se acertar, te pago um chá.',
        'Ha, essa cara só pode ser de quem veio pedir um favor.',
        'Não encoste na pilha. Acabei de arrumar. Se cair, vou atrás de você.',
        'Ocupada? Mais ou menos. Pode falar, o que foi?',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Boa, valeu.',
        'Isso… fica fora do registro, né? Certo, guardo comigo.',
        'Ei, você sabe mesmo agradar.',
        'Valeu! Deixe eu contar… Uma peça. Tudo certo.',
        'Bom. Você tem bom gosto.',
        'Presente surpresa? Agora vou pensar se quer algo de mim.',
        'Recebi, obrigada. Vou pôr na gaveta.',
        'Você escolheu? Melhor do que eu escolheria.',
        'Valeu! Da próxima vez que procurar algo, pode furar a fila.',
        'Boa, gostei deste.',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Espera, é… aquilo de que falei?',
        'Como sabia? Nem contei direito pra ninguém!',
        'Ha! Você é demais. Dessa vez nem calculei essa possibilidade.',
        'Eu… até esqueci de apertar o contador.',
        'Procurei isso por tanto tempo! Revirei o armazém inteiro!',
        'Obrigada, obrigada! Hoje dá até pra contar mais uma carga!',
        'Vou anotar esse favor na conta. Na conta grande.',
        'Eu falo rápido, mas agora não sai palavra.',
        'Tem bom gosto. Podia vir pro Armazém me ajudar a escolher mercadoria.',
        'Vou pôr no nicho mais visível pra olhar todo dia.',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está comigo. Vem buscar.',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou? Saída registrada!',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Clique. Décima segunda ovelha no pátio. Tô só contando.',
        'Saí pra andar com o contador. A mão não para.',
        'Quantas voltas o carrinho deu hoje? Eu sei. Adivinha.',
        'A colheita vai pro meu armazém. Já vou me familiarizando.',
        'Contei seus passos. Quer saber quantos deu?',
        'Quantos peixes tem no viveiro? Não param quietos!',
        'Um solzinho conta como folga. Não tira meu lugar.',
        'Contei três vezes. Tem cinco pessoas naquele barco.',
        'Quem empilhou as caixas na porta? Vou endireitar.',
        'Lembrei de uma conta no meio da volta. Já anotei de cabeça.',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva. Vou ver se tem goteira no armazém.',
        'Contador no bolso da capa. Se molhar, para de clicar.',
        'Clique. Quinta poça. Tem poça pra todo lado hoje.',
        'Chega pouca carga na chuva. Dá pra dar uma volta.',
        'Sai da porta do armazém. Se entrar água, eu te cobro.',
        'Gota demais pra contar. Tá bom, desisto.',
        'Calcei as caixas. A água pode entrar, nem chega nelas.',
        'Minha capa é grande. Infla e eu viro uma caixa estufada.',
        'Menos gente na chuva. As contas ficam em dia.',
        'Quando a chuva passar, me ajuda com as caixas? Combinado!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Clic! Lista de hoje: {item}. E só.',
        'Revirei o estoque. Você tem {item} aí?',
        'Já fiz as contas. Preciso de {item}!',
        'Quero {item}. Anoto na sua conta?',
        'Não ri. Conferi três vezes. Quero {item}.',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Então… seu presente es-está comigo.',
        'Preparei um presente pra você… se tiver tempo.',
        'O presente está na terceira fileira do lado leste. Eu… te levo lá.',
        'Ah, tem um presente… é pra você.',
        'Seu pre-presente está pronto. Pode pegar.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ah… olá. Você ve-veio procurar alguma coisa?',
        'Então… mexeram na quinta fileira. Acabei de pôr de volta.',
        'Hum… as caixas de hoje estão no lugar.',
        'O que procura?… Eu sei onde está.',
        'B-bom dia.',
        'Esta caixa é nova… Ainda não sei onde pôr.',
        'Eu… eu estava contando. Só parecia distraído.',
        'Não precisa cochichar. Eu… eu consigo ouvir.',
        'Mudaram as caixas do lado oeste… Sem avisar ninguém.',
        'Hoje… o tempo está bonito, né?',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'P-pra mim?… Obrigado.',
        'Ah… Eu não sei o que dizer.',
        'Hum… Obrigado.',
        'Vou… guardar no meu próprio nicho.',
        'É… muito bonito.',
        'Obrigado… Eu… quase nunca recebo presentes.',
        'Eu… posso abrir agora?',
        'Hum. Eu… vou pôr onde não caia.',
        'Você… escolheu só pra mim?',
        'Obri-obrigado. Fiquei vermelho?',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'I-isso é… aquilo que eu queria?',
        'Você… lembrou? Só falei uma vez…',
        'E-eu… Obrigado, muito obrigado!',
        'Ah… Minha mão está tremendo.',
        'Sempre quis, mas nu-nunca tive coragem de pedir…',
        'Vou guardar no fundo. Ninguém vai achar.',
        'Eu… acho que vou chorar. N-não é tristeza.',
        'Como sabia?… Eu… não consigo falar.',
        'Obrigado… Foi o melhor, o me-melhor… deste ano.',
        'Eu… posso abraçar?… Quero dizer, abraçar o presente.',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu pre-presente está comigo…',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Você… pegou? Que bom.',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ah… Oi. Eu, eu vim tomar um ar.',
        'As caixas lá… Até daqui estão bem alinhadas.',
        'Uma o-ovelha vindo… Ela não morde, né?',
        'O pátio é grande… Maior que o armazém. Estranho.',
        'O carrinho… Dá pra ouvir até do armazém.',
        'O mar… É tão grande. Se não dá pra contar, me dá aflição.',
        'Tá passeando também? Então… Vamos juntos?',
        'Esta pedra… Alguém tirou do lugar.',
        'O sol… Tá forte. Eu, eu fico na sombra.',
        'Perto do viveiro é bem quieto… Gosto de lugares assim.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chu-chuva… As caixas estão lá dentro. Tudo bem.',
        'A capa… ficou grande. As mangas vivem caindo.',
        'Que chuva alta… Dá pra me ouvir?',
        'Eu… eu guardei as caixas da porta. Não molharam.',
        'A poça… Eu desvio. Sapato molhado faz barulho.',
        'Na chuva tem pouca gente… Eu, eu gosto até.',
        'Você tá sem capa… Quer, quer que eu pegue uma?',
        'Tem uma goteira no armazém… Eu anotei.',
        'Chuva na capa… Parece alguém batendo baixinho na porta.',
        'Até parar… Eu queria ficar um pouquinho no beiral.',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'É-é… Eu queria {item}.',
        'Eu… sempre quis {item}. P-pode ser?',
        'Com {item}… eu uso o nicho lá do fundo.',
        'N-não precisa correr… {item}. Se tiver.',
        'Bem baixinho: {item}. … V-você ouviu?',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Seu presente! Está pronto. Adivinha o que é?',
        'Vem buscar seu presente! Quero ver sua cara quando abrir.',
        'Está na terceira prateleira. Cuidado com os frascos do lado!',
        'No meu caderno, seu presente ainda está pendente de retirada.',
        'Seu presente está aqui! Depois me diz se gostou!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Você veio! Olha, este frasco mudou de cor!',
        'Por que as minhocas saem depois da chuva? Pensei nisso a manhã toda.',
        'Espera, vou anotar… Pronto, pode falar.',
        'O terceiro grupo falhou de novo, mas foi uma falha bem interessante!',
        'Que cheiro é esse? Veio de alguma cultura nova?',
        'Psiu, não mexe no frasco. O material está decantando.',
        'Sonhei com um experimento. Anotei assim que acordei.',
        'Você acha que esta cor é azul ou roxa?',
        'Já enchi outro caderno. Preciso buscar um novo.',
        'Viu algo estranho ultimamente? Me conta!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? O que é? O que é?',
        'Nossa, como fizeram isso? Você sabe?',
        'Obrigada! Posso pôr no caderno? Só uma linha!',
        'Que lindo! Como será que chegaram a esta cor?',
        'Como teve a ideia de me dar isso?',
        'Obrigada! Vou pôr do lado do caderno.',
        'Deixa eu cheirar… Hum, cheirinho bom. Obrigada!',
        'Espera, preciso liberar espaço. A mesa está cheia de frascos.',
        'Ai, que alegria! Você volta outra vez?',
        'Obrigada! Vou levar pra janela pra ver como fica no sol.',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ah! É isso! Onde você achou?',
        'Desenhei no meu caderno! Olha, nesta página!',
        'Espera, vou me acalmar… Não consigo!',
        'Como sabia que eu queria? Eu contei?',
        'Que maravilha! Preciso anotar agora!',
        'Vai ficar bem no meio da bancada!',
        'Faz tanto tempo que procuro, tanto tempo mesmo!',
        'Obrigada! Hoje não vou fazer mais nenhum experimento!',
        'Meu coração está disparado… Posso anotar isso?',
        'Leu meu caderno escondido?… Não? Você é demais!',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está comigo. Vem logo!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou? Conta logo, gostou?',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Passear é observar! Olha a carga enorme dessa formiga!',
        'Por que tem círculos no viveiro? Peixe ou vento?',
        'Catei folhas! Vou prensar no caderno!',
        'Por que as ovelhas pastam sempre pro mesmo lado? Sabe?',
        'Vai que tem algo novo nessas pedras do carrinho!',
        'O mar muda de azul pra verde. Vou anotar!',
        'Nunca vi esta flor!… Ah, vi sim. Foi de outro ângulo.',
        'Sua sombra encurtou muito desde cedo!',
        'Contei os sons do pátio. Tem pelo menos sete tipos!',
        'Não mexe! Tem um inseto novo no seu ombro!',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva! As minhocas saíram! Vou contar quantas vieram.',
        'Gota na poça! Um círculo dentro do outro. Lindo!',
        'O caderno tá na capa, mas quero anotar agora!',
        'Que gosto tem a chuva?… Nenhum. Vou anotar!',
        'Olha as gotas na folha! Por que são redondas?',
        'Que calor na capa! Sem ela, molha o caderno.',
        'Os caracóis saíram na chuva! Pra onde será que vão?',
        'Colhi água da chuva! Vou ver o que tem dentro.',
        'Quantos segundos entre o raio e o trovão? Tô contando!',
        'Será que dá arco-íris? Quero medir a largura!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quero estudar {item}! Hoje mesmo!',
        'Desenhei {item}! Mas ao vivo nunca vi!',
        'Qual é a sensação de segurar {item}?',
        'Se eu tiver {item}, a bancada fica perfeita!',
        'Peraí, acabei de pensar: quero {item}!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hum? Ah, seu presente. Está ao lado do caderno, pode pegar.',
        'Seu presente está pronto. … Acertei o dia, né?',
        'Tenho um presente pra você. Conferi, é seu mesmo.',
        'Seu presente… onde foi parar? Ah, aqui. Pode pegar.',
        'Preparei um presente. Passe para retirar.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hum… Ah, você veio. Desculpe, estava no meio de um raciocínio.',
        'Se é coincidência, por que aconteceu igual pela terceira vez?',
        'He, um instante, esse número está errado.',
        'As nervuras desta folha se bifurcam. Veja pela lupa.',
        'Refutei a conclusão de ontem. Ainda bem.',
        'Hum? O que você disse?… He, me distraí de novo.',
        'Estou pensando no problema há três dias. Ainda sem solução.',
        'Tem alguma evidência?… Não? Então vamos investigar mais.',
        'Cheguei à última página do caderno. Ainda falta metade das perguntas.',
        'Sente-se. … Quero dizer, tem uma cadeira ali.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hum? Pra mim?… Obrigado.',
        'He, quase não percebi. Obrigado.',
        'Isto… deixe eu ver. Hum, é bom.',
        'Obrigado. Primeiro preciso pôr o caderno de lado.',
        'O que te deu essa ideia?… Deixa, nem precisa responder. Obrigado.',
        'Que acabamento fino. Vou pegar a lupa.',
        'Obrigado. Estava pensando em outra coisa, desculpe.',
        'Recebi. … He, fiquei um pouco feliz.',
        'Vai me servir. Obrigado.',
        'Lembrou de mim?… Digo, obrigado por lembrar.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É… aquilo que mencionei?',
        'Espera, preciso conferir. … Isso, é ele mesmo.',
        'He, he… Desculpe, acabei rindo.',
        'Eu ia procurar quando terminasse a pesquisa.',
        'Como sabia? Só escrevi isso no caderno.',
        'Eu… preciso de um tempo pra organizar as ideias.',
        'Esperei por isso muito tempo. Obrigado.',
        'A pergunta de hoje pode esperar.',
        'Não sei como agradecer. … Não sei mesmo.',
        'Hum… Obrigado. Vou guardar pra sempre.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está ao lado do caderno. Pode pegar.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou?… He, que bom.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hum… Tô andando. E pensando. Mais pensando que andando.',
        'A ovelha para no mesmo lugar. Coincidência? Vou observar.',
        'O intervalo das ondas… Desculpe. Voltei a contar.',
        'Com que se parece a nuvem?… Com um problema em aberto.',
        'A marca do carrinho tá mais funda que ontem. Vou medir.',
        'Quanto varia a temperatura do viveiro? Ainda não medi.',
        'Há quanto tempo estou aqui?… Hum, tanto assim?',
        'As folhas daquela erva são opostas. Acho. Vou conferir.',
        'Caminhar ajuda a pensar. Isso eu já comprovei.',
        'Você pela esquerda, eu pela direita… Ah, por nada.',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva… Hum, é chuva. Nem tinha reparado.',
        'Me avisaram pra vestir a capa. He, ainda bem.',
        'Cada gota soa diferente ao cair. Preciso descobrir por quê.',
        'Caderno na capa. Por ora, guardo tudo na cabeça.',
        'A poça segue o relevo. Este pátio é irregular.',
        'Chuva até a tarde? Qual a evidência? Nuvens? Faz sentido.',
        'A lupa embaça na chuva. Difícil enxergar assim.',
        'Tô na poça?… Ah, por isso meu pé esfriou.',
        'A chuva ajuda na concentração. Comigo, ao menos.',
        'Quando passar, quero ver o que brotou na terra.',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quero {item}. … Já verifiquei a conclusão.',
        'Hum… Tô pensando, sobretudo em {item}.',
        'Anotei {item} com três interrogações.',
        'Com {item}, dá pra testar a ideia. Acho.',
        'He… Confesso que hoje só penso em {item}.',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, passou direto. Aquele presente tem seu nome.',
        'O pacote de cordão azul está aqui há horas. Vem buscar!',
        'Está com as mãos livres? Seu presente. Só solto quando segurar bem.',
        'Lembro da sua cor preferida. Abra o presente e veja.',
        'Seu presente está aqui. Depois que pegar, vou atender os clientes.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Reconheci seus passos. Você sempre raspa o pé duas vezes na soleira.',
        'Me dá a mão. Já ensinei este nó, né?… Tá, ensino de novo.',
        'Vire a etiqueta azul pra fora, assim veem de longe. Já virei a sua.',
        'A cadeira está livre, senta. Fico com dor nas pernas só de ver você em pé.',
        'Sua letra estava minúscula da última vez. Ainda bem que conheço.',
        'Que sola molhada! Use o pano da porta pra não cair na minha frente.',
        'Espera, a ponta do pacote espeta. Vou dobrar pra dentro… Pronto, aqui.',
        'Não espiei a carta. O lacre quase abriu. Só apertei pra fechar.',
        'Testei o nó que você ensinou. Ficou bem firme… Só vou dizer uma vez.',
        'Voltou? O chá estava pelando. Deixei uma xícara esfriando pra você.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'A destinatária é Cili?… Ah, sou eu. Li no automático. Obrigada.',
        'Você me deu de repente. Achei que fosse uma entrega. Deixe eu pegar direito.',
        'No balcão todo mundo vai mexer. Não quero isso. Me dá.',
        'Pronto, recebi. Vai devagar, ainda nem agradeci.',
        'Você fez todo esse desvio por mim? Entre e tome uma água antes de ir.',
        'Tem bom gosto. … Gostei mesmo. Vou levar pra casa.',
        'Quem disse que não gostei? Limpei a mesa agora, ela ainda está molhada.',
        'Você escolheu? Por isso é diferente das coisas da estante. Gostei.',
        'Qual o problema de esconder na gaveta? Lá guardo minhas coisas pessoais.',
        'Já peguei o presente. Por que está rindo?… Tá, também estou feliz.',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É isso!… Falei tão alto assim? Faz dias que estou procurando.',
        'Eu só comentei uma vez, do outro lado do balcão. Lembrou até do resmungo?',
        'Me dá, não levanta tanto! Quem quer isso está bem aqui na sua frente.',
        'Reservei aquele canto da gaveta pra ele. Tá, você acertou. Esperei muito.',
        'Eu ia agradecer com calma. Olha, até virei a etiqueta de cabeça pra baixo.',
        'Nem pergunta se gostei. Olha direito, meu sorriso não está óbvio?',
        'Como encontrou? O caminho era bom?… Senta perto, conta desde o início.',
        'Já posso guardar o papel do desejo. Vou escrever seu nome no verso.',
        'Não troco por nada. Você escolheu de propósito pra mim. Precisa perguntar?',
        'Era o que eu mais queria. Obrigada. … Isso eu topo repetir.',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Deixei aquele pacote pra você. Leva, senão vou continuar pensando nisso.',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Deixei a ponta do cordão pra fora. É só puxar. … Depois me diga se gostou.',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim pegar sol. … Os pacotes já estão todos amarrados.',
        'Que nó feio na porta do curral. Refiz de passagem.',
        'A lona da carga ficou aberta… Tá, eu vou fechar.',
        'O vento virou sua gola. Fica quieto, eu ajeito.',
        'Tá me seguindo por quê?… Tá bom, vamos juntos.',
        'Flores de alguém abriram. O cheiro chega ao balcão.',
        'A melhor pedra pra sentar é a do viveiro. Você sabe, né?',
        'Eu lá ia ficar te esperando. Só saí por acaso.',
        'Trouxe uma bala. Só uma. … Toma.',
        'As etiquetas das caixas vieram tortas. Me dá agonia.',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Cobri a carga antes de sair. Para de se preocupar.',
        'Meu capuz tá torto?… Por que não avisou antes?',
        'De novo sem capa? Anda, chega mais pra cá.',
        'Entrega demora na chuva. O que digo se o cliente cobrar?',
        'Olha as poças. Pisa onde pisei e não fica pra trás.',
        'Chuva batendo nos pacotes… Até aperta o peito.',
        'Dei nó duplo na capa. O vento não leva. E a sua?',
        'Chuva é até gostosa. … Eu não falei em ficar mais.',
        'Troca esse sapato quando chegar. Não vá resfriar.',
        'Um chá no balcão depois da chuva?… Já vou estar lá.',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nem tô pensando em {item}… Tá, só um pouco.',
        'Anotei {item}. … Não lê em voz alta!',
        'Tem um canto na gaveta. Reservei pra {item}.',
        'Com {item}, capricho no laço.',
        'O que eu quero? {item}. … Não repito.',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Passe aqui antes de ir. Eu prometi um presente pra você.',
        'Lacrei seu presente. Seu nome está no campo do destinatário.',
        'Seu presente está embaixo do balcão. Vou entregar em mãos.',
        'Lembro do seu último presente. Não esqueci de retribuir.',
        'Seu presente está pronto. Venha quando puder, vou esperar.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou. Sente-se, guardei a cadeira pra você.',
        'Pode falar com calma. Vou deixar a pasta de pedidos aberta.',
        'Uma senhora falou meia hora comigo. No fim, só queria um saco de sal.',
        'Vai chover à tarde. Vou esticar a lona mais uma vez.',
        'A água borrou este pedido. Preciso conferir com o cliente.',
        'O lote de ontem chegou na hora. Fiquei aliviado.',
        'Pode falar, estou ouvindo.',
        'Uma criança perguntou pelo pacote. Ainda não chegou, então esperei junto.',
        'Você está falando pouco hoje. Está com cansaço?',
        'Acabou a cera dos lacres. Preciso repor à tarde.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim?… Obrigado. Deixe eu pôr a pasta de lado.',
        'Achei que você vinha fazer um pedido. Obrigado.',
        'Sim, aceito.',
        'Obrigado. Vou pôr no peitoril em casa.',
        'Você embrulhou com cuidado. Vou abrir com cuidado também.',
        'Que atenção vir até aqui. Sente-se um pouco antes de ir.',
        'Obrigado. … Acho que vou sair do trabalho sorrindo hoje.',
        'Que coisa boa. Obrigado.',
        'Você escolheu?… Gostei muito.',
        'Obrigado. Vou lembrar que foi você quem me deu.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Isso… como você…',
        'E-eu ia dizer o quê?',
        'É isso. … Esperei tanto tempo.',
        'Desculpe, fiquei… sem palavras.',
        'Só mencionei uma vez. Você lembrou.',
        'O que eu queria na infância nunca veio. Desta vez… veio.',
        'Obrigado. Eu… obrigado.',
        'Deixe eu olhar um pouco, só um pouco.',
        'Preciso sentar. … Sente-se também.',
        'Vou ter de fazer os pedidos com mais calma hoje.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Lacrei seu presente. Está esperando por você.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Já está nas suas mãos. … Que bom.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim andar. A pasta ficou no balcão. Raro ter mão livre.',
        'Não há pressa. Se quiser falar, eu escuto com calma.',
        'Vejo o carrinho e já lembro qual carga precisa sair.',
        'Tem um barco no mar. Deve estar voltando de uma entrega.',
        'Uma ovelha berrou pra mim. Esperei que acabasse e saí.',
        'Esta é a trilha que as carroças mais usam.',
        'Saiu o sol. Hoje a carga pode ir sem lona.',
        'Tem trabalhado demais? Lembre de descansar um pouco.',
        'Saíram mais caixas do armazém. A tarde vai ser corrida.',
        'O viveiro é calmo. Bom lugar pra pensar no que dizer.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Choveu. Já conferi a lona duas vezes antes de sair.',
        'A gola da sua capa tá solta. Deixa eu abotoar.',
        'Na chuva a entrega demora. Vou avisar os clientes antes.',
        'Sem pressa, na chuva se anda devagar. Eu vou com você.',
        'A carroça espirra água. Fique mais pra dentro.',
        'A chuva tá alta. Não ouvi bem. Pode repetir, por favor?',
        'A chuva está firme. Deve ir até o fim da tarde.',
        'Menos pedidos na chuva. Vou repor os lacres de cera.',
        'Molhou o sapato? Tem um pano seco atrás do balcão.',
        'O pátio fica tão quieto na chuva. Bom ouvir você assim.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Vou dizer por inteiro: gostaria de {item}.',
        'Sem pressa. Quando puder, queria {item}.',
        'Já faz um tempo que espero por {item}.',
        '… {item}. Desculpe, só pensei em voz alta.',
        'Com {item}, meu dia já estaria ganho.',
      ],
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Seu presente! É de graça, pode pegar!',
        'Ei, guardei seu presente. Não precisa fazer cerimônia.',
        'Está no alto da estante. O que fica ali não está à venda.',
        'Vem, seu presente! Desta vez eu pago do meu bolso, ha!',
        'Trouxe seu presente lá do norte. Vem pegar!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou! O que vai olhar hoje? Aqui o preço é justo.',
        'Este? Faço pelo preço de custo, mas não conta pra ninguém.',
        'Tentaram me passar cobre por prata. Ha, acharam que eu era cega?',
        'Andei três dias. Até a sola do sapato ficou fina.',
        'Pela sua cara, gostou de algo. Pode falar!',
        'Choveu muito no norte. Muita mercadoria ficou mais cara.',
        'Quer pechinchar? Claro, faço questão de ouvir sua oferta.',
        'Ei, senta um pouco. Também estou descansando os pés.',
        'Toque neste pano. É tecido de qualidade, juro.',
        'Abri cedo e já fiz três vendas!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Ha, não precisa de troco, né?',
        'Valeu! Você vai direto ao ponto, gosto disso.',
        'Que coisa boa! Esta não vai pra prateleira.',
        'Opa, melhor que os da minha prateleira.',
        'Aceito! Na próxima, arredondo o preço pra baixo.',
        'Obrigada! Eu estava precisando. Como você sabia?',
        'Um presente surpresa? Ha, preciso conferir se é legítimo.',
        'Tá, fico com este. Não vou vender.',
        'Obrigada. Valeu a pena a viagem.',
        'Você tem bom olho. Venha me ajudar a comprar mercadoria um dia.',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa! É isso! Onde você garimpou?',
        'Passei por três vilas e não achei!',
        'Olha só! Você garimpa melhor do que eu, que vivo de vender!',
        'Espera, deixa eu ver… É legítimo! De verdade!',
        'Não vendo por preço nenhum!',
        'Ha, ha! Vou fechar a barraca por hoje. Chega de vendas!',
        'E-eu realmente fiquei sem reação.',
        'Lembrou do que eu falei? Eu mesma quase esqueci!',
        'Certo, agora somos amigos de verdade.',
        'Obrigada! Vou guardar bem pra não estragar na viagem.',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está comigo. Vem pegar!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segura firme! É de graça, pode ficar tranquilo!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tem gente na banca. Vim dar uma volta e sondar os preços.',
        'O que tem aqui no pátio dá um bom preço na cidade.',
        'A lã tá boa este ano. Bati o olho e já vi.',
        'Chegou barco do mar. Vou ver o que trouxeram de bom.',
        'A carga da mina vale o dobro no norte. Palavra minha.',
        'Para de só me seguir. Diz logo o que quer comprar.',
        'Já rodei muita estrada. Este pátio é dos melhores.',
        'Quiseram baixar meu preço. Ha! Nem pensar.',
        'Volto pelo leste. Dizem que falta material bom por lá.',
        'Sol bom. Vou arejar a mercadoria pra realçar a cor.',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva. Cobri a banca com lona. Tá tudo lá.',
        'Venda cai na chuva. Bom pra descansar as pernas.',
        'Troquei por esta capa no sul. Não passa água. Boa peça.',
        'Estrada ruim na chuva. Adiei a próxima viagem.',
        'Sem capa? Faço uma baratinha pra você… Brincadeira.',
        'Choveu, tem mercadoria que sobe de preço. Eu sei qual.',
        'Fuja da poça. Sapato molhado não rende estrada.',
        'Quem compra na chuva quer mesmo. Faço preço justo.',
        'Nessa vida, andei mais na chuva do que no sol.',
        'Quando parar, abro o lote novo. Você escolhe primeiro.',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Vem ver! Produto bom acaba rápido. Não perde a vez!',
          'Não só olha! Pega na mão pra sentir a qualidade!',
          'Ei, você aí! É com você mesmo! Vem dar uma olhada!',
          'Preço à vista, justo pra todo mundo! Sem enrolação!',
          'Pra chamar cliente, tem que ter voz alta e olho vivo.',
          'Já olhou pra cá três vezes. Ainda vem comprar.',
          'Me ajuda a chamar gente? Te dou dez por cento! Hahaha!',
          'Acabou de chegar do norte! São só estas peças aqui!',
          'O braço cansou, mas eu aceno. Cliente gosta de animação.',
          'Ei, quem tá passando! Pode olhar sem comprar!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Vou direto: hoje eu quero {item}!',
        'Rodei três vilas atrás de {item}. Você tem?',
        'Bati o olho em {item} e já quis levar!',
        'Sem rodeios: tem {item}? Eu quero.',
        'Quero levar {item} antes de voltar.',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Pesei seu presente. A porção é boa. Pode pegar.',
        'Tenho um presente pra você. É de graça, nem precisa pechinchar.',
        'Seu presente está no caixote. Minha balança está em cima.',
        'Venha pegar antes que eu me apegue demais.',
        'Seu presente está pronto. Pegue quando passar.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa, chegou. Acabei de limpar a balança. Olha como brilha.',
        'O tempo está bom. Os negócios… mais ou menos. Ha.',
        'Já se pesou?… Estou brincando.',
        'Peguei chuva na viagem. Eu e a balança nos abrigamos sob uma árvore.',
        'Quer isso? Sem pressa, examine bem antes de decidir.',
        'Sente-se. Tenho chá, mas já esfriou.',
        'Ontem quiseram negociar com um peso falso. Mandei embora.',
        'Esta balança me acompanha há dez anos. É mais precisa que eu.',
        'Quer perguntar algo? Conto tudo o que sei.',
        'Ha, voltou! Sentiu falta de mim ou das mercadorias?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Tenho de pesar… Brincadeira, obrigado.',
        'Coisa boa. Valeu.',
        'Até a balança se espantou. É raro eu ganhar presentes.',
        'Obrigado. Vou pôr no fundo da caixa. Não vendo.',
        'Boa escolha. Você tem olho de comerciante.',
        'Aceito. Da próxima vez, deixo o chá quentinho.',
        'Obrigado. … Desta vez sem brincadeira.',
        'Agora te devo um favor. Pode deixar, fica na conta.',
        'Muito bom. O peso está no ponto.',
        'Obrigado. Vou guardar e levar nas viagens.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ha… Onde você achou isso?',
        'Procurei por anos. Você achou num instante.',
        'Normalmente sou bom de conversa. Hoje não sai nada.',
        'Preciso pesar… Deixa, dá pena pôr na balança.',
        'Obrigado. … Preciso de um momento.',
        'Eu ia procurar na próxima viagem pro sul.',
        'Lembrou daquilo que eu disse de passagem?',
        'Certo, certo. Hoje a bebida é por minha conta.',
        'Vou pendurar ao lado da balança pra ver todo dia.',
        'Tá, você ganhou. Fiquei sem palavras.',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente está no caixote. Venha buscar.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Segure firme. É pesado.',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Deixei a balança de olho na banca. Vim dar uns passos.',
        'Olha a ovelha. Tá bem gorda. … Mas animal vivo não compro.',
        'Quanto carrega o carrinho? Sei quase no olho.',
        'Brisa do mar. Já tá na hora de limpar o sal da balança.',
        'Uma volta aqui descansa mais que um dia na estrada.',
        'Você aí. Eu tinha uma coisa pra contar… Esqueci.',
        'A colheita cresceu por igual. Dá pra vender sem escolher.',
        'Mercadoria nova no armazém? Reconheço os passos.',
        'O sol aquece a balança e a mim. Até a voz fica suave.',
        'Vai devagar, na minha idade… Brincadeira, não sou velho.',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Três panos na balança. Tá mais agasalhada do que eu.',
        'Remendei a capa velha duas vezes. Aguenta bem.',
        'Na chuva ninguém viaja. Dá pra dar folga aos negócios.',
        'Chuva certinha. Igual na balança, nem mais nem menos.',
        'Piso liso. Vá devagar. Se a balança cair, eu sofro.',
        'Na chuva dá pra conversar. Ninguém tem pressa.',
        'O céu na poça é bonito… Pena que não dá pra vender.',
        'Preço oscila na chuva. Já tô pesando isso na cabeça.',
        'Se molhou? Vem pra baixo da lona da minha banca.',
        'Quando parar, vou esperar a lama secar antes de sair.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Venha ver a mercadoria. Sem pressa, olhe bem.',
          'A balança é justa. Pode pesar você mesmo.',
          'Não tenha vergonha. Olhar não custa nada.',
          'Vai com calma… Opa, que tal voltar pra ver?',
          'Chamar cliente é como polir a balança. Pede paciência.',
          'Chegou coisa nova. Só estas peças. Acabou, acabou. Ha.',
          'Você aí, de onde te conheço?… Brincadeira. Vem sentar.',
          'Acenei um tempão e só veio conhecido. Tá bom também.',
          'Preço justo e peso certo. Digo isso faz dez anos.',
          'Dia bom, muita gente. Minha mão nem descansa.',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Papo à toa… Ou melhor, sério: quero {item}.',
        'Tem lugar pra {item} ao lado da balança.',
        'Procuro {item} faz anos. Até lembrei hoje.',
        'Sem pechincha. Só queria {item}.',
        'Adivinha o que quero levar? {item}. Juro.',
      ],
    },
  },
};
