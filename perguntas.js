const PERGUNTAS = [
  {
    texto: "1. Um obstáculo bloqueia completamente o seu caminho. Qual é a sua reação mais instintiva?",
    opcoes: [
      { texto: "Atravessar na força bruta sem perder tempo.", valores: [10, 0, 4, 0, -2, 0] },
      { texto: "Avaliar o ponto fraco estrutural para derrubá-lo com um golpe preciso.", valores: [5, 0, 2, 0, 5, 0] },
      { texto: "Contornar o bloqueio usando o ambiente a seu favor.", valores: [-4, 0, 0, 0, 6, 0] },
      { texto: "Encontrar uma brecha invisível ou manipular o próprio obstáculo.", valores: [-8, 0, -2, 0, 8, 2] }
    ]
  },
  {
    texto: "2. Em um confronto direto, o que mais intimida o seu oponente?",
    opcoes: [
      { texto: "A pressão física esmagadora e a ferocidade dos seus ataques.", valores: [10, 2, 3, 0, -3, 0] },
      { texto: "A sensação de que qualquer erro será punido instantaneamente.", valores: [6, 4, 2, 0, 4, 0] },
      { texto: "Não conseguir prever de onde virá o próximo movimento.", valores: [-3, 3, 0, 0, 7, 2] },
      { texto: "Perceber tarde demais que já caiu em uma armadilha.", valores: [-8, -2, -2, 0, 9, 4] }
    ]
  },
  {
    texto: "3. Qual dessas ferramentas representa melhor a sua forma de resolver problemas?",
    opcoes: [
      { texto: "Uma marreta pesada capaz de demolir paredes.", valores: [10, -2, 2, 0, -3, 0] },
      { texto: "Uma espada afiada que exige precisão e ritmo.", valores: [5, 5, 2, 0, 3, 0] },
      { texto: "Um jogo de chaves mestras para abrir qualquer porta.", valores: [-5, 0, -2, 0, 7, 2] },
      { texto: "Fios invisíveis que mudam o rumo das coisas sem ninguém notar.", valores: [-9, 0, -3, 0, 8, 5] }
    ]
  },
  {
    texto: "4. Quando você decide agir, qual é o impacto que busca causar?",
    opcoes: [
      { texto: "Um impacto avassalador que encerra a situação na hora.", valores: [9, 3, 4, 0, -2, 0] },
      { texto: "Um golpe firme que deixa claro quem está no controle.", valores: [6, 2, 3, 0, 2, 0] },
      { texto: "Uma mudança gradual que enfraquece a resistência aos poucos.", valores: [-4, -2, -3, 0, 6, 2] },
      { texto: "Uma alteração sutil nas regras do jogo sem confronto aberto.", valores: [-8, 0, -4, 0, 8, 6] }
    ]
  },
  {
    texto: "5. Se você precisasse abrir um cofre trancado sem a senha, o que faria?",
    opcoes: [
      { texto: "Arrancaria a porta do cofre na força pura.", valores: [10, 1, 4, 0, -3, 0] },
      { texto: "Usaria calor ou corte concentrado nas dobradiças.", valores: [6, 1, 2, 0, 3, -2] },
      { texto: "Ouviria os cliques internos da fechadura com paciência.", valores: [-5, -2, 1, 0, 8, 0] },
      { texto: "Faria o conteúdo atravessar a parede do cofre sem abri-lo.", valores: [-8, 0, -1, 0, 5, 8] }
    ]
  },
  {
    texto: "6. Como você lida com alguém que tenta intimidá-lo?",
    opcoes: [
      { texto: "Respondo com uma demonstração de força muito superior.", valores: [10, 2, 4, 0, -2, 0] },
      { texto: "Encaro firmemente sem recuar um milímetro.", valores: [6, 0, 3, 3, 1, 0] },
      { texto: "Desvio a atenção da pessoa com ironia e inteligência.", valores: [-5, 2, -1, 0, 7, 0] },
      { texto: "Deixo que a própria arrogância dela cause sua queda.", valores: [-8, -2, -3, 0, 9, 2] }
    ]
  },
  {
    texto: "7. Qual tipo de ataque parece mais eficiente para você?",
    opcoes: [
      { texto: "Uma rajada implacável de golpes pesados.", valores: [10, 4, 4, 0, -2, 0] },
      { texto: "Um único impacto concentrado com potência máxima.", valores: [8, 1, 3, 0, 2, 0] },
      { texto: "Vários pequenos efeitos acumulados que minam o alvo.", valores: [-5, 1, -3, 0, 6, 2] },
      { texto: "Um efeito silencioso que age por dentro sem deixar marcas.", valores: [-9, 0, -4, 0, 8, 5] }
    ]
  },
  {
    texto: "8. Em um jogo de estratégia ou tabuleiro, qual é o seu estilo?",
    opcoes: [
      { texto: "Ofensiva total: destruir as peças principais do oponente rápido.", valores: [9, 3, 3, 0, -2, 0] },
      { texto: "Dominar o centro do tabuleiro com peças fortes.", valores: [6, 0, 2, 2, 3, 0] },
      { texto: "Controlar os flancos e limitar os movimentos do rival.", valores: [-4, -1, -2, 0, 7, 0] },
      { texto: "Montar uma armadilha escondida que vence em um lance.", valores: [-8, -2, -3, 0, 9, 3] }
    ]
  },
  {
    texto: "9. O que acontece quando você perde a paciência?",
    opcoes: [
      { texto: "Explodo com intensidade e imponho respeito imediato.", valores: [10, 3, 4, 0, -4, 0] },
      { texto: "Fico extremamente direto e cortante nas minhas ações.", valores: [6, 2, 2, 0, 1, 0] },
      { texto: "Fico ainda mais frio, quieto e calculista.", valores: [-4, -2, -1, 0, 8, 1] },
      { texto: "Planejo silenciosamente como virar o jogo por completo.", valores: [-7, -3, -3, 0, 9, 3] }
    ]
  },
  {
    texto: "10. Se você pudesse destruir apenas uma coisa em uma batalha, o que escolheria?",
    opcoes: [
      { texto: "A defesa física e a resistência do adversário.", valores: [10, 1, 4, 0, -1, 0] },
      { texto: "A arma ou o recurso principal que ele usa.", valores: [5, 3, 2, 0, 5, 0] },
      { texto: "A visão ou a percepção que ele tem do ambiente.", valores: [-5, 1, -2, 0, 7, 3] },
      { texto: "A confiança e o equilíbrio psicológico dele.", valores: [-8, -1, -3, 0, 8, 4] }
    ]
  },
  {
    texto: "11. Diante de uma situação de perigo repentino, como você reage?",
    opcoes: [
      { texto: "Meu corpo se move antes mesmo de eu terminar de pensar.", valores: [2, 10, 2, 0, -2, 0] },
      { texto: "Respondo em frações de segundo com total foco.", valores: [2, 8, 1, 0, 3, 0] },
      { texto: "Mantenho a calma, observo e escolho o momento certo.", valores: [0, -5, -1, 0, 6, 0] },
      { texto: "Deixo o oponente agir primeiro para usar o impulso dele contra ele.", valores: [-2, -8, -2, 0, 8, 2] }
    ]
  },
  {
    texto: "12. Como você costuma lidar com prazos, tarefas ou decisões importantes?",
    opcoes: [
      { texto: "Faço tudo em uma explosão intensa de energia e rapidez.", valores: [3, 9, 0, 0, -3, 0] },
      { texto: "Mantenho um ritmo acelerado e constante até terminar.", valores: [1, 6, 0, 0, 2, 0] },
      { texto: "Avanço passo a passo, sem pressa, garantindo que nada falhe.", valores: [0, -6, -3, 0, 5, 0] },
      { texto: "Espero pacientemente até que todas as peças se alinhem.", valores: [-2, -9, -4, 0, 7, 3] }
    ]
  },
  {
    texto: "13. Em uma discussão acalorada, qual é a sua postura?",
    opcoes: [
      { texto: "Rebato imediatamente com argumentos rápidos e contundentes.", valores: [3, 9, 2, 0, 0, 0] },
      { texto: "Corto o assunto pela raiz antes que vire perda de tempo.", valores: [4, 7, 1, 0, 2, 0] },
      { texto: "Escuto tudo em silêncio e respondo apenas no final.", valores: [-1, -6, -1, 0, 6, 0] },
      { texto: "Não entro no ritmo do outro; conduzo a conversa devagar.", valores: [-3, -8, -2, 0, 7, 2] }
    ]
  },
  {
    texto: "14. O que você prefere em uma competição?",
    opcoes: [
      { texto: "Velocidade pura: vencer antes que o adversário consiga respirar.", valores: [2, 10, 2, 0, 0, 0] },
      { texto: "Reflexos afiados para desviar e contra-atacar no limite.", valores: [1, 8, 1, 0, 4, 0] },
      { texto: "Resistência e constância para vencer pelo cansaço.", valores: [2, -6, -4, 0, 3, 0] },
      { texto: "Controle absoluto do tempo e do ritmo da disputa.", valores: [0, -7, -2, 0, 7, 6] }
    ]
  },
  {
    texto: "15. Quando surge uma oportunidade rara, qual é a sua atitude?",
    opcoes: [
      { texto: "Agarro na mesma hora sem hesitar um segundo.", valores: [2, 10, 2, 0, -2, 0] },
      { texto: "Faço uma leitura rápida e ajo antes da maioria.", valores: [1, 7, 1, 0, 3, 0] },
      { texto: "Analiso os riscos ocultos antes de dar o primeiro passo.", valores: [-1, -6, -1, 0, 6, 0] },
      { texto: "Espero outros testarem o terreno primeiro para agir com certeza.", valores: [-2, -9, -3, 0, 8, 1] }
    ]
  },
  {
    texto: "16. Como você se sente quando precisa esperar muito tempo por algo?",
    opcoes: [
      { texto: "Extremamente inquieto; prefiro fazer acontecer logo.", valores: [3, 9, 2, 0, -2, 0] },
      { texto: "Procuro algo para acelerar o processo enquanto espero.", valores: [1, 6, 0, 0, 2, 0] },
      { texto: "Fico tranquilo; sei que tudo tem a hora certa.", valores: [0, -6, -2, 2, 4, 0] },
      { texto: "Uso a espera como vantagem para preparar tudo em silêncio.", valores: [-2, -9, -3, 0, 8, 2] }
    ]
  },
  {
    texto: "17. Em um combate de espadas ou artes marciais, qual seria seu estilo?",
    opcoes: [
      { texto: "Cortes múltiplos tão rápidos que parecem simultâneos.", valores: [3, 10, 3, 0, 1, 0] },
      { texto: "Movimentação ágil para esquivar e atingir pontos vitais.", valores: [1, 8, 2, 0, 4, 0] },
      { texto: "Postura defensiva sólida esperando uma abertura.", valores: [2, -6, 2, 5, 4, 0] },
      { texto: "Movimentos mínimos, lentos e inevitáveis.", valores: [1, -8, -1, 2, 7, 3] }
    ]
  },
  {
    texto: "18. Como funciona a sua mente durante um momento caótico?",
    opcoes: [
      { texto: "Acelera no máximo e dispara várias reações em cadeia.", valores: [2, 9, 1, 0, 1, 0] },
      { texto: "Fica super alerta e reage instantaneamente a cada estímulo.", valores: [1, 8, 1, 0, 3, 0] },
      { texto: "Desacelera o ambiente ao redor para enxergar com clareza.", valores: [0, -6, 0, 0, 7, 3] },
      { texto: "Permanece completamente imóvel enquanto o caos passa.", valores: [-1, -9, -2, 3, 7, 2] }
    ]
  },
  {
    texto: "19. Qual dessas frases combina mais com o seu ritmo de vida?",
    opcoes: [
      { texto: "Quem bate primeiro e mais rápido define o resultado.", valores: [4, 10, 3, 0, -2, 0] },
      { texto: "Agilidade e adaptação vencem qualquer rigidez.", valores: [1, 7, 1, 0, 4, 0] },
      { texto: "Devagar e sempre se chega mais longe sem erros.", valores: [0, -6, -2, 3, 5, 0] },
      { texto: "A paciência é uma arma mais letal que a pressa.", valores: [-2, -9, -3, 0, 8, 2] }
    ]
  },
  {
    texto: "20. Se um projétil viesse na sua direção agora, o que você faria?",
    opcoes: [
      { texto: "Interceptaria ou rebateria no ar no último milissegundo.", valores: [4, 10, 3, 0, 2, 0] },
      { texto: "Esquivaria com um movimento explosivo para o lado.", valores: [1, 8, 2, 0, 2, 0] },
      { texto: "Já teria saído da linha de tiro segundos antes.", valores: [-1, -5, -2, 0, 8, 0] },
      { texto: "Redirecionaria a trajetória dele sem precisar correr.", valores: [-2, -6, -1, 0, 6, 7] }
    ]
  },
  {
    texto: "21. Onde você prefere estar quando algo importante está acontecendo?",
    opcoes: [
      { texto: "Na linha de frente, resolvendo tudo com as próprias mãos.", valores: [4, 2, 10, 0, 0, 0] },
      { texto: "Perto o suficiente para intervir imediatamente se precisar.", valores: [2, 2, 6, 0, 2, 0] },
      { texto: "Em uma posição elevada ou afastada, observando o todo.", valores: [-2, 0, -7, 0, 6, 0] },
      { texto: "Totalmente fora de vista, deixando minhas ações trabalharem por mim.", valores: [-4, -2, -10, 0, 7, 3] }
    ]
  },
  {
    texto: "22. Como você prefere proteger alguém que considera importante?",
    opcoes: [
      { texto: "Ficando literalmente na frente da pessoa como um escudo.", valores: [5, 2, 10, 4, 0, 0] },
      { texto: "Acompanhando cada passo dela de perto para eliminar ameaças.", valores: [3, 3, 7, 2, 2, 0] },
      { texto: "Vigiando o perímetro à distância para neutralizar perigos antes.", valores: [-1, 0, -7, 2, 6, 0] },
      { texto: "Deixando uma marca ou proteção que age sozinha se houver risco.", valores: [-3, -2, -9, 3, 7, 4] }
    ]
  },
  {
    texto: "23. Qual tipo de estratégia te deixa mais confortável?",
    opcoes: [
      { texto: "Combate corpo a corpo, olho no olho, sem intermediários.", valores: [5, 3, 10, 0, -1, 0] },
      { texto: "Manter uma distância curta para atacar e recuar rápido.", valores: [2, 4, 5, 0, 3, 0] },
      { texto: "Atuar de longe, onde o oponente não consegue me alcançar.", valores: [-2, 0, -8, 0, 6, 0] },
      { texto: "Enviar algo independente para cumprir a missão enquanto sigo seguro.", valores: [-3, -3, -10, 0, 7, 2] }
    ]
  },
  {
    texto: "24. Como você lida com ambientes desconhecidos ou hostis?",
    opcoes: [
      { texto: "Entro sem hesitar e enfrento o que aparecer na minha frente.", valores: [4, 2, 9, 0, -2, 0] },
      { texto: "Avanço com cautela, mantendo a guarda alta a cada passo.", valores: [2, 1, 5, 0, 4, 0] },
      { texto: "Mapeio toda a área de longe antes de colocar os pés lá dentro.", valores: [-2, -1, -7, 0, 7, 0] },
      { texto: "Exploro o local indiretamente, sem expor minha presença.", valores: [-4, -2, -10, 0, 8, 3] }
    ]
  },
  {
    texto: "25. Em uma equipe de resgate ou infiltração, qual função você escolheria?",
    opcoes: [
      { texto: "Vanguarda: arrombar portas e segurar os inimigos de frente.", valores: [5, 2, 10, 3, -1, 0] },
      { texto: "Escolta: ficar colado no objetivo garantindo segurança total.", valores: [3, 2, 7, 4, 2, 0] },
      { texto: "Atirador de elite: dar cobertura do alto de um prédio.", valores: [1, 1, -8, 0, 7, 0] },
      { texto: "Operador remoto: controlar drones ou armadilhas a quilômetros.", valores: [-3, -2, -10, 0, 8, 2] }
    ]
  },
  {
    texto: "26. O que você acha de delegar tarefas para outra pessoa ou mecanismo?",
    opcoes: [
      { texto: "Detesto; se quero algo bem feito, eu mesmo vou lá e faço.", valores: [4, 2, 10, 0, -1, 0] },
      { texto: "Prefiro supervisar de perto cada detalhe enquanto acontece.", valores: [2, 1, 6, 0, 3, 0] },
      { texto: "Dou instruções claras e acompanho o progresso à distância.", valores: [-1, 0, -6, 0, 6, 0] },
      { texto: "Crio sistemas autônomos que executam tudo sozinhos.", valores: [-3, -2, -10, 0, 8, 3] }
    ]
  },
  {
    texto: "27. Se um inimigo está fugindo de você, qual é sua reação?",
    opcoes: [
      { texto: "Corro atrás dele até alcançá-lo e derrubá-lo pessoalmente.", valores: [4, 5, 9, 0, -1, 0] },
      { texto: "Fecho a distância rapidamente usando atalhos.", valores: [2, 4, 6, 0, 3, 0] },
      { texto: "Disparo algo de longo alcance para acertá-lo antes que suma.", valores: [1, 2, -8, 0, 6, 0] },
      { texto: "Não preciso correr; o que deixei nele vai rastreá-lo sozinho.", valores: [-2, -2, -10, 0, 7, 4] }
    ]
  },
  {
    texto: "28. Como você prefere influenciar um grupo ou ambiente?",
    opcoes: [
      { texto: "Com minha presença física marcante bem no meio de todos.", valores: [4, 1, 9, 2, 0, 0] },
      { texto: "Conversando diretamente cara a cara com cada pessoa.", valores: [1, 1, 6, 1, 3, 0] },
      { texto: "Enviando sinais, mensagens ou recursos de fora da cena.", valores: [-2, 0, -7, 0, 6, 1] },
      { texto: "Alterando o ambiente inteiro sem que ninguém saiba onde estou.", valores: [-4, -2, -10, 0, 8, 4] }
    ]
  },
  {
    texto: "29. Qual é o seu maior medo em uma situação de conflito?",
    opcoes: [
      { texto: "Ficar longe demais e não conseguir agir com minhas próprias mãos.", valores: [3, 2, 9, 0, 0, 0] },
      { texto: "Ser pego desprevenido sem espaço para manobrar.", valores: [1, 2, 5, 0, 3, 0] },
      { texto: "Ser forçado a um combate corpo a corpo desvantajoso.", valores: [-2, 0, -8, 0, 6, 0] },
      { texto: "Ter minha localização real descoberta pelo inimigo.", valores: [-4, -1, -10, 0, 8, 2] }
    ]
  },
  {
    texto: "30. Qual dessas imagens representa melhor o seu poder ideal?",
    opcoes: [
      { texto: "Um guerreiro blindado lutando lado a lado comigo.", valores: [5, 3, 10, 3, 0, 0] },
      { texto: "Um guardião ágil orbitando a poucos metros ao meu redor.", valores: [2, 4, 6, 1, 3, 0] },
      { texto: "Uma tempestade ou enxame cobrindo todo um quarteirão.", valores: [-1, 1, -8, 0, 4, 2] },
      { texto: "Uma entidade implacável perseguindo um alvo do outro lado da cidade.", valores: [-2, -2, -10, 2, 6, 4] }
    ]
  },
  {
    texto: "31. Quando um aliado comete um erro grave no meio de um plano, o que você faz?",
    opcoes: [
      { texto: "Assumo o dano, reparo o estrago e coloco o time de pé novamente.", valores: [0, 0, 2, 10, 2, 0] },
      { texto: "Cubro a retaguarda dele para que tenha tempo de se recuperar.", valores: [2, 1, 3, 7, 3, 0] },
      { texto: "Ignoro o erro e foco em derrotar o inimigo antes que piore.", valores: [5, 3, 2, -6, 0, 0] },
      { texto: "Uso a situação como isca para lançar meu ataque mais letal.", valores: [6, 2, 1, -10, 5, 0] }
    ]
  },
  {
    texto: "32. Qual papel você naturalmente assume em um grupo?",
    opcoes: [
      { texto: "O pilar inabalável que sustenta, cura e mantém todos vivos.", valores: [1, -1, 2, 10, 2, 0] },
      { texto: "O guardião versátil que adapta defesa e ataque conforme o grupo.", valores: [2, 1, 2, 6, 4, 0] },
      { texto: "O atacante principal que abre caminho destruindo ameaças.", valores: [6, 3, 3, -6, 0, 0] },
      { texto: "O predador solitário focado apenas em eliminar o alvo.", valores: [5, 4, 1, -9, 3, 0] }
    ]
  },
  {
    texto: "33. Diante de uma derrota ou ferimento sério, qual é sua maior qualidade?",
    opcoes: [
      { texto: "Minha capacidade de regenerar, reconstruir e continuar de pé.", valores: [0, -2, 0, 10, 2, 2] },
      { texto: "Minha resistência absurda para suportar qualquer punição.", valores: [4, -2, 3, 8, 0, 0] },
      { texto: "Minha determinação de levar o adversário junto comigo.", valores: [6, 2, 3, -6, 0, 0] },
      { texto: "A frieza para sacrificar tudo em um último golpe decisivo.", valores: [7, 4, 2, -9, 3, 2] }
    ]
  },
  {
    texto: "34. O que você considera uma vitória verdadeira?",
    opcoes: [
      { texto: "Sair com todos os meus aliados vivos e ilesos.", valores: [0, 0, 2, 10, 2, 0] },
      { texto: "Proteger o que é importante, mesmo que eu saia ferido.", valores: [3, 0, 4, 8, 1, 0] },
      { texto: "Superar completamente a força do meu adversário.", valores: [6, 2, 3, -6, 0, 0] },
      { texto: "Aniquilar a ameaça de forma absoluta e irreversível.", valores: [8, 3, 2, -10, 2, 2] }
    ]
  },
  {
    texto: "35. Se você encontrasse um objeto quebrado de grande valor sentimental, o que faria?",
    opcoes: [
      { texto: "Dedicaria todo o tempo necessário para restaurá-lo perfeitamente.", valores: [0, -1, 2, 10, 3, 2] },
      { texto: "Transformaria os pedaços em algo novo e ainda mais resistente.", valores: [1, 0, 1, 7, 4, 3] },
      { texto: "Seguiria em frente; o que importa é o futuro, não o passado.", valores: [3, 2, 1, -5, 1, 0] },
      { texto: "Focaria apenas em punir quem destruiu o objeto.", valores: [7, 3, 3, -9, -1, 0] }
    ]
  },
  {
    texto: "36. Em jogos de RPG ou ação, qual classe mais combina com você?",
    opcoes: [
      { texto: "Suporte / Curandeiro que mantém a equipe imortal.", valores: [-2, 0, 0, 10, 4, 1] },
      { texto: "Paladino / Tanque que absorve todo o dano da linha de frente.", valores: [3, -2, 4, 9, 1, 0] },
      { texto: "Guerreiro Berserker focado em dano máximo sem escudo.", valores: [7, 3, 4, -7, -2, 0] },
      { texto: "Assassino de vidro: defesa zero, letalidade absoluta.", valores: [6, 6, 2, -10, 3, 0] }
    ]
  },
  {
    texto: "37. Como você reage quando alguém próximo está sofrendo ou desanimado?",
    opcoes: [
      { texto: "Faço de tudo para curar a dor e devolver a energia da pessoa.", valores: [0, 0, 3, 10, 2, 1] },
      { texto: "Fico ao lado dela oferecendo apoio firme até melhorar.", valores: [1, -1, 3, 7, 2, 0] },
      { texto: "Vou atrás de resolver o problema prático que causou isso.", valores: [4, 2, 2, -4, 3, 0] },
      { texto: "Vou tirar satisfações diretamente com quem fez mal a ela.", valores: [7, 3, 4, -8, -1, 0] }
    ]
  },
  {
    texto: "38. Qual característica define melhor a sua determinação?",
    opcoes: [
      { texto: "Sou impossível de derrubar; sempre me levanto e me curo.", valores: [1, -1, 2, 10, 1, 1] },
      { texto: "Tenho uma armadura mental e física que aguenta qualquer pressão.", valores: [3, -2, 3, 8, 2, 0] },
      { texto: "Ataco sem parar até não sobrar nada na minha frente.", valores: [6, 3, 3, -6, -1, 0] },
      { texto: "Queimo toda a minha energia de uma vez para vencer rápido.", valores: [7, 5, 2, -10, 0, 0] }
    ]
  },
  {
    texto: "39. Se você pudesse escolher entre dois aprimoramentos, qual pegaria?",
    opcoes: [
      { texto: "Regeneração instantânea e poder de restaurar qualquer coisa.", valores: [0, 0, 1, 10, 2, 3] },
      { texto: "Defesa impenetrável capaz de refletir qualquer impacto.", valores: [2, -2, 2, 9, 2, 1] },
      { texto: "Dobrar o poder ofensivo sacrificando toda a defesa.", valores: [8, 3, 3, -8, 0, 0] },
      { texto: "Um ataque único capaz de apagar qualquer alvo da existência.", valores: [9, 2, 2, -10, 1, 5] }
    ]
  },
  {
    texto: "40. No final de uma jornada difícil, o que mais te orgulha?",
    opcoes: [
      { texto: "Ter salvado vidas e reconstruído o que estava destruído.", valores: [0, 0, 2, 10, 2, 1] },
      { texto: "Ter aguentado firme quando todos achavam impossível.", valores: [3, -1, 3, 8, 1, 0] },
      { texto: "Ter vencido os oponentes mais fortes do caminho.", valores: [6, 2, 3, -6, 0, 0] },
      { texto: "Ter deixado minha marca destrutiva na história.", valores: [8, 3, 2, -9, 1, 2] }
    ]
  },
  {
    texto: "41. Como você toma decisões sob pressão extrema?",
    opcoes: [
      { texto: "Analiso cada variável friamente, calculando probabilidades.", valores: [-1, 0, -1, 0, 10, 2] },
      { texto: "Observo os detalhes do ambiente para improvisar uma tática.", valores: [0, 2, 0, 0, 8, 1] },
      { texto: "Confio na minha intuição e na força da minha determinação.", valores: [4, 3, 3, 0, -6, 0] },
      { texto: "Deixo a emoção e o instinto tomarem conta totalmente.", valores: [6, 4, 4, 0, -10, 0] }
    ]
  },
  {
    texto: "42. O que te dá mais satisfação ao vencer um desafio difícil?",
    opcoes: [
      { texto: "Saber que meu plano funcionou exatamente como eu previ.", valores: [-2, -2, -2, 0, 10, 2] },
      { texto: "Ter descoberto a fraqueza oculta que ninguém mais viu.", valores: [-1, 1, -1, 0, 8, 2] },
      { texto: "Ter superado meus próprios limites na raça e na coragem.", valores: [5, 2, 3, 0, -6, 0] },
      { texto: "Ter esmagado o obstáculo sem precisar de truques.", valores: [7, 3, 4, 0, -9, 0] }
    ]
  },
  {
    texto: "43. Se você tivesse uma habilidade complexa cheia de condições, como a usaria?",
    opcoes: [
      { texto: "Criaria combos e armadilhas milimétricas para forçar as condições.", valores: [-2, 0, -2, 0, 10, 4] },
      { texto: "Estudaria cada regra até dominar usos criativos e inesperados.", valores: [-1, 1, -1, 0, 8, 3] },
      { texto: "Preferiria algo direto que não dependesse de tantas regras.", valores: [4, 2, 2, 0, -7, -2] },
      { texto: "Ignoraria a teoria e testaria tudo no calor da batalha.", valores: [5, 4, 3, 0, -9, -1] }
    ]
  },
  {
    texto: "44. Quando algo sai completamente fora do planejado, o que acontece?",
    opcoes: [
      { texto: "Já tenho um plano B e C prontos para essa exata falha.", valores: [-1, 0, -1, 0, 10, 2] },
      { texto: "Reorganizo minha estratégia em segundos com base nos novos dados.", valores: [0, 3, 0, 0, 8, 1] },
      { texto: "Parto para o tudo ou nada com pura força de vontade.", valores: [5, 3, 3, 0, -7, 0] },
      { texto: "Aceito o caos e luto puramente pelo instinto de sobrevivência.", valores: [6, 4, 3, 0, -10, 0] }
    ]
  },
  {
    texto: "45. Como você identifica se alguém está mentindo para você?",
    opcoes: [
      { texto: "Pelas contradições lógicas e microexpressões que analiso.", valores: [-2, 0, 0, 0, 10, 1] },
      { texto: "Faço perguntas estratégicas para cercar a pessoa.", valores: [-1, 0, -1, 0, 8, 1] },
      { texto: "Sinto um aperto no estômago; meu instinto nunca falha.", valores: [2, 2, 2, 0, -6, 1] },
      { texto: "Não perco tempo investigando; confronto a pessoa na hora.", valores: [5, 3, 3, 0, -9, 0] }
    ]
  },
  {
    texto: "46. Qual é a sua maior vantagem ao enfrentar alguém mais forte que você?",
    opcoes: [
      { texto: "Minha mente estratégica que transforma a força dele em fraqueza.", valores: [-2, 0, -1, 0, 10, 2] },
      { texto: "Minha precisão cirúrgica para acertar onde dói mais.", valores: [1, 3, 1, 0, 8, 0] },
      { texto: "Minha teimosia absurda de nunca desistir.", valores: [4, 1, 3, 4, -6, 0] },
      { texto: "Minha fúria explosiva que supera limites físicos.", valores: [7, 4, 4, 0, -10, 0] }
    ]
  },
  {
    texto: "47. Como você organiza suas ideias antes de um projeto importante?",
    opcoes: [
      { texto: "Mapeio todas as etapas, riscos e métricas em detalhes.", valores: [-2, -2, -2, 0, 10, 1] },
      { texto: "Defino os pontos-chave e deixo margem para adaptação.", valores: [-1, 1, 0, 0, 7, 1] },
      { texto: "Vou fazendo conforme sinto que faz sentido na hora.", valores: [2, 2, 2, 0, -6, 0] },
      { texto: "Não planejo nada; mergulho de cabeça e resolvo no impulso.", valores: [4, 4, 3, 0, -10, 0] }
    ]
  },
  {
    texto: "48. Se você precisasse acertar um alvo minúsculo em movimento, como faria?",
    opcoes: [
      { texto: "Calcularia ângulo, vento e velocidade para um tiro perfeito.", valores: [0, 1, -3, 0, 10, 0] },
      { texto: "Ajustaria minha mira continuamente até travar no alvo.", valores: [1, 3, 0, 0, 8, 0] },
      { texto: "Dispararia uma chuva de ataques até algum acertar.", valores: [5, 4, 1, 0, -7, 0] },
      { texto: "Destruiria a área inteira onde o alvo está.", valores: [9, 2, 3, 0, -10, 0] }
    ]
  },
  {
    texto: "49. O que você acha de blefar em uma situação de alto risco?",
    opcoes: [
      { texto: "É uma arte matemática: controlo exatamente o que o outro pensa.", valores: [-2, 0, -1, 0, 10, 2] },
      { texto: "Uso blefes pontuais para ganhar vantagem tática.", valores: [-1, 1, 0, 0, 8, 1] },
      { texto: "Prefiro mostrar minha verdadeira força sem jogos mentais.", valores: [5, 1, 3, 1, -6, 0] },
      { texto: "Não sei fingir; minhas emoções e intenções ficam estampadas.", valores: [4, 3, 3, 0, -9, 0] }
    ]
  },
  {
    texto: "50. Qual tipo de erro mais te irrita cometer?",
    opcoes: [
      { texto: "Deixar passar um detalhe óbvio no meu raciocínio.", valores: [-1, 0, -1, 0, 10, 1] },
      { texto: "Errar o timing ou a precisão de um movimento.", valores: [1, 2, 1, 0, 8, 0] },
      { texto: "Hesitar quando deveria ter agido com força total.", valores: [5, 3, 3, 0, -6, 0] },
      { texto: "Pensar demais em vez de simplesmente agir.", valores: [6, 4, 3, 0, -10, 0] }
    ]
  },
  {
    texto: "51. Se você pudesse escolher um poder sobrenatural, qual te atrai mais?",
    opcoes: [
      { texto: "Alterar conceitos fundamentais como tempo, espaço, gravidade ou destino.", valores: [0, 0, 0, 0, 4, 10] },
      { texto: "Manipular fenômenos estranhos, memórias, almas ou dimensões.", valores: [-3, -1, -2, 0, 5, 8] },
      { texto: "Controlar elementos naturais como fogo, gelo, eletricidade ou areia.", valores: [4, 3, 1, 0, 1, -5] },
      { texto: "Ter força física sobre-humana, velocidade absurda e resistência máxima.", valores: [8, 6, 5, 3, -2, -10] }
    ]
  },
  {
    texto: "52. Como você enxerga as regras e limites do mundo ao seu redor?",
    opcoes: [
      { texto: "Regras são apenas ilusões que podem ser reescritas ou apagadas.", valores: [0, 0, 0, 0, 4, 10] },
      { texto: "Sempre existe uma brecha oculta na realidade esperando ser explorada.", valores: [-2, 0, -1, 0, 6, 8] },
      { texto: "Prefiro trabalhar com leis concretas de causa e efeito.", valores: [2, 1, 2, 1, 2, -6] },
      { texto: "O que importa é a realidade física tangível diante dos meus olhos.", valores: [6, 3, 4, 2, -2, -9] }
    ]
  },
  {
    texto: "53. O que te fascina mais em uma habilidade especial?",
    opcoes: [
      { texto: "Um efeito bizarro e absoluto que ignora qualquer defesa convencional.", valores: [0, 0, -1, 0, 4, 10] },
      { texto: "A capacidade de evoluir e despertar formas totalmente novas.", valores: [2, 2, 0, 2, 3, 8] },
      { texto: "A eficiência prática em combate direto sem complicações.", valores: [5, 4, 3, 1, 0, -6] },
      { texto: "A simplicidade brutal de um golpe que nunca falha.", valores: [8, 5, 5, 2, -2, -10] }
    ]
  },
  {
    texto: "54. Se você fosse o protagonista ou antagonista de JoJo, qual seria o seu lema?",
    opcoes: [
      { texto: "Aquele que controla o tempo, o espaço e o destino governa o mundo.", valores: [2, 0, 0, 0, 4, 10] },
      { texto: "Meu espírito evolui além de qualquer limite imposto pela realidade.", valores: [1, 1, 0, 2, 4, 8] },
      { texto: "Minha determinação abre caminho através de qualquer tempestade.", valores: [5, 3, 4, 3, 1, -5] },
      { texto: "Não importa o truque que você use, meus punhos vão esmagá-lo.", valores: [9, 6, 6, 2, -2, -10] }
    ]
  },
  {
    texto: "55. Qual fenômeno científico ou filosófico mais desperta sua curiosidade?",
    opcoes: [
      { texto: "Paradoxos temporais, universos paralelos e buracos negros.", valores: [0, 0, -1, 0, 4, 10] },
      { texto: "Consciência humana, sonhos, memórias e percepção da realidade.", valores: [-3, -1, -2, 0, 6, 8] },
      { texto: "Termodinâmica, eletromagnetismo e reações químicas.", valores: [3, 2, 0, 0, 4, -5] },
      { texto: "Biomecânica, força muscular extrema e limites do corpo.", valores: [7, 5, 4, 3, -1, -10] }
    ]
  },
  {
    texto: "56. Como você imagina o estágio máximo do seu próprio potencial?",
    opcoes: [
      { texto: "Uma evolução transcendente que dobra as leis do universo.", valores: [1, 1, 0, 1, 4, 10] },
      { texto: "Despertar múltiplas camadas ocultas que mudam minha forma de agir.", valores: [0, 1, -1, 2, 5, 8] },
      { texto: "Dominar perfeitamente minhas técnicas naturais até a maestria.", valores: [4, 4, 3, 2, 3, -5] },
      { texto: "Alcançar o auge absoluto de potência física e velocidade.", valores: [9, 7, 5, 3, -2, -10] }
    ]
  },
  {
    texto: "57. Diante de um adversário invulnerável a ataques normais, o que você faria?",
    opcoes: [
      { texto: "Apagaria o espaço entre nós ou reverteria a ação dele ao zero.", valores: [0, 0, 0, 0, 4, 10] },
      { texto: "Atacaria a alma, a sombra ou a memória dele diretamente.", valores: [-2, 0, -1, 0, 5, 8] },
      { texto: "Usaria calor extremo, frio absoluto ou ácido para corroer a defesa.", valores: [5, 2, 1, 0, 3, -5] },
      { texto: "Bateria com tanta força bruta que a defesa dele quebraria.", valores: [10, 4, 5, 1, -2, -10] }
    ]
  },
  {
    texto: "58. Qual desses cenários parece mais incrível para você?",
    opcoes: [
      { texto: "Caminhar livremente enquanto o mundo inteiro está congelado no tempo.", valores: [2, 2, 1, 0, 4, 10] },
      { texto: "Entrar dentro de espelhos, livros ou dimensões escondidas.", valores: [-3, 0, -2, 0, 6, 8] },
      { texto: "Controlar tempestades, chamas ou metais ao seu redor.", valores: [5, 3, -1, 0, 1, -5] },
      { texto: "Derrubar um prédio inteiro com uma única sequência de socos.", valores: [10, 5, 5, 2, -2, -10] }
    ]
  },
  {
    texto: "59. O que significa 'evoluir' para você?",
    opcoes: [
      { texto: "Quebrar completamente o conceito do que é possível existir.", valores: [0, 0, 0, 0, 4, 10] },
      { texto: "Transformar-se em algo totalmente novo diante da adversidade.", valores: [1, 1, 0, 2, 4, 8] },
      { texto: "Aprimorar suas habilidades práticas com treino e disciplina.", valores: [3, 3, 2, 2, 3, -5] },
      { texto: "Ficar mais forte, mais rápido e mais resistente a cada luta.", valores: [8, 6, 5, 3, -1, -10] }
    ]
  },
  {
    texto: "60. Se você pudesse deixar um único legado no mundo, qual seria?",
    opcoes: [
      { texto: "Ter reescrito o próprio destino e as leis que governam tudo.", valores: [1, 0, 0, 0, 4, 10] },
      { texto: "Ter deixado um mistério fascinante que desafia a lógica.", valores: [-2, 0, -1, 0, 6, 8] },
      { texto: "Ter dominado uma arte ou elemento com perfeição.", valores: [4, 3, 2, 1, 2, -5] },
      { texto: "Ter sido lembrado como a força mais imbatível que já existiu.", valores: [9, 6, 5, 3, -2, -10] }
    ]
  }
];
