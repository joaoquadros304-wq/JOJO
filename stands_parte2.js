// Banco de Dados de Stands - Parte 2 (Partes 6 a 9)
const STANDS_PARTE2 = [
  {
    "nome": "Stone Free",
    "usuario": "Jolyne Cujoh",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Curto Alcance / Desenrolamento",
    "descricao": "Permite que Jolyne transforme seu próprio corpo em linhas altamente resistentes, que podem se unir para formar um humanoide forte ou se estender para espionar, suturar feridas e criar armadilhas.",
    "vetores": {
      "combate": 8,
      "alcance": 6,
      "estrategia": 9,
      "suporte": 6,
      "caos": 4
    },
    "status": {
      "poder": "A",
      "velocidade": "B",
      "alcance": "C",
      "durabilidade": "A",
      "precisao": "C",
      "potencial": "A"
    }
  },
  {
    "nome": "Kiss",
    "usuario": "Ermes Costello",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Curto Alcance / Duplicação",
    "descricao": "Gera adesivos que duplicam qualquer objeto ou parte do corpo em que forem colados; ao remover o adesivo, os dois itens se fundem violentamente, causando dano estrutural severo.",
    "vetores": {
      "combate": 8,
      "alcance": 3,
      "estrategia": 8,
      "suporte": 5,
      "caos": 6
    },
    "status": {
      "poder": "A",
      "velocidade": "A",
      "alcance": "D",
      "durabilidade": "A",
      "precisao": "C",
      "potencial": "A"
    }
  },
  {
    "nome": "Burning Down the House",
    "usuario": "Emporio Alnino",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Fenômeno / Espaço Fantasma",
    "descricao": "Permite acessar e interagir com objetos e salas 'fantasmas' destruídas no passado (como uma sala oculta na prisão de Green Dolphin Street), funcionando como um refúgio seguro e invisível.",
    "vetores": {
      "combate": 1,
      "alcance": 4,
      "estrategia": 9,
      "suporte": 9,
      "caos": 3
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "Nulo",
      "alcance": "Nulo",
      "durabilidade": "Nulo",
      "precisao": "Nulo",
      "potencial": "Nulo"
    }
  },
  {
    "nome": "Foo Fighters",
    "usuario": "Foo Fighters (F.F.)",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Colônia / Plâncton Inteligente",
    "descricao": "Uma colônia de plâncton que ganhou senciência e alma através de um disco de Stand; pode disparar projéteis de plâncton como balas, selar feridas e assumir corpos humanos se mantida hidratada.",
    "vetores": {
      "combate": 7,
      "alcance": 6,
      "estrategia": 7,
      "suporte": 8,
      "caos": 4
    },
    "status": {
      "poder": "B",
      "velocidade": "A",
      "alcance": "C",
      "durabilidade": "A",
      "precisao": "C",
      "potencial": "B"
    }
  },
  {
    "nome": "Weather Report",
    "usuario": "Weather Report (Wes Bluemarine)",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Curto Alcance / Manipulação Climática",
    "descricao": "Controla o clima e a atmosfera em escalas micro ou macro, gerando ventos, raios, neblina, chuva de sapos venenosos e, em sua forma desperta Heavy Weather, arcos-íris subliminares que transformam seres em lesmas.",
    "vetores": {
      "combate": 9,
      "alcance": 9,
      "estrategia": 8,
      "suporte": 6,
      "caos": 10
    },
    "status": {
      "poder": "A",
      "velocidade": "B",
      "alcance": "C",
      "durabilidade": "A",
      "precisao": "E",
      "potencial": "A"
    }
  },
  {
    "nome": "Diver Down",
    "usuario": "Narciso Anasui",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Curto Alcance / Reestruturação Interna",
    "descricao": "Mergulha dentro de objetos sólidos ou seres vivos para armazenar energia cinética que é liberada depois, ou para reorganizar ossos, órgãos e estruturas internas à vontade.",
    "vetores": {
      "combate": 9,
      "alcance": 3,
      "estrategia": 8,
      "suporte": 7,
      "caos": 6
    },
    "status": {
      "poder": "A",
      "velocidade": "A",
      "alcance": "E",
      "durabilidade": "C",
      "precisao": "B",
      "potencial": "B"
    }
  },
  {
    "nome": "Goo Goo Dolls",
    "usuario": "Gwess",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Curto Alcance / Encolhimento",
    "descricao": "Encolhe alvos a um tamanho minúsculo enquanto o Stand permanece com força letal contra eles; o efeito se desfaz se o alvo se afastar demais de Gwess.",
    "vetores": {
      "combate": 5,
      "alcance": 4,
      "estrategia": 7,
      "suporte": 2,
      "caos": 6
    },
    "status": {
      "poder": "D",
      "velocidade": "C",
      "alcance": "D",
      "durabilidade": "B",
      "precisao": "B",
      "potencial": "B"
    }
  },
  {
    "nome": "Manhattan Transfer",
    "usuario": "Johngalli A.",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Longo Alcance / Rastreamento Eólico",
    "descricao": "Um satélite flutuante que lê as correntes de ar para localizar alvos ocultos e redireciona balas disparadas pelo atirador com precisão absoluta.",
    "vetores": {
      "combate": 6,
      "alcance": 10,
      "estrategia": 9,
      "suporte": 3,
      "caos": 3
    },
    "status": {
      "poder": "E",
      "velocidade": "E",
      "alcance": "A",
      "durabilidade": "A",
      "precisao": "A",
      "potencial": "C"
    }
  },
  {
    "nome": "Highway to Hell",
    "usuario": "Thunder McQueen",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Automático / Espelhamento Letal",
    "descricao": "Sincroniza o dano que o usuário inflige a si mesmo diretamente no alvo escolhido (por exemplo, se McQueen tentar se enforcar ou se eletrocutar, o alvo sofre o mesmo ferimento).",
    "vetores": {
      "combate": 4,
      "alcance": 7,
      "estrategia": 3,
      "suporte": 1,
      "caos": 10
    },
    "status": {
      "poder": "C",
      "velocidade": "C",
      "alcance": "A",
      "durabilidade": "C",
      "precisao": "C",
      "potencial": "C"
    }
  },
  {
    "nome": "Marilyn Manson",
    "usuario": "Miraschon",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Automático / Cobrador de Dívidas",
    "descricao": "Ativa-se quando o alvo perde uma aposta ou trapaceia contra Miraschon, tornando-se indestrutível para confiscar dinheiro, objetos de valor ou órgãos internos até quitar o débito.",
    "vetores": {
      "combate": 6,
      "alcance": 7,
      "estrategia": 9,
      "suporte": 1,
      "caos": 7
    },
    "status": {
      "poder": "E",
      "velocidade": "A",
      "alcance": "A",
      "durabilidade": "A",
      "precisao": "A",
      "potencial": "C"
    }
  },
  {
    "nome": "Jumpin' Jack Flash",
    "usuario": "Lang Rangler",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Curto Alcance / Gravidade Zero",
    "descricao": "Anula completamente a gravidade em qualquer pessoa ou objeto em que o usuário cuspir, criando uma zona de vácuo onde o sangue ferve e objetos flutuam.",
    "vetores": {
      "combate": 7,
      "alcance": 5,
      "estrategia": 8,
      "suporte": 2,
      "caos": 8
    },
    "status": {
      "poder": "B",
      "velocidade": "C",
      "alcance": "B",
      "durabilidade": "A",
      "precisao": "D",
      "potencial": "E"
    }
  },
  {
    "nome": "Limp Bizkit",
    "usuario": "Sports Maxx",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Fenômeno / Zumbis Invisíveis",
    "descricao": "Ressuscita pessoas e animais mortos como zumbis completamente invisíveis, vorazes e capazes de desafiar a gravidade andando por paredes e tetos.",
    "vetores": {
      "combate": 7,
      "alcance": 7,
      "estrategia": 7,
      "suporte": 2,
      "caos": 9
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "B",
      "alcance": "B",
      "durabilidade": "A",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "Survivor",
    "usuario": "Guccio",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Automático / Fúria Eletrificada",
    "descricao": "Transmite uma carga elétrica mínima através do solo úmido que estimula o centro de agressividade do cérebro, forçando todos ao redor a lutarem até a morte.",
    "vetores": {
      "combate": 1,
      "alcance": 8,
      "estrategia": 4,
      "suporte": 1,
      "caos": 10
    },
    "status": {
      "poder": "E",
      "velocidade": "E",
      "alcance": "C",
      "durabilidade": "C",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "Planet Waves",
    "usuario": "Viviano Westwood",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Fenômeno / Atração de Meteoros",
    "descricao": "Atrai pequenos meteoritos do espaço diretamente em direção ao usuário; as rochas incandescem e se desintegram centímetros antes de atingi-lo, incinerando qualquer oponente no caminho.",
    "vetores": {
      "combate": 9,
      "alcance": 10,
      "estrategia": 5,
      "suporte": 1,
      "caos": 8
    },
    "status": {
      "poder": "A",
      "velocidade": "B",
      "alcance": "A",
      "durabilidade": "A",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "Dragon's Dream",
    "usuario": "Kenzou",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Automático / Bússola de Feng Shui",
    "descricao": "Um Stand neutro que aponta exatamente as direções de 'sorte absoluta' e 'azar absoluto' no campo de batalha com base no Feng Shui, permitindo golpes fatais sem que o inimigo consiga acertar.",
    "vetores": {
      "combate": 6,
      "alcance": 4,
      "estrategia": 10,
      "suporte": 4,
      "caos": 7
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "Nulo",
      "alcance": "Nulo",
      "durabilidade": "A",
      "precisao": "Nulo",
      "potencial": "Nulo"
    }
  },
  {
    "nome": "Yo-Yo Ma",
    "usuario": "D an G",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Automático / Ácido Dissimulado",
    "descricao": "Finge ser um servo extremamente submisso e prestativo, mas enquanto o alvo está distraído, sua saliva altamente ácida derrete silenciosamente o corpo da vítima.",
    "vetores": {
      "combate": 4,
      "alcance": 10,
      "estrategia": 8,
      "suporte": 2,
      "caos": 7
    },
    "status": {
      "poder": "C",
      "velocidade": "D",
      "alcance": "A",
      "durabilidade": "A",
      "precisao": "D",
      "potencial": "C"
    }
  },
  {
    "nome": "Green, Green Grass of Home",
    "usuario": "Bebê Verde",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Automático / Paradoxo de Zenão",
    "descricao": "Qualquer pessoa ou objeto que tente se aproximar do Bebê Verde tem seu tamanho reduzido pela metade a cada metade da distância percorrida, tornando impossível tocá-lo.",
    "vetores": {
      "combate": 5,
      "alcance": 5,
      "estrategia": 8,
      "suporte": 7,
      "caos": 8
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "Nulo",
      "alcance": "Nulo",
      "durabilidade": "Nulo",
      "precisao": "Nulo",
      "potencial": "Nulo"
    }
  },
  {
    "nome": "Jail House Lock",
    "usuario": "Miuccia Miuller (Miu Miu)",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Fenômeno / Limite de Memória",
    "descricao": "Impede que a vítima retenha mais do que três novas informações na memória recente; ao aprender uma quarta coisa, a primeira é imediatamente esquecida.",
    "vetores": {
      "combate": 3,
      "alcance": 6,
      "estrategia": 10,
      "suporte": 2,
      "caos": 9
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "Nulo",
      "alcance": "B",
      "durabilidade": "A",
      "precisao": "Nulo",
      "potencial": "Nulo"
    }
  },
  {
    "nome": "Bohemian Rhapsody",
    "usuario": "Ungalo",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Automático / Ficção Viva",
    "descricao": "Traz todos os personagens fictícios de livros, pinturas e desenhos à vida em escala global, forçando qualquer pessoa que reconheça uma história a reviver o destino trágico daquele personagem.",
    "vetores": {
      "combate": 4,
      "alcance": 10,
      "estrategia": 7,
      "suporte": 1,
      "caos": 10
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "Nulo",
      "alcance": "Infinito",
      "durabilidade": "A",
      "precisao": "Nulo",
      "potencial": "Nulo"
    }
  },
  {
    "nome": "Sky High",
    "usuario": "Rikiel",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Fenômeno / Controle de Rods",
    "descricao": "Controla criaturas críptidas invisíveis chamadas 'Rods' que voam em altíssima velocidade e roubam o calor corporal dos oponentes, causando necrose, cegueira ou falha orgânica instantânea.",
    "vetores": {
      "combate": 7,
      "alcance": 7,
      "estrategia": 8,
      "suporte": 3,
      "caos": 6
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "Nulo",
      "alcance": "B",
      "durabilidade": "C",
      "precisao": "Nulo",
      "potencial": "Nulo"
    }
  },
  {
    "nome": "Under World",
    "usuario": "Donatello Versus",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Fenômeno / Escavação de Memórias",
    "descricao": "Desenterra eventos históricos registrados no solo de Orlando e prende os alvos dentro da recriação física daquela tragédia passada (como um acidente aéreo), forçando-os a sofrer o mesmo desfecho.",
    "vetores": {
      "combate": 6,
      "alcance": 8,
      "estrategia": 9,
      "suporte": 2,
      "caos": 9
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "C",
      "alcance": "A",
      "durabilidade": "C",
      "precisao": "Nulo",
      "potencial": "Nulo"
    }
  },
  {
    "nome": "Whitesnake",
    "usuario": "Enrico Pucci",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Longo Alcance / Extração de Discos",
    "descricao": "Consegue extrair a mente (memórias) e o Stand de qualquer pessoa na forma de dois discos físicos que podem ser inseridos em outros seres, além de criar ilusões ácidas sonolentas.",
    "vetores": {
      "combate": 8,
      "alcance": 8,
      "estrategia": 10,
      "suporte": 7,
      "caos": 8
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "D",
      "alcance": "Nulo",
      "durabilidade": "A",
      "precisao": "Nulo",
      "potencial": "Nulo"
    }
  },
  {
    "nome": "C-Moon",
    "usuario": "Enrico Pucci",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Curto Alcance / Inversão Gravitacional",
    "descricao": "Evolução de Whitesnake após fundir-se com o Bebê Verde; transforma Pucci no centro de uma gravidade invertida de 3 km que repele tudo para longe e vira pelo avesso qualquer coisa que o Stand socar.",
    "vetores": {
      "combate": 9,
      "alcance": 9,
      "estrategia": 8,
      "suporte": 2,
      "caos": 10
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "B",
      "alcance": "B",
      "durabilidade": "Nulo",
      "precisao": "Nulo",
      "potencial": "Nulo"
    }
  },
  {
    "nome": "Made in Heaven",
    "usuario": "Enrico Pucci",
    "parte": "Parte 6: Stone Ocean",
    "tipo": "Curto Alcance / Aceleração Temporal",
    "descricao": "Acelera o fluxo do tempo de todo o universo em progressão infinita para objetos inanimados e para o próprio Pucci, atingindo velocidade infinita até reiniciar o cosmos.",
    "vetores": {
      "combate": 10,
      "alcance": 10,
      "estrategia": 9,
      "suporte": 2,
      "caos": 10
    },
    "status": {
      "poder": "B",
      "velocidade": "Infinito",
      "alcance": "C",
      "durabilidade": "A",
      "precisao": "C",
      "potencial": "A"
    }
  },
  {
    "nome": "Tusk (Act 1 - Act 4)",
    "usuario": "Johnny Joestar",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Evolução / Rotação Infinita",
    "descricao": "Evolui através do domínio do Spin: dispara unhas giratórias, cria buracos dimensionais que perseguem o alvo, permite que Johnny se esconda no próprio espaço e culmina no Act 4, cuja rotação infinita atravessa dimensões e prende o alvo eternamente.",
    "vetores": {
      "combate": 10,
      "alcance": 8,
      "estrategia": 9,
      "suporte": 4,
      "caos": 8
    },
    "status": {
      "poder": "A",
      "velocidade": "B",
      "alcance": "A",
      "durabilidade": "A",
      "precisao": "B",
      "potencial": "E"
    }
  },
  {
    "nome": "Ball Breaker",
    "usuario": "Gyro Zeppeli",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Fenômeno / Energia do Spin Áureo",
    "descricao": "Manifesta-se através da Esfera de Aço carregada com a Super Rotação Áurea do cavalo; sua energia penetra barreiras dimensionais e acelera instantaneamente o envelhecimento celular do alvo.",
    "vetores": {
      "combate": 10,
      "alcance": 7,
      "estrategia": 8,
      "suporte": 3,
      "caos": 7
    },
    "status": {
      "poder": "A",
      "velocidade": "A",
      "alcance": "D",
      "durabilidade": "B",
      "precisao": "C",
      "potencial": "B"
    }
  },
  {
    "nome": "Ticket to Ride",
    "usuario": "Lucy Steel",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Fenômeno / Proteção Divina",
    "descricao": "Despertado pelo Cadáver Santo; transforma as lágrimas de Lucy em lâminas que desviam qualquer má sorte ou ataque letal para longe dela, redirecionando o infortúnio ao redor do mundo.",
    "vetores": {
      "combate": 4,
      "alcance": 10,
      "estrategia": 6,
      "suporte": 9,
      "caos": 9
    },
    "status": {
      "poder": "E",
      "velocidade": "E",
      "alcance": "C",
      "durabilidade": "C",
      "precisao": "E",
      "potencial": "C"
    }
  },
  {
    "nome": "Cream Starter",
    "usuario": "Hot Pants",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Equipamento / Spray de Carne",
    "descricao": "Um frasco de spray que transforma carne humana em espuma moldável, permitindo tanto curar ferimentos graves e disfarçar rostos quanto sufocar inimigos à distância.",
    "vetores": {
      "combate": 6,
      "alcance": 6,
      "estrategia": 8,
      "suporte": 9,
      "caos": 4
    },
    "status": {
      "poder": "D",
      "velocidade": "C",
      "alcance": "C",
      "durabilidade": "A",
      "precisao": "E",
      "potencial": "B"
    }
  },
  {
    "nome": "Scary Monsters",
    "usuario": "Diego Brando (Dr. Ferdinand)",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Transformação / Dinossauros",
    "descricao": "Concede a Diego a capacidade de transformar a si mesmo em um velociraptor ágil e infectar outros seres vivos e objetos para convertê-los em dinossauros sob seu comando.",
    "vetores": {
      "combate": 9,
      "alcance": 6,
      "estrategia": 8,
      "suporte": 4,
      "caos": 7
    },
    "status": {
      "poder": "B",
      "velocidade": "B",
      "alcance": "D",
      "durabilidade": "A",
      "precisao": "C",
      "potencial": "B"
    }
  },
  {
    "nome": "THE WORLD (Universo Alternativo)",
    "usuario": "Diego Brando (Outro Mundo)",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Curto Alcance / Parada Temporal",
    "descricao": "A contraparte de The World trazida por Valentine; para o tempo por até 5 segundos e permite que Diego utilize táticas letais com facas, arames e armadilhas.",
    "vetores": {
      "combate": 10,
      "alcance": 4,
      "estrategia": 9,
      "suporte": 2,
      "caos": 7
    },
    "status": {
      "poder": "A",
      "velocidade": "A",
      "alcance": "C",
      "durabilidade": "A",
      "precisao": "B",
      "potencial": "B"
    }
  },
  {
    "nome": "Oh! Lonesome Me",
    "usuario": "Mountain Tim",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Fenômeno / Transferência por Corda",
    "descricao": "Permite que Mountain Tim desmonte partes de seu próprio corpo e as faça deslizar ao longo de uma corda esticada para resgates, esquivas e ataques surpresa.",
    "vetores": {
      "combate": 6,
      "alcance": 7,
      "estrategia": 8,
      "suporte": 7,
      "caos": 3
    },
    "status": {
      "poder": "E",
      "velocidade": "C",
      "alcance": "C",
      "durabilidade": "B",
      "precisao": "C",
      "potencial": "D"
    }
  },
  {
    "nome": "Tomb of the Boom (1, 2 e 3)",
    "usuario": "Família Boom Boom (Benjamin, Andre e L.A.)",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Automático / Magnetismo Sanguíneo",
    "descricao": "Transforma o sangue do usuário e dos alvos tocados em ímãs poderosos que atraem objetos metálicos e estilhaços em alta velocidade para esmagar os oponentes.",
    "vetores": {
      "combate": 7,
      "alcance": 6,
      "estrategia": 7,
      "suporte": 4,
      "caos": 6
    },
    "status": {
      "poder": "C",
      "velocidade": "C",
      "alcance": "C",
      "durabilidade": "B",
      "precisao": "C",
      "potencial": "C"
    }
  },
  {
    "nome": "Boku no Rhythm wo Kiitekure",
    "usuario": "Oyecomova",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Fenômeno / Pinos Explosivos",
    "descricao": "Implanta pinos semelhantes a ponteiros de relógio em qualquer superfície, líquido ou criatura tocada; assim que o pino se solta, provoca uma explosão imediata.",
    "vetores": {
      "combate": 8,
      "alcance": 6,
      "estrategia": 8,
      "suporte": 2,
      "caos": 8
    },
    "status": {
      "poder": "B",
      "velocidade": "C",
      "alcance": "C",
      "durabilidade": "B",
      "precisao": "E",
      "potencial": "C"
    }
  },
  {
    "nome": "Wired",
    "usuario": "Pork Pie Hat Kid",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Longo Alcance / Anzóis Interdimensionais",
    "descricao": "Usa uma tigela com água e um anzol como portal para pescar alvos a longa distância através do céu, puxando pessoas ou objetos para dentro de armadilhas.",
    "vetores": {
      "combate": 6,
      "alcance": 8,
      "estrategia": 8,
      "suporte": 2,
      "caos": 5
    },
    "status": {
      "poder": "D",
      "velocidade": "B",
      "alcance": "B",
      "durabilidade": "B",
      "precisao": "D",
      "potencial": "D"
    }
  },
  {
    "nome": "Mandom",
    "usuario": "Ringo Roadagain",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Fenômeno / Retrocesso de 6 Segundos",
    "descricao": "Ao girar o ponteiro de seu relógio de pulso, Ringo volta o tempo exatamente 6 segundos para trás; todas as pessoas mantêm a memória do que aconteceu, permitindo duelos psicológicos perfeitos.",
    "vetores": {
      "combate": 7,
      "alcance": 7,
      "estrategia": 10,
      "suporte": 4,
      "caos": 7
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "A",
      "alcance": "Nulo",
      "durabilidade": "E",
      "precisao": "Nulo",
      "potencial": "C"
    }
  },
  {
    "nome": "Catch the Rainbow",
    "usuario": "Blackmore",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Equipamento / Controle da Chuva",
    "descricao": "Funciona exclusivamente enquanto chove: permite que Blackmore caminhe sobre gotas de chuva paradas no ar, torne gotas tão afiadas quanto lâminas e se teletransporte fundindo seu corpo à tempestade.",
    "vetores": {
      "combate": 8,
      "alcance": 8,
      "estrategia": 8,
      "suporte": 3,
      "caos": 6
    },
    "status": {
      "poder": "C",
      "velocidade": "C",
      "alcance": "B",
      "durabilidade": "B",
      "precisao": "D",
      "potencial": "D"
    }
  },
  {
    "nome": "In a Silent Way",
    "usuario": "Sandman (Soundman)",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Longo Alcance / Efeitos Sonoros Sólidos",
    "descricao": "Materializa onomatopeias de sons (como 'corte', 'queima' ou 'explosão') em objetos sólidos ou criaturas que transferem o efeito físico do som para quem os tocar.",
    "vetores": {
      "combate": 8,
      "alcance": 8,
      "estrategia": 9,
      "suporte": 3,
      "caos": 6
    },
    "status": {
      "poder": "C",
      "velocidade": "C",
      "alcance": "D",
      "durabilidade": "A",
      "precisao": "D",
      "potencial": "B"
    }
  },
  {
    "nome": "Sugar Mountain",
    "usuario": "Árvore Sugar Mountain",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Automático / Prova da Ganância",
    "descricao": "Multiplica qualquer item deixado cair em sua fonte por versões mais valiosas, mas exige que o portador gaste ou troque absolutamente tudo até o pôr do sol, sob pena de ser absorvido pela árvore.",
    "vetores": {
      "combate": 2,
      "alcance": 5,
      "estrategia": 8,
      "suporte": 5,
      "caos": 9
    },
    "status": {
      "poder": "E",
      "velocidade": "E",
      "alcance": "E",
      "durabilidade": "A",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "Tatoo You!",
    "usuario": "Os Onze Homens",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Compartilhado / Portais Corporais",
    "descricao": "Compartilhado por onze pistoleiros idênticos: permite que cada membro entre e saia livremente pelas tatuagens nas costas dos outros companheiros para emboscadas coordenadas.",
    "vetores": {
      "combate": 7,
      "alcance": 6,
      "estrategia": 9,
      "suporte": 6,
      "caos": 5
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "E",
      "alcance": "C",
      "durabilidade": "B",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "Tubular Bells",
    "usuario": "Mike O.",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Automático / Balões Metálicos",
    "descricao": "Permite assoprar objetos metálicos como se fossem balões de festa, moldando-os em animais rastreadores que perseguem o cheiro do alvo e explodem em estilhaços.",
    "vetores": {
      "combate": 7,
      "alcance": 8,
      "estrategia": 7,
      "suporte": 3,
      "caos": 6
    },
    "status": {
      "poder": "D",
      "velocidade": "D",
      "alcance": "A",
      "durabilidade": "B",
      "precisao": "E",
      "potencial": "B"
    }
  },
  {
    "nome": "20th Century Boy",
    "usuario": "Magent Magent",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Armadura / Defesa Absoluta",
    "descricao": "Enquanto Magent Magent permanecer ajoelhado e imóvel no chão, o Stand desvia 100% de qualquer dano físico, explosão, bala ou afogamento para a terra, tornando-o invulnerável.",
    "vetores": {
      "combate": 3,
      "alcance": 2,
      "estrategia": 6,
      "suporte": 8,
      "caos": 4
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "C",
      "alcance": "E",
      "durabilidade": "A",
      "precisao": "D",
      "potencial": "C"
    }
  },
  {
    "nome": "Civil War",
    "usuario": "Axl RO",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Fenômeno / Materialização da Culpa",
    "descricao": "Materializa todos os objetos, pessoas e pecados que o alvo abandonou ou deixou para trás na vida; esses fantasmas atacam e sufocam a vítima com sua própria culpa até que ela seja purificada com água.",
    "vetores": {
      "combate": 7,
      "alcance": 8,
      "estrategia": 9,
      "suporte": 2,
      "caos": 10
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "C",
      "alcance": "C",
      "durabilidade": "B",
      "precisao": "C",
      "potencial": "Nulo"
    }
  },
  {
    "nome": "Chocolate Disco",
    "usuario": "D-I-S-C-O",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Equipamento / Grade de Teletransporte",
    "descricao": "Projeta um tabuleiro de coordenadas no chão e usa um bracelete com botões para teletransportar instantaneamente qualquer projétil ou objeto que caia sobre um quadrado para outra coordenada.",
    "vetores": {
      "combate": 7,
      "alcance": 6,
      "estrategia": 10,
      "suporte": 3,
      "caos": 5
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "C",
      "alcance": "C",
      "durabilidade": "A",
      "precisao": "A",
      "potencial": "D"
    }
  },
  {
    "nome": "Dirty Deeds Done Dirt Cheap (D4C)",
    "usuario": "Funny Valentine",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Curto Alcance / Viagem Dimensional",
    "descricao": "Permite que Valentine viaje entre dimensões paralelas ao ser pressionado entre dois objetos, trocando a si mesmo por versões saudáveis ou destruindo inimigos ao fazê-los colidir com suas contrapartes; com Love Train, cria uma barreira de luz que desvia toda a má sorte para longe.",
    "vetores": {
      "combate": 10,
      "alcance": 8,
      "estrategia": 10,
      "suporte": 7,
      "caos": 9
    },
    "status": {
      "poder": "A",
      "velocidade": "A",
      "alcance": "C",
      "durabilidade": "A",
      "precisao": "A",
      "potencial": "A"
    }
  },
  {
    "nome": "Hey Ya!",
    "usuario": "Pocoloco",
    "parte": "Parte 7: Steel Ball Run",
    "tipo": "Suporte Psicológico / Encorajamento",
    "descricao": "Não possui força física ou poderes de ataque; fica nos ombros de Pocoloco sussurrando conselhos otimistas e incentivando-o a aproveitar sua sorte natural extraordinária.",
    "vetores": {
      "combate": 1,
      "alcance": 2,
      "estrategia": 6,
      "suporte": 10,
      "caos": 3
    },
    "status": {
      "poder": "E",
      "velocidade": "E",
      "alcance": "E",
      "durabilidade": "B",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "Soft & Wet",
    "usuario": "Josuke Higashikata (Gappy)",
    "parte": "Parte 8: JoJolion",
    "tipo": "Curto Alcance / Bolhas de Roubo",
    "descricao": "Cria bolhas de sabão feitas de linhas giratórias capazes de 'roubar' temporariamente propriedades físicas de objetos ou pessoas (como atrito, visão, som ou água) e, com Go Beyond, disparar bolhas invisíveis que transcendem a lógica.",
    "vetores": {
      "combate": 9,
      "alcance": 6,
      "estrategia": 10,
      "suporte": 6,
      "caos": 7
    },
    "status": {
      "poder": "C",
      "velocidade": "B",
      "alcance": "D",
      "durabilidade": "B",
      "precisao": "C",
      "potencial": "A"
    }
  },
  {
    "nome": "Paisley Park",
    "usuario": "Yasuho Hirose",
    "parte": "Parte 8: JoJolion",
    "tipo": "Longo Alcance / Navegação e Informação",
    "descricao": "Guia Yasuho e seus aliados pelo caminho mais seguro, manipulando dispositivos eletrônicos, redes de dados, mapas e escolhas probabilísticas para encontrar pessoas e saídas.",
    "vetores": {
      "combate": 2,
      "alcance": 10,
      "estrategia": 10,
      "suporte": 10,
      "caos": 3
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "Nulo",
      "alcance": "A",
      "durabilidade": "A",
      "precisao": "D",
      "potencial": "C"
    }
  },
  {
    "nome": "Nut King Call",
    "usuario": "Joshu Higashikata",
    "parte": "Parte 8: JoJolion",
    "tipo": "Curto Alcance / Porcas e Parafusos",
    "descricao": "Implanta porcas e parafusos em qualquer objeto ou ser vivo; ao desrosquear a porca, a parte do corpo ou estrutura se separa de forma limpa sem matar o alvo, permitindo desmontar ou remontar coisas.",
    "vetores": {
      "combate": 7,
      "alcance": 3,
      "estrategia": 6,
      "suporte": 5,
      "caos": 7
    },
    "status": {
      "poder": "A",
      "velocidade": "C",
      "alcance": "D",
      "durabilidade": "B",
      "precisao": "E",
      "potencial": "A"
    }
  },
  {
    "nome": "Paper Moon King",
    "usuario": "Tsurugi Higashikata",
    "parte": "Parte 8: JoJolion",
    "tipo": "Fenômeno / Ilusão de Origamis",
    "descricao": "Dobra papéis em origamis que, ao serem tocados, fazem com que a vítima perca a capacidade de distinguir rostos, vozes ou textos, fazendo tudo parecer idêntico.",
    "vetores": {
      "combate": 2,
      "alcance": 7,
      "estrategia": 9,
      "suporte": 6,
      "caos": 8
    },
    "status": {
      "poder": "E",
      "velocidade": "E",
      "alcance": "C",
      "durabilidade": "C",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "King Nothing",
    "usuario": "Norisuke Higashikata IV",
    "parte": "Parte 8: JoJolion",
    "tipo": "Rastreamento / Quebra-Cabeça Olfativo",
    "descricao": "Desmonta seu próprio corpo em peças de quebra-cabeça para seguir o rastro de um cheiro específico e reconstruir fielmente a forma e os movimentos da pessoa ou objeto que o deixou.",
    "vetores": {
      "combate": 3,
      "alcance": 8,
      "estrategia": 9,
      "suporte": 8,
      "caos": 2
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "C",
      "alcance": "A",
      "durabilidade": "A",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "Speed King",
    "usuario": "Jobin Higashikata",
    "parte": "Parte 8: JoJolion",
    "tipo": "Curto Alcance / Acúmulo de Calor",
    "descricao": "Armazena calor intenso em um ponto minúsculo em qualquer objeto ou ser vivo que tocar, liberando-o depois para causar combustão ou ferver vasos sanguíneos instantaneamente.",
    "vetores": {
      "combate": 8,
      "alcance": 2,
      "estrategia": 9,
      "suporte": 3,
      "caos": 6
    },
    "status": {
      "poder": "B",
      "velocidade": "A",
      "alcance": "E",
      "durabilidade": "D",
      "precisao": "E",
      "potencial": "C"
    }
  },
  {
    "nome": "California King Bed",
    "usuario": "Daiya Higashikata",
    "parte": "Parte 8: JoJolion",
    "tipo": "Automático / Roubo de Memórias",
    "descricao": "Sempre que o alvo demonstra preocupação exagerada com Daiya, rouba uma memória específica e a guarda em uma peça de xadrez; a memória só volta se o alvo pisar na sombra de Daiya.",
    "vetores": {
      "combate": 2,
      "alcance": 5,
      "estrategia": 9,
      "suporte": 2,
      "caos": 7
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "Nulo",
      "alcance": "E",
      "durabilidade": "B",
      "precisao": "Nulo",
      "potencial": "Nulo"
    }
  },
  {
    "nome": "Walking Heart",
    "usuario": "Hato Higashikata",
    "parte": "Parte 8: JoJolion",
    "tipo": "Fenômeno / Saltos de Calcanhar",
    "descricao": "Estende e endurece os saltos dos sapatos de Hato em até 4 metros com força perfurante de diamante, permitindo que ela ande pelas paredes e empale inimigos à distância.",
    "vetores": {
      "combate": 8,
      "alcance": 5,
      "estrategia": 6,
      "suporte": 3,
      "caos": 4
    },
    "status": {
      "poder": "A",
      "velocidade": "B",
      "alcance": "E",
      "durabilidade": "B",
      "precisao": "C",
      "potencial": "D"
    }
  },
  {
    "nome": "Space Trucking",
    "usuario": "Kaato Higashikata",
    "parte": "Parte 8: JoJolion",
    "tipo": "Fenômeno / Espaço entre Cartas",
    "descricao": "Armazena objetos grandes, pessoas vivas ou conceitos entre duas cartas de baralho comuns sem alterar o peso ou a espessura do maço.",
    "vetores": {
      "combate": 6,
      "alcance": 4,
      "estrategia": 9,
      "suporte": 8,
      "caos": 5
    },
    "status": {
      "poder": "C",
      "velocidade": "C",
      "alcance": "E",
      "durabilidade": "A",
      "precisao": "C",
      "potencial": "D"
    }
  },
  {
    "nome": "Fun Fun Fun",
    "usuario": "Ojiro Sasame",
    "parte": "Parte 8: JoJolion",
    "tipo": "Longo Alcance / Controle de Marionete",
    "descricao": "Exige que o usuário esteja fisicamente acima do alvo e que a vítima tenha ferimentos nas mãos ou pés; coloca marcas que permitem controlar os membros como uma marionete.",
    "vetores": {
      "combate": 5,
      "alcance": 7,
      "estrategia": 9,
      "suporte": 1,
      "caos": 6
    },
    "status": {
      "poder": "E",
      "velocidade": "C",
      "alcance": "C",
      "durabilidade": "A",
      "precisao": "D",
      "potencial": "E"
    }
  },
  {
    "nome": "Born This Way",
    "usuario": "Kei Nijimura",
    "parte": "Parte 8: JoJolion",
    "tipo": "Automático / Motoqueiro Congelante",
    "descricao": "Aparece automaticamente montado em uma motocicleta sempre que o alvo 'abre' algo (uma porta, um caderno, um celular), perseguindo-o sem parar com rajadas de vento congelante.",
    "vetores": {
      "combate": 8,
      "alcance": 9,
      "estrategia": 7,
      "suporte": 2,
      "caos": 7
    },
    "status": {
      "poder": "C",
      "velocidade": "B",
      "alcance": "A",
      "durabilidade": "A",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "Les Feuilles",
    "usuario": "Rua Shakedown",
    "parte": "Parte 8: JoJolion",
    "tipo": "Automático / Deslizamento em Folhas",
    "descricao": "Um Stand ligado às árvores ginkgo de uma rua específica: qualquer coisa que pisar nas folhas caídas é transportada instantaneamente de uma ponta a outra da calçada.",
    "vetores": {
      "combate": 1,
      "alcance": 6,
      "estrategia": 8,
      "suporte": 4,
      "caos": 6
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "B",
      "alcance": "C",
      "durabilidade": "B",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "I Am a Rock",
    "usuario": "Yotsuyu Yagiyama",
    "parte": "Parte 8: JoJolion",
    "tipo": "Curto Alcance / Atração de Objetos",
    "descricao": "Transforma a vítima tocada no centro gravitacional de uma categoria específica de objetos (como castanhas, água ou pedras), fazendo todos esses itens voarem violentamente contra ela.",
    "vetores": {
      "combate": 7,
      "alcance": 6,
      "estrategia": 8,
      "suporte": 1,
      "caos": 8
    },
    "status": {
      "poder": "D",
      "velocidade": "C",
      "alcance": "D",
      "durabilidade": "B",
      "precisao": "E",
      "potencial": "D"
    }
  },
  {
    "nome": "Doobie Wah!",
    "usuario": "Aisho Dainenjiyama",
    "parte": "Parte 8: JoJolion",
    "tipo": "Automático / Tornado Respiratório",
    "descricao": "Após tocar o alvo, cria um pequeno tornado que nasce da própria respiração da vítima toda vez que ela exala ar, rasgando seu corpo enquanto ela continuar respirando.",
    "vetores": {
      "combate": 7,
      "alcance": 9,
      "estrategia": 7,
      "suporte": 1,
      "caos": 7
    },
    "status": {
      "poder": "D",
      "velocidade": "B",
      "alcance": "A",
      "durabilidade": "B",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "Love Love Deluxe",
    "usuario": "Karera Sakunami",
    "parte": "Parte 8: JoJolion",
    "tipo": "Fenômeno / Crescimento Capilar",
    "descricao": "Faz cabelos crescerem instantaneamente e em grande quantidade em qualquer superfície onde Karera tenha deixado um fio próprio, permitindo agarrar, esconder objetos ou imobilizar oponentes.",
    "vetores": {
      "combate": 5,
      "alcance": 6,
      "estrategia": 8,
      "suporte": 4,
      "caos": 5
    },
    "status": {
      "poder": "D",
      "velocidade": "D",
      "alcance": "B",
      "durabilidade": "A",
      "precisao": "E",
      "potencial": "D"
    }
  },
  {
    "nome": "Schott Key No. 1 e No. 2",
    "usuario": "Irmãos A. Phex",
    "parte": "Parte 8: JoJolion",
    "tipo": "Dupla / Transferência e Gás Tóxico",
    "descricao": "O irmão mais velho transfere qualquer objeto que tocar com a mão esquerda diretamente para a mão direita; o mais novo esconde dentro de uma bola de futebol um Stand que libera gás venenoso letal.",
    "vetores": {
      "combate": 7,
      "alcance": 5,
      "estrategia": 8,
      "suporte": 4,
      "caos": 7
    },
    "status": {
      "poder": "D",
      "velocidade": "C",
      "alcance": "D",
      "durabilidade": "B",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "Vitamin C",
    "usuario": "Tamaki Damo",
    "parte": "Parte 8: JoJolion",
    "tipo": "Área / Amolecimento Corporal",
    "descricao": "Deixa impressões digitais em superfícies e objetos; qualquer pessoa que tocar nessas marcas tem o corpo derretido e amolecido como massa líquida, permitindo ser cortada até por notas de dinheiro.",
    "vetores": {
      "combate": 8,
      "alcance": 6,
      "estrategia": 9,
      "suporte": 1,
      "caos": 8
    },
    "status": {
      "poder": "D",
      "velocidade": "C",
      "alcance": "C",
      "durabilidade": "A",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "Milagro Man",
    "usuario": "Mercador de Armas (Maldição)",
    "parte": "Parte 8: JoJolion",
    "tipo": "Automático / Multiplicação de Dinheiro",
    "descricao": "Uma maldição vinculada ao dinheiro: qualquer nota gasta ou destruída pela vítima retorna multiplicada sem parar, soterrando e asfixiando o alvo sob montanhas intermináveis de dinheiro.",
    "vetores": {
      "combate": 3,
      "alcance": 8,
      "estrategia": 7,
      "suporte": 1,
      "caos": 10
    },
    "status": {
      "poder": "E",
      "velocidade": "C",
      "alcance": "A",
      "durabilidade": "A",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "Blue Hawaii",
    "usuario": "Dolomite",
    "parte": "Parte 8: JoJolion",
    "tipo": "Automático / Possessão em Cadeia",
    "descricao": "Quando alguém toca em um objeto associado a Dolomite, entra em transe e caminha em linha reta para capturar o alvo; se outra pessoa tocar no possuído, a maldição é transferida para ela.",
    "vetores": {
      "combate": 6,
      "alcance": 9,
      "estrategia": 8,
      "suporte": 1,
      "caos": 8
    },
    "status": {
      "poder": "E",
      "velocidade": "E",
      "alcance": "A",
      "durabilidade": "A",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "Doggy Style",
    "usuario": "Rai Mamezuku",
    "parte": "Parte 8: JoJolion",
    "tipo": "Curto Alcance / Descascar Fitas",
    "descricao": "Permite que Rai descasque a própria pele e músculos em longas fitas contínuas e altamente flexíveis, usadas para agarrar objetos, analisar estruturas e lançar ataques de precisão.",
    "vetores": {
      "combate": 7,
      "alcance": 6,
      "estrategia": 10,
      "suporte": 7,
      "caos": 3
    },
    "status": {
      "poder": "B",
      "velocidade": "C",
      "alcance": "D",
      "durabilidade": "B",
      "precisao": "B",
      "potencial": "D"
    }
  },
  {
    "nome": "Brain Storm",
    "usuario": "Urban Guerrilla",
    "parte": "Parte 8: JoJolion",
    "tipo": "Colônia / Micróbios Hemolíticos",
    "descricao": "Uma colônia de organismos microscópicos que penetra na pele pelo contato, multiplica-se na corrente sanguínea e dissolve o corpo da vítima de dentro para fora.",
    "vetores": {
      "combate": 7,
      "alcance": 6,
      "estrategia": 7,
      "suporte": 2,
      "caos": 8
    },
    "status": {
      "poder": "C",
      "velocidade": "C",
      "alcance": "B",
      "durabilidade": "B",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "Ozon Baby",
    "usuario": "Poor Tom",
    "parte": "Parte 8: JoJolion",
    "tipo": "Automático / Pressurização de Ambiente",
    "descricao": "Ativado ao enterrar uma réplica da Casa Branca de Lego; altera drasticamente a pressão atmosférica dentro de ambientes fechados, causando descompressão violenta e hemorragia em quem abrir portas.",
    "vetores": {
      "combate": 7,
      "alcance": 8,
      "estrategia": 9,
      "suporte": 1,
      "caos": 9
    },
    "status": {
      "poder": "C",
      "velocidade": "D",
      "alcance": "A",
      "durabilidade": "B",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "Doctor Wu",
    "usuario": "Wu Tomoki",
    "parte": "Parte 8: JoJolion",
    "tipo": "Fenômeno / Fragmentação em Pedra",
    "descricao": "Permite que Wu fragmente seu próprio corpo em milhares de pedrinhas independentes que flutuam pelo ar, invadem o organismo dos alvos pelo sistema respiratório e os controlam por dentro.",
    "vetores": {
      "combate": 7,
      "alcance": 6,
      "estrategia": 9,
      "suporte": 5,
      "caos": 6
    },
    "status": {
      "poder": "D",
      "velocidade": "C",
      "alcance": "D",
      "durabilidade": "B",
      "precisao": "E",
      "potencial": "E"
    }
  },
  {
    "nome": "Awaking III Leaves",
    "usuario": "Mitsuba Higashikata",
    "parte": "Parte 8: JoJolion",
    "tipo": "Curto Alcance / Vetores de Energia",
    "descricao": "Projeta setas de energia física que redirecionam instantaneamente a força cinética, a gravidade ou a trajetória de qualquer objeto ou pessoa que tocar nelas.",
    "vetores": {
      "combate": 7,
      "alcance": 5,
      "estrategia": 9,
      "suporte": 7,
      "caos": 5
    },
    "status": {
      "poder": "C",
      "velocidade": "C",
      "alcance": "D",
      "durabilidade": "B",
      "precisao": "E",
      "potencial": "D"
    }
  },
  {
    "nome": "Wonder of U",
    "usuario": "Tooru / Satoru Akefu",
    "parte": "Parte 8: JoJolion",
    "tipo": "Automático / Fluxo da Calamidade",
    "descricao": "Controla a lei universal da calamidade: qualquer pessoa que simplesmente pensar em perseguir ou investigar Tooru ou o Diretor sofre acidentes absurdamente letais com objetos cotidianos.",
    "vetores": {
      "combate": 9,
      "alcance": 10,
      "estrategia": 10,
      "suporte": 3,
      "caos": 10
    },
    "status": {
      "poder": "Nulo",
      "velocidade": "C",
      "alcance": "A",
      "durabilidade": "A",
      "precisao": "E",
      "potencial": "Nulo"
    }
  },
  {
    "nome": "November Rain",
    "usuario": "Jodio Joestar",
    "parte": "Parte 9: The JOJOLands",
    "tipo": "Curto Alcance / Chuva Gravitacional",
    "descricao": "Um Stand alto que paira sobre Jodio e dispara gotas de chuva extremamente pesadas e localizadas, capazes de esmagar ossos e estruturas sem deixar rastros fora da área escolhida.",
    "vetores": {
      "combate": 9,
      "alcance": 4,
      "estrategia": 8,
      "suporte": 3,
      "caos": 5
    },
    "status": {
      "poder": "A",
      "velocidade": "B",
      "alcance": "D",
      "durabilidade": "B",
      "precisao": "C",
      "potencial": "A"
    }
  },
  {
    "nome": "Smooth Operators",
    "usuario": "Dragona Joestar",
    "parte": "Parte 9: The JOJOLands",
    "tipo": "Colônia / Deslocamento Superficial",
    "descricao": "Quatro pequenas criaturas robóticas que deslizam e reposicionam qualquer detalhe em uma superfície — como mover olhos no rosto, alterar números de placas ou fechar ferimentos.",
    "vetores": {
      "combate": 4,
      "alcance": 4,
      "estrategia": 10,
      "suporte": 9,
      "caos": 5
    },
    "status": {
      "poder": "D",
      "velocidade": "C",
      "alcance": "D",
      "durabilidade": "B",
      "precisao": "A",
      "potencial": "C"
    }
  },
  {
    "nome": "The Hustle",
    "usuario": "Paco Laburantes",
    "parte": "Parte 9: The JOJOLands",
    "tipo": "Fenômeno / Controle Muscular",
    "descricao": "Permite que Paco contraia e expanda seus músculos com precisão sobre-humana para agarrar, esconder e roubar objetos sem usar as mãos, além de absorver impactos físicos.",
    "vetores": {
      "combate": 8,
      "alcance": 2,
      "estrategia": 8,
      "suporte": 5,
      "caos": 3
    },
    "status": {
      "poder": "B",
      "velocidade": "B",
      "alcance": "E",
      "durabilidade": "A",
      "precisao": "C",
      "potencial": "C"
    }
  },
  {
    "nome": "The Matte Kudasai",
    "usuario": "Usagi Alohaoe",
    "parte": "Parte 9: The JOJOLands",
    "tipo": "Suporte / Duplicação por Desejo",
    "descricao": "Transforma-se em uma cópia funcional de qualquer objeto existente se outra pessoa (nunca o próprio Usagi) expressar o desejo de ter aquele item.",
    "vetores": {
      "combate": 3,
      "alcance": 5,
      "estrategia": 9,
      "suporte": 10,
      "caos": 4
    },
    "status": {
      "poder": "E",
      "velocidade": "C",
      "alcance": "D",
      "durabilidade": "B",
      "precisao": "C",
      "potencial": "B"
    }
  },
  {
    "nome": "Cat Size",
    "usuario": "Gatos Selvagens do Havaí",
    "parte": "Parte 9: The JOJOLands",
    "tipo": "Colônia / Fios Constritores",
    "descricao": "Envolve os alvos com fios quase invisíveis emitidos pelo pelo de gatos; os fios se apertam progressivamente conforme o alvo se move, cortando carne e ossos.",
    "vetores": {
      "combate": 7,
      "alcance": 6,
      "estrategia": 7,
      "suporte": 2,
      "caos": 6
    },
    "status": {
      "poder": "C",
      "velocidade": "B",
      "alcance": "C",
      "durabilidade": "B",
      "precisao": "C",
      "potencial": "D"
    }
  },
  {
    "nome": "Bigmouth Strikes Again",
    "usuario": "Charming Man",
    "parte": "Parte 9: The JOJOLands",
    "tipo": "Fenômeno / Camuflagem de Areia",
    "descricao": "Desfaz a pele de Charming Man em grãos parecidos com areia que podem se camuflar perfeitamente no ambiente, assumir o rosto de outras pessoas e desviar ataques.",
    "vetores": {
      "combate": 6,
      "alcance": 4,
      "estrategia": 10,
      "suporte": 6,
      "caos": 5
    },
    "status": {
      "poder": "C",
      "velocidade": "B",
      "alcance": "D",
      "durabilidade": "B",
      "precisao": "B",
      "potencial": "C"
    }
  },
  {
    "nome": "Bags' Groove",
    "usuario": "Lulu",
    "parte": "Parte 9: The JOJOLands",
    "tipo": "Automático / Parasitas Patogênicos",
    "descricao": "Pequenas criaturas que se infiltram no corpo de quem toca em objetos marcados por Lulu, provocando edemas pulmonares, furúnculos e doenças agudas instantâneas.",
    "vetores": {
      "combate": 6,
      "alcance": 8,
      "estrategia": 8,
      "suporte": 1,
      "caos": 8
    },
    "status": {
      "poder": "D",
      "velocidade": "C",
      "alcance": "B",
      "durabilidade": "B",
      "precisao": "E",
      "potencial": "D"
    }
  },
  {
    "nome": "Glory Days",
    "usuario": "Bobby Jean",
    "parte": "Parte 9: The JOJOLands",
    "tipo": "Fenômeno / Controle de Velocidade de Projéteis",
    "descricao": "Permite alterar seletivamente a velocidade das balas disparadas por sua pistola com silenciador — tornando-as ultrarrápidas ou absurdamente lentas para criar emboscadas sincronizadas.",
    "vetores": {
      "combate": 7,
      "alcance": 8,
      "estrategia": 9,
      "suporte": 2,
      "caos": 5
    },
    "status": {
      "poder": "C",
      "velocidade": "Variável",
      "alcance": "B",
      "durabilidade": "C",
      "precisao": "A",
      "potencial": "C"
    }
  },
  {
    "nome": "200 Balloons",
    "usuario": "Ningbo",
    "parte": "Parte 9: The JOJOLands",
    "tipo": "Curto Alcance / Inflação Explosiva",
    "descricao": "Ao tocar em objetos ou partes do corpo com as mãos, infla-os rapidamente como balões sob alta pressão até estourarem violentamente.",
    "vetores": {
      "combate": 8,
      "alcance": 3,
      "estrategia": 6,
      "suporte": 2,
      "caos": 7
    },
    "status": {
      "poder": "B",
      "velocidade": "C",
      "alcance": "D",
      "durabilidade": "B",
      "precisao": "D",
      "potencial": "C"
    }
  },
  {
    "nome": "West End Girl",
    "usuario": "Key West",
    "parte": "Parte 9: The JOJOLands",
    "tipo": "Curto Alcance / Esmagamento entre Superfícies",
    "descricao": "Prende e esmaga alvos ou objetos entre quaisquer duas superfícies fechadas ou paralelas (como paredes, livros ou portas), mantendo-os sob pressão extrema.",
    "vetores": {
      "combate": 8,
      "alcance": 4,
      "estrategia": 8,
      "suporte": 3,
      "caos": 5
    },
    "status": {
      "poder": "B",
      "velocidade": "B",
      "alcance": "D",
      "durabilidade": "A",
      "precisao": "C",
      "potencial": "C"
    }
  }
];

if (typeof STANDS_PARTE1 !== 'undefined') {
  window.STANDS_DB = [...STANDS_PARTE1, ...STANDS_PARTE2];
} else {
  window.STANDS_DB = STANDS_PARTE2;
}
