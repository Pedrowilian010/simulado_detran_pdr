/*
 * Login por CPF e senha.
 * IMPORTANTE: não existe servidor. As contas ficam no localStorage deste navegador
 * e a senha é guardada apenas como hash (PBKDF2 + sal). Serve para separar o
 * histórico de cada pessoa no mesmo computador, não como segurança de verdade.
 */
const Auth = (() => {
  const K_USUARIOS = "simulado-detran-usuarios";
  const K_SESSAO = "simulado-detran-sessao";
  const K_LEGADO = "simulado-detran-historico"; // histórico de antes do login existir
  const MAX_TENTATIVAS = 5;
  const BLOQUEIO_MS = 30000;

  const $ = (id) => document.getElementById(id);
  let cpfAtual = null;
  let nomeAtual = "";
  let aoEntrar = null;
  const falhas = {}; // cpf -> { n, ate }

  /* ---------- armazenamento ---------- */
  function ler(st, chave, padrao) {
    try { const v = st.getItem(chave); return v ? JSON.parse(v) : padrao; } catch { return padrao; }
  }
  function gravar(st, chave, valor) {
    try { st.setItem(chave, JSON.stringify(valor)); return true; } catch { return false; }
  }
  const usuarios = () => ler(localStorage, K_USUARIOS, {});

  /* ---------- CPF ---------- */
  const soDigitos = (s) => s.replace(/\D/g, "");

  function cpfValido(valor) {
    const c = soDigitos(valor);
    if (c.length !== 11 || /^(\d)\1{10}$/.test(c)) return false;
    const dv = (n) => {
      let soma = 0;
      for (let i = 0; i < n; i++) soma += Number(c[i]) * (n + 1 - i);
      const r = (soma * 10) % 11;
      return r === 10 ? 0 : r;
    };
    return dv(9) === Number(c[9]) && dv(10) === Number(c[10]);
  }

  function mascara(valor) {
    const d = soDigitos(valor).slice(0, 11);
    return d
      .replace(/^(\d{3})(\d)/, "$1.$2")
      .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/^(\d{3})\.(\d{3})\.(\d{3})(\d)/, "$1.$2.$3-$4");
  }

  /* ---------- senha (PBKDF2) ---------- */
  const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");

  async function derivar(senha, salt) {
    if (!(window.crypto && crypto.subtle)) throw new Error("sem-crypto");
    const chave = await crypto.subtle.importKey("raw", new TextEncoder().encode(senha), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits(
      { name: "PBKDF2", hash: "SHA-256", iterations: 150000, salt: new TextEncoder().encode(salt) },
      chave, 256
    );
    return hex(bits);
  }
  const novoSal = () => hex(crypto.getRandomValues(new Uint8Array(16)));

  /* ---------- operações ---------- */
  async function cadastrar(nome, cpfTexto, senha) {
    const cpf = soDigitos(cpfTexto);
    const lista = usuarios();
    if (lista[cpf]) throw new Error("Já existe uma conta com este CPF neste navegador. Use a aba Entrar.");
    const salt = novoSal();
    const primeira = Object.keys(lista).length === 0;
    lista[cpf] = { nome: nome.trim(), salt, hash: await derivar(senha, salt), criado: Date.now() };
    if (!gravar(localStorage, K_USUARIOS, lista)) throw new Error("Não foi possível salvar. Verifique se o navegador permite armazenamento.");

    // Quem já usava o simulado antes do login mantém seu histórico na primeira conta criada.
    let migrou = false;
    if (primeira) {
      try {
        const antigo = localStorage.getItem(K_LEGADO);
        if (antigo) { localStorage.setItem(K_LEGADO + ":" + cpf, antigo); localStorage.removeItem(K_LEGADO); migrou = true; }
      } catch { /* ignora */ }
    }
    return { cpf, migrou };
  }

  async function validar(cpfTexto, senha) {
    const cpf = soDigitos(cpfTexto);
    const f = falhas[cpf];
    if (f && f.ate > Date.now()) {
      throw new Error("Muitas tentativas. Aguarde " + Math.ceil((f.ate - Date.now()) / 1000) + " s e tente de novo.");
    }
    const u = usuarios()[cpf];
    // Sempre derivamos, para não revelar por tempo se o CPF existe.
    const h = await derivar(senha, u ? u.salt : "x".repeat(32));
    if (!u || h !== u.hash) {
      const n = ((f && f.n) || 0) + 1;
      falhas[cpf] = { n, ate: n >= MAX_TENTATIVAS ? Date.now() + BLOQUEIO_MS : 0 };
      if (n >= MAX_TENTATIVAS) falhas[cpf].n = 0;
      throw new Error("CPF ou senha incorretos.");
    }
    delete falhas[cpf];
    return cpf;
  }

  function abrirSessao(cpf, lembrar) {
    cpfAtual = cpf;
    nomeAtual = usuarios()[cpf].nome;
    try { sessionStorage.removeItem(K_SESSAO); localStorage.removeItem(K_SESSAO); } catch { /* ignora */ }
    gravar(lembrar ? localStorage : sessionStorage, K_SESSAO, { cpf });
    mostrarApp();
  }

  function sessaoSalva() {
    const s = ler(sessionStorage, K_SESSAO, null) || ler(localStorage, K_SESSAO, null);
    return s && usuarios()[s.cpf] ? s.cpf : null;
  }

  function sair() {
    try { sessionStorage.removeItem(K_SESSAO); localStorage.removeItem(K_SESSAO); } catch { /* ignora */ }
    location.reload();
  }

  function apagarConta(cpf) {
    const lista = usuarios();
    delete lista[cpf];
    gravar(localStorage, K_USUARIOS, lista);
    try { localStorage.removeItem(K_LEGADO + ":" + cpf); } catch { /* ignora */ }
  }

  /* ---------- interface ---------- */
  function mostrarApp() {
    document.body.classList.remove("deslogado");
    $("login").hidden = true;
    $("usuario").hidden = false;
    $("nome-usuario").textContent = "Olá, " + nomeAtual.split(" ")[0];
    $("avatar").textContent = nomeAtual.trim().charAt(0).toUpperCase();
    if (aoEntrar) aoEntrar();
  }

  function mostrarLogin() {
    document.body.classList.add("deslogado");
    $("login").hidden = false;
    $("usuario").hidden = true;
    $("e-cpf").focus();
  }

  function erro(id, msg) {
    const p = $(id);
    p.textContent = msg || "";
    p.hidden = !msg;
  }

  function alternar(aba) {
    const entrar = aba === "entrar";
    $("form-entrar").hidden = !entrar;
    $("form-criar").hidden = entrar;
    $("lg-tab-entrar").classList.toggle("ativo", entrar);
    $("lg-tab-criar").classList.toggle("ativo", !entrar);
    erro("e-erro"); erro("c-erro");
    (entrar ? $("e-cpf") : $("c-nome")).focus();
  }

  function ocupado(form, sim) {
    form.querySelectorAll("button, input").forEach((e) => (e.disabled = sim));
  }

  function mensagemErro(e) {
    return e && e.message === "sem-crypto"
      ? "Este navegador não permite criptografia neste modo de abertura. Use uma versão atual do Chrome, Edge ou Firefox."
      : (e && e.message) || "Algo deu errado. Tente novamente.";
  }

  function ligar() {
    [$("e-cpf"), $("c-cpf")].forEach((i) => i.addEventListener("input", () => { i.value = mascara(i.value); }));

    document.querySelectorAll(".ver").forEach((b) =>
      b.addEventListener("click", () => {
        const campo = $(b.dataset.alvo);
        const mostrar = campo.type === "password";
        campo.type = mostrar ? "text" : "password";
        b.textContent = mostrar ? "Ocultar" : "Mostrar";
      })
    );

    $("lg-tab-entrar").onclick = () => alternar("entrar");
    $("lg-tab-criar").onclick = () => alternar("criar");
    $("btn-sair").onclick = sair;

    $("form-entrar").addEventListener("submit", async (ev) => {
      ev.preventDefault();
      erro("e-erro");
      const cpf = $("e-cpf").value, senha = $("e-senha").value;
      if (!cpfValido(cpf)) return erro("e-erro", "Digite um CPF válido.");
      if (!senha) return erro("e-erro", "Digite sua senha.");
      const form = ev.currentTarget;
      ocupado(form, true);
      try {
        const c = await validar(cpf, senha);
        $("e-senha").value = "";
        abrirSessao(c, $("e-lembrar").checked);
      } catch (e) {
        erro("e-erro", mensagemErro(e));
      } finally {
        ocupado(form, false);
      }
    });

    $("form-criar").addEventListener("submit", async (ev) => {
      ev.preventDefault();
      erro("c-erro");
      const nome = $("c-nome").value.trim(), cpf = $("c-cpf").value;
      const senha = $("c-senha").value, conf = $("c-senha2").value;
      if (nome.length < 2) return erro("c-erro", "Digite seu nome.");
      if (!cpfValido(cpf)) return erro("c-erro", "Digite um CPF válido.");
      if (senha.length < 6) return erro("c-erro", "A senha precisa ter pelo menos 6 caracteres.");
      if (senha !== conf) return erro("c-erro", "As senhas não conferem.");
      const form = ev.currentTarget;
      ocupado(form, true);
      try {
        const r = await cadastrar(nome, cpf, senha);
        if (r.migrou) alert("Seu histórico de resultados anterior foi vinculado a esta conta.");
        form.reset();
        abrirSessao(r.cpf, true);
      } catch (e) {
        erro("c-erro", mensagemErro(e));
      } finally {
        ocupado(form, false);
      }
    });

    $("btn-esqueci").onclick = () => {
      const cpf = soDigitos($("e-cpf").value);
      if (!cpfValido(cpf) || !usuarios()[cpf]) {
        return erro("e-erro", "Digite o CPF da conta no campo acima para continuar.");
      }
      const ok = confirm(
        "Não é possível recuperar a senha: não há servidor nem e-mail, os dados ficam só neste navegador.\n\n" +
        "Você pode APAGAR esta conta e todos os resultados dela, e depois criar uma nova com o mesmo CPF.\n\nApagar agora?"
      );
      if (!ok) return;
      apagarConta(cpf);
      erro("e-erro");
      alternar("criar");
      $("c-cpf").value = mascara(cpf);
      alert("Conta apagada. Crie uma nova conta com uma senha nova.");
    };
  }

  function exigirLogin(callback) {
    aoEntrar = callback;
    ligar();
    const cpf = sessaoSalva();
    if (cpf) { cpfAtual = cpf; nomeAtual = usuarios()[cpf].nome; mostrarApp(); }
    else mostrarLogin();
  }

  return {
    exigirLogin,
    cpf: () => cpfAtual,
    nome: () => nomeAtual,
    chaveHistorico: () => K_LEGADO + ":" + (cpfAtual || "anonimo")
  };
})();
