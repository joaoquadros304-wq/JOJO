(function () {
  const LORE_CENARIOS = {
    "3": {
      wiki: "Stardust Crusaders",
      epoca: "1988-1989",
      local: "Rota de viagem do Japão até o Cairo, Egito (Tóquio, Hong Kong, Singapura, Índia, Paquistão, Mar Vermelho, Egito). NUNCA use Morioh.",
      personagensLista: ["Jotaro Kujo", "Joseph Joestar", "Muhammad Avdol", "Noriaki Kakyoin", "Jean Pierre Polnareff", "Iggy", "DIO", "Enya the Hag", "Hol Horse"],
      personagensCanon: "Jotaro Kujo (estudante japonês alto de boné preto fundido ao cabelo e uniforme escolar), Joseph Joestar (idoso musculoso de chapéu fedora e prótese na mão esquerda), Muhammad Avdol (vidente egípcio alto com brincos e túnica), Noriaki Kakyoin (estudante ruivo com uniforme verde e brincos de cereja), Jean Pierre Polnareff (francês de cabelo prateado alto em cilindro), Iggy (cachorro Boston Terrier preto e branco que masca chiclete de café), DIO (vampiro loiro musculoso no Cairo).",
      catalisador: "a Flecha Stand de Enya"
    },
    "4": {
      wiki: "Diamond is Unbreakable",
      epoca: "1999",
      local: "Cidade costeira japonesa de Morioh (Trattoria Trussardi, Estação de Morioh, Colégio Budogaoka, Beco Fantasma, Cabo Boing-Boing).",
      personagensLista: ["Josuke Higashikata", "Okuyasu Nijimura", "Koichi Hirose", "Rohan Kishibe", "Jotaro Kujo", "Tonio Trussardi", "Yukako Yamagishi", "Yoshikage Kira"],
      personagensCanon: "Josuke Higashikata (estudante japonês com topete pompadour clássico — fica furioso se insultarem o cabelo — e uniforme azul com âncora/coração), Okuyasu Nijimura (amigo impulsivo com cicatrizes faciais e uniforme azul com cifrões), Koichi Hirose (baixinho de cabelo prateado espetado), Rohan Kishibe (mangaká excêntrico com faixa verde na cabeça e brincos de pena), Tonio Trussardi (chef italiano impecável), Yoshikage Kira (assassino discreto de terno e gravata de caveiras).",
      catalisador: "a Flecha Stand de Keicho Nijimura ou Yoshihiro Kira"
    },
    "5": {
      wiki: "Golden Wind",
      epoca: "2001",
      local: "Itália (Nápoles, Capri, Pompeia, Florença, Veneza, Sardenha, Roma, Coliseu, máfia Passione). NUNCA use Morioh.",
      personagensLista: ["Giorno Giovanna", "Bruno Bucciarati", "Guido Mista", "Narancia Ghirga", "Leone Abbacchio", "Pannacotta Fugo", "Trish Una", "Risotto Nero", "Diavolo"],
      personagensCanon: "Giorno Giovanna (jovem loiro de 15 anos com três rolinhos no cabelo e terno rosa/azul com abertura no peito), Bruno Bucciarati (líder de cabelo preto chanel e terno branco com zíperes), Guido Mista (atirador com gorro azul/vermelho e suéter listrado), Narancia Ghirga (jovem energético com bandana laranja), Leone Abbacchio (ex-policial alto de cabelo branco longo e batom escuro), Pannacotta Fugo (jovem de cabelo claro e terno cheio de furos), Trish Una (jovem de cabelo rosa), Diavolo (chefe oculto da Passione).",
      catalisador: "a Flecha Stand do Polpo ou a Flecha Requiem"
    },
    "6": {
      wiki: "Stone Ocean",
      epoca: "2011",
      local: "Prisão Green Dolphin Street em Port St. Lucie, Flórida, EUA (celas, pátio, fazenda, pântanos, Centro Espacial Kennedy). NUNCA use Morioh.",
      personagensLista: ["Jolyne Cujoh", "Ermes Costello", "Foo Fighters", "Weather Report", "Narciso Anasui", "Emporio Alnino", "Enrico Pucci"],
      personagensCanon: "Jolyne Cujoh (detenta de 19 anos com coques duplos e mechas verde-limão, tatuagem de borboleta/adaga no braço), Ermes Costello (detenta alta com tranças e adesivos de beijo nas bochechas), Foo Fighters / F.F. (colônia inteligente de PLÂNCTON que habita o corpo humano da prisioneira Atroe, mulher de cabelo verde curto e macacão da prisão — NUNCA é peixe, peixe-gato ou animal), Weather Report (homem silencioso com chapéu peludo branco parecido com nuvem), Narciso Anasui (homem de cabelo longo rosa e roupas em rede), Emporio Alnino (garoto de boné de beisebol que vive nos fantasmas da prisão), Enrico Pucci (padre de pele escura, cabelo branco estilizado e batina).",
      catalisador: "um Disco de Stand de Whitesnake ou fragmento da Flecha"
    },
    "7": {
      wiki: "Steel Ball Run",
      epoca: "1890 (Século XIX)",
      local: "Corrida transcontinental a cavalo pelos Estados Unidos (San Diego, deserto do Arizona, Monument Valley, Kansas City, Chicago, Filadélfia, Nova York). Tecnologia estrita de 1890 (cavalos, trens a vapor, revólveres; ZERO carros, eletrônicos modernos ou Morioh).",
      personagensLista: ["Johnny Joestar", "Gyro Zeppeli", "Lucy Steel", "Steven Steel", "Diego Brando", "Hot Pants", "Mountain Tim", "Funny Valentine"],
      personagensCanon: "Johnny Joestar (ex-jóquei paraplégico com gorro azul estrelado e calça com estrelas), Gyro Zeppeli (executor napolitano com chapéu de aba larga, dentes de ouro 'NYO-HO' e duas esferas de aço na cintura), Lucy Steel (adolescente corajosa de cabelo loiro trançado), Diego Brando (jóquei britânico loiro ambicioso), Hot Pants (freira disfarçada de cavaleira com spray Cream Starter), Funny Valentine (Presidente dos EUA de cabelo loiro cacheado e traje rosa).",
      catalisador: "a Palma do Diabo (Devil's Palm) ou uma parte do Cadáver Santo"
    },
    "8": {
      wiki: "JoJolion",
      epoca: "2011",
      local: "Morioh alternativa pós-terremoto e tsunami de 2011 (Olhos de Parede, Pomar dos Higashikata, Hospital Universitário TG, Cafeteria Dois Dedos).",
      personagensLista: ["Josuke Higashikata (JoJolion)", "Yasuho Hirose", "Rai Mamezuku", "Norisuke Higashikata IV", "Jobin Higashikata", "Toru"],
      personagensCanon: "Josuke Higashikata / Gappy (jovem com amnésia usando uniforme de marinheiro branco e quepe, com olhos divididos em duas cores e quatro testículos), Yasuho Hirose (estudante universitária de cabelo rosa curto), Rai Mamezuku (avaliador de frutas excêntrico que vive em um teleférico), Jobin Higashikata (herdeiro que coleciona besouros), Toru (jovem de cabelo afro/cogumelo e roupas com ursinhos).",
      catalisador: "os Olhos de Parede (Wall Eyes) ou a fruta Locacaca"
    },
    "9": {
      wiki: "The JOJOLands",
      epoca: "Década de 2020",
      local: "Ilhas do Havaí, principalmente Oahu e Ilha Grande (Honolulu, praias, florestas tropicais, mansões, vulcão Hualalai). NUNCA use Morioh.",
      personagensLista: ["Jodio Joestar", "Dragona Joestar", "Paco Laburantes", "Usagi Alohaoe", "Meryl Mei Qi", "Charming Man", "Rohan Kishibe", "Acca Howler"],
      personagensCanon: "Jodio Joestar (adolescente pragmático de 15 anos com tranças e moletom com estrela), Dragona Joestar (irmão mais velho de Jodio com estilo fashion tropical e tranças), Paco Laburantes (jovem musculoso ex-militar que rouba usando músculos), Usagi Alohaoe (jovem excêntrico de gorro com orelhas), Meryl Mei Qi (diretora da escola e chefe da gangue), Charming Man (nativo havaiano com pele que camufla como areia), Acca Howler (herdeiro bilionário da Howler Company).",
      catalisador: "as Rochas de Lava (Lava Rocks) ou exposição espiritual no Havaí"
    }
  };

  const SAVE_KEY = "jojo_rpg_save_v7";
  const HIST_KEY = "jojo_rpg_history_v6";
  const GROQ_KEY = "jojo_groq_key";

  let state = {
    active: false,
    parte: "4",
    playerStand: null,
    enemyStand: null,
    personaSecreta: "",
    inicioCustom: "",
    status: "ILESO",
    modoCena: "EXPLORACAO",
    vitorias: 0,
    turnos: 0,
    marcos: [],
    mensagens: []
  };

  let wikiCache = {};

  function getStandsDB() {
    if (window.STANDS_DB && Array.isArray(window.STANDS_DB) && window.STANDS_DB.length) {
      return window.STANDS_DB;
    }
    const p1 = typeof STANDS_PARTE1 !== "undefined" ? STANDS_PARTE1 : [];
    const p2 = typeof STANDS_PARTE2 !== "undefined" ? STANDS_PARTE2 : [];
    return [...p1, ...p2];
  }

  function normParte(val) {
    const m = String(val || "").match(/\d+/);
    return m ? m[0] : "4";
  }

  function sortearInimigo(parte, excluirNomes = []) {
    const db = getStandsDB();
    const candidatos = db.filter(
      (s) => normParte(s.parte) === parte && !excluirNomes.includes(s.nome)
    );
    const pool = candidatos.length ? candidatos : db;
    return pool[Math.floor(Math.random() * pool.length)] || null;
  }

  function sortearStandAleatorio(parte) {
    const db = getStandsDB();
    const candidatos = db.filter((s) => normParte(s.parte) === parte);
    const pool = candidatos.length ? candidatos : db;
    return pool[Math.floor(Math.random() * pool.length)] || null;
  }

  async function buscarWiki(titulo) {
    if (!titulo) return "";
    if (wikiCache[titulo]) return wikiCache[titulo];
    try {
      const url = `https://jojowiki.com/api.php?action=query&prop=extracts&exintro=1&explaintext=1&titles=${encodeURIComponent(
        titulo
      )}&redirects=1&format=json&origin=*`;
      const res = await fetch(url);
      const data = await res.json();
      const pages = data.query && data.query.pages;
      if (!pages) return "";
      const id = Object.keys(pages)[0];
      if (id === "-1" || !pages[id].extract) return "";
      const texto = pages[id].extract.replace(/\s+/g, " ").trim().slice(0, 850);
      wikiCache[titulo] = texto;
      return texto;
    } catch (e) {
      return "";
    }
  }

  async function buscarWikiPersonagensMencionados(textoJogador, parte) {
    const lore = LORE_CENARIOS[parte];
    if (!lore || !lore.personagensLista) return "";
    const txtLower = textoJogador.toLowerCase();
    const mencionados = lore.personagensLista.filter((nome) => {
      const primeiroNome = nome.split(" ")[0].toLowerCase();
      return txtLower.includes(nome.toLowerCase()) || (primeiroNome.length >= 4 && txtLower.includes(primeiroNome));
    });
    if (!mencionados.length) return "";
    const resultados = await Promise.all(
      mencionados.slice(0, 2).map(async (nome) => {
        const resumo = await buscarWiki(nome);
        return resumo ? `[JoJoWiki - ${nome}]: ${resumo}` : "";
      })
    );
    return resultados.filter(Boolean).join(" | ");
  }

  function salvarProgresso() {
    if (state.status === "MORTO") {
      localStorage.removeItem(SAVE_KEY);
      atualizarBotaoContinuar();
      return;
    }
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    atualizarBotaoContinuar();
  }

  function carregarProgresso() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function registrarHistorico(resultado, resumoFinal) {
    try {
      const lista = JSON.parse(localStorage.getItem(HIST_KEY) || "[]");
      lista.unshift({
        data: new Date().toLocaleString("pt-BR"),
        parte: state.parte,
        resultado: resultado,
        playerStand: state.playerStand ? state.playerStand.nome : "Humano Comum (Sem Stand)",
        enemyStand: state.enemyStand ? state.enemyStand.nome : "Desconhecido",
        turnos: state.turnos,
        resumo: resumoFinal.slice(0, 220)
      });
      localStorage.setItem(HIST_KEY, JSON.stringify(lista.slice(0, 100)));
    } catch (e) {}
  }

  function injetarEstilos() {
    if (document.getElementById("jojo-rpg-v7-style")) return;
    const style = document.createElement("style");
    style.id = "jojo-rpg-v7-style";
    style.textContent = `
      .rpg-v6-launch-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        justify-content: center;
        margin-top: 16px;
      }
      .rpg-v6-btn {
        padding: 12px 20px;
        border-radius: 8px;
        font-weight: 700;
        cursor: pointer;
        border: 1px solid #d4af37;
        font-size: 14px;
        transition: transform 0.15s, opacity 0.15s;
      }
      .rpg-v6-btn:hover { transform: translateY(-1px); opacity: 0.95; }
      .rpg-v6-btn-gold { background: linear-gradient(135deg, #b8860b, #f5d76e); color: #120e1c; }
      .rpg-v6-btn-red { background: linear-gradient(135deg, #7f1d1d, #dc2626); color: #fff; border-color: #f87171; }
      .rpg-v6-btn-dark { background: #1e192d; color: #f5d76e; }
      .rpg-v6-btn-green { background: linear-gradient(135deg, #065f46, #10b981); color: #fff; border-color: #6ee7b7; }
      #rpg-v6-overlay {
        display: none;
        position: fixed;
        inset: 0;
        background: rgba(8, 6, 14, 0.97);
        z-index: 999999;
        overflow-y: auto;
        padding: 16px;
        color: #f3f4f6;
        font-family: system-ui, -apple-system, sans-serif;
      }
      .rpg-v6-container {
        max-width: 920px;
        margin: 0 auto;
        background: #141022;
        border: 1px solid #d4af37;
        border-radius: 12px;
        padding: 20px;
        box-shadow: 0 20px 50px rgba(0,0,0,0.7);
      }
      .rpg-v6-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;
        border-bottom: 1px solid #2d2544;
        padding-bottom: 12px;
        margin-bottom: 14px;
      }
      .rpg-v6-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 12px;
        margin-bottom: 12px;
      }
      .rpg-v6-field label {
        display: block;
        font-size: 12px;
        color: #d4af37;
        margin-bottom: 4px;
        font-weight: 600;
      }
      .rpg-v6-input, .rpg-v6-select, .rpg-v6-textarea {
        width: 100%;
        box-sizing: border-box;
        background: #1d1730;
        border: 1px solid #3c315c;
        color: #fff;
        padding: 10px;
        border-radius: 8px;
        font-size: 14px;
        font-family: inherit;
      }
      .rpg-v6-textarea {
        min-height: 76px;
        resize: vertical;
        line-height: 1.5;
      }
      .rpg-v6-hud {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        justify-content: space-between;
        background: #0d0a17;
        border: 1px solid #2c2345;
        padding: 10px 14px;
        border-radius: 8px;
        margin-bottom: 12px;
        font-size: 13px;
      }
      .badge-mode {
        padding: 3px 8px;
        border-radius: 6px;
        font-weight: 700;
        font-size: 12px;
      }
      .mode-exp { background: #1e3a8a; color: #93c5fd; }
      .mode-cmb { background: #7f1d1d; color: #fca5a5; }
      .st-ileso { color: #4ade80; font-weight: 700; }
      .st-ferido { color: #facc15; font-weight: 700; }
      .st-critico { color: #fb923c; font-weight: 700; }
      .st-morto { color: #ef4444; font-weight: 700; }
      #rpg-v6-log {
        height: 380px;
        overflow-y: auto;
        background: #090710;
        border: 1px solid #2b2242;
        border-radius: 8px;
        padding: 16px;
        margin-bottom: 12px;
        line-height: 1.65;
        font-size: 15px;
      }
      .msg-block { margin-bottom: 14px; padding-bottom: 10px; border-bottom: 1px solid #1a1529; }
      .msg-user { color: #93c5fd; }
      .msg-master { color: #f3f4f6; }
      .msg-sys { color: #f5d76e; font-style: italic; font-size: 13px; }
      .rpg-v6-action-bar {
        display: flex;
        gap: 10px;
        align-items: flex-end;
      }
      #rpg-v6-hist-panel {
        display: none;
        background: #0d0a17;
        border: 1px solid #3c315c;
        border-radius: 8px;
        padding: 14px;
        margin-bottom: 14px;
        max-height: 320px;
        overflow-y: auto;
      }
      .hist-summary-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(105px, 1fr));
        gap: 8px;
        margin-bottom: 12px;
      }
      .hist-card {
        background: #181329;
        border: 1px solid #2f264a;
        border-radius: 6px;
        padding: 8px;
        text-align: center;
        font-size: 12px;
      }
    `;
    document.head.appendChild(style);
  }

  function construirModal() {
    if (document.getElementById("rpg-v6-overlay")) return;
    injetarEstilos();

    const overlay = document.createElement("div");
    overlay.id = "rpg-v6-overlay";
    overlay.innerHTML = `
      <div class="rpg-v6-container">
        <div class="rpg-v6-top">
          <div>
            <h2 style="margin:0;color:#f5d76e;font-size:20px;">ゴゴゴ JOJO SANDBOX RPG — FIDELIDADE CANÔNICA ESTRITA ゴゴゴ</h2>
            <small style="color:#a78bfa;">100% fiel ao mangá/JoJoWiki • Sigilo & Persona • História Infinita • Morte instantânea em combate</small>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="v6-toggle-hist" class="rpg-v6-btn rpg-v6-btn-dark">📜 Histórico & Mortes</button>
            <button id="v6-close" class="rpg-v6-btn rpg-v6-btn-dark">Fechar</button>
          </div>
        </div>

        <div id="rpg-v6-hist-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="color:#f5d76e;">Placar por Saga (Partes 3 a 9)</strong>
            <button id="v6-clear-hist" class="rpg-v6-btn rpg-v6-btn-red" style="padding:5px 10px;font-size:12px;">Limpar Histórico</button>
          </div>
          <div id="v6-hist-summary" class="hist-summary-grid"></div>
          <div id="v6-hist-list" style="font-size:13px;"></div>
        </div>

        <div id="rpg-v6-setup">
          <div class="rpg-v6-grid">
            <div class="rpg-v6-field">
              <label>Saga / Parte (Universo)</label>
              <select id="v6-parte" class="rpg-v6-select">
                <option value="3">Parte 3: Stardust Crusaders (1988-89 • Rota Egito)</option>
                <option value="4" selected>Parte 4: Diamond is Unbreakable (1999 • Morioh)</option>
                <option value="5">Parte 5: Golden Wind (2001 • Itália)</option>
                <option value="6">Parte 6: Stone Ocean (2011 • Prisão Green Dolphin)</option>
                <option value="7">Parte 7: Steel Ball Run (1890 • Corrida EUA)</option>
                <option value="8">Parte 8: JoJolion (2011 • Morioh Alternativa)</option>
                <option value="9">Parte 9: The JOJOLands (2020s • Havaí)</option>
              </select>
            </div>

            <div class="rpg-v6-field">
              <label>Seu Stand Inicial</label>
              <select id="v6-stand-select" class="rpg-v6-select">
                <option value="__HUMANO__">👤 Começar do Zero (Humano Comum / Sem Stand)</option>
              </select>
            </div>

            <div class="rpg-v6-field">
              <label>Motor de IA</label>
              <select id="v6-provider" class="rpg-v6-select">
                <option value="groq">Groq API (openai/gpt-oss-120b • Rápida)</option>
                <option value="pollinations">Pollinations (Grátis • Sem Chave)</option>
              </select>
            </div>

            <div class="rpg-v6-field" id="v6-groq-box">
              <label>Chave API Groq (Salva só no seu navegador)</label>
              <input type="password" id="v6-groq-key" class="rpg-v6-input" placeholder="Cole sua chave gsk_... aqui" />
            </div>
          </div>

          <div class="rpg-v6-grid">
            <div class="rpg-v6-field">
              <label>👤 Sua Persona (Opcional — deixe vazio para Incógnita Total)</label>
              <textarea id="v6-persona" class="rpg-v6-textarea" placeholder="Ex: Nome, aparência, roupas, passado secreto... Os personagens NÃO sabem disso a menos que você revele ou deixe escapar. Deixe vazio para ser uma incógnita total."></textarea>
            </div>
            <div class="rpg-v6-field">
              <label>✍️ Onde e como você está começando? (Opcional)</label>
              <textarea id="v6-inicio" class="rpg-v6-textarea" placeholder="Ex: Estou comendo na Trattoria Trussardi observando o Josuke... ou deixe em branco para o Mestre gerar uma cena inicial aleatória da Parte."></textarea>
            </div>
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
            <button id="v6-start-new" class="rpg-v6-btn rpg-v6-btn-gold">🚀 Iniciar Nova Jornada</button>
            <button id="v6-resume-saved" class="rpg-v6-btn rpg-v6-btn-green" style="display:none;">💾 Continuar Campanha Salva</button>
          </div>
        </div>

        <div class="rpg-v6-hud">
          <div><strong>Cena:</strong> <span id="v6-hud-mode" class="badge-mode mode-exp">🕊️ EXPLORAÇÃO & DIÁLOGO</span></div>
          <div><strong>Stand:</strong> <span id="v6-hud-stand">Humano Comum</span></div>
          <div><strong>Estado:</strong> <span id="v6-hud-health" class="st-ileso">ILESO</span></div>
          <div><strong>Vitórias:</strong> <span id="v6-hud-wins">0</span> | <strong>Turnos:</strong> <span id="v6-hud-turns">0</span></div>
        </div>

        <div id="rpg-v6-log">
          <div class="msg-sys">Configure sua Parte, Persona (ou Incógnita Total) e clique em "Iniciar Nova Jornada". O Mestre segue rigorosamente o cânone de JoJo.</div>
        </div>

        <div class="rpg-v6-action-bar">
          <textarea id="v6-action-input" class="rpg-v6-textarea" style="min-height:64px;" placeholder="Escreva sua ação, diálogo, blefe ou estratégia sem limite de tamanho... (Enter envia | Shift+Enter pula linha)" disabled></textarea>
          <button id="v6-send-btn" class="rpg-v6-btn rpg-v6-btn-gold" style="height:64px;min-width:110px;" disabled>Agir</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    vincularEventos();
  }

  function preencherSelectStands() {
    const sel = document.getElementById("v6-stand-select");
    if (!sel) return;
    const db = getStandsDB();
    const atual = sel.value;
    sel.innerHTML = `<option value="__HUMANO__">👤 Começar do Zero (Humano Comum / Sem Stand)</option>`;
    db.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.nome;
      opt.textContent = `${s.nome} (Parte ${normParte(s.parte)} • ${s.tipo || "Stand"})`;
      sel.appendChild(opt);
    });
    if (atual) sel.value = atual;
  }

  function atualizarHUD() {
    const modeEl = document.getElementById("v6-hud-mode");
    const standEl = document.getElementById("v6-hud-stand");
    const healthEl = document.getElementById("v6-hud-health");
    const winsEl = document.getElementById("v6-hud-wins");
    const turnsEl = document.getElementById("v6-hud-turns");

    if (state.modoCena === "COMBATE") {
      modeEl.textContent = "⚔️ COMBATE LETAL";
      modeEl.className = "badge-mode mode-cmb";
    } else {
      modeEl.textContent = "🕊️ EXPLORAÇÃO & DIÁLOGO";
      modeEl.className = "badge-mode mode-exp";
    }

    standEl.textContent = state.playerStand
      ? `${state.playerStand.nome} (P:${state.playerStand.status?.poder || "?"} V:${state.playerStand.status?.velocidade || "?"})`
      : "Humano Comum (Sem Stand)";

    healthEl.textContent = state.status === "MORTO" ? "MORTO (FIM DE JOGO)" : state.status;
    healthEl.className =
      state.status === "MORTO"
        ? "st-morto"
        : state.status === "CRITICO"
        ? "st-critico"
        : state.status === "FERIDO"
        ? "st-ferido"
        : "st-ileso";

    winsEl.textContent = state.vitorias;
    turnsEl.textContent = state.turnos;

    const input = document.getElementById("v6-action-input");
    const btn = document.getElementById("v6-send-btn");
    const morto = state.status === "MORTO";
    input.disabled = morto || !state.active;
    btn.disabled = morto || !state.active;
  }

  function adicionarLog(tipo, texto) {
    const log = document.getElementById("rpg-v6-log");
    const div = document.createElement("div");
    div.className = "msg-block";
    if (tipo === "user") {
      div.innerHTML = `<strong class="msg-user">Você:</strong> <span style="white-space:pre-wrap;">${escapeHtml(texto)}</span>`;
    } else if (tipo === "master") {
      div.innerHTML = `<strong style="color:#f5d76e;">Mestre:</strong> <div class="msg-master" style="white-space:pre-wrap;margin-top:4px;">${escapeHtml(texto)}</div>`;
    } else {
      div.innerHTML = `<div class="msg-sys">${escapeHtml(texto)}</div>`;
    }
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderizarHistorico() {
    const sumEl = document.getElementById("v6-hist-summary");
    const listEl = document.getElementById("v6-hist-list");
    const lista = JSON.parse(localStorage.getItem(HIST_KEY) || "[]");

    const partes = ["3", "4", "5", "6", "7", "8", "9"];
    sumEl.innerHTML = partes
      .map((p) => {
        const vit = lista.filter((x) => x.parte === p && x.resultado === "VITORIA").length;
        const mor = lista.filter((x) => x.parte === p && x.resultado === "MORTE").length;
        return `<div class="hist-card"><strong>Parte ${p}</strong><br><span style="color:#4ade80;">🏆 ${vit}</span> • <span style="color:#f87171;">💀 ${mor}</span></div>`;
      })
      .join("");

    if (!lista.length) {
      listEl.innerHTML = "<em style='color:#9ca3af;'>Nenhuma vitória ou morte registrada ainda.</em>";
      return;
    }

    listEl.innerHTML = lista
      .map(
        (item) => `
        <div style="border-bottom:1px solid #261e3d;padding:8px 0;">
          <strong style="color:${item.resultado === "VITORIA" ? "#4ade80" : "#f87171"};">
            ${item.resultado === "VITORIA" ? "🏆 VITÓRIA" : "💀 MORTE LETAL"} — Parte ${item.parte}
          </strong>
          <small style="color:#9ca3af;"> (${item.data} • ${item.turnos} turnos)</small><br>
          <span><strong>Você:</strong> ${escapeHtml(item.playerStand)} vs <strong>Inimigo:</strong> ${escapeHtml(item.enemyStand)}</span><br>
          <small style="color:#d1d5db;">${escapeHtml(item.resumo)}...</small>
        </div>`
      )
      .join("");
  }

  async function chamarIA(systemPrompt, historicoRecente) {
    const provider = document.getElementById("v6-provider").value;
    const groqKey = document.getElementById("v6-groq-key").value.trim();

    if (provider === "groq" && groqKey) {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${groqKey}`
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          messages: [{ role: "system", content: systemPrompt }, ...historicoRecente],
          temperature: 0.45
        })
      });
      if (!res.ok) throw new Error(`Erro Groq (${res.status})`);
      const data = await res.json();
      return data.choices[0].message.content;
    }

    const res = await fetch("https://text.pollinations.ai/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [{ role: "system", content: systemPrompt }, ...historicoRecente],
        model: "openai"
      })
    });
    if (!res.ok) throw new Error(`Erro Pollinations (${res.status})`);
    return await res.text();
  }

  async function processarTurno(textoJogador, isAbertura = false) {
    const input = document.getElementById("v6-action-input");
    const btn = document.getElementById("v6-send-btn");
    input.disabled = true;
    btn.disabled = true;

    const lore = LORE_CENARIOS[state.parte] || LORE_CENARIOS["4"];
    const wikiSaga = await buscarWiki(lore.wiki);
    const wikiPlayer = state.playerStand ? await buscarWiki(state.playerStand.nome) : "";
    const wikiEnemy = state.enemyStand ? await buscarWiki(state.enemyStand.nome) : "";
    const wikiNpcs = await buscarWikiPersonagensMencionados(textoJogador, state.parte);

    const infoPersona = state.personaSecreta
      ? `PERSONA SECRETA DO JOGADOR: "${state.personaSecreta}". REGRA DE SIGILO: Nenhum NPC ou inimigo sabe o nome, passado ou intenções do jogador por telepatia. Se o jogador omitir o nome, der um nome falso ou blefar, os personagens reagem com desconfiança realista (estilo JoJo) e só descobrem a verdade se o jogador revelar ou se um Stand investigador descobrir.`
      : `PERSONA DO JOGADOR: INCÓGNITA TOTAL. O jogador começa como um completo desconhecido sem passado fixo; os NPCs não sabem quem ele é e ele pode inventar ou construir sua identidade livremente durante a história.`;

    const infoPlayerStand = state.playerStand
      ? `STAND DO JOGADOR: ${state.playerStand.nome} (${state.playerStand.tipo}) | Status: ${JSON.stringify(
          state.playerStand.status
        )} | Habilidade: ${state.playerStand.descricao} ${wikiPlayer ? "| JoJoWiki Oficial: " + wikiPlayer : ""}`
      : `CONDIÇÃO DO JOGADOR: HUMANO COMUM SEM STAND. Ele NÃO enxerga nem fere Stands diretamente (só vê efeitos físicos no ambiente). Porém, se ele sobreviver a situações extremas ou encontrar ${lore.catalisador}, você pode despertar um Stand latente nele incluindo a tag [DESPERTOU] ao final da resposta.`;

    const infoEnemyStand = state.enemyStand
      ? `AMEAÇA OCULTA ATUAL (só entre em cena quando fizer sentido na investigação/história, NUNCA force luta no turno 1 se o jogador estiver apenas explorando/conversando): ${
          state.enemyStand.nome
        } (Usuário: ${state.enemyStand.usuario}, ${state.enemyStand.tipo}) | Status: ${JSON.stringify(
          state.enemyStand.status
        )} | Habilidade: ${state.enemyStand.descricao} ${wikiEnemy ? "| JoJoWiki Oficial: " + wikiEnemy : ""}`
      : "";

    const marcosTexto = state.marcos.length
      ? `MEMÓRIA DE MARCOS E RELACIONAMENTOS DA CAMPANHA: ${state.marcos.slice(-15).join(" | ")}`
      : "MEMÓRIA DE MARCOS: Início da jornada.";

    const systemPrompt = `Você é o Mestre narrador de um RPG Sandbox de JoJo's Bizarre Adventure (obra de Hirohiko Araki).

=== REGRA ZERO: FIDELIDADE CANÔNICA ABSOLUTA (PROIBIDO INVENTAR) ===
1. Siga RIGOROSAMENTE a aparência, gênero, espécie, personalidade e habilidades reais de cada personagem e Stand conforme o mangá/anime de Hirohiko Araki e a JoJoWiki.
2. NUNCA invente mutações, formas animais ou aparências bizarras que não existem no cânone (exemplo: Foo Fighters / F.F. é uma colônia de plâncton habitando o corpo feminino de Atroe, NUNCA um peixe-gato ou criatura flutuante inventada; Iggy é um cão Boston Terrier; Jotaro é um humano comum, etc.).
3. Respeite estritamente as especificações oficiais dos personagens da Parte ${state.parte}:
   ${lore.personagensCanon}
   ${wikiNpcs ? "Dados extras da JoJoWiki sobre personagens citados: " + wikiNpcs : ""}
4. NUNCA invente poderes ou danos letais fora da descrição oficial de um Stand (ex.: Survivor libera apenas 0,07V para causar fúria, nunca eletrocuta ninguém; Hey Ya! só dá conselhos).

=== 1. UNIVERSO E AMBIENTAÇÃO OBRIGATÓRIA ===
- Parte ${state.parte} (${lore.wiki}) • Época: ${lore.epoca}.
- Locais e Geografia: ${lore.local}
${wikiSaga ? "- Referência Oficial da Saga (JoJoWiki): " + wikiSaga : ""}

=== 2. LIBERDADE TOTAL, WORLDBUILDING E DIÁLOGOS ===
- Esta é uma história RAMIFICADA E INFINITA. Nunca force uma luta imediata se o jogador estiver explorando, investigando pistas ou conversando.
- Interprete os personagens canônicos com suas personalidades, trejeitos e falas autênticas. Permita alianças, blefes, investigação de vilões principais e vida cotidiana bizarra.
- Se o jogador derrotar um inimigo ou até o vilão principal da Parte, a história NÃO acaba: registre o feito e continue o mundo aberto indefinidamente conforme as escolhas dele.

=== 3. SIGILO E PERSONA ===
- ${infoPersona}

=== 4. FICHAS E REGRAS DE COMBATE SEM MISERICÓRDIA ===
- ${infoPlayerStand}
- ${infoEnemyStand}
- ZERO BARRA DE HP EM COMBATE: Quando uma batalha realmente começar, erros táticos graves ou cair na condição letal real de um Stand ofensivo sem contramedida causam MORTE INSTANTÂNEA.

=== 5. ${marcosTexto} ===

=== 6. TAGS OBRIGATÓRIAS NO FINAL DE TODA RESPOSTA ===
Escreva exatamente uma tag de estado: [ILESO], [FERIDO], [CRITICO] ou [MORTO].
Escreva também a tag de cena: [EXPLORACAO] ou [COMBATE].
Se o jogador derrotar/incapacitar o inimigo atual, adicione [VITORIA].
Se o jogador era Humano Comum e despertou um Stand agora, adicione [DESPERTOU].
Se algo importante aconteceu (novo aliado, pista descoberta, vilão derrotado, mentira contada), adicione no final: [MARCO: resumo curto em 1 frase].`;

    const janelaHistorico = state.mensagens.slice(-14);
    janelaHistorico.push({ role: "user", content: textoJogador });

    try {
      const respostaBruta = await chamarIA(systemPrompt, janelaHistorico);

      const isMorto = respostaBruta.includes("[MORTO]");
      const isCritico = respostaBruta.includes("[CRITICO]");
      const isFerido = respostaBruta.includes("[FERIDO]");
      const isVitoria = respostaBruta.includes("[VITORIA]");
      const isDespertou = respostaBruta.includes("[DESPERTOU]");
      const isCombate = respostaBruta.includes("[COMBATE]");

      const marcoMatch = respostaBruta.match(/\[MARCO:\s*([^\]]+)\]/i);
      if (marcoMatch && marcoMatch[1]) {
        state.marcos.push(`T${state.turnos + 1}: ${marcoMatch[1].trim()}`);
      }

      const textoLimpo = respostaBruta
        .replace(/\[(ILESO|FERIDO|CRITICO|MORTO|EXPLORACAO|COMBATE|VITORIA|DESPERTOU)\]/gi, "")
        .replace(/\[MARCO:[^\]]+\]/gi, "")
        .trim();

      if (!isAbertura) {
        state.mensagens.push({ role: "user", content: textoJogador });
      }
      state.mensagens.push({ role: "assistant", content: textoLimpo });
      state.turnos += 1;
      state.modoCena = isCombate ? "COMBATE" : "EXPLORACAO";

      adicionarLog("master", textoLimpo);

      if (isDespertou && !state.playerStand) {
        const novoStand = sortearStandAleatorio(state.parte);
        if (novoStand) {
          state.playerStand = novoStand;
          state.marcos.push(`Despertou o Stand ${novoStand.nome}`);
          adicionarLog(
            "sys",
            `✨ DESPERTAR DE ALMA! Você manifestou o Stand: ${novoStand.nome} (${novoStand.tipo}) — ${novoStand.descricao}`
          );
        }
      }

      if (isVitoria) {
        state.vitorias += 1;
        state.modoCena = "EXPLORACAO";
        registrarHistorico("VITORIA", textoLimpo);
        const derrotado = state.enemyStand ? state.enemyStand.nome : "Inimigo";
        state.marcos.push(`Derrotou ${derrotado}`);
        adicionarLog(
          "sys",
          `🏆 VITÓRIA REGISTRADA! ${derrotado} foi retirado de combate. A história continua aberta...`
        );
        state.enemyStand = sortearInimigo(state.parte, [
          state.playerStand ? state.playerStand.nome : "",
          derrotado
        ]);
      }

      if (isMorto) {
        state.status = "MORTO";
        registrarHistorico("MORTE", textoLimpo);
        adicionarLog("sys", "💀 VOCÊ MORREU. Sua morte foi registrada no Histórico da Parte.");
      } else if (isCritico) {
        state.status = "CRITICO";
      } else if (isFerido) {
        state.status = "FERIDO";
      } else {
        state.status = "ILESO";
      }

      atualizarHUD();
      salvarProgresso();
    } catch (err) {
      adicionarLog(
        "sys",
        `⚠️ Erro de comunicação com a IA (${err.message}). Verifique sua chave Groq ou mude para Pollinations e tente novamente.`
      );
    } finally {
      if (state.status !== "MORTO") {
        input.disabled = false;
        btn.disabled = false;
        input.focus();
      }
    }
  }

  function abrirModalRPG(standPreSelecionado = null, modoZero = false) {
    construirModal();
    preencherSelectStands();

    const overlay = document.getElementById("rpg-v6-overlay");
    overlay.style.display = "block";

    const selStand = document.getElementById("v6-stand-select");
    if (modoZero) {
      selStand.value = "__HUMANO__";
    } else if (standPreSelecionado) {
      selStand.value = standPreSelecionado;
    }

    atualizarBotaoContinuar();
  }

  function atualizarBotaoContinuar() {
    const btn = document.getElementById("v6-resume-saved");
    if (!btn) return;
    const salvo = carregarProgresso();
    btn.style.display = salvo && salvo.active && salvo.status !== "MORTO" ? "inline-block" : "none";
  }

  function vincularEventos() {
    const groqInput = document.getElementById("v6-groq-key");
    const provSelect = document.getElementById("v6-provider");
    const groqBox = document.getElementById("v6-groq-box");

    groqInput.value = localStorage.getItem(GROQ_KEY) || "";
    groqInput.addEventListener("input", () => {
      localStorage.setItem(GROQ_KEY, groqInput.value.trim());
    });

    provSelect.addEventListener("change", () => {
      groqBox.style.display = provSelect.value === "groq" ? "block" : "none";
    });

    document.getElementById("v6-close").onclick = () => {
      document.getElementById("rpg-v6-overlay").style.display = "none";
    };

    document.getElementById("v6-toggle-hist").onclick = () => {
      const panel = document.getElementById("rpg-v6-hist-panel");
      const abrindo = panel.style.display !== "block";
      panel.style.display = abrindo ? "block" : "none";
      if (abrindo) renderizarHistorico();
    };

    document.getElementById("v6-clear-hist").onclick = () => {
      localStorage.removeItem(HIST_KEY);
      renderizarHistorico();
    };

    document.getElementById("v6-start-new").onclick = () => {
      const parte = document.getElementById("v6-parte").value;
      const standNome = document.getElementById("v6-stand-select").value;
      const persona = document.getElementById("v6-persona").value.trim();
      const inicio = document.getElementById("v6-inicio").value.trim();

      const db = getStandsDB();
      const standObj =
        standNome === "__HUMANO__" ? null : db.find((s) => s.nome === standNome) || null;

      state = {
        active: true,
        parte: parte,
        playerStand: standObj,
        enemyStand: sortearInimigo(parte, standObj ? [standObj.nome] : []),
        personaSecreta: persona,
        inicioCustom: inicio,
        status: "ILESO",
        modoCena: "EXPLORACAO",
        vitorias: 0,
        turnos: 0,
        marcos: [],
        mensagens: []
      };

      document.getElementById("rpg-v6-log").innerHTML = "";
      adicionarLog(
        "sys",
        `Iniciando história canônica na Parte ${parte} (${
          persona ? "Persona secreta definida" : "Incógnita Total"
        })...`
      );
      atualizarHUD();

      const promptAbertura = inicio
        ? `Comece a cena exatamente com esta premissa do jogador: "${inicio}". Estabeleça o clima, os detalhes reais do ambiente da Parte ${parte} e quem está por perto seguindo estritamente o cânone sem forçar combate imediato.`
        : `Crie uma cena inicial atmosférica e cotidiana na Parte ${parte}, apresentando o cenário real, um ou dois personagens canônicos por perto com suas aparências oficiais do mangá e um gancho de mistério, sem forçar combate imediato.`;

      processarTurno(promptAbertura, true);
    };

    document.getElementById("v6-resume-saved").onclick = () => {
      const salvo = carregarProgresso();
      if (!salvo) return;
      state = salvo;
      const log = document.getElementById("rpg-v6-log");
      log.innerHTML = "";
      adicionarLog("sys", "💾 Campanha salva restaurada.");
      state.mensagens.forEach((m) => {
        adicionarLog(m.role === "user" ? "user" : "master", m.content);
      });
      atualizarHUD();
    };

    function enviar() {
      const input = document.getElementById("v6-action-input");
      const txt = input.value.trim();
      if (!txt || !state.active || state.status === "MORTO") return;
      input.value = "";
      adicionarLog("user", txt);
      processarTurno(txt, false);
    }

    document.getElementById("v6-send-btn").onclick = enviar;
    document.getElementById("v6-action-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        enviar();
      }
    });
  }

  function detectarStandNaTela() {
    const db = getStandsDB();
    const h2 = document.querySelector("#result-screen h2, .result-card h2, h2");
    if (h2) {
      const encontrado = db.find((s) => h2.textContent.trim() === s.nome);
      if (encontrado) return encontrado.nome;
    }
    const texto = document.body.innerText;
    for (const s of db) {
      if (texto.includes(s.nome)) return s.nome;
    }
    return null;
  }

  function injetarBotoesNaPagina() {
    injetarEstilos();
    const startBtn = document.getElementById("start-btn") || Array.from(document.querySelectorAll("button")).find((b) => b.textContent.toUpperCase().includes("INICIAR AVALIAÇÃO"));
    if (startBtn && startBtn.parentElement && !document.getElementById("v6-home-btns")) {
      const wrap = document.createElement("div");
      wrap.id = "v6-home-btns";
      wrap.className = "rpg-v6-launch-wrap";
      wrap.innerHTML = `
        <button type="button" id="v6-open-sandbox" class="rpg-v6-btn rpg-v6-btn-red">⚔️ Entrar no Mundo RPG (Escolher Stand)</button>
        <button type="button" id="v6-open-zero" class="rpg-v6-btn rpg-v6-btn-dark">✍️ Começar do Nada / Escrever Início</button>
      `;
      startBtn.parentElement.appendChild(wrap);
      document.getElementById("v6-open-sandbox").onclick = () => abrirModalRPG(null, false);
      document.getElementById("v6-open-zero").onclick = () => abrirModalRPG(null, true);
    }

    const observer = new MutationObserver(() => {
      const texto = document.body.innerText;
      if ((texto.includes("Sincronia:") || texto.includes("Refazer Teste")) && !document.getElementById("v6-result-rpg-btn")) {
        const refazer = Array.from(document.querySelectorAll("button")).find((b) => b.textContent.includes("Refazer"));
        if (refazer && refazer.parentElement) {
          const btn = document.createElement("button");
          btn.id = "v6-result-rpg-btn";
          btn.type = "button";
          btn.className = "rpg-v6-btn rpg-v6-btn-gold";
          btn.textContent = "🌌 Jogar História Infinita com este Stand";
          btn.onclick = () => {
            const standAtual = detectarStandNaTela();
            abrirModalRPG(standAtual, false);
          };
          refazer.parentElement.appendChild(btn);
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injetarBotoesNaPagina);
  } else {
    injetarBotoesNaPagina();
  }
})();
