const LETRAS = ["A", "B", "C", "D"];
const TOTAL_PROVA = 30;
const MIN_ACERTOS = 20; // Resolução Contran 1.020/2025
const CORTE = (MIN_ACERTOS / TOTAL_PROVA) * 100; // nota mínima em %

const $ = (id) => document.getElementById(id);

function el(tag, classe, texto) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto !== undefined) e.textContent = texto;
  return e;
}

function embaralhar(lista) {
  const a = lista.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* figura da questão (placa, painel, marca no pavimento...) */
function figura(q) {
  if (!q.imagem) return null;
  const box = el("div", "figura");
  const img = document.createElement("img");
  img.src = q.imagem;
  img.alt = "Imagem da questão";
  img.loading = "lazy";
  box.append(img);
  return box;
}

/* chip colorido da categoria + linha de metadados */
const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");
function chip(cat) {
  return el("span", "chip cat-" + slug(cat), cat);
}
function meta(categoria, ...textos) {
  const m = el("div", "meta");
  m.append(chip(categoria));
  textos.filter(Boolean).forEach((t) => m.append(el("span", "", t)));
  return m;
}

const CARRINHO =
  '<svg class="carrinho" viewBox="0 0 112 58" aria-hidden="true"><path d="M8 34 L16 16 Q20 6 32 6 H70 Q82 6 90 18 L100 34 Z" fill="#facc15"/>' +
  '<path d="M24 14 H40 V30 H18 Z M46 14 H70 Q78 14 83 22 L87 30 H46 Z" fill="#dbeafe"/><rect x="0" y="28" width="112" height="20" rx="8" fill="#f59e0b"/>' +
  '<circle cx="28" cy="48" r="10" fill="#111827"/><circle cx="86" cy="48" r="10" fill="#111827"/></svg>';

/* ---------- abas ---------- */
function mostrarAba(nome) {
  ["inicio", "lista", "simulado", "historico"].forEach((n) => {
    $(n).hidden = nome !== n;
    $("tab-" + n).classList.toggle("ativo", nome === n);
  });
  if (nome === "inicio") renderInicio();
  if (nome === "simulado" && !estado) telaInicial();
  if (nome === "historico") renderHistorico();
  window.scrollTo(0, 0);
}
$("tab-inicio").onclick = () => mostrarAba("inicio");
$("btn-comecar").onclick = () => {
  if (!estado || estado.salvo) { estado = null; comecar(); }
  mostrarAba("simulado");
};
$("btn-ver").onclick = () => mostrarAba("lista");
$("tab-lista").onclick = () => mostrarAba("lista");
$("tab-simulado").onclick = () => mostrarAba("simulado");
$("tab-historico").onclick = () => mostrarAba("historico");

/* ---------- cronômetro (1 hora) ---------- */
const DURACAO = 60 * 60; // segundos
let timer = null;

function fmt(s) {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return [h, m, x].map((n) => String(n).padStart(2, "0")).join(":");
}

function pararTimer() {
  clearInterval(timer);
  timer = null;
  $("cronometro").hidden = true;
}

function iniciarTimer() {
  const c = $("cronometro");
  c.hidden = false;
  const tick = () => {
    if (document.hidden) return; // pausado
    const resta = Math.max(0, Math.round((estado.fim - Date.now()) / 1000));
    c.textContent = "⏱ " + fmt(resta);
    c.classList.toggle("alerta", resta <= 300);
    if (resta === 0) {
      pararTimer();
      alert("Tempo esgotado! A prova será finalizada.");
      renderResultado();
    } else {
      salvarProva(); // guarda o tempo que falta
    }
  };
  clearInterval(timer);
  timer = setInterval(tick, 1000);
  tick();
}

/* ---------- histórico de resultados ---------- */
// O histórico fica no armazenamento local do aparelho (localStorage), sem servidor.
const CHAVE_HIST = "simulado-detran-historico";

function lerHistorico() {
  try { return JSON.parse(localStorage.getItem(CHAVE_HIST)) || []; } catch { return []; }
}
function gravarHistorico(lista) {
  try { localStorage.setItem(CHAVE_HIST, JSON.stringify(lista)); } catch { /* sem armazenamento */ }
}

// Versões antigas tinham login por CPF e guardavam um histórico por conta.
// Junta tudo no histórico único e apaga as contas (CPF e hash de senha), que não são mais usadas.
function migrarDadosAntigos() {
  try {
    const porData = new Map(lerHistorico().map((r) => [r.data, r]));
    const chaves = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(CHAVE_HIST + ":")) chaves.push(k);
    }
    chaves.forEach((k) => {
      try { (JSON.parse(localStorage.getItem(k)) || []).forEach((r) => porData.set(r.data, r)); } catch { /* ignora */ }
    });
    if (chaves.length) {
      gravarHistorico([...porData.values()].sort((a, b) => b.data - a.data));
      chaves.forEach((k) => localStorage.removeItem(k));
    }
    localStorage.removeItem("simulado-detran-usuarios");
    localStorage.removeItem("simulado-detran-sessao");
    sessionStorage.removeItem("simulado-detran-sessao");
  } catch { /* sem armazenamento */ }
}

const DICAS = [
  "A placa PARE é a única placa octogonal (de oito lados). Ao vê-la, a parada é obrigatória.",
  "Em rodovias de pista simples, o farol baixo deve ficar aceso também durante o dia.",
  "Em uma rotatória, tem preferência o veículo que já está circulando nela.",
  "Ao ultrapassar uma bicicleta, deixe pelo menos 1,5 metro de distância lateral.",
  "Telefones úteis: 190 (Polícia Militar), 191 (PRF), 192 (SAMU) e 193 (Bombeiros).",
  "Linhas amarelas separam fluxos de sentidos opostos; linhas brancas separam fluxos do mesmo sentido.",
  "Com chuva ou neblina, reduza a velocidade e aumente a distância do veículo da frente.",
  "Ao sentir sono ao volante, pare em local seguro e descanse. Café e rádio alto não resolvem.",
  "Em acidente com vítimas: sinalize o local, chame o socorro e não movimente quem pode ter lesão na coluna.",
  "Pneus calibrados e com sulcos de pelo menos 1,6 mm dão mais segurança e economizam combustível.",
  "O semáforo prevalece sobre as placas, e as ordens do agente de trânsito prevalecem sobre o semáforo.",
  "Antes de abrir a porta do carro estacionado, olhe se vem ciclista, moto ou outro veículo.",
  "Leia o enunciado até o fim: palavras como 'exceto' e 'incorreta' derrubam muita gente na prova."
];
let indiceDica = Math.floor(Math.random() * DICAS.length);
function mostrarDica(avancar) {
  if (avancar) indiceDica = (indiceDica + 1) % DICAS.length;
  $("dica-texto").textContent = DICAS[indiceDica];
}
$("btn-outra-dica").onclick = () => mostrarDica(true);

function renderInicio() {
  $("total-banco").textContent = QUESTOES.length;
  mostrarDica(false);

  const hist = lerHistorico();
  $("cnh-provas").textContent = hist.length;
  $("cnh-aprov").textContent = hist.filter((r) => r.aprovado).length;
  $("cnh-melhor").textContent = hist.length ? Math.max(...hist.map((r) => r.acertos)) + "/" + hist[0].total : "—";

  const box = $("ultimo-resultado");
  box.replaceChildren();
  const lista = hist;
  if (!lista.length) {
    const c = el("div", "card");
    c.append(el("span", "muted", "Você ainda não fez nenhum simulado."));
    box.append(c);
    return;
  }
  const r = lista[0];
  const c = el("div", "card linha-hist");
  const esq = el("div");
  esq.append(
    el("div", "enunciado", r.acertos + " / " + r.total + " acertos"),
    el("div", "muted", new Date(r.data).toLocaleString("pt-BR"))
  );
  c.append(esq, el("span", "selo " + (r.aprovado ? "aprovado" : "reprovado"), r.aprovado ? "Aprovado" : "Reprovado"));
  box.append(c);
}

function renderHistorico() {
  const box = $("historico");
  box.replaceChildren();
  const lista = lerHistorico();

  if (!lista.length) {
    const c = el("div", "card resultado");
    c.append(el("p", "muted", "Nenhum simulado feito ainda. Faça um para ver sua nota aqui."));
    box.append(c);
    return;
  }

  const aprovadas = lista.filter((r) => r.aprovado).length;
  const melhor = Math.max(...lista.map((r) => r.acertos));
  const resumo = el("div", "resumo");
  [
    [lista.length, "provas feitas"],
    [aprovadas, "aprovações"],
    [lista.length - aprovadas, "reprovações"],
    [melhor + "/" + lista[0].total, "melhor nota"]
  ].forEach(([v, t]) => {
    const c = el("div", "card");
    c.append(el("strong", "", String(v)), el("span", "muted", t));
    resumo.append(c);
  });
  box.append(resumo);
  box.append(blocoEvolucao(lista));
  const porCat = blocoCategorias(lista);
  if (porCat) box.append(porCat);

  box.append(el("h3", "", "Todas as provas"));
  lista.forEach((r) => {
    const c = el("div", "card linha-hist");
    const esq = el("div");
    esq.append(
      el("div", "enunciado", r.acertos + " / " + r.total + " acertos (" + Math.round((r.acertos / r.total) * 100) + "%)"),
      el("div", "muted", new Date(r.data).toLocaleString("pt-BR") + " · tempo: " + fmt(r.segundos))
    );
    c.append(esq, el("span", "selo " + (r.aprovado ? "aprovado" : "reprovado"), r.aprovado ? "Aprovado" : "Reprovado"));
    box.append(c);
  });

  box.append(blocoBackup());
}

const NS = "http://www.w3.org/2000/svg";
function svg(tag, attrs = {}, estilo = {}) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  Object.assign(e.style, estilo);
  return e;
}

function pct(r) { return Math.round((r.acertos / r.total) * 100); }

function blocoEvolucao(lista) {
  const card = el("div", "card");
  card.append(el("div", "enunciado", "Sua evolução"));

  const cron = lista.slice().reverse(); // da mais antiga para a mais recente
  if (cron.length >= 2) {
    const dif = pct(cron[cron.length - 1]) - pct(cron[0]);
    const txt = dif > 0 ? "Você melhorou " + dif + " pontos percentuais desde a primeira prova."
      : dif < 0 ? "Sua última prova ficou " + Math.abs(dif) + " pontos abaixo da primeira."
      : "Sua última prova teve o mesmo desempenho da primeira.";
    card.append(el("p", "muted", txt));
  } else {
    card.append(el("p", "muted", "Faça mais provas para ver a evolução no gráfico."));
  }

  const W = 600, H = 220, E = 40, D = 16, T = 16, B = 28;
  const g = svg("svg", { viewBox: "0 0 " + W + " " + H, class: "grafico", role: "img", "aria-label": "Gráfico de desempenho por prova" });
  const x = (i) => (cron.length === 1 ? (E + W - D) / 2 : E + (i * (W - D - E)) / (cron.length - 1));
  const y = (p) => T + ((100 - p) / 100) * (H - T - B);

  [0, 50, 100].forEach((p) => {
    g.append(svg("line", { x1: E, x2: W - D, y1: y(p), y2: y(p) }, { stroke: "var(--borda)" }));
    const t = svg("text", { x: E - 6, y: y(p) + 4, "text-anchor": "end", "font-size": 11 }, { fill: "var(--muted)" });
    t.textContent = p + "%";
    g.append(t);
  });
  g.append(svg("line", { x1: E, x2: W - D, y1: y(CORTE), y2: y(CORTE), "stroke-dasharray": "5 4" }, { stroke: "var(--ok-borda)" }));
  const lm = svg("text", { x: W - D, y: y(CORTE) + 15, "text-anchor": "end", "font-size": 11 }, { fill: "var(--ok-borda)" });
  lm.textContent = "mínimo para passar (" + MIN_ACERTOS + " de " + TOTAL_PROVA + ")";
  g.append(lm);

  g.append(svg("polyline", {
    points: cron.map((r, i) => x(i) + "," + y(pct(r))).join(" "),
    fill: "none", "stroke-width": 2.5, "stroke-linejoin": "round"
  }, { stroke: "var(--azul)" }));

  cron.forEach((r, i) => {
    const c = svg("circle", { cx: x(i), cy: y(pct(r)), r: 5.5, "stroke-width": 2 },
      { fill: r.aprovado ? "var(--ok-borda)" : "var(--erro-borda)", stroke: "var(--card)" });
    const tip = svg("title");
    tip.textContent = "Prova " + (i + 1) + ": " + r.acertos + "/" + r.total + " (" + pct(r) + "%) · " +
      new Date(r.data).toLocaleDateString("pt-BR");
    c.append(tip);
    g.append(c);
    if (cron.length <= 12 || i === 0 || i === cron.length - 1) {
      const n = svg("text", { x: x(i), y: H - 8, "text-anchor": "middle", "font-size": 11 }, { fill: "var(--muted)" });
      n.textContent = String(i + 1);
      g.append(n);
    }
  });
  card.append(g);
  card.append(el("p", "muted", "Eixo horizontal: número da prova. Verde = aprovado, vermelho = reprovado."));
  return card;
}

function blocoCategorias(lista) {
  const soma = {};
  lista.forEach((r) => {
    for (const c in r.porCategoria || {}) {
      const s = (soma[c] ||= { acertos: 0, total: 0 });
      s.acertos += r.porCategoria[c].acertos;
      s.total += r.porCategoria[c].total;
    }
  });
  const cats = Object.keys(soma).sort((a, b) => soma[a].acertos / soma[a].total - soma[b].acertos / soma[b].total);
  if (!cats.length) return null;

  const card = el("div", "card");
  card.append(el("div", "enunciado", "Desempenho por categoria"));
  card.append(el("p", "muted", "Da mais fraca para a mais forte. Estude primeiro o que está no topo."));
  cats.forEach((c) => {
    const p = Math.round((soma[c].acertos / soma[c].total) * 100);
    const linha = el("div", "cat-linha");
    linha.append(el("span", "", c), el("span", "muted", p + "% (" + soma[c].acertos + "/" + soma[c].total + ")"));
    const barra = el("div", "barra");
    const fill = el("div");
    fill.style.width = p + "%";
    fill.style.background = p >= CORTE ? "var(--ok-borda)" : "var(--erro-borda)";
    barra.append(fill);
    card.append(linha, barra);
  });
  return card;
}

function blocoBackup() {
  const card = el("div", "card");
  card.append(
    el("div", "enunciado", "Guardar seus resultados"),
    el("p", "muted", "Os resultados ficam salvos neste aparelho, sem enviar nada para a internet. Se você limpar os dados do navegador ou do app, ou trocar de aparelho, eles somem. Exporte um arquivo de backup de vez em quando.")
  );
  const linha = el("div", "hero-botoes");

  const exp = el("button", "btn", "Exportar backup");
  exp.onclick = async () => {
    // Dentro do app o download do navegador não funciona: grava o arquivo e abre o "Compartilhar".
    if (window.Capacitor?.isNativePlatform()) {
      const { Filesystem, Share } = window.Capacitor.Plugins;
      try {
        const { uri } = await Filesystem.writeFile({
          path: "resultados-simulado.json",
          data: JSON.stringify(lerHistorico(), null, 2),
          directory: "CACHE",
          encoding: "utf8"
        });
        await Share.share({ files: [uri] });
      } catch (e) {
        if (!/cancel/i.test(e?.message)) alert("Não foi possível exportar o backup.");
      }
      return;
    }
    const blob = new Blob([JSON.stringify(lerHistorico(), null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "resultados-simulado.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const arq = document.createElement("input");
  arq.type = "file";
  arq.accept = "application/json,.json";
  arq.hidden = true;
  arq.onchange = async () => {
    try {
      const novos = JSON.parse(await arq.files[0].text());
      if (!Array.isArray(novos) || !novos.every((r) => r && typeof r.data === "number" && r.total > 0 && typeof r.acertos === "number"))
        throw new Error("formato");
      const mapa = new Map(lerHistorico().map((r) => [r.data, r]));
      novos.forEach((r) => mapa.set(r.data, r));
      gravarHistorico([...mapa.values()].sort((a, b) => b.data - a.data));
      renderHistorico();
    } catch {
      alert("Arquivo inválido. Use um backup exportado por este simulado.");
    }
  };
  const imp = el("button", "btn", "Importar backup");
  imp.onclick = () => arq.click();

  const limpar = el("button", "btn", "Apagar histórico");
  limpar.onclick = () => {
    if (confirm("Apagar todos os resultados? Esta ação não pode ser desfeita.")) { gravarHistorico([]); renderHistorico(); }
  };

  linha.append(exp, imp, limpar, arq);
  card.append(linha);
  return card;
}

/* ---------- lista de questões ---------- */
function iniciarLista() {
  const cats = [...new Set(QUESTOES.map((q) => q.categoria))];
  const sel = $("filtro-categoria");
  sel.append(new Option("Todas as categorias", ""));
  cats.forEach((c) => sel.append(new Option(c, c)));
  sel.onchange = $("busca").oninput = $("mostrar-respostas").onchange = renderLista;
  renderLista();
}

function renderLista() {
  const cat = $("filtro-categoria").value;
  const termo = $("busca").value.trim().toLowerCase();
  const mostrar = $("mostrar-respostas").checked;

  const filtradas = QUESTOES.filter(
    (q) => (!cat || q.categoria === cat) && (!termo || q.enunciado.toLowerCase().includes(termo))
  );
  $("contagem").textContent = filtradas.length + " de " + QUESTOES.length + " questões";

  const box = $("questoes");
  box.replaceChildren();
  filtradas.forEach((q) => {
    const card = el("div", "card");
    card.append(meta(q.categoria, "#" + q.id));
    card.append(el("p", "enunciado", q.enunciado));
    const fig = figura(q);
    if (fig) card.append(fig);
    q.alternativas.forEach((alt, i) => {
      const linha = el("div", "alt" + (mostrar && i === q.correta ? " correta" : ""));
      linha.append(el("span", "letra", LETRAS[i] + ")"), el("span", "", alt));
      card.append(linha);
    });
    if (mostrar && q.explicacao) card.append(el("p", "explicacao", q.explicacao));
    box.append(card);
  });
}

/* ---------- simulado ---------- */
let estado = null;

function telaInicial() {
  const box = $("simulado");
  box.replaceChildren();
  const card = el("div", "card intro-prova");
  const n = Math.min(TOTAL_PROVA, QUESTOES.length);
  card.append(
    el("h2", "", "Pronto para o simulado?"),
    el("p", "muted", "As questões são sorteadas e as alternativas embaralhadas a cada prova.")
  );
  const itens = el("div", "intro-lista");
  [n + " questões", "Tempo: " + fmt(DURACAO), "Aprovação: " + MIN_ACERTOS + " acertos"].forEach((t) => itens.append(el("span", "", t)));
  card.append(itens);
  const b = el("button", "btn primario grande", "Começar agora");
  b.onclick = comecar;
  card.append(b);
  box.append(card);
}

function comecar() {
  const sorteadas = embaralhar(QUESTOES).slice(0, TOTAL_PROVA).map((q) => {
    const ordem = embaralhar(q.alternativas.map((_, i) => i));
    return {
      q,
      ordem,
      alternativas: ordem.map((i) => q.alternativas[i]),
      correta: ordem.indexOf(q.correta),
      marcada: null
    };
  });
  const agora = Date.now();
  estado = { itens: sorteadas, atual: 0, fim: agora + DURACAO * 1000, salvo: false };
  iniciarTimer();
  renderQuestao();
}

/* ---------- prova em andamento ---------- */
// Salva a prova a cada mudança, para não perdê-la se o app for fechado.
const CHAVE_PROVA = "simulado-detran-prova";

function salvarProva() {
  const { itens, atual, fim, pausadoEm } = estado;
  const resta = fim - (pausadoEm ?? Date.now()); // milissegundos
  const dados = { atual, resta, itens: itens.map((i) => ({ id: i.q.id, ordem: i.ordem, marcada: i.marcada })) };
  try { localStorage.setItem(CHAVE_PROVA, JSON.stringify(dados)); } catch { /* sem armazenamento */ }
}
function apagarProva() {
  try { localStorage.removeItem(CHAVE_PROVA); } catch { /* sem armazenamento */ }
}

// O cronômetro pausa enquanto o app está fechado ou em segundo plano.
document.addEventListener("visibilitychange", () => {
  if (!estado || estado.salvo) return;
  if (document.hidden) {
    estado.pausadoEm = Date.now();
    salvarProva();
  } else if (estado.pausadoEm) {
    estado.fim += Date.now() - estado.pausadoEm;
    delete estado.pausadoEm;
  }
});

// Reabre a prova interrompida, com o tempo que faltava.
function retomarProva() {
  let itens, dados;
  try {
    dados = JSON.parse(localStorage.getItem(CHAVE_PROVA));
    if (!dados) return;
    const porId = new Map(QUESTOES.map((q) => [q.id, q]));
    itens = dados.itens.map(({ id, ordem, marcada }) => {
      const q = porId.get(id);
      if (!q || ordem.length !== q.alternativas.length) throw new Error("o banco de questões mudou");
      return { q, ordem, marcada, alternativas: ordem.map((i) => q.alternativas[i]), correta: ordem.indexOf(q.correta) };
    });
    if (!itens[dados.atual] || !Number.isFinite(dados.resta)) throw new Error("prova inválida");
  } catch {
    apagarProva();
    return;
  }
  estado = { itens, atual: dados.atual, fim: Date.now() + dados.resta, salvo: false };
  renderQuestao();
  mostrarAba("simulado");
  iniciarTimer();
}

function renderQuestao() {
  salvarProva();
  const { itens, atual } = estado;
  const item = itens[atual];
  const box = $("simulado");
  box.replaceChildren();

  const respondidas = itens.filter((i) => i.marcada !== null).length;
  const topo = el("div", "prova-topo");
  topo.append(el("b", "", "Questão " + (atual + 1) + " de " + itens.length), el("span", "muted", respondidas + " respondidas"));
  box.append(topo);

  // barra de progresso em forma de estrada, com o carrinho avançando até a linha de chegada
  const estrada = el("div", "estrada");
  estrada.style.setProperty("--p", itens.length > 1 ? atual / (itens.length - 1) : 0);
  estrada.append(el("div", "linha"), el("div", "chegada"));
  estrada.insertAdjacentHTML("beforeend", CARRINHO);
  box.append(estrada);

  // mapa de questões: clique para ir direto a uma delas
  const mapa = el("div", "mapa");
  itens.forEach((it, n) => {
    const b = el("button", (it.marcada !== null ? "feita" : "") + (n === atual ? " atual" : ""), String(n + 1));
    b.title = "Questão " + (n + 1) + (it.marcada !== null ? " (respondida)" : "");
    b.onclick = () => { estado.atual = n; renderQuestao(); };
    mapa.append(b);
  });
  box.append(mapa);

  const card = el("div", "card");
  card.append(meta(item.q.categoria), el("p", "enunciado", item.q.enunciado));
  const figProva = figura(item.q);
  if (figProva) card.append(figProva);
  item.alternativas.forEach((alt, i) => {
    const b = el("button", "alt" + (item.marcada === i ? " marcada" : ""));
    b.append(el("span", "letra", LETRAS[i] + ")"), el("span", "", alt));
    b.onclick = () => {
      item.marcada = i;
      renderQuestao();
    };
    card.append(b);
  });
  box.append(card);

  const acoes = el("div", "acoes");
  const ant = el("button", "btn", "← Anterior");
  ant.disabled = atual === 0;
  ant.onclick = () => { estado.atual--; renderQuestao(); };
  acoes.append(ant);

  if (atual < itens.length - 1) {
    const prox = el("button", "btn primario", "Próxima →");
    prox.onclick = () => { estado.atual++; renderQuestao(); };
    acoes.append(prox);
  } else {
    const fim = el("button", "btn primario", "Finalizar");
    fim.onclick = () => {
      const faltam = itens.length - itens.filter((i) => i.marcada !== null).length;
      if (faltam && !confirm("Faltam " + faltam + " questões sem resposta. Finalizar mesmo assim?")) return;
      renderResultado();
    };
    acoes.append(fim);
  }
  box.append(acoes);
}

function renderResultado() {
  pararTimer();
  const { itens } = estado;
  const acertos = itens.filter((i) => i.marcada === i.correta).length;
  const aprovado = acertos >= MIN_ACERTOS;
  const segundos = Math.round(DURACAO - Math.max(0, estado.fim - Date.now()) / 1000);

  if (!estado.salvo) {
    estado.salvo = true;
    const lista = lerHistorico();
    const porCategoria = {};
    itens.forEach((i) => {
      const c = (porCategoria[i.q.categoria] ||= { acertos: 0, total: 0 });
      c.total++;
      if (i.marcada === i.correta) c.acertos++;
    });
    lista.unshift({ data: Date.now(), acertos, total: itens.length, aprovado, segundos, porCategoria });
    gravarHistorico(lista);
    apagarProva();
  }

  const box = $("simulado");
  box.replaceChildren();

  const topo = el("div", "card resultado");

  // anel com a nota
  const C = 2 * Math.PI * 60;
  const cor = aprovado ? "var(--ok-borda)" : "var(--erro-borda)";
  topo.insertAdjacentHTML(
    "beforeend",
    '<svg class="anel" viewBox="0 0 150 150" role="img" aria-label="' + acertos + " acertos de " + itens.length + '">' +
    '<circle class="trilho" cx="75" cy="75" r="60"/>' +
    '<circle class="valor" cx="75" cy="75" r="60" stroke="' + cor + '" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '" transform="rotate(-90 75 75)"/>' +
    '<text x="75" y="82" font-size="34">' + acertos + '</text>' +
    '<text x="75" y="104" font-size="13" style="fill:var(--muted);font-weight:600">de ' + itens.length + "</text></svg>"
  );
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const v = topo.querySelector(".valor");
    if (v) v.style.strokeDashoffset = C * (1 - acertos / itens.length);
  }));

  topo.append(
    el("div", "faixa-resultado " + (aprovado ? "aprovado" : "reprovado"), aprovado ? "Aprovado" : "Reprovado"),
    el("p", "", aprovado
      ? "Parabéns! Você atingiu a nota mínima de " + MIN_ACERTOS + " acertos."
      : "Faltaram " + (MIN_ACERTOS - acertos) + " acerto(s) para a nota mínima. Revise os erros abaixo e tente de novo."),
    el("p", "muted", "Tempo utilizado: " + fmt(segundos) + " de " + fmt(DURACAO))
  );
  const novo = el("button", "btn primario grande", "Fazer outro simulado");
  novo.onclick = () => { estado = null; telaInicial(); };
  topo.append(novo);
  box.append(topo);

  itens.forEach((item, n) => {
    const card = el("div", "card");
    const ok = item.marcada === item.correta;
    card.append(
      meta(item.q.categoria, "Questão " + (n + 1), ok ? "✔ acertou" : item.marcada === null ? "— sem resposta" : "✘ errou"),
      el("p", "enunciado", item.q.enunciado)
    );
    const figRes = figura(item.q);
    if (figRes) card.append(figRes);
    item.alternativas.forEach((alt, i) => {
      let c = "alt";
      if (i === item.correta) c += " correta";
      else if (i === item.marcada) c += " errada";
      const linha = el("div", c);
      linha.append(el("span", "letra", LETRAS[i] + ")"), el("span", "", alt));
      card.append(linha);
    });
    if (item.q.explicacao) card.append(el("p", "explicacao", item.q.explicacao));
    box.append(card);
  });
  window.scrollTo(0, 0);
}

let appIniciado = false;
function iniciarApp() {
  if (!appIniciado) { iniciarLista(); appIniciado = true; }
  estado = null;
  pararTimer();
  mostrarAba("inicio");
}

migrarDadosAntigos();
iniciarApp();
retomarProva();

/* ---------- botão voltar do Android ---------- */
window.Capacitor?.Plugins?.App?.addListener("backButton", () => {
  if ($("tab-inicio").classList.contains("ativo")) window.Capacitor.Plugins.App.exitApp();
  else $("tab-inicio").click();
});
