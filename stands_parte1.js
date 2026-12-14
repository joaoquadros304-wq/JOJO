const STANDS_PARTE1 = [
  {
    nome: "Star Platinum",
    usuario: "Jotaro Kujo",
    parte: 3,
    tipo: "Curto Alcance",
    descricao: "Um Stand de combate corpo a corpo com força esmagadora, velocidade sobre-humana, precisão cirúrgica e a capacidade de parar o tempo.",
    vetores: [85, 70, 35, 80, 40, 85],
    status: { poder: "A", velocidade: "A", alcance: "C", durabilidade: "A", precisao: "A", potencial: "A" }
  },
  {
    nome: "The World",
    usuario: "DIO",
    parte: 3,
    tipo: "Curto Alcance",
    descricao: "Um Stand humanoide supremo com poder físico colossal, reflexos relâmpago e o domínio absoluto de congelar o tempo ao seu redor.",
    vetores: [90, 75, 70, 90, 65, 95],
    status: { poder: "A", velocidade: "A", alcance: "C", durabilidade: "A", precisao: "B", potencial: "B" }
  },
  {
    nome: "Magician's Red",
    usuario: "Muhammad Avdol",
    parte: 3,
    tipo: "Curto Alcance",
    descricao: "Manipula chamas intensas capazes de derreter aço no ar, criar detectores térmicos e prender inimigos em correntes de fogo.",
    vetores: [75, 55, 25, 65, 40, 50],
    status: { poder: "B", velocidade: "B", alcance: "C", durabilidade: "B", precisao: "C", potencial: "D" }
  },
  {
    nome: "Hermit Purple",
    usuario: "Joseph Joestar",
    parte: 3,
    tipo: "Curto Alcance",
    descricao: "Vinhas espinhosas que conduzem Hamon, capturam imagens psíquicas e permitem mapear ambientes por pura astúcia tática.",
    vetores: [25, 85, 30, 60, 20, 45],
    status: { poder: "D", velocidade: "C", alcance: "D", durabilidade: "A", precisao: "D", potencial: "E" }
  },
  {
    nome: "Hierophant Green",
    usuario: "Noriaki Kakyoin",
    parte: 3,
    tipo: "Longo Alcance",
    descricao: "Composto por tentáculos elásticos que armam redes sensoriais invisíveis, controlam alvos e disparam rajadas de esmeraldas.",
    vetores: [30, 85, 35, 60, 35, 45],
    status: { poder: "C", velocidade: "B", alcance: "A", durabilidade: "B", precisao: "C", potencial: "D" }
  },
  {
    nome: "Silver Chariot",
    usuario: "Jean Pierre Polnareff",
    parte: 3,
    tipo: "Curto Alcance",
    descricao: "Um cavaleiro veloz armado com um florete que corta o próprio ar e descarta sua armadura para atingir velocidades extremas.",
    vetores: [80, 55, 25, 65, 45, 50],
    status: { poder: "C", velocidade: "A", alcance: "C", durabilidade: "B", precisao: "B", potencial: "C" }
  },
  {
    nome: "The Fool",
    usuario: "Iggy",
    parte: 3,
    tipo: "Curto Alcance",
    descricao: "Um Stand de areia amorfa que remodela sua forma livremente, plana pelos céus e ignora danos físicos convencionais.",
    vetores: [60, 45, 75, 85, 40, 55],
    status: { poder: "B", velocidade: "C", alcance: "D", durabilidade: "C", precisao: "D", potencial: "C" }
  },
  {
    nome: "Tower of Gray",
    usuario: "Gray Fly",
    parte: 3,
    tipo: "Longo Alcance",
    descricao: "Um besouro minúsculo e ultrarrápido capaz de arrancar línguas e atravessar crânios antes que qualquer olho perceba.",
    vetores: [35, 50, 85, 70, 80, 60],
    status: { poder: "E", velocidade: "A", alcance: "A", durabilidade: "C", precisao: "E", potencial: "E" }
  },
  {
    nome: "Dark Blue Moon",
    usuario: "Impostor Captain Tennille",
    parte: 3,
    tipo: "Curto Alcance",
    descricao: "Domina ambientes aquáticos criando redemoinhos, disparando escamas afiadas e implantando cracas que drenam energia.",
    vetores: [65, 60, 65, 70, 55, 55],
    status: { poder: "C", velocidade: "C", alcance: "C", durabilidade: "B", precisao: "C", potencial: "D" }
  },
  {
    nome: "Strength",
    usuario: "Forever",
    parte: 3,
    tipo: "Vinculado",
    descricao: "Transforma um pequeno barco em um cargueiro gigantesco onde o usuário controla cada cabo, parede e parafuso como extensão do corpo.",
    vetores: [55, 70, 80, 75, 50, 65],
    status: { poder: "B", velocidade: "D", alcance: "D", durabilidade: "A", precisao: "E", potencial: "E" }
  },
  {
    nome: "Ebony Devil",
    usuario: "Devo",
    parte: 3,
    tipo: "Automático",
    descricao: "Um boneco amaldiçoado que ganha força, velocidade e ferocidade proporcionais ao ódio e aos ferimentos sofridos pelo usuário.",
    vetores: [70, 35, 85, 65, 85, 60],
    status: { poder: "D", velocidade: "D", alcance: "A", durabilidade: "B", precisao: "D", potencial: "D" }
  },
  {
    nome: "Yellow Temperance",
    usuario: "Rubber Soul",
    parte: 3,
    tipo: "Vinculado",
    descricao: "Uma gosma indestrutível que absorve matéria orgânica, imita perfeitamente a aparência de qualquer pessoa e devora quem a toca.",
    vetores: [45, 55, 75, 85, 75, 60],
    status: { poder: "D", velocidade: "C", alcance: "E", durabilidade: "A", precisao: "E", potencial: "D" }
  },
  {
    nome: "Hanged Man",
    usuario: "J. Geil",
    parte: 3,
    tipo: "Longo Alcance",
    descricao: "Um ser de luz que viaja apenas através de superfícies refletoras e apunhala o reflexo da vítima para feri-la no mundo real.",
    vetores: [30, 80, 85, 75, 75, 60],
    status: { poder: "C", velocidade: "A", alcance: "A", durabilidade: "B", precisao: "D", potencial: "D" }
  },
  {
    nome: "Emperor",
    usuario: "Hol Horse",
    parte: 3,
    tipo: "Curto Alcance",
    descricao: "Materializa um revólver cujas balas são parte do próprio Stand, podendo fazer curvas impossíveis no ar sob controle mental.",
    vetores: [35, 45, 65, 85, 40, 45],
    status: { poder: "B", velocidade: "B", alcance: "B", durabilidade: "C", precisao: "E", potencial: "E" }
  },
  {
    nome: "Empress",
    usuario: "Nena",
    parte: 3,
    tipo: "Automático",
    descricao: "Um parasita que cresce na carne da vítima alimentando-se de seu sangue até desenvolver inteligência, braços e fala própria.",
    vetores: [40, 55, 80, 70, 70, 55],
    status: { poder: "C", velocidade: "E", alcance: "A", durabilidade: "A", precisao: "D", potencial: "D" }
  },
  {
    nome: "Wheel of Fortune",
    usuario: "ZZ",
    parte: 3,
    tipo: "Vinculado",
    descricao: "Funde-se a um carro comum transformando-o em um veículo monstruoso capaz de escalar penhascos, regenerar-se e disparar gasolina.",
    vetores: [70, 45, 70, 80, 65, 60],
    status: { poder: "B", velocidade: "D", alcance: "D", durabilidade: "A", precisao: "E", potencial: "D" }
  },
  {
    nome: "Justice",
    usuario: "Enya the Hag",
    parte: 3,
    tipo: "Longo Alcance",
    descricao: "Uma névoa gigantesca que entra em qualquer ferida aberta da vítima para controlá-la como uma marionete viva.",
    vetores: [25, 80, 85, 70, 75, 70],
    status: { poder: "D", velocidade: "E", alcance: "A", durabilidade: "A", precisao: "E", potencial: "E" }
  },
  {
    nome: "Lovers",
    usuario: "Steely Dan",
    parte: 3,
    tipo: "Longo Alcance",
    descricao: "Um Stand microscópico que entra no cérebro do alvo e amplifica exponencialmente qualquer dor sentida pelo seu usuário.",
    vetores: [15, 75, 90, 95, 70, 50],
    status: { poder: "E", velocidade: "D", alcance: "A", durabilidade: "A", precisao: "D", potencial: "E" }
  },
  {
    nome: "Sun",
    usuario: "Arabia Fats",
    parte: 3,
    tipo: "Longo Alcance",
    descricao: "Cria uma réplica escaldante do Sol no céu que eleva a temperatura do deserto a níveis letais e dispara lasers térmicos.",
    vetores: [30, 60, 85, 85, 65, 50],
    status: { poder: "B", velocidade: "E", alcance: "A", durabilidade: "A", precisao: "E", potencial: "E" }
  },
  {
    nome: "Death Thirteen",
    usuario: "Mannish Boy",
    parte: 3,
    tipo: "Automático",
    descricao: "Ataca exclusivamente dentro do mundo dos sonhos, onde controla toda a realidade e apaga da memória da vítima o que aconteceu ao acordar.",
    vetores: [20, 85, 85, 75, 80, 65],
    status: { poder: "C", velocidade: "C", alcance: "E", durabilidade: "B", precisao: "D", potencial: "B" }
  },
  {
    nome: "Judgement",
    usuario: "Cameo",
    parte: 3,
    tipo: "Longo Alcance",
    descricao: "Cria golems de barro moldados a partir dos desejos secretos das vítimas para devorá-las psicologicamente e fisicamente.",
    vetores: [35, 75, 80, 75, 70, 55],
    status: { poder: "B", velocidade: "B", alcance: "C", durabilidade: "B", precisao: "D", potencial: "D" }
  },
  {
    nome: "High Priestess",
    usuario: "Midler",
    parte: 3,
    tipo: "Longo Alcance",
    descricao: "Possui e transforma qualquer objeto mineral, metálico ou de vidro à distância, assumindo formas gigantescas.",
    vetores: [50, 55, 70, 70, 65, 55],
    status: { poder: "C", velocidade: "B", alcance: "A", durabilidade: "A", precisao: "D", potencial: "D" }
  },
  {
    nome: "Geb",
    usuario: "N'Doul",
    parte: 3,
    tipo: "Longo Alcance",
    descricao: "Uma massa de água controlada à distância através da audição extremamente aguçada do usuário, capaz de decepar alvos no deserto.",
    vetores: [40, 80, 75, 60, 70, 55],
    status: { poder: "C", velocidade: "B", alcance: "A", durabilidade: "B", precisao: "D", potencial: "D" }
  },
  {
    nome: "Khnum",
    usuario: "Oingo",
    parte: 3,
    tipo: "Vinculado",
    descricao: "Permite ao usuário alterar livremente o próprio rosto, altura, peso e cheiro para se disfarçar de qualquer pessoa.",
    vetores: [15, 65, 75, 90, 20, 35],
    status: { poder: "E", velocidade: "E", alcance: "E", durabilidade: "A", precisao: "E", potencial: "E" }
  },
  {
    nome: "Tohth",
    usuario: "Boingo",
    parte: 3,
    tipo: "Vinculado",
    descricao: "Um mangá profético que desenha previsões infalíveis do futuro próximo, exigindo interpretação exata para não virar contra o usuário.",
    vetores: [10, 75, 80, 90, 25, 45],
    status: { poder: "E", velocidade: "E", alcance: "E", durabilidade: "A", precisao: "E", potencial: "E" }
  },
  {
    nome: "Anubis",
    usuario: "Chaka / Khan",
    parte: 3,
    tipo: "Vinculado",
    descricao: "Uma espada possuída que controla quem a empunha, memoriza todos os ataques enfrentados e fica mais rápida e letal a cada combate.",
    vetores: [75, 60, 80, 70, 75, 75],
    status: { poder: "B", velocidade: "B", alcance: "E", durabilidade: "A", precisao: "E", potencial: "C" }
  },
  {
    nome: "Bastet",
    usuario: "Mariah",
    parte: 3,
    tipo: "Automático",
    descricao: "Manifesta-se como uma tomada elétrica que magnetiza quem a toca, atraindo objetos metálicos com força crescente e esmagadora.",
    vetores: [20, 85, 75, 80, 65, 55],
    status: { poder: "E", velocidade: "E", alcance: "B", durabilidade: "A", precisao: "E", potencial: "E" }
  },
  {
    nome: "Sethan",
    usuario: "Alessi",
    parte: 3,
    tipo: "Curto Alcance",
    descricao: "Funde-se à sombra do usuário e rejuvenesce rapidamente qualquer pessoa que pise nela, reduzindo sua idade e habilidades.",
    vetores: [30, 55, 85, 85, 70, 50],
    status: { poder: "D", velocidade: "D", alcance: "E", durabilidade: "C", precisao: "D", potencial: "D" }
  },
  {
    nome: "Osiris",
    usuario: "Daniel J. D'Arby",
    parte: 3,
    tipo: "Curto Alcance",
    descricao: "Rouba a alma de qualquer pessoa que admita derrota em seu coração durante uma aposta, selando-a em uma ficha de pôquer.",
    vetores: [15, 95, 85, 80, 55, 70],
    status: { poder: "E", velocidade: "D", alcance: "D", durabilidade: "C", precisao: "D", potencial: "D" }
  },
  {
    nome: "Horus",
    usuario: "Pet Shop",
    parte: 3,
    tipo: "Curto Alcance",
    descricao: "Gera e dispara estalactites e blocos massivos de gelo com velocidade mortal, congelando ambientes inteiros instantaneamente.",
    vetores: [70, 60, 85, 80, 80, 60],
    status: { poder: "B", velocidade: "B", alcance: "D", durabilidade: "C", precisao: "E", potencial: "C" }
  },
  {
    nome: "Atum",
    usuario: "Telence T. D'Arby",
    parte: 3,
    tipo: "Curto Alcance",
    descricao: "Lê a alma do oponente respondendo perguntas de sim ou não e extrai sua alma caso ele perca em uma partida de videogame.",
    vetores: [20, 90, 85, 80, 55, 65],
    status: { poder: "D", velocidade: "C", alcance: "D", durabilidade: "B", precisao: "D", potencial: "D" }
  },
  {
    nome: "Tenore Sax",
    usuario: "Kenny G.",
    parte: 3,
    tipo: "Longo Alcance",
    descricao: "Cria ilusões arquitetônicas hiper-realistas que transformam o interior de uma mansão em um labirinto infinito.",
    vetores: [15, 75, 70, 80, 25, 40],
    status: { poder: "E", velocidade: "E", alcance: "D", durabilidade: "A", precisao: "E", potencial: "E" }
  },
  {
    nome: "Cream",
    usuario: "Vanilla Ice",
    parte: 3,
    tipo: "Curto Alcance",
    descricao: "Engole a si mesmo e ao usuário para abrir uma esfera de vazio dimensional que desintegra tudo o que atravessa sem deixar rastros.",
    vetores: [85, 35, 85, 75, 95, 70],
    status: { poder: "B", velocidade: "B", alcance: "D", durabilidade: "C", precisao: "C", potencial: "D" }
  },
  {
    nome: "Crazy Diamond",
    usuario: "Josuke Higashikata",
    parte: 4,
    tipo: "Curto Alcance",
    descricao: "Possui força e velocidade comparáveis ao Star Platinum, somadas ao poder de restaurar qualquer objeto quebrado ou ferimento grave.",
    vetores: [80, 65, 20, 75, 30, 70],
    status: { poder: "A", velocidade: "A", alcance: "D", durabilidade: "B", precisao: "B", potencial: "C" }
  },
  {
    nome: "The Hand",
    usuario: "Okuyasu Nijimura",
    parte: 4,
    tipo: "Curto Alcance",
    descricao: "Apaga o próprio espaço com a palma da mão direita, puxando alvos instantaneamente para perto ou eliminando barreiras físicas.",
    vetores: [80, 30, 30, 70, 65, 55],
    status: { poder: "B", velocidade: "B", alcance: "D", durabilidade: "C", precisao: "C", potencial: "C" }
  },
  {
    nome: "Echoes ACT3",
    usuario: "Koichi Hirose",
    parte: 4,
    tipo: "Curto Alcance",
    descricao: "Estágio final evolutivo de Echoes, capaz de aumentar drasticamente o peso gravitacional de qualquer alvo ao alcance.",
    vetores: [55, 75, 25, 70, 35, 75],
    status: { poder: "B", velocidade: "B", alcance: "C", durabilidade: "B", precisao: "C", potencial: "A" }
  },
  {
    nome: "Heaven's Door",
    usuario: "Rohan Kishibe",
    parte: 4,
    tipo: "Curto Alcance",
    descricao: "Transforma pessoas em livros vivos para ler suas memórias e escrever comandos absolutos que alteram suas ações e capacidades.",
    vetores: [25, 90, 65, 75, 30, 80],
    status: { poder: "D", velocidade: "B", alcance: "B", durabilidade: "B", precisao: "C", potencial: "A" }
  },
  {
    nome: "Star Platinum: The World",
    usuario: "Jotaro Kujo (Parte 4)",
    parte: 4,
    tipo: "Curto Alcance",
    descricao: "Versão madura e tática do Star Platinum, combinando reflexos supremos, precisão cirúrgica e parada temporal controlada.",
    vetores: [80, 85, 35, 80, 40, 80],
    status: { poder: "A", velocidade: "A", alcance: "C", durabilidade: "A", precisao: "A", potencial: "C" }
  },
  {
    nome: "Aqua Necklace",
    usuario: "Anjuro Katagiri",
    parte: 4,
    tipo: "Longo Alcance",
    descricao: "Assume a forma de qualquer líquido ou vapor para invadir o corpo das vítimas e controlá-las ou destruí-las por dentro.",
    vetores: [35, 65, 90, 80, 85, 60],
    status: { poder: "C", velocidade: "C", alcance: "A", durabilidade: "A", precisao: "C", potencial: "E" }
  },
  {
    nome: "Bad Company",
    usuario: "Keicho Nijimura",
    parte: 4,
    tipo: "Colônia",
    descricao: "Um exército em miniatura completo com soldados de infantaria, tanques e helicópteros armados que atacam em formação coordenada.",
    vetores: [55, 85, 60, 70, 60, 55],
    status: { poder: "B", velocidade: "B", alcance: "C", durabilidade: "B", precisao: "C", potencial: "C" }
  },
  {
    nome: "Red Hot Chili Pepper",
    usuario: "Akira Otoishi",
    parte: 4,
    tipo: "Longo Alcance",
    descricao: "Viaja pela rede elétrica da cidade absorvendo energia para ganhar velocidade e força devastadoras à distância.",
    vetores: [65, 60, 70, 75, 65, 85],
    status: { poder: "A", velocidade: "A", alcance: "A", durabilidade: "A", precisao: "C", potencial: "A" }
  },
  {
    nome: "The Lock",
    usuario: "Tamami Kobayashi",
    parte: 4,
    tipo: "Automático",
    descricao: "Materializa um cadeado gigante no peito de quem sente culpa em relação ao usuário, ficando mais pesado conforme o remorso aumenta.",
    vetores: [15, 75, 75, 85, 35, 45],
    status: { poder: "E", velocidade: "E", alcance: "A", durabilidade: "A", precisao: "E", potencial: "E" }
  },
  {
    nome: "Surface",
    usuario: "Toshikazu Hazamada",
    parte: 4,
    tipo: "Automático",
    descricao: "Um manequim de madeira que copia perfeitamente a aparência e a voz de quem o toca, forçando a vítima a imitar seus movimentos.",
    vetores: [35, 65, 80, 75, 60, 50],
    status: { poder: "B", velocidade: "B", alcance: "C", durabilidade: "B", precisao: "C", potencial: "C" }
  },
  {
    nome: "Love Deluxe",
    usuario: "Yukako Yamagishi",
    parte: 4,
    tipo: "Vinculado",
    descricao: "Permite esticar, endurecer e controlar cada fio do próprio cabelo com força suficiente para esmagar pedras e prender inimigos.",
    vetores: [70, 55, 25, 70, 65, 60],
    status: { poder: "B", velocidade: "B", alcance: "C", durabilidade: "A", precisao: "E", potencial: "B" }
  },
  {
    nome: "Pearl Jam",
    usuario: "Tonio Trussardi",
    parte: 4,
    tipo: "Colônia",
    descricao: "Pequenos Stands que se misturam aos ingredientes culinários para curar instantaneamente doenças crônicas e fadiga de quem come.",
    vetores: [10, 75, 10, 75, 10, 45],
    status: { poder: "E", velocidade: "C", alcance: "B", durabilidade: "A", precisao: "E", potencial: "C" }
  },
  {
    nome: "Achtung Baby",
    usuario: "Shizuka Joestar",
    parte: 4,
    tipo: "Curto Alcance",
    descricao: "Torna a usuária e tudo o que está próximo completamente invisíveis ao dobrar a luz ao seu redor por instinto de defesa.",
    vetores: [15, 45, 35, 90, 15, 55],
    status: { poder: "E", velocidade: "E", alcance: "None", durabilidade: "A", precisao: "E", potencial: "A" }
  },
  {
    nome: "Ratt",
    usuario: "Bug-Eaten",
    parte: 4,
    tipo: "Longo Alcance",
    descricao: "Uma torre orgânica que dispara dardos venenosos capazes de derreter a carne de qualquer ser vivo ao contato.",
    vetores: [40, 75, 85, 85, 80, 50],
    status: { poder: "B", velocidade: "C", alcance: "D", durabilidade: "B", precisao: "E", potencial: "C" }
  },
  {
    nome: "Harvest",
    usuario: "Shigekichi Yangu",
    parte: 4,
    tipo: "Colônia",
    descricao: "Uma colônia de 500 pequenos Stands que vasculham a cidade inteira coletando moedas, objetos ou injetando líquidos nos alvos.",
    vetores: [25, 65, 50, 80, 35, 65],
    status: { poder: "E", velocidade: "B", alcance: "A", durabilidade: "A", precisao: "E", potencial: "C" }
  },
  {
    nome: "Cinderella",
    usuario: "Aya Tsuji",
    parte: 4,
    tipo: "Curto Alcance",
    descricao: "Substitui partes do rosto e do corpo de uma pessoa para alterar literalmente sua sorte no amor e no destino.",
    vetores: [15, 75, 20, 70, 25, 55],
    status: { poder: "D", velocidade: "C", alcance: "C", durabilidade: "C", precisao: "A", potencial: "C" }
  },
  {
    nome: "Killer Queen",
    usuario: "Yoshikage Kira",
    parte: 4,
    tipo: "Curto Alcance",
    descricao: "Transforma qualquer objeto tocado em uma bomba silenciosa que vaporiza o alvo sem deixar vestígios, incluindo Sheer Heart Attack e Bites the Dust.",
    vetores: [65, 90, 90, 95, 85, 85],
    status: { poder: "A", velocidade: "B", alcance: "D", durabilidade: "B", precisao: "B", potencial: "A" }
  },
  {
    nome: "Atom Heart Father",
    usuario: "Yoshihiro Kira",
    parte: 4,
    tipo: "Vinculado",
    descricao: "Habita dentro de fotografias e prende todos os retratados dentro do espaço da foto, onde qualquer dano feito na imagem afeta o mundo real.",
    vetores: [25, 85, 80, 85, 70, 65],
    status: { poder: "E", velocidade: "E", alcance: "None", durabilidade: "A", precisao: "E", potencial: "E" }
  },
  {
    nome: "Boy II Man",
    usuario: "Ken Oyanagi",
    parte: 4,
    tipo: "Curto Alcance",
    descricao: "Rouba gradualmente a energia e o Stand do oponente cada vez que vence uma rodada de pedra-papel-tesoura.",
    vetores: [20, 65, 70, 80, 45, 75],
    status: { poder: "C", velocidade: "B", alcance: "B", durabilidade: "A", precisao: "C", potencial: "C" }
  },
  {
    nome: "Earth Wind and Fire",
    usuario: "Mikitaka Hazekura",
    parte: 4,
    tipo: "Vinculado",
    descricao: "Permite ao usuário metamorfosear o próprio corpo em qualquer objeto inanimado, como tênis, dados ou binóculos.",
    vetores: [25, 65, 30, 80, 15, 55],
    status: { poder: "C", velocidade: "C", alcance: "None", durabilidade: "A", precisao: "C", potencial: "C" }
  },
  {
    nome: "Highway Star",
    usuario: "Yuya Fungami",
    parte: 4,
    tipo: "Automático",
    descricao: "Um Stand automático implacável que persegue o cheiro do alvo a 60 km/h atravessando paredes para drenar seus nutrientes.",
    vetores: [35, 55, 75, 85, 65, 60],
    status: { poder: "C", velocidade: "B", alcance: "A", durabilidade: "A", precisao: "E", potencial: "C" }
  },
  {
    nome: "Stray Cat",
    usuario: "Tama",
    parte: 4,
    tipo: "Vinculado",
    descricao: "Uma planta reencarnada que manipula o ar ao redor para criar bolhas de ar comprimido invisíveis e letais.",
    vetores: [45, 60, 75, 90, 70, 60],
    status: { poder: "B", velocidade: "E", alcance: "None", durabilidade: "A", precisao: "E", potencial: "C" }
  },
  {
    nome: "Super Fly",
    usuario: "Toyohiro Kanedaichi",
    parte: 4,
    tipo: "Vinculado",
    descricao: "Uma torre de transmissão elétrica que aprisiona uma pessoa dentro de seus limites e reflete todo dano causado à sua estrutura.",
    vetores: [35, 75, 70, 90, 45, 50],
    status: { poder: "E", velocidade: "E", alcance: "None", durabilidade: "A", precisao: "E", potencial: "E" }
  },
  {
    nome: "Enigma",
    usuario: "Terunosuke Miyamoto",
    parte: 4,
    tipo: "Curto Alcance",
    descricao: "Dobra qualquer objeto ou pessoa em uma folha de papel comum assim que o usuário identifica o sinal de medo inconsciente da vítima.",
    vetores: [25, 85, 80, 80, 65, 65],
    status: { poder: "E", velocidade: "E", alcance: "C", durabilidade: "A", precisao: "C", potencial: "C" }
  },
  {
    nome: "Cheap Trick",
    usuario: "Masazo Kinoto",
    parte: 4,
    tipo: "Automático",
    descricao: "Gruda nas costas do usuário e mata-o arrancando sua pele caso alguém olhe para suas costas, transferindo-se para o observador.",
    vetores: [15, 50, 90, 85, 90, 40],
    status: { poder: "E", velocidade: "E", alcance: "E", durabilidade: "A", precisao: "E", potencial: "E" }
  },
  {
    nome: "Gold Experience",
    usuario: "Giorno Giovanna",
    parte: 5,
    tipo: "Curto Alcance",
    descricao: "Infunde energia vital em objetos inanimados transformando-os em seres vivos, além de criar órgãos de reposição e sobrecarregar sentidos.",
    vetores: [55, 80, 25, 75, 45, 95],
    status: { poder: "C", velocidade: "A", alcance: "C", durabilidade: "D", precisao: "C", potencial: "A" }
  },
  {
    nome: "Gold Experience Requiem",
    usuario: "Giorno Giovanna",
    parte: 5,
    tipo: "Evoluído / Requiem",
    descricao: "A evolução suprema da Flecha que anula causa e efeito, revertendo qualquer ataque ou vontade do oponente de volta ao zero absoluto.",
    vetores: [85, 95, 50, 90, 75, 100],
    status: { poder: "?", velocidade: "?", alcance: "?", durabilidade: "?", precisao: "?", potencial: "?" }
  },
  {
    nome: "Sticky Fingers",
    usuario: "Bruno Bucciarati",
    parte: 5,
    tipo: "Curto Alcance",
    descricao: "Cria zíperes funcionais em qualquer superfície ou corpo para abrir passagens ocultas, separar membros sem ferir e aplicar golpes táticos.",
    vetores: [75, 80, 20, 55, 50, 75],
    status: { poder: "A", velocidade: "A", alcance: "C", durabilidade: "D", precisao: "C", potencial: "D" }
  },
  {
    nome: "Moody Blues",
    usuario: "Leone Abbacchio",
    parte: 5,
    tipo: "Curto Alcance",
    descricao: "Reproduz com precisão absoluta tudo o que aconteceu em um local no passado, servindo como ferramenta suprema de investigação.",
    vetores: [30, 85, 35, 65, 30, 50],
    status: { poder: "C", velocidade: "C", alcance: "A", durabilidade: "A", precisao: "C", potencial: "C" }
  },
  {
    nome: "Sex Pistols",
    usuario: "Guido Mista",
    parte: 5,
    tipo: "Colônia",
    descricao: "Seis pequenos Stands conscientes que cavalgam balas de revólver, desviando trajetórias no ar para acertar alvos protegidos.",
    vetores: [55, 65, 30, 75, 50, 65],
    status: { poder: "E", velocidade: "C", alcance: "B", durabilidade: "A", precisao: "A", potencial: "B" }
  },
  {
    nome: "Aerosmith",
    usuario: "Narancia Ghirga",
    parte: 5,
    tipo: "Longo Alcance",
    descricao: "Um caça em miniatura equipado com metralhadoras, bombas e um radar de CO2 que rastreia a respiração de qualquer inimigo.",
    vetores: [65, 45, 30, 70, 60, 55],
    status: { poder: "B", velocidade: "B", alcance: "B", durabilidade: "C", precisao: "E", potencial: "C" }
  },
  {
    nome: "Purple Haze",
    usuario: "Pannacotta Fugo",
    parte: 5,
    tipo: "Curto Alcance",
    descricao: "Um Stand feroz e instável cujas cápsulas nos punhos liberam um vírus letal que dissolve qualquer organismo em segundos.",
    vetores: [95, 25, 60, 60, 95, 60],
    status: { poder: "A", velocidade: "B", alcance: "C", durabilidade: "E", precisao: "E", potencial: "B" }
  },
  {
    nome: "Spice Girl",
    usuario: "Trish Una",
    parte: 5,
    tipo: "Curto Alcance",
    descricao: "Amolece qualquer material tornando-o extremamente elástico e indestrutível, absorvendo impactos massivos e refletindo energia.",
    vetores: [65, 65, 30, 85, 35, 65],
    status: { poder: "A", velocidade: "A", alcance: "C", durabilidade: "B", precisao: "D", potencial: "C" }
  },
  {
    nome: "Silver Chariot Requiem",
    usuario: "Jean Pierre Polnareff",
    parte: 5,
    tipo: "Evoluído / Requiem",
    descricao: "Um Stand autônomo que troca as almas de todos os seres vivos ao redor e muta organismos enquanto protege a Flecha a qualquer custo.",
    vetores: [35, 70, 85, 85, 65, 95],
    status: { poder: "E", velocidade: "E", alcance: "A", durabilidade: "A", precisao: "E", potencial: "A" }
  },
  {
    nome: "King Crimson",
    usuario: "Diavolo",
    parte: 5,
    tipo: "Curto Alcance",
    descricao: "Prevê o futuro inevitável com Epitaph e apaga até dez segundos do tempo, deixando apenas os resultados enquanto ataca de surpresa.",
    vetores: [90, 90, 85, 95, 85, 95],
    status: { poder: "A", velocidade: "A", alcance: "E", durabilidade: "E", precisao: "?", potencial: "?" }
  },
  {
    nome: "Black Sabbath",
    usuario: "Polpo",
    parte: 5,
    tipo: "Automático",
    descricao: "Um Stand automático que viaja exclusivamente pelas sombras para perfurar alvos com a Flecha e punir quem falha em seu teste.",
    vetores: [55, 65, 80, 85, 75, 65],
    status: { poder: "E", velocidade: "A", alcance: "A", durabilidade: "A", precisao: "E", potencial: "E" }
  },
  {
    nome: "Soft Machine",
    usuario: "Mario Zucchero",
    parte: 5,
    tipo: "Curto Alcance",
    descricao: "Perfura objetos e pessoas com sua rapieira para esvaziá-los como balões murchos, permitindo esconder alvos em espaços mínimos.",
    vetores: [45, 75, 75, 80, 65, 50],
    status: { poder: "A", velocidade: "C", alcance: "E", durabilidade: "A", precisao: "D", potencial: "E" }
  },
  {
    nome: "Kraft Work",
    usuario: "Sale",
    parte: 5,
    tipo: "Curto Alcance",
    descricao: "Trava a posição espacial de qualquer objeto tocado e acumula energia cinética nele para dispará-lo como projétil mortal.",
    vetores: [70, 75, 65, 80, 60, 65],
    status: { poder: "A", velocidade: "A", alcance: "E", durabilidade: "C", precisao: "E", potencial: "E" }
  },
  {
    nome: "Little Feet",
    usuario: "Formaggio",
    parte: 5,
    tipo: "Curto Alcance",
    descricao: "Encolhe gradualmente qualquer pessoa ou objeto cortado por suas garras até que fiquem minúsculos e indefesos.",
    vetores: [45, 75, 75, 80, 65, 55],
    status: { poder: "D", velocidade: "B", alcance: "E", durabilidade: "A", precisao: "D", potencial: "C" }
  },
  {
    nome: "Man in the Mirror",
    usuario: "Illuso",
    parte: 5,
    tipo: "Curto Alcance",
    descricao: "Cria um mundo espelhado isolado onde apenas quem o usuário permite consegue entrar, separando vítimas de seus próprios Stands.",
    vetores: [45, 80, 80, 85, 70, 65],
    status: { poder: "C", velocidade: "C", alcance: "C", durabilidade: "D", precisao: "C", potencial: "E" }
  },
  {
    nome: "Mr. President",
    usuario: "Coco Jumbo",
    parte: 5,
    tipo: "Vinculado",
    descricao: "Abriga uma sala secreta completamente mobiliada e protegida dentro da joia incrustada no casco de uma tartaruga.",
    vetores: [10, 65, 25, 90, 15, 40],
    status: { poder: "E", velocidade: "E", alcance: "E", durabilidade: "A", precisao: "E", potencial: "E" }
  },
  {
    nome: "The Grateful Dead",
    usuario: "Prosciutto",
    parte: 5,
    tipo: "Longo Alcance",
    descricao: "Emite um gás que acelera rapidamente o envelhecimento biológico de todos ao redor conforme a temperatura corporal de cada um.",
    vetores: [55, 75, 80, 70, 85, 75],
    status: { poder: "B", velocidade: "E", alcance: "B", durabilidade: "A", precisao: "E", potencial: "C" }
  },
  {
    nome: "Beach Boy",
    usuario: "Pesci",
    parte: 5,
    tipo: "Vinculado",
    descricao: "Uma vara de pescar cuja linha atravessa paredes e sente batimentos cardíacos, fisgando órgãos internos diretamente.",
    vetores: [55, 65, 55, 75, 75, 65],
    status: { poder: "C", velocidade: "B", alcance: "C", durabilidade: "C", precisao: "C", potencial: "A" }
  },
  {
    nome: "Baby Face",
    usuario: "Melone",
    parte: 5,
    tipo: "Automático",
    descricao: "Um computador que gera um homúnculo autônomo capaz de desmontar matéria em cubos e reorganizá-la em outras formas.",
    vetores: [55, 80, 85, 80, 80, 75],
    status: { poder: "A", velocidade: "B", alcance: "A", durabilidade: "A", precisao: "D", potencial: "B" }
  },
  {
    nome: "White Album",
    usuario: "Ghiaccio",
    parte: 5,
    tipo: "Vestimenta / Armadura",
    descricao: "Veste o usuário em uma armadura criogênica que congela o ar até o zero absoluto e permite patinar em altíssima velocidade.",
    vetores: [85, 55, 65, 85, 75, 65],
    status: { poder: "A", velocidade: "C", alcance: "C", durabilidade: "A", precisao: "E", potencial: "E" }
  },
  {
    nome: "Clash",
    usuario: "Squalo",
    parte: 5,
    tipo: "Longo Alcance",
    descricao: "Um tubarão que se teletransporta instantaneamente entre qualquer superfície líquida, incluindo poças, copos e lágrimas.",
    vetores: [45, 75, 75, 75, 70, 55],
    status: { poder: "D", velocidade: "A", alcance: "B", durabilidade: "A", precisao: "A", potencial: "C" }
  },
  {
    nome: "Talking Head",
    usuario: "Tiziano",
    parte: 5,
    tipo: "Automático",
    descricao: "Prende-se à língua da vítima forçando-a a falar exatamente o oposto do que pretende e distorcendo suas palavras.",
    vetores: [15, 85, 75, 80, 60, 50],
    status: { poder: "E", velocidade: "E", alcance: "B", durabilidade: "A", precisao: "E", potencial: "E" }
  },
  {
    nome: "Notorious B.I.G",
    usuario: "Carne",
    parte: 5,
    tipo: "Automático / Pós-Morte",
    descricao: "Ativado após a morte do usuário, devora matéria e energia enquanto persegue implacavelmente o objeto mais rápido ao redor.",
    vetores: [75, 10, 95, 100, 95, 75],
    status: { poder: "A", velocidade: "∞", alcance: "A", durabilidade: "∞", precisao: "E", potencial: "A" }
  },
  {
    nome: "Metallica",
    usuario: "Risotto Nero",
    parte: 5,
    tipo: "Colônia",
    descricao: "Manipula o ferro magnético no ambiente e dentro do sangue dos inimigos para materializar lâminas internas e camuflagem óptica.",
    vetores: [50, 90, 80, 80, 85, 75],
    status: { poder: "C", velocidade: "C", alcance: "C", durabilidade: "A", precisao: "C", potencial: "C" }
  },
  {
    nome: "Green Day",
    usuario: "Cioccolata",
    parte: 5,
    tipo: "Longo Alcance",
    descricao: "Libera um mofo letal que devora instantaneamente o corpo de qualquer ser vivo que desça de altitude.",
    vetores: [55, 70, 95, 75, 100, 75],
    status: { poder: "A", velocidade: "C", alcance: "A", durabilidade: "A", precisao: "E", potencial: "A" }
  },
  {
    nome: "Oasis",
    usuario: "Secco",
    parte: 5,
    tipo: "Vestimenta / Armadura",
    descricao: "Liquefaz o solo e as paredes ao redor, permitindo ao usuário nadar pela terra em alta velocidade e lançar estilhaços de rocha.",
    vetores: [80, 45, 65, 80, 70, 60],
    status: { poder: "A", velocidade: "A", alcance: "B", durabilidade: "A", precisao: "E", potencial: "C" }
  },
  {
    nome: "Rolling Stones",
    usuario: "Scolippi",
    parte: 5,
    tipo: "Automático",
    descricao: "Uma pedra automática que assume a forma de quem está destinado a morrer em breve para oferecer uma morte pacífica ao toque.",
    vetores: [15, 45, 60, 85, 30, 85],
    status: { poder: "None", velocidade: "B", alcance: "A", durabilidade: "A", precisao: "E", potencial: "None" }
  }
];
