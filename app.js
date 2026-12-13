// Syncthesia — entrar, criar conta e criar perfil (Supabase).
const cfg = window.SYNC_CONFIG || {};
const DEMO = !cfg.SUPABASE_URL || cfg.SUPABASE_URL.startsWith("COLE");
const $ = (id) => document.getElementById(id);
const TELAS = ["tela-entrar", "tela-cadastro", "tela-perfil", "tela-inicio", "tela-adicionar", "tela-avaliacao", "tela-album", "tela-buscar", "tela-ver-perfil", "tela-pessoas", "tela-conversa"];
const API_URL = (cfg.API_URL || "https://meu-backend-jf73.onrender.com").replace(/\/$/, "");

// Avaliações de exemplo (modo demonstração): o feed e o "banco" falso usam a mesma lista.
const AVALIACOES_DEMO = [
  { id: "d1", hit: true, musica_id: "seed-1", usuario_id: "x1", autor: { nome_usuario: "lia_discos" }, musica: { titulo: "Walkin' On The Sun", artista: "Smash Mouth", album: "All Stars Smash Hits" },
    nota: 5, critica: "Se eu pudesse ter uma música tema, seria essa.", cores: ["#E8A33D", "#7BC96F", "#F2E14C"], primeira: false, reavaliacao: true, criado_em: new Date(Date.now() - 3 * 36e5).toISOString(), pontuacao: 31, minha: null },
  { id: "d2", hit: true, musica_id: "seed-2", usuario_id: "x2", autor: { nome_usuario: "bruno.vinil" }, musica: { titulo: "Something About Us", artista: "Daft Punk", album: "Discovery" },
    nota: 4.5, critica: "Na cara, não pra não estragar o funeral.", cores: ["#2B3FA8", "#1F7A4A", "#0B0B1E"], primeira: true, reavaliacao: false, criado_em: new Date(Date.now() - 2 * 864e5).toISOString(), pontuacao: 18, minha: null },
  { id: "d3", musica_id: "seed-3", usuario_id: "x3", autor: { nome_usuario: "ana_ouve" }, musica: { titulo: "Eu Ouço Vozes", artista: "Artista Exemplo", album: "Álbum Exemplo", explicita: true },
    nota: 3.5, critica: null, cores: ["#E0208F", "#00B8D9", "#F2C500"], primeira: false, reavaliacao: false, criado_em: new Date(Date.now() - 7 * 864e5).toISOString(), pontuacao: 0, minha: null },
  { id: "d4", tipo: "texto", usuario_id: "x2", autor: { nome_usuario: "bruno.vinil" }, musica: {}, nota: null,
    critica: "Aviso da casa: sexta tem noite de vinil. Levem seus discos favoritos.", cores: [null, null, null], criado_em: new Date(Date.now() - 5 * 36e5).toISOString(), pontuacao: 3, minha: null },
  { id: "d5", tipo: "album", usuario_id: "x1", autor: { nome_usuario: "lia_discos" }, musica: { titulo: "Discovery", artista: "Daft Punk", album: null, capa_url: null, explicita: false },
    album: { id: "demo-album-a1", titulo: "Discovery", artista: "Daft Punk", capa_url: null, total_faixas: 4 },
    nota: 4, media: 3.88, critica: "Um clássico que envelhece muito bem. O miolo do disco é o melhor pedaço.", cores: ["#F2C500", "#E0208F", "#00B8D9"],
    faixas: [
      { musica_id: "demo-musica-a1-1", posicao: 1, titulo: "One More Time", artista: "Daft Punk", explicita: false, nota: 5, cores: ["#F2C500", "#E0208F", "#00B8D9"] },
      { musica_id: "demo-musica-a1-2", posicao: 2, titulo: "Aerodynamic", artista: "Daft Punk", explicita: false, nota: 4, cores: ["#2B3FA8", "#1F7A4A", "#E8A33D"] },
      { musica_id: "demo-musica-a1-3", posicao: 3, titulo: "Something About Us", artista: "Daft Punk", explicita: false, nota: 3.5, cores: ["#E0208F", "#7BC96F", "#F2E14C"] },
      { musica_id: "demo-musica-a1-4", posicao: 4, titulo: "Harder, Better, Faster, Stronger", artista: "Daft Punk", explicita: false, nota: 3, cores: ["#00B8D9", "#0B0B1E", "#F2C500"] }
    ],
    criado_em: new Date(Date.now() - 90 * 60000).toISOString(), pontuacao: 6, minha: null }
];

const dias = (n) => new Date(Date.now() - n * 864e5).toISOString();
const PERFIS_DEMO = {
  x1: { id: "x1", nome_usuario: "lia_discos", bio: "Ouço de tudo, menos silêncio.", foto_url: null, banner_url: null, criado_em: dias(40) },
  x2: { id: "x2", nome_usuario: "bruno.vinil", bio: "Vinil, pixel e café.", foto_url: null, banner_url: null, criado_em: dias(12) },
  x3: { id: "x3", nome_usuario: "ana_ouve", bio: null, foto_url: null, banner_url: null, criado_em: dias(2) }
};
const SEGUINDO_DEMO = new Set();
const mins = (n) => new Date(Date.now() - n * 60000).toISOString();
const REPUBS_DEMO = [{ usuario_id: "x1", avaliacao_id: "d2", criado_em: mins(40) }];
const FIXADOS_DEMO = [{ usuario_id: "x1", avaliacao_id: "d1", fixado_em: mins(300) }, { usuario_id: "x1", avaliacao_id: "d2", fixado_em: mins(100) }];   // lia_discos republicou a avaliação do bruno
const COMENTARIOS_DEMO = [
  { id: "c1", avaliacao_id: "d1", pai_id: null, usuario_id: "x2", texto: "ESSA É GOAT DEMAIS", criado_em: mins(2), pontuacao: 4, minha: null },
  { id: "c2", avaliacao_id: "d1", pai_id: null, usuario_id: "x3", texto: "Tema de abertura de série, fácil.", criado_em: mins(95), pontuacao: 1, minha: null },
  { id: "c3", avaliacao_id: "d1", pai_id: "c1", usuario_id: "x1", texto: "Obrigada!! Sabia que você ia gostar.", criado_em: mins(1), pontuacao: 0, minha: null },
  { id: "c4", avaliacao_id: "d1", pai_id: "c1", usuario_id: "x3", texto: "Concordo. Nota 10.", criado_em: mins(30), pontuacao: 2, minha: null }
];
const autorDemo = (uid) => (uid === eu.id ? eu.perfil : PERFIS_DEMO[uid] || { nome_usuario: "alguém" });
const infoRepubDemo = (id) => {                            // total, se eu republiquei e quais amigos (quem eu sigo) republicaram
  const todas = REPUBS_DEMO.filter((r) => r.avaliacao_id === id);
  const amigos = todas.filter((r) => SEGUINDO_DEMO.has(r.usuario_id)).sort((x, y) => y.criado_em.localeCompare(x.criado_em));
  return { rep_total: todas.length, rep_eu: todas.some((r) => r.usuario_id === eu.id), rep_amigos: amigos.slice(0, 3).map((r) => autorDemo(r.usuario_id).nome_usuario), rep_amigos_total: amigos.length };
};
const respostasDemo = (id) => COMENTARIOS_DEMO.filter((c) => c.pai_id === id).reduce((n, c) => n + 1 + respostasDemo(c.id), 0);
const respondeADemo = (c) => {
  const pai = c.pai_id && COMENTARIOS_DEMO.find((x) => x.id === c.pai_id);
  if (pai) return autorDemo(pai.usuario_id).nome_usuario;
  const av = AVALIACOES_DEMO.find((a) => a.id === c.avaliacao_id);
  return av ? ((av.autor && av.autor.nome_usuario) || autorDemo(av.usuario_id).nome_usuario) : "alguém";
};
const comDemo = (a) => {                                    // total de comentários e a prévia de quem eu sigo
  const lista = COMENTARIOS_DEMO.filter((c) => c.avaliacao_id === a.id);
  const seg = lista.filter((c) => SEGUINDO_DEMO.has(c.usuario_id)).sort((x, y) => y.criado_em.localeCompare(x.criado_em))[0];
  return { ...a, ...infoRepubDemo(a.id), comentarios: lista.length, previa: seg ? { id: seg.id, nome_usuario: autorDemo(seg.usuario_id).nome_usuario, foto_url: null, texto: seg.texto, criado_em: seg.criado_em, respostas: respostasDemo(seg.id), responde_a: respondeADemo(seg) } : null };
};
const PREFERIDAS_DEMO = { x1: { musica_id: "demo-musica-x1", musica: { titulo: "Messages From The Stars", artista: "The RAH Band", album: "Going Up" }, cores: ["#8E3BC4", "#E9A0F0", "#C8D1DA"], avaliacao_id: null } };

// Sem config preenchido, roda com um "Supabase de mentira" só para ver as telas.
function clienteDemo() {
  const usuarios = [], perfis = [], ouvintes = [], arquivos = {};
  const avaliacoes = AVALIACOES_DEMO;
  let sessao = null;
  const emitir = (e) => ouvintes.forEach((f) => f(e, sessao));
  return {
    auth: {
      async getSession() { return { data: { session: sessao } }; },
      onAuthStateChange(f) { ouvintes.push(f); return { data: { subscription: { unsubscribe() {} } } }; },
      async signUp({ email, password }) {
        if (usuarios.some((u) => u.email === email)) return { data: {}, error: { message: "User already registered" } };
        const u = { id: "demo-" + (usuarios.length + 1), email, password };
        usuarios.push(u); sessao = { user: { id: u.id, email } }; emitir("SIGNED_IN");
        return { data: { user: { id: u.id }, session: sessao }, error: null };
      },
      async signInWithPassword({ email, password }) {
        const u = usuarios.find((x) => x.email === email && x.password === password);
        if (!u) return { data: {}, error: { message: "Invalid login credentials" } };
        sessao = { user: { id: u.id, email } }; emitir("SIGNED_IN");
        return { data: { session: sessao }, error: null };
      },
      async signOut() { sessao = null; emitir("SIGNED_OUT"); return { error: null }; }
    },
    from(tabela) {
      if (tabela === "musica_preferida") return { async upsert(l) {
        PREFERIDAS_DEMO[l.usuario_id] = { musica_id: l.musica_id, musica: MUSICAS_DEMO.find((m) => "demo-musica-" + m.deezer_id === l.musica_id) || { titulo: "Música" },
          cores: [l.cor1, l.cor2, l.cor3].map((x) => x.toUpperCase()), avaliacao_id: l.avaliacao_id }; return { error: null }; } };
      if (tabela === "perfis") return { update(c) { return { async eq(_k, id) { Object.assign(perfis.find((p) => p.id === id), c); return { error: null }; } }; },
        select() { return { eq(_c, id) { return { async maybeSingle() { return { data: perfis.find((p) => p.id === id) || null, error: null }; } }; } }; },
        async insert(l) {
          if (perfis.some((p) => p.nome_usuario.toLowerCase() === l.nome_usuario.toLowerCase()) || Object.values(PERFIS_DEMO).some((p) => p.nome_usuario.toLowerCase() === l.nome_usuario.toLowerCase())) return { error: { code: "23505" } };
          perfis.push({ ...l, criado_em: new Date().toISOString() }); return { error: null };
        } };
      if (tabela === "avaliacoes") return { insert(l) { return { select() { return { async single() {
        const eu = sessao.user.id, antes = avaliacoes.filter((a) => a.musica_id === l.musica_id);
        const linha = { ...l, id: "demo-a-" + (avaliacoes.length + 1), usuario_id: eu, eh_primeira_da_musica: antes.length === 0,
          eh_reavaliacao: antes.some((a) => a.usuario_id === eu) };
        avaliacoes.unshift({ id: linha.id, musica_id: l.musica_id, usuario_id: eu, autor: null,
          musica: MUSICAS_DEMO.find((m) => "demo-musica-" + m.deezer_id === l.musica_id) || { titulo: "Música", artista: "", album: "" },
          nota: l.nota, critica: l.critica, cores: [l.cor1, l.cor2, l.cor3].map((x) => x.toUpperCase()),
          primeira: linha.eh_primeira_da_musica, reavaliacao: linha.eh_reavaliacao, criado_em: new Date().toISOString(), pontuacao: 0, minha: null });
        COMENTARIOS_DEMO.push({ id: "cs" + linha.id, avaliacao_id: linha.id, pai_id: null, usuario_id: "x3", texto: "Também curti essa!", criado_em: new Date().toISOString(), pontuacao: 0, minha: null });
        return { data: linha, error: null };
      } }; } }; } };
      return {
        select() { return { eq(_c, id) { return { async maybeSingle() { return { data: perfis.find((p) => p.id === id) || null, error: null }; } }; } }; },
        async insert(l) {
          if (perfis.some((p) => p.nome_usuario.toLowerCase() === l.nome_usuario.toLowerCase())) return { error: { code: "23505" } };
          perfis.push({ ...l, criado_em: new Date().toISOString() }); return { error: null };
        }
      };
    },
    storage: { from() { return {
      async upload(caminho, arq) { arquivos[caminho] = URL.createObjectURL(arq); return { error: null }; },
      getPublicUrl(caminho) { return { data: { publicUrl: arquivos[caminho] } }; }
    }; } }
  };
}

const sb = DEMO ? clienteDemo() : window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
if (DEMO) $("aviso-demo").hidden = false;

const TELAS_EXTRA = ["tela-avaliacao"];
const NOMES_TELA = { "tela-inicio": "FEED", "tela-adicionar": "ADICIONAR", "tela-buscar": "PESSOAS" };
function mostrar(id) {
  TELAS.forEach((t) => ($(t).hidden = t !== id));
  $("topo").hidden = !NOMES_TELA[id];
  if (NOMES_TELA[id]) $("topo-nome").textContent = NOMES_TELA[id];
  $("fab-add").hidden = id !== "tela-inicio"; $("neb").hidden = id !== "tela-avaliacao" && id !== "tela-album";
  fecharMenu(); pararPrevia(); pararPlayerAv(); window.scrollTo(0, 0);
  if (id === "tela-inicio" && !manterFeed) abrirFeed();
  manterFeed = false;
}
let manterFeed = false;
function erro(id, texto) { const e = $(id); e.textContent = texto || ""; e.hidden = !texto; }

// Traduz as mensagens do Supabase para o português.
// Quando não reconhece o erro, mostra o texto original entre parênteses
// (e também no Console do navegador), para dar para descobrir o motivo.
function traduzir(err) {
  console.error("Erro do Supabase:", err);
  const original = (err && (err.message || err.code)) || "";
  const m = original.toLowerCase();
  if (m.includes("invalid login")) return "E-mail ou senha incorretos.";
  if (m.includes("email not confirmed")) return "Confirme seu e-mail antes de entrar (veja sua caixa de entrada).";
  if (m.includes("already registered") || m.includes("already been registered")) return "Este e-mail já tem conta. Tente entrar.";
  if (m.includes("weak") || m.includes("pwned") || m.includes("easily guessable")) return "Essa senha é fraca demais. Escolha outra.";
  if (m.includes("password") && m.includes("least")) return "A senha é curta demais.";
  if (m.includes("rate limit") || m.includes("too many")) return "Muitas tentativas ou muitos e-mails enviados. Espere um pouco e tente de novo.";
  if (m.includes("not authorized")) return "Este e-mail não pode receber a confirmação agora (limite do e-mail padrão do Supabase).";
  if (m.includes("signups not allowed") || m.includes("signup is disabled") || m.includes("signups are disabled") || m.includes("provider is disabled"))
    return "Os cadastros estão desligados no Supabase (Authentication > Sign In / Providers).";
  if (m.includes("api key") || m.includes("secret api key") || m.includes("invalid jwt"))
    return "A chave do Supabase no config.js não é aceita. Use a chave publishable (sb_publishable_...), nunca a secret.";
  if (m.includes("failed to fetch") || m.includes("network")) return "Sem conexão com o servidor. Confira a URL no config.js.";
  return "Algo deu errado" + (original ? " (" + original + ")" : "") + ". Tente de novo.";
}
const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

// Descobre em qual tela a pessoa deve estar.
async function rotear() {
  const { data } = await sb.auth.getSession();
  const sessao = data && data.session;
  if (!sessao) { avisoConvite(); return mostrar("tela-entrar"); }
  const { data: perfil } = await sb.from("perfis").select("*").eq("id", sessao.user.id).maybeSingle();
  if (!perfil) return mostrar("tela-perfil");
  eu.id = sessao.user.id; eu.perfil = perfil;
  mostrar("tela-inicio");
  abrirConvite();
}

function ocupado(botao, sim) { botao.disabled = sim; }

$("ir-cadastro").onclick = () => { erro("erro-cadastro"); $("ok-cadastro").hidden = true; mostrar("tela-cadastro"); };
$("voltar-entrar").onclick = () => mostrar("tela-entrar");

$("form-entrar").onsubmit = async (ev) => {
  ev.preventDefault(); erro("erro-entrar");
  const email = $("entrar-email").value.trim(), senha = $("entrar-senha").value;
  if (!emailOk(email) || !senha) return erro("erro-entrar", "Preencha e-mail e senha.");
  const b = ev.submitter; ocupado(b, true);
  const { error } = await sb.auth.signInWithPassword({ email, password: senha });
  ocupado(b, false);
  if (error) return erro("erro-entrar", traduzir(error));
  $("entrar-senha").value = ""; rotear();
};

$("form-cadastro").onsubmit = async (ev) => {
  ev.preventDefault(); erro("erro-cadastro"); $("ok-cadastro").hidden = true;
  const email = $("cad-email").value.trim(), senha = $("cad-senha").value;
  if (!emailOk(email)) return erro("erro-cadastro", "Digite um e-mail válido.");
  if (senha.length < 8) return erro("erro-cadastro", "A senha precisa ter pelo menos 8 caracteres.");
  if (!$("cad-idade").checked) return erro("erro-cadastro", "A rede é só para maiores de 18 anos.");
  const b = ev.submitter; ocupado(b, true);
  const { data, error } = await sb.auth.signUp({ email, password: senha });
  ocupado(b, false);
  if (error) return erro("erro-cadastro", traduzir(error));
  $("cad-senha").value = "";
  if (data.session) return rotear();           // confirmação por e-mail desligada
  const ok = $("ok-cadastro");                 // confirmação por e-mail ligada
  ok.textContent = "Enviamos um e-mail de confirmação. Confirme e depois entre.";
  ok.hidden = false;
};

// =====================================================================
// FOTO E BANNER: a pessoa ajusta tamanho e posição ANTES de enviar
// =====================================================================
const LIMITE_ORIGEM = 15 * 1024 * 1024;           // o arquivo original pode ser grande: a imagem é reduzida aqui no navegador
const FORMATOS = {
  foto:   { titulo: "Ajustar foto",   saida: [512, 512],   dica: "Arraste para posicionar. Use o controle (ou a pinça) para mudar o tamanho." },
  banner: { titulo: "Ajustar banner", saida: [1440, 450],  dica: "Arraste para posicionar. Em telas menores, as pontas claras podem ficar de fora." }
};
const imgPerfil = { foto: null, banner: null };    // { original, blob, estado, url } da imagem já ajustada
const ED = { url: null, iw: 0, ih: 0, fw: 0, fh: 0, s: 1, smin: 1, x: 0, y: 0, fmt: null, resolver: null, pts: new Map(), distAnt: 0 };
const ED_MAX = 5;                                  // zoom máximo: 5x o tamanho que cobre a moldura

function abrirEditorImagem(arq, tipo, estado) {    // devolve { blob, estado }, null (cancelou) ou { erro: true }
  return new Promise((resolve) => {
    const img = $("ed-img"), palco = $("ed-palco");
    ED.fmt = FORMATOS[tipo]; ED.resolver = resolve; ED.url = URL.createObjectURL(arq); ED.pts.clear(); ED.distAnt = 0;
    $("ed-titulo").textContent = ED.fmt.titulo; $("ed-dica").textContent = ED.fmt.dica;
    palco.className = "ed-palco ed-" + tipo; $("ed-mascara").className = "ed-mascara ed-" + tipo;   // (não usar só "foto"/"banner": já são classes do perfil)
    img.onload = () => {
      ED.iw = img.naturalWidth; ED.ih = img.naturalHeight;
      $("editor-img").hidden = false; document.body.style.overflow = "hidden";
      const r = palco.getBoundingClientRect(); ED.fw = r.width; ED.fh = r.height;
      ED.smin = Math.max(ED.fw / ED.iw, ED.fh / ED.ih);                  // menor tamanho: a imagem sempre cobre a moldura
      if (estado) { ED.s = ED.smin * estado.z; ED.x = ED.fw / 2 - estado.cx * ED.iw * ED.s; ED.y = ED.fh / 2 - estado.cy * ED.ih * ED.s; }
      else { ED.s = ED.smin; ED.x = (ED.fw - ED.iw * ED.s) / 2; ED.y = (ED.fh - ED.ih * ED.s) / 2; }
      edAplicar(); $("ed-ok").focus();
    };
    img.onerror = () => fecharEditor(null, true);
    img.src = ED.url;
  });
}
function edAplicar() {
  ED.s = Math.min(Math.max(ED.s, ED.smin), ED.smin * ED_MAX);
  ED.x = Math.min(0, Math.max(ED.fw - ED.iw * ED.s, ED.x));              // nunca deixa aparecer "vazio" nas bordas
  ED.y = Math.min(0, Math.max(ED.fh - ED.ih * ED.s, ED.y));
  $("ed-img").style.transform = `translate(${ED.x}px, ${ED.y}px) scale(${ED.s})`;
  $("ed-zoom").value = Math.round(((ED.s / ED.smin) - 1) / (ED_MAX - 1) * 100);
}
function edZoomEm(novoS, mx, my) {                 // muda o tamanho mantendo parado o ponto (mx, my) da moldura
  novoS = Math.min(Math.max(novoS, ED.smin), ED.smin * ED_MAX);
  const px = (mx - ED.x) / ED.s, py = (my - ED.y) / ED.s;
  ED.s = novoS; ED.x = mx - px * novoS; ED.y = my - py * novoS; edAplicar();
}
function fecharEditor(resultado, falhou) {
  $("editor-img").hidden = true; document.body.style.overflow = "";
  if (ED.url) URL.revokeObjectURL(ED.url); ED.url = null; $("ed-img").removeAttribute("src");
  const r = ED.resolver; ED.resolver = null; if (r) r(falhou ? { erro: true } : resultado);
}
function edConfirmar() {
  const [W, H] = ED.fmt.saida, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H); ctx.imageSmoothingQuality = "high";
  ctx.drawImage($("ed-img"), -ED.x / ED.s, -ED.y / ED.s, ED.fw / ED.s, ED.fh / ED.s, 0, 0, W, H);
  const estado = { z: ED.s / ED.smin, cx: (ED.fw / 2 - ED.x) / (ED.iw * ED.s), cy: (ED.fh / 2 - ED.y) / (ED.ih * ED.s) };   // para reabrir no mesmo ajuste
  cv.toBlob((blob) => fecharEditor(blob ? { blob, estado } : null, !blob), "image/jpeg", 0.9);
}
(function ligarEditor() {
  const palco = $("ed-palco");
  palco.addEventListener("pointerdown", (e) => { palco.setPointerCapture(e.pointerId); ED.pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); ED.distAnt = 0; palco.classList.add("arrastando"); });
  palco.addEventListener("pointermove", (e) => {
    if (!ED.pts.has(e.pointerId)) return;
    const ant = ED.pts.get(e.pointerId), atual = { x: e.clientX, y: e.clientY };
    if (ED.pts.size === 1) { ED.x += atual.x - ant.x; ED.y += atual.y - ant.y; ED.pts.set(e.pointerId, atual); edAplicar(); return; }   // 1 dedo: move
    ED.pts.set(e.pointerId, atual);                                                                                                    // 2 dedos: pinça
    const [p, q] = [...ED.pts.values()], dist = Math.hypot(p.x - q.x, p.y - q.y), r = palco.getBoundingClientRect();
    if (ED.distAnt) edZoomEm(ED.s * dist / ED.distAnt, (p.x + q.x) / 2 - r.left, (p.y + q.y) / 2 - r.top);
    ED.distAnt = dist;
  });
  ["pointerup", "pointercancel"].forEach((ev) => palco.addEventListener(ev, (e) => { ED.pts.delete(e.pointerId); ED.distAnt = 0; if (!ED.pts.size) palco.classList.remove("arrastando"); }));
  palco.addEventListener("wheel", (e) => { e.preventDefault(); const r = palco.getBoundingClientRect(); edZoomEm(ED.s * Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  palco.addEventListener("keydown", (e) => {
    const passo = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key];
    if (passo) { e.preventDefault(); ED.x += passo[0]; ED.y += passo[1]; edAplicar(); }
    else if (e.key === "+" || e.key === "=") { e.preventDefault(); edZoomEm(ED.s * 1.1, ED.fw / 2, ED.fh / 2); }
    else if (e.key === "-") { e.preventDefault(); edZoomEm(ED.s / 1.1, ED.fw / 2, ED.fh / 2); }
  });
  $("ed-zoom").addEventListener("input", (e) => edZoomEm(ED.smin * (1 + (+e.target.value) / 100 * (ED_MAX - 1)), ED.fw / 2, ED.fh / 2));
  $("ed-ok").onclick = edConfirmar;
  $("ed-cancelar").onclick = () => fecharEditor(null);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("editor-img").hidden) fecharEditor(null); });
})();

async function ajustarImagemPerfil(arq, chave, idAlvo, estadoInicial) {
  const res = await abrirEditorImagem(arq, chave, estadoInicial);
  if (!res) return;                                                       // cancelou: fica como estava
  if (res.erro) return erro("erro-perfil", "Imagem: não foi possível abrir esse arquivo. Tente outra foto.");
  const anterior = imgPerfil[chave]; if (anterior && anterior.url) URL.revokeObjectURL(anterior.url);
  const url = URL.createObjectURL(res.blob);
  imgPerfil[chave] = { original: arq, blob: res.blob, estado: res.estado, url };
  const alvo = $(idAlvo); alvo.style.backgroundImage = `url("${url}")`; alvo.classList.add("editavel");
  if (chave === "foto") alvo.textContent = "";
  $("dica-img").hidden = false;
}
function limparImgPerfil() {
  ["foto", "banner"].forEach((k) => { const i = imgPerfil[k]; if (i && i.url) URL.revokeObjectURL(i.url); imgPerfil[k] = null; });
  $("previa-foto").classList.remove("editavel"); $("previa-banner").classList.remove("editavel"); $("dica-img").hidden = true;
}
[["arq-foto", "previa-foto", "foto"], ["arq-banner", "previa-banner", "banner"]].forEach(([idArq, idAlvo, chave]) => {
  $(idArq).onchange = () => {
    const arq = $(idArq).files[0]; erro("erro-perfil"); if (!arq) return;
    $(idArq).value = "";                                                  // deixa escolher o mesmo arquivo de novo
    if (!/^image\//.test(arq.type)) return erro("erro-perfil", "Imagem: escolha um arquivo JPG, PNG ou WebP.");
    if (arq.size > LIMITE_ORIGEM) return erro("erro-perfil", `Imagem grande demais (máximo ${LIMITE_ORIGEM / 1048576} MB).`);
    ajustarImagemPerfil(arq, chave, idAlvo);
  };
  $(idAlvo).onclick = () => { const i = imgPerfil[chave]; if (i) ajustarImagemPerfil(i.original, chave, idAlvo, i.estado); };   // tocar na imagem reabre o ajuste
});

async function enviarImagem(balde, uid, arquivo, nome) {
  if (!arquivo) return null;
  const ext = ({ "image/png": "png", "image/webp": "webp" })[arquivo.type] || "jpg";
  const caminho = `${uid}/${nome}.${ext}`;          // cada pessoa só grava na própria pasta
  const { error } = await sb.storage.from(balde).upload(caminho, arquivo, { upsert: true, contentType: arquivo.type });
  if (error) throw error;
  const url = sb.storage.from(balde).getPublicUrl(caminho).data.publicUrl;
  return DEMO ? url : url + "?v=" + Date.now();   // evita mostrar a foto antiga guardada no cache
}

$("form-perfil").onsubmit = async (ev) => {
  ev.preventDefault(); erro("erro-perfil");
  const nome = $("perfil-nome").value.trim(), bio = $("perfil-bio").value.trim();
  if (!/^[A-Za-z0-9_.]{3,20}$/.test(nome)) return erro("erro-perfil", "Nome de usuário: 3 a 20 caracteres, só letras, números, _ e ponto.");
  const b = ev.submitter; ocupado(b, true);
  try {
    const { data } = await sb.auth.getSession();
    const uid = data.session.user.id;
    const foto_url = await enviarImagem("fotos-perfil", uid, (imgPerfil.foto && imgPerfil.foto.blob), "foto");
    const banner_url = await enviarImagem("banners", uid, (imgPerfil.banner && imgPerfil.banner.blob), "banner");
    const { error } = await sb.from("perfis").insert({ id: uid, nome_usuario: nome, bio: bio || null, foto_url, banner_url });
    if (error) {
      if (error.code === "23505") throw new Error("Esse nome de usuário já está em uso.");
      throw new Error(traduzir(error));
    }
    rotear();
  } catch (e) {
    erro("erro-perfil", e.message && /usuário|Imagem/.test(e.message) ? e.message : "Não foi possível salvar o perfil. Tente de novo.");
  }
  ocupado(b, false);
};

// =====================================================================
// MENU DO TOPO
// =====================================================================
function fecharMenu() { $("menu").hidden = true; $("topo-titulo").setAttribute("aria-expanded", "false"); }
$("topo-titulo").onclick = () => {
  const abrir = $("menu").hidden; $("menu").hidden = !abrir;
  $("topo-titulo").setAttribute("aria-expanded", String(abrir));
};
function ir(destino) {
  if (destino === "adicionar") { iniciarAdicionar("avaliacao"); mostrar("tela-adicionar"); }
  else if (destino === "buscar") abrirBuscar();
  else if (destino === "perfil") abrirPerfil(eu.id);
  else mostrar("tela-inicio");
}
document.querySelectorAll("#menu [data-ir]").forEach((b) => (b.onclick = () => ir(b.dataset.ir)));
$("menu-sair").onclick = async () => { fecharMenu(); await sb.auth.signOut(); };
document.addEventListener("click", (e) => { if (!$("topo").contains(e.target)) fecharMenu(); });

// =====================================================================
// CHAMADAS AO BACKEND (busca no Deezer e cadastro da música)
// =====================================================================
const MUSICAS_DEMO = [
  { deezer_id: "1", titulo: "Aerodynamic", artista: "Daft Punk", album: "Discovery", capa_url: null, explicita: false, previa_url: "https://exemplo.test/previa.mp3" },
  { deezer_id: "2", titulo: "Something About Us", artista: "Daft Punk", album: "Discovery", capa_url: null, explicita: false, previa_url: null },
  { deezer_id: "3", titulo: "Eu Ouço Vozes", artista: "Artista Exemplo", album: "Álbum Exemplo", capa_url: null, explicita: true, previa_url: "https://exemplo.test/previa2.mp3" }
];
const ALBUNS_DEMO = [
  { deezer_id: "a1", titulo: "Discovery", artista: "Daft Punk", capa_url: null, faixas: [{ titulo: "One More Time" }, { titulo: "Aerodynamic" }, { titulo: "Something About Us" }, { titulo: "Harder, Better, Faster, Stronger" }] },
  { deezer_id: "a2", titulo: "Álbum Exemplo", artista: "Artista Exemplo", capa_url: null, faixas: [{ titulo: "Eu Ouço Vozes", explicita: true }, { titulo: "Faixa Dois" }, { titulo: "Faixa Três" }] }
];
async function chamarApi(caminho, opc = {}) {
  if (DEMO) {                                   // sem servidor: respostas de mentira
    if (caminho.startsWith("/api/albuns/buscar")) return { resultados: ALBUNS_DEMO.map((x) => ({ deezer_id: x.deezer_id, titulo: x.titulo, artista: x.artista, capa_url: x.capa_url, total_faixas: x.faixas.length, explicita: false })) };
    if (caminho === "/api/albuns") {
      const x = ALBUNS_DEMO.find((y) => y.deezer_id === opc.body.deezer_id);
      return { album: { id: "demo-album-" + x.deezer_id, titulo: x.titulo, artista: x.artista, capa_url: x.capa_url, total_faixas: x.faixas.length },
        faixas: x.faixas.map((f, i) => ({ musica_id: `demo-musica-${x.deezer_id}-${i + 1}`, posicao: i + 1, titulo: f.titulo, artista: x.artista, explicita: !!f.explicita, previa_url: "demo" })) };
    }
    if (caminho.startsWith("/api/buscar")) return { resultados: MUSICAS_DEMO };
    if (caminho === "/api/musicas") return { musica: { id: "demo-musica-" + opc.body.deezer_id } };
    if (/\/previa$/.test(caminho)) return { previa_url: "demo" };
  }
  const { data } = await sb.auth.getSession();
  const token = data.session && data.session.access_token;
  const resp = await fetch(API_URL + caminho, {
    method: opc.method || "GET",
    headers: { Authorization: "Bearer " + token, ...(opc.body ? { "Content-Type": "application/json" } : {}) },
    body: opc.body ? JSON.stringify(opc.body) : undefined
  });
  let json = null; try { json = await resp.json(); } catch (_) {}
  if (!resp.ok) throw new Error((json && json.erro) || `Servidor indisponível (erro ${resp.status}).`);
  return json;
}
const CODIGO_DEMO = "demo";                     // no modo demonstração o código é: demo (digite //demo na busca)
const textos = DEMO ? {
  async contar(ids) {
    return Object.fromEntries(ids.map((id) => {
      const m = MUSICAS_DEMO.find((x) => x.deezer_id === String(id));
      const soltas = AVALIACOES_DEMO.filter((a) => (a.tipo || "avaliacao") === "avaliacao" && m && a.musica && a.musica.titulo === m.titulo).length;
      const emAlbum = AVALIACOES_DEMO.filter((a) => a.tipo === "album").reduce((n, a) => n + (m ? a.faixas.filter((f) => f.titulo === m.titulo).length : 0), 0);
      return [String(id), soltas + emAlbum];            // faixa avaliada dentro de um álbum também conta
    }));
  },
  async contarAlbuns(ids) {
    return Object.fromEntries(ids.map((id) => [String(id), AVALIACOES_DEMO.filter((a) => a.tipo === "album" && a.album && a.album.id === "demo-album-" + id).length]));
  },
  async validar(codigo) { return codigo === CODIGO_DEMO ? { ok: true } : { ok: false, erro: "codigo" }; },
  async postar(codigo, texto) {
    if (codigo !== CODIGO_DEMO) return { ok: false, erro: "codigo" };
    AVALIACOES_DEMO.unshift({ id: "demo-t" + (AVALIACOES_DEMO.length + 1), tipo: "texto", usuario_id: eu.id, autor: eu.perfil, musica: {}, nota: null,
      critica: texto, cores: [null, null, null], criado_em: new Date().toISOString(), pontuacao: 0, minha: null });
    return { ok: true };
  }
} : {
  async contar(ids) {                            // quantas avaliações cada música já tem no site
    const { data, error } = await sb.rpc("contar_avaliacoes", { p_deezer_ids: ids.map(String) });
    if (error) throw error;
    return Object.fromEntries((data || []).map((x) => [String(x.deezer_id), Number(x.total)]));
  },
  async contarAlbuns(ids) {
    const { data, error } = await sb.rpc("contar_albuns", { p_deezer_ids: ids.map(String) });
    if (error) throw error;
    return Object.fromEntries((data || []).map((x) => [String(x.deezer_id), Number(x.total)]));
  },
  async validar(codigo) { const { data, error } = await sb.rpc("validar_codigo_texto", { p_codigo: codigo }); if (error) throw error; return data; },
  async postar(codigo, texto) { const { data, error } = await sb.rpc("postar_texto", { p_codigo: codigo, p_texto: texto }); if (error) throw error; return data; }
};
const dadosAlbum = DEMO ? {
  async publicar({ cores, critica, faixas }, { album, faixas: detalhe }) {
    const media = Math.round((faixas.reduce((s, f) => s + f.nota, 0) / faixas.length) * 100) / 100, nota = Math.min(5, Math.round(media * 2) / 2);
    AVALIACOES_DEMO.unshift({ id: "demo-al" + (AVALIACOES_DEMO.length + 1), tipo: "album", usuario_id: eu.id, autor: eu.perfil, album,
      musica: { titulo: album.titulo, artista: album.artista, album: null, capa_url: album.capa_url, explicita: false }, nota, media, critica, cores,
      faixas: detalhe.map((f) => ({ musica_id: f.musica_id, posicao: f.posicao, titulo: f.titulo, artista: f.artista, explicita: f.explicita, nota: f.nota, cores: f.cores.map((c) => c.slice(0, 7)) })),
      criado_em: new Date().toISOString(), pontuacao: 0, minha: null });
  }
} : {
  async publicar({ albumId, cores, critica, faixas }) {   // o servidor confere tudo e calcula a média
    const { data, error } = await sb.rpc("publicar_album", { p_album_id: albumId, p_cores: cores, p_critica: critica, p_faixas: faixas });
    if (error) throw error; return data;
  }
};
const semConexao = (e) => /failed to fetch|networkerror|load failed/i.test(e.message || "");

// =====================================================================
// ADICIONAR AVALIAÇÃO
// =====================================================================
const add = { tipo: "musica", album: null, faixas: [], musica: null, nota: 0, notaTocada: false, cores: [null, null, null], texto: false, codigo: null };
const seletores = [];
const COR_NEUTRA = "#cccccc";

// --- prévia de 30 s (um áudio por vez) ---
let audioAtual = null, botaoAtual = null;
function pararPrevia() {
  if (audioAtual) audioAtual.pause();
  if (botaoAtual) botaoAtual.textContent = "▶";
  audioAtual = null; botaoAtual = null;
}
function tocarPrevia(url, botao, aoFalhar) {
  const mesmo = botaoAtual === botao; pararPrevia(); if (mesmo) return;
  audioAtual = DEMO && url === "demo" ? audioDemo() : new Audio(url); botaoAtual = botao; botao.textContent = "❚❚";
  audioAtual.onended = pararPrevia;
  const falhou = () => { if (botaoAtual === botao) { pararPrevia(); if (aoFalhar) aoFalhar(); else erro("erro-adicionar", "Não foi possível tocar a prévia."); } };
  audioAtual.onerror = falhou;
  const p = audioAtual.play(); if (p && p.catch) p.catch(falhou);
}

const textoContagem = (n, masc) => { const v = masc ? "Avaliado" : "Avaliada"; return n === 0 ? `Ainda não ${v.toLowerCase()} no site` : n === 1 ? `${v} 1 vez no site` : `${v} ${n} vezes no site`; };
async function carregarContagens(linhas) {       // preenche "Avaliada N vezes" sem travar a lista
  try {
    const contar = linhas.length && linhas[0][0]._album ? textos.contarAlbuns : textos.contar;
    const mapa = await contar.call(textos, linhas.map(([m]) => m.deezer_id));
    linhas.forEach(([m, li]) => { m.total_av = mapa[String(m.deezer_id)] || 0; const c = li.querySelector(".contagem"); if (c) c.textContent = textoContagem(m.total_av, m._album); });
  } catch (e) { console.error("Contagem de avaliações:", e); }
}

// --- uma linha de música (usada na lista e na música escolhida) ---
function linhaMusica(m, { escolhida = false } = {}) {
  const li = document.createElement("div"); li.className = "res" + (escolhida ? " sel" : "");
  const capa = document.createElement("div"); capa.className = "capa-mini";
  if (m.capa_url && /^https:\/\//.test(m.capa_url)) capa.style.backgroundImage = `url("${m.capa_url}")`; else capa.textContent = "♪";
  const info = document.createElement("div"); info.className = "info";
  const t = document.createElement("b"); t.textContent = m.titulo;
  if (m.explicita) { const e = document.createElement("span"); e.className = "selo-e"; e.textContent = "E"; t.append(e); }
  const s = document.createElement("small"); s.textContent = [m.artista, m.album].filter(Boolean).join(" · ");
  const cont = document.createElement("small"); cont.className = "contagem";
  if (m.total_av != null) cont.textContent = textoContagem(m.total_av, m._album);
  info.append(t, s, cont); li.append(capa, info);
  if (m.previa_url && /^https:\/\//.test(m.previa_url)) {
    const b = document.createElement("button"); b.type = "button"; b.className = "play"; b.textContent = "▶";
    b.setAttribute("aria-label", "Tocar prévia de 30 segundos");
    b.onclick = (ev) => { ev.stopPropagation(); tocarPrevia(m.previa_url, b); };
    li.append(b);
  }
  return li;
}

// --- busca ---
async function buscarMusicas() {
  const q = $("busca-q").value.trim(); erro("erro-adicionar");
  if (eCodigo(q)) return tentarCodigo(q);
  if (q.length < 2) return mostrarAviso("Digite pelo menos 2 letras.");
  if (add.tipo === "album") return buscarAlbuns(q);
  const lista = $("resultados"); lista.textContent = "Buscando...";
  const demora = setTimeout(() => mostrarAviso("O servidor pode estar acordando: na primeira busca isso leva até 1 minuto."), 6000);
  $("busca-ir").disabled = true;
  try {
    const { resultados } = await chamarApi("/api/buscar?q=" + encodeURIComponent(q));
    lista.textContent = ""; mostrarAviso("");
    if (!resultados.length) return mostrarAviso("Nenhuma música encontrada.");
    const linhas = [];
    resultados.forEach((m) => { const li = linhaMusica(m); li.onclick = () => escolherMusica(m); lista.append(li); linhas.push([m, li]); });
    carregarContagens(linhas);
  } catch (e) {
    lista.textContent = "";
    mostrarAviso(semConexao(e) ? "Não consegui falar com o servidor. Tente de novo em instantes." : e.message);
  } finally { clearTimeout(demora); $("busca-ir").disabled = false; }
}
function mostrarAviso(t) { const a = $("busca-aviso"); a.textContent = t; a.hidden = !t; }
$("busca-ir").onclick = buscarMusicas;
$("busca-q").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); buscarMusicas(); } });

function escolherMusica(m) {
  pararPrevia(); add.musica = m; mostrarAviso("");
  const lista = $("resultados"); lista.textContent = "";
  lista.append(linhaMusica(m, { escolhida: true }));
  const trocar = document.createElement("button"); trocar.type = "button"; trocar.className = "trocar"; trocar.textContent = "Trocar música";
  trocar.onclick = () => { add.musica = null; lista.textContent = ""; $("busca-q").focus(); validarAdicionar(); };
  lista.append(trocar); validarAdicionar();
}

// --- as 3 cores (Pickr; se não carregar, usa o seletor do navegador) ---
function criarSeletorCor(idElemento, i) {
  const definir = (hex) => { add.cores[i] = hex; validarAdicionar(); };
  if (window.Pickr) {
    const p = Pickr.create({
      el: "#" + idElemento, theme: "classic", default: COR_NEUTRA, swatches: [],
      components: { preview: true, opacity: false, hue: true, interaction: { hex: true, input: true, save: true } }
    });
    p.on("change", (c) => definir(c.toHEXA().toString()));
    p.on("save", (c) => { definir(c.toHEXA().toString()); p.hide(); });
    p.on("hide", () => { if (add.cores[i] && typeof p.applyColor === "function") p.applyColor(true); });
    seletores[i] = { zerar() { try { p.setColor(COR_NEUTRA, true); p.applyColor(true); } catch (_) {} } };
  } else {
    const inp = document.createElement("input"); inp.type = "color"; inp.value = COR_NEUTRA;
    inp.setAttribute("aria-label", "Cor " + (i + 1));
    inp.oninput = () => definir(inp.value);
    $(idElemento).append(inp);
    seletores[i] = { zerar() { inp.value = COR_NEUTRA; } };
  }
}
["cor-a", "cor-b", "cor-c"].forEach(criarSeletorCor);

// --- nota com meias estrelas ---
const ESTRELA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.9 7.4.6-5.6 4.8 1.7 7.2L12 17.8 5.6 21.5l1.7-7.2L1.7 9.5l7.4-.6z"/></svg>';
function desenharEstrelas() {
  const el = $("estrelas"); el.textContent = "";
  for (let i = 0; i < 5; i++) {
    const f = Math.max(0, Math.min(1, add.nota - i)), s = document.createElement("span");
    s.className = "star"; s.innerHTML = ESTRELA + `<span class="fill" style="width:${f * 100}%">${ESTRELA}</span>`; el.append(s);
  }
  el.setAttribute("aria-valuenow", add.nota);
  $("nota-valor").innerHTML = add.notaTocada ? `${String(add.nota).replace(".", ",")} <small>/ 5</small>` : "<small>Toque ou arraste nas estrelas</small>";
}
function definirNota(v) { add.nota = Math.max(0, Math.min(5, Math.round(v * 2) / 2)); add.notaTocada = true; desenharEstrelas(); validarAdicionar(); }
let arrastando = false;
const notaDoX = (x) => { const r = $("estrelas").getBoundingClientRect(); definirNota(Math.ceil(((x - r.left) / r.width) * 10) / 2); };
$("estrelas").addEventListener("pointerdown", (e) => { arrastando = true; $("estrelas").setPointerCapture(e.pointerId); notaDoX(e.clientX); });
$("estrelas").addEventListener("pointermove", (e) => { if (arrastando) notaDoX(e.clientX); });
["pointerup", "pointercancel"].forEach((ev) => $("estrelas").addEventListener(ev, () => (arrastando = false)));
$("estrelas").addEventListener("keydown", (e) => {
  const k = { ArrowRight: 0.5, ArrowUp: 0.5, ArrowLeft: -0.5, ArrowDown: -0.5 }[e.key];
  if (k) { e.preventDefault(); definirNota(add.nota + k); }
});

// =====================================================================
// ÁLBUM COMPLETO: nota e 3 cores em CADA faixa; a nota do álbum é a média
// =====================================================================
const formatarMedia = (v) => Number(v).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 2 });
const notaTxt = (n) => String(n).replace(".", ",");
const coresRepetidas = (c) => c.every(Boolean) && (mesmaCor(c[0], c[1]) || mesmaCor(c[0], c[2]) || mesmaCor(c[1], c[2]));
const faixaCompleta = (f) => f.tocada && f.cores.every(Boolean) && !coresRepetidas(f.cores);

function sincronizarTipoAdd() {                   // deixa a tela de acordo com add.tipo (Música ou Álbum)
  const alb = add.tipo === "album";
  $("abas-tipo").hidden = add.modo === "preferida";
  $("tipo-musica").setAttribute("aria-selected", String(!alb)); $("tipo-album").setAttribute("aria-selected", String(alb));
  $("busca-q").placeholder = alb ? "Busque o álbum" : "Busque a música";
  $("sub-cores").textContent = alb ? "Escolha 3 cores diferentes para o álbum:" : "Escolha 3 cores diferentes:";
  $("critica").placeholder = alb ? "Opiniões sobre o álbum? (opcional)" : "Opiniões sobre a música? (opcional)";
  $("album-faixas").textContent = ""; $("album-faixas").hidden = true;
}
function definirTipoAdd(t) {
  if (add.tipo === t) return;
  pararPrevia(); add.tipo = t; add.musica = null; add.album = null; add.faixas = [];
  $("busca-q").value = ""; $("resultados").textContent = ""; mostrarAviso(""); erro("erro-adicionar");
  sincronizarTipoAdd(); validarAdicionar();
}
$("tipo-musica").onclick = () => definirTipoAdd("musica");
$("tipo-album").onclick = () => definirTipoAdd("album");

async function buscarAlbuns(q) {
  const lista = $("resultados"); lista.textContent = "Buscando...";
  const demora = setTimeout(() => mostrarAviso("O servidor pode estar acordando: na primeira busca isso leva até 1 minuto."), 6000);
  $("busca-ir").disabled = true;
  try {
    const { resultados } = await chamarApi("/api/albuns/buscar?q=" + encodeURIComponent(q));
    lista.textContent = ""; mostrarAviso("");
    if (!resultados.length) return mostrarAviso("Nenhum álbum encontrado.");
    const linhas = [];
    resultados.forEach((al) => {
      const m = { deezer_id: al.deezer_id, titulo: al.titulo, artista: al.artista, album: al.total_faixas + " faixas", capa_url: al.capa_url, explicita: al.explicita, previa_url: null, _album: true };
      const li = linhaMusica(m); li.onclick = () => escolherAlbum(al); lista.append(li); linhas.push([m, li]);
    });
    carregarContagens(linhas);
  } catch (e) {
    lista.textContent = "";
    mostrarAviso(semConexao(e) ? "Não consegui falar com o servidor. Tente de novo em instantes." : e.message);
  } finally { clearTimeout(demora); $("busca-ir").disabled = false; }
}

async function escolherAlbum(al) {
  pararPrevia(); mostrarAviso("Carregando as faixas...");
  try {
    const r = await chamarApi("/api/albuns", { method: "POST", body: { deezer_id: al.deezer_id } });
    mostrarAviso("");
    add.album = r.album;
    add.faixas = r.faixas.map((f) => ({ ...f, nota: 0, tocada: false, cores: [null, null, null], aberta: false }));
    const lista = $("resultados"); lista.textContent = "";
    lista.append(linhaMusica({ titulo: r.album.titulo, artista: r.album.artista, album: r.album.total_faixas + " faixas", capa_url: r.album.capa_url, explicita: false, previa_url: null }, { escolhida: true }));
    const trocar = document.createElement("button"); trocar.type = "button"; trocar.className = "trocar"; trocar.textContent = "Trocar álbum";
    trocar.onclick = () => { pararPrevia(); add.album = null; add.faixas = []; lista.textContent = ""; $("album-faixas").textContent = ""; $("album-faixas").hidden = true; $("busca-q").focus(); validarAdicionar(); };
    lista.append(trocar);
    desenharFaixasAdd(); validarAdicionar();
  } catch (e) {
    mostrarAviso(semConexao(e) ? "Não consegui falar com o servidor. Tente de novo em instantes." : e.message);
  }
}

function criarEstrelasEditaveis(valorInicial, aoMudar, rotulo) {     // mesmas meias estrelas da nota de música
  const el = elemento("div", "estrelas"); el.tabIndex = 0; el.setAttribute("role", "slider");
  el.setAttribute("aria-label", rotulo); el.setAttribute("aria-valuemin", "0"); el.setAttribute("aria-valuemax", "5"); el.setAttribute("aria-valuestep", "0.5");
  let v = valorInicial, arrastando = false;
  const desenhar = () => {
    el.textContent = "";
    for (let i = 0; i < 5; i++) {
      const f = Math.max(0, Math.min(1, v - i)), s = document.createElement("span");
      s.className = "star"; s.innerHTML = ESTRELA + `<span class="fill" style="width:${f * 100}%">${ESTRELA}</span>`; el.append(s);
    }
    el.setAttribute("aria-valuenow", v);
  };
  const definir = (x) => { v = Math.max(0, Math.min(5, Math.round(x * 2) / 2)); desenhar(); aoMudar(v); };
  const doX = (px) => { const r = el.getBoundingClientRect(); definir(Math.ceil(((px - r.left) / r.width) * 10) / 2); };
  el.addEventListener("pointerdown", (e) => { arrastando = true; el.setPointerCapture(e.pointerId); doX(e.clientX); });
  el.addEventListener("pointermove", (e) => { if (arrastando) doX(e.clientX); });
  ["pointerup", "pointercancel"].forEach((ev) => el.addEventListener(ev, () => (arrastando = false)));
  el.addEventListener("keydown", (e) => { const k = { ArrowRight: 0.5, ArrowUp: 0.5, ArrowLeft: -0.5, ArrowDown: -0.5 }[e.key]; if (k) { e.preventDefault(); definir(v + k); } });
  desenhar(); return el;
}

function desenharFaixasAdd() {
  const box = $("album-faixas"); box.textContent = ""; box.hidden = !add.album;
  if (!add.album) return;
  const topo = elemento("div", "faixas-topo"); topo.append(elemento("span", "", "Avalie cada faixa"), elemento("small", "")); topo.lastChild.id = "faixas-prog";
  box.append(topo);
  add.faixas.forEach((f) => box.append(linhaFaixaAdd(f)));
}
function atualizarProgresso() {
  const p = $("faixas-prog"); if (!p) return;
  p.textContent = `${add.faixas.filter(faixaCompleta).length} de ${add.faixas.length} prontas`;
}
function linhaFaixaAdd(f) {
  const d = elemento("div", "faixa-ed"), cab = elemento("button", "faixa-cab"), sit = elemento("span", "sit"), corpo = elemento("div", "faixa-corpo");
  cab.type = "button"; cab.setAttribute("aria-expanded", String(f.aberta)); corpo.hidden = !f.aberta;
  const tit = elemento("span", "tit", f.titulo); if (f.explicita) tit.append(elemento("span", "selo-e", "E"));
  cab.append(elemento("span", "n", String(f.posicao)), tit, sit);

  const valor = elemento("div", "faixa-valor"), aviso = elemento("div", "faixa-aviso");
  const est = criarEstrelasEditaveis(f.nota, (v) => { f.nota = v; f.tocada = true; pintar(); }, "Nota da faixa " + f.posicao);
  const cores = elemento("div", "faixa-cores");
  const inputs = [0, 1, 2].map((i) => {
    const inp = document.createElement("input"); inp.type = "color"; inp.value = f.cores[i] || COR_NEUTRA; inp.setAttribute("aria-label", `Cor ${i + 1} da faixa ${f.posicao}`);
    if (f.cores[i]) inp.classList.add("def");
    inp.oninput = () => { f.cores[i] = inp.value; inp.classList.add("def"); pintar(); };
    return inp;
  });
  cores.append(...inputs);
  const acoes = elemento("div", "faixa-acoes");
  if (f.previa_url && (DEMO || /^https:\/\//.test(f.previa_url))) {
    const pb = elemento("button", "play", "▶"); pb.type = "button"; pb.setAttribute("aria-label", "Tocar prévia de 30 segundos");
    pb.onclick = () => tocarPrevia(f.previa_url, pb, () => { aviso.textContent = "Não foi possível tocar a prévia."; });
    acoes.append(pb);
  }
  const usar = elemento("button", "link", "Usar as cores do álbum"); usar.type = "button";
  usar.onclick = () => {
    if (add.cores.some((c) => !c) || coresRepetidas(add.cores)) { aviso.textContent = "Escolha antes as 3 cores do álbum (diferentes entre si)."; return; }
    f.cores = add.cores.map((c) => c.slice(0, 7)); inputs.forEach((inp, i) => { inp.value = f.cores[i]; inp.classList.add("def"); }); pintar();
  };
  acoes.append(usar);
  corpo.append(est, valor, cores, acoes, aviso);

  function pintar() {
    d.classList.toggle("ok", faixaCompleta(f));
    sit.textContent = "";
    sit.append(elemento("span", "", f.tocada ? "★ " + notaTxt(f.nota) : "Pendente"));
    if (f.cores.some(Boolean)) { const p = elemento("span", "pontos"); f.cores.forEach((c) => { const i = document.createElement("i"); i.style.background = c || "transparent"; p.append(i); }); sit.append(p); }
    valor.textContent = f.tocada ? notaTxt(f.nota) + " / 5" : "Toque ou arraste nas estrelas";
    aviso.textContent = coresRepetidas(f.cores) ? "As 3 cores da faixa precisam ser diferentes." : "";
    validarAdicionar();
  }
  cab.onclick = () => { f.aberta = !f.aberta; corpo.hidden = !f.aberta; cab.setAttribute("aria-expanded", String(f.aberta)); };
  d.append(cab, corpo);
  // desenho inicial sem chamar validarAdicionar de novo
  d.classList.toggle("ok", faixaCompleta(f)); sit.append(elemento("span", "", f.tocada ? "★ " + notaTxt(f.nota) : "Pendente"));
  valor.textContent = f.tocada ? notaTxt(f.nota) + " / 5" : "Toque ou arraste nas estrelas";
  return d;
}

function atualizarMediaAdd() {
  const el = $("media-album"), feitas = add.faixas.filter((f) => f.tocada);
  el.textContent = "";
  if (!feitas.length) { el.append(elemento("div", "media-txt", "A nota do álbum é a média das notas das faixas.")); return; }
  const media = feitas.reduce((s, f) => s + f.nota, 0) / feitas.length, parcial = feitas.length < add.faixas.length;
  const t = elemento("div", "media-txt"); t.append("Média das faixas: ", elemento("b", "", formatarMedia(media)), " / 5" + (parcial ? ` (parcial: ${feitas.length} de ${add.faixas.length})` : ""));
  el.append(estrelasLeitura(Math.min(5, Math.round(media * 2) / 2)), t);
}

async function publicarAlbum() {
  const botao = $("enviar-av"); botao.disabled = true; pararPrevia();
  try {
    await dadosAlbum.publicar({
      albumId: add.album.id, cores: add.cores.map((c) => c.slice(0, 7)), critica: $("critica").value.trim() || null,
      faixas: add.faixas.map((f) => ({ musica_id: f.musica_id, nota: f.nota, cores: f.cores.map((c) => c.slice(0, 7)) }))
    }, { album: add.album, faixas: add.faixas });
    const aviso = $("aviso-inicio"); aviso.hidden = false; aviso.textContent = "Avaliação do álbum publicada!";
    aba = "global"; mostrar("tela-inicio");
  } catch (e) {
    erro("erro-adicionar", semConexao(e) ? "Não consegui falar com o servidor. Tente de novo em instantes."
      : e.code === "P0001" ? e.message
      : e.code === "23514" ? "Confira a nota e as cores: algo está fora do permitido."
      : (e.message && !e.code) ? e.message : traduzir(e));
    validarAdicionar();
  }
}

// --- validação, reinício e envio ---
const mesmaCor = (a, b) => a.slice(0, 7).toLowerCase() === b.slice(0, 7).toLowerCase();
const precisaNota = () => add.modo === "avaliacao" || $("postar-tambem").checked;
function validarAdicionar() {
  if (add.texto) {                                 // modo texto: só precisa de texto
    const vazio = !$("texto-livre").value.trim();
    $("dica-envio").textContent = vazio ? "Escreva alguma coisa." : ""; $("enviar-av").disabled = vazio; return;
  }
  const c = add.cores, faltam = c.filter((x) => !x).length;
  const repetida = !faltam && (mesmaCor(c[0], c[1]) || mesmaCor(c[0], c[2]) || mesmaCor(c[1], c[2]));
  $("dica-cores").textContent = repetida ? "As 3 cores precisam ser diferentes." : faltam === 3 ? "Toque em cada quadrado para escolher uma cor." : faltam ? `Faltam ${faltam} cor(es).` : "";
  let falta = "";
  if (add.tipo === "album") {
    const pend = add.faixas.filter((f) => !faixaCompleta(f)).length;
    if (!add.album) falta = "Escolha um álbum.";
    else if (pend) falta = `Faltam ${pend} de ${add.faixas.length} faixas.`;
    else if (faltam || repetida) falta = "Escolha 3 cores diferentes para o álbum.";
    atualizarMediaAdd(); atualizarProgresso();
  } else if (!add.musica) falta = "Escolha uma música.";
  else if (faltam || repetida) falta = "Escolha 3 cores diferentes.";
  else if (precisaNota() && !add.notaTocada) falta = "Dê uma nota.";
  $("painel-nota").hidden = !precisaNota();
  $("estrelas").hidden = $("nota-valor").hidden = add.tipo === "album"; $("media-album").hidden = add.tipo !== "album";
  $("dica-envio").textContent = falta; $("enviar-av").disabled = !!falta;
}
function iniciarAdicionar(modo = "avaliacao") {
  Object.assign(add, { modo, tipo: "musica", album: null, faixas: [], musica: null, nota: 0, notaTocada: false, cores: [null, null, null], texto: false, codigo: null });
  $("bloco-avaliacao").hidden = false; $("bloco-texto").hidden = true; $("texto-livre").value = ""; $("contador-livre").textContent = "0/2000";
  $("busca-q").type = "text";
  NOMES_TELA["tela-adicionar"] = modo === "preferida" ? "MÚSICA PREFERIDA" : "ADICIONAR";
  $("bloco-postar").hidden = modo !== "preferida"; $("postar-tambem").checked = false; $("enviar-av").textContent = modo === "preferida" ? "Salvar" : "Submeter";
  $("busca-q").value = ""; $("resultados").textContent = ""; mostrarAviso(""); $("critica").value = ""; erro("erro-adicionar");
  seletores.forEach((s) => s.zerar()); add.cores.fill(null);      // o Pickr avisa "mudou" ao zerar e deixaria as 3 cores marcadas como escolhidas
  desenharEstrelas(); sincronizarTipoAdd(); validarAdicionar();
}
$("cancelar-av").onclick = () => (add.modo === "preferida" ? abrirPerfil(eu.id, true) : ir("inicio"));
$("postar-tambem").onchange = validarAdicionar;

// --- modo texto (liberado por código) ---
function definirModoTexto(sim) {
  add.texto = sim; pararPrevia(); erro("erro-adicionar");
  $("bloco-avaliacao").hidden = sim; $("bloco-texto").hidden = !sim;
  NOMES_TELA["tela-adicionar"] = sim ? "TEXTO" : add.modo === "preferida" ? "MÚSICA PREFERIDA" : "ADICIONAR"; $("topo-nome").textContent = NOMES_TELA["tela-adicionar"];
  $("enviar-av").textContent = sim ? "Publicar" : add.modo === "preferida" ? "Salvar" : "Submeter";
  validarAdicionar(); if (sim) $("texto-livre").focus();
}
// O código se digita no próprio campo de busca de música, com o prefixo "//" (ex.: //meucodigo).
// Busca normal nunca conta como tentativa; resposta errada parece uma busca sem resultado.
const PREFIXO_CODIGO = "//";
const eCodigo = (q) => add.modo !== "preferida" && q.startsWith(PREFIXO_CODIGO);
async function tentarCodigo(q) {
  const cod = q.slice(PREFIXO_CODIGO.length).trim(), lista = $("resultados");
  lista.textContent = ""; mostrarAviso("");
  if (!cod) return mostrarAviso("Nenhuma música encontrada.");
  $("busca-ir").disabled = true;
  try {
    const r = await textos.validar(cod);
    console.info("Código: resposta do servidor ->", r);      // só aparece no Console (F12): ok / codigo / limite / login
    if (r && r.ok) { add.codigo = cod; $("busca-q").value = ""; $("busca-q").type = "text"; definirModoTexto(true); }
    else mostrarAviso("Nenhuma música encontrada.");
  } catch (e) {
    console.error("Código:", e);
    mostrarAviso(semConexao(e) ? "Não consegui falar com o servidor. Tente de novo em instantes." : "Nenhuma música encontrada.");
  }
  $("busca-ir").disabled = false;
}
$("busca-q").addEventListener("input", () => { $("busca-q").type = eCodigo($("busca-q").value) ? "password" : "text"; });   // esconde o código enquanto digita
$("sair-modo-texto").onclick = () => { add.codigo = null; definirModoTexto(false); };
$("texto-livre").addEventListener("input", () => { $("contador-livre").textContent = $("texto-livre").value.length + "/2000"; validarAdicionar(); });

async function publicarTexto() {
  const botao = $("enviar-av"), texto = $("texto-livre").value.trim(); botao.disabled = true;
  try {
    const r = await textos.postar(add.codigo, texto);
    if (!r || !r.ok) {
      erro("erro-adicionar", r && r.erro === "limite" ? "Muitas tentativas erradas. Espere alguns minutos." : "O código não foi aceito. Digite o código de novo na busca.");
      if (!r || r.erro !== "limite") { add.codigo = null; definirModoTexto(false); }
      return;
    }
    const aviso = $("aviso-inicio"); aviso.hidden = false; aviso.textContent = "Texto publicado!";
    aba = "global"; mostrar("tela-inicio");
  } catch (e) {
    erro("erro-adicionar", semConexao(e) ? "Não consegui falar com o servidor. Tente de novo em instantes." : (e.message && !e.code) ? e.message : traduzir(e));
    validarAdicionar();
  }
}

$("enviar-av").onclick = async () => {
  erro("erro-adicionar"); validarAdicionar(); if ($("enviar-av").disabled) return;
  if (add.texto) return publicarTexto();
  if (add.tipo === "album") return publicarAlbum();
  const botao = $("enviar-av"); botao.disabled = true; pararPrevia();
  try {
    const { musica } = await chamarApi("/api/musicas", { method: "POST", body: { deezer_id: add.musica.deezer_id } });
    const [cor1, cor2, cor3] = add.cores;
    let avaliacao = null;
    if (precisaNota()) {
      const r = await sb.from("avaliacoes")
        .insert({ musica_id: musica.id, nota: add.nota, critica: $("critica").value.trim() || null, cor1, cor2, cor3 })
        .select().single();
      if (r.error) throw r.error; avaliacao = r.data;
    }
    if (add.modo === "preferida") {
      const { error } = await sb.from("musica_preferida").upsert({ usuario_id: eu.id, musica_id: musica.id, cor1, cor2, cor3, avaliacao_id: avaliacao ? avaliacao.id : null });
      if (error) throw error;
      return abrirPerfil(eu.id, true);
    }
    const aviso = $("aviso-inicio"); aviso.hidden = false;
    aviso.textContent = "Avaliação publicada!" + (avaliacao.eh_primeira_da_musica ? " Você foi a primeira pessoa a avaliar esta música (#1)." : "") + (avaliacao.eh_reavaliacao ? " Re-avaliação registrada." : "");
    aba = "global";                              // volta ao feed Global para a pessoa ver a avaliação nova
    mostrar("tela-inicio");
  } catch (e) {
    erro("erro-adicionar", semConexao(e) ? "Não consegui falar com o servidor. Tente de novo em instantes."
      : e.code === "23514" ? "Confira a nota e as cores: algo está fora do permitido."
      : (e.message && !e.code) ? e.message : traduzir(e));
    validarAdicionar();
  }
};

// =====================================================================
// FEED (abas Global, Seguidos e HIT)
// =====================================================================
const ABA_PADRAO = "global";            // quando houver bastante gente, troque para "hit"
const TAM_PAGINA = 20;
const eu = { id: null, perfil: null };
// Os "!coluna" dizem ao Supabase qual vínculo usar (há mais de um caminho entre estas tabelas).
const SELECT_AV = "id,tipo,musica_id,album_id,media_album,nota,critica,cor1,cor2,cor3,eh_reavaliacao,eh_primeira_da_musica,criado_em,usuario_id," +
  "perfis!usuario_id(nome_usuario,foto_url),musicas!musica_id(titulo,artista,album,capa_url,explicita),albuns!album_id(id,titulo,artista,capa_url,total_faixas)";

// ---- acesso aos dados (no modo demonstração usa a lista de exemplo) ----
async function completar(linhas) {
  if (!linhas.length) return [];
  const ids = linhas.map((l) => l.id);
  const idsAlbum = linhas.filter((l) => l.tipo === "album").map((l) => l.id);
  const [pl, re, ht, ct, pv, rp, fx] = await Promise.all([
    sb.from("avaliacoes_placar").select("avaliacao_id,pontuacao").in("avaliacao_id", ids),
    sb.from("reacoes").select("avaliacao_id,tipo").in("avaliacao_id", ids),   // só as minhas (regra do banco)
    sb.from("hits").select("avaliacao_id").in("avaliacao_id", ids)           // quais já foram escolhidas como HIT
    ,sb.from("avaliacoes_comentarios").select("avaliacao_id,total").in("avaliacao_id", ids),   // comentários + respostas
    sb.rpc("comentario_previa_feed", { p_ids: ids }),                                        // comentário de quem eu sigo
    sb.rpc("info_republicacoes", { p_ids: ids })                                             // republicações: total, se eu republiquei, amigos
    , idsAlbum.length ? sb.rpc("faixas_avaliacao", { p_ids: idsAlbum }) : Promise.resolve({ data: [] })     // faixas dos álbuns
  ]);
  const reps = Object.fromEntries(((rp && rp.data) || []).map((x) => [x.avaliacao_id, x]));
  const faixasPor = {};
  ((fx && fx.data) || []).forEach((x) => { (faixasPor[x.avaliacao_id] = faixasPor[x.avaliacao_id] || []).push({ musica_id: x.musica_id, posicao: x.posicao, titulo: x.titulo, artista: x.artista, explicita: x.explicita, nota: Number(x.nota), cores: [x.cor1, x.cor2, x.cor3] }); });
  const totais = Object.fromEntries((ct.data || []).map((x) => [x.avaliacao_id, x.total]));
  const previas = Object.fromEntries((pv.data || []).map((x) => [x.avaliacao_id, x]));
  const hits = new Set((ht.data || []).map((x) => x.avaliacao_id));
  const placar = Object.fromEntries((pl.data || []).map((x) => [x.avaliacao_id, x.pontuacao]));
  const minhas = Object.fromEntries((re.data || []).map((x) => [x.avaliacao_id, x.tipo]));
  return linhas.map((l) => ({
    id: l.id, tipo: l.tipo || "avaliacao", musica_id: l.musica_id, nota: l.nota == null ? null : Number(l.nota), critica: l.critica, cores: [l.cor1, l.cor2, l.cor3],
    reavaliacao: l.eh_reavaliacao, primeira: l.eh_primeira_da_musica, criado_em: l.criado_em, usuario_id: l.usuario_id,
    autor: l.perfis || {},
    album: l.albuns || null, media: l.media_album == null ? null : Number(l.media_album), faixas: faixasPor[l.id] || [],
    musica: l.tipo === "album" && l.albuns ? { titulo: l.albuns.titulo, artista: l.albuns.artista, album: null, capa_url: l.albuns.capa_url, explicita: false } : (l.musicas || {}), pontuacao: placar[l.id] || 0, minha: minhas[l.id] || null, hit: hits.has(l.id), comentarios: totais[l.id] || 0, previa: previas[l.id] || null,
    rep_total: (reps[l.id] || {}).total || 0, rep_eu: !!(reps[l.id] || {}).republiquei, rep_amigos: (reps[l.id] || {}).amigos || [], rep_amigos_total: (reps[l.id] || {}).amigos_total || 0
  }));
}
const dados = DEMO ? {
  async global(antes) { const lista = AVALIACOES_DEMO.filter((a) => !antes || a.criado_em < antes).map((a) => comDemo({ ...a, autor: a.autor || eu.perfil })); return { itens: lista.slice(0, TAM_PAGINA), mais: false }; },
  async seguidos() {                               // publicações de quem eu sigo + o que quem eu sigo republicou (uma vez só, no evento mais recente)
    const ev = new Map();
    const somar = (id, t, rep) => { const x = ev.get(id) || { t: "", rep: false }; if (t > x.t) x.t = t; x.rep = x.rep || rep; ev.set(id, x); };
    AVALIACOES_DEMO.filter((a) => SEGUINDO_DEMO.has(a.usuario_id)).forEach((a) => somar(a.id, a.criado_em, false));
    REPUBS_DEMO.filter((r) => SEGUINDO_DEMO.has(r.usuario_id)).forEach((r) => somar(r.avaliacao_id, r.criado_em, true));
    const itens = [...ev].map(([id, x]) => {
      const a = AVALIACOES_DEMO.find((y) => y.id === id);
      return a && comDemo({ ...a, autor: a.autor || (a.usuario_id === eu.id ? eu.perfil : PERFIS_DEMO[a.usuario_id]), evento_em: x.t, republicado: x.rep });
    }).filter(Boolean).sort((p, q) => q.evento_em.localeCompare(p.evento_em));
    return { itens, mais: false };
  },
  async republicar(av) {                           // clicar de novo desfaz
    const i = REPUBS_DEMO.findIndex((r) => r.usuario_id === eu.id && r.avaliacao_id === av.id);
    if (i >= 0) {
      REPUBS_DEMO.splice(i, 1);
      const j = FIXADOS_DEMO.findIndex((f) => f.usuario_id === eu.id && f.avaliacao_id === av.id); if (j >= 0) FIXADOS_DEMO.splice(j, 1);
    } else REPUBS_DEMO.push({ usuario_id: eu.id, avaliacao_id: av.id, criado_em: new Date().toISOString() });
    const x = infoRepubDemo(av.id); return { rep_eu: x.rep_eu, rep_total: x.rep_total };
  },
  async hit() { return { itens: AVALIACOES_DEMO.filter((a) => a.hit).map((a) => comDemo({ ...a, autor: a.autor || PERFIS_DEMO[a.usuario_id] || eu.perfil })), mais: false }; },
  async reagir(av, tipo) {
    const original = AVALIACOES_DEMO.find((a) => a.id === av.id), antes = av.minha;
    const nova = antes === tipo ? null : tipo;
    const delta = (nova === "curtir" ? 1 : nova === "discordar" ? -1 : 0) - (antes === "curtir" ? 1 : antes === "discordar" ? -1 : 0);
    original.pontuacao = Math.max(0, original.pontuacao + delta); original.minha = nova;
    return { minha: nova, pontuacao: original.pontuacao };
  },
  async apagar(id) { AVALIACOES_DEMO.splice(AVALIACOES_DEMO.findIndex((a) => a.id === id), 1); }
} : {
  async global(antes) {
    let q = sb.from("avaliacoes").select(SELECT_AV).order("criado_em", { ascending: false }).limit(TAM_PAGINA);
    if (antes) q = q.lt("criado_em", antes);
    const { data, error } = await q; if (error) throw error;
    return { itens: await completar(data), mais: data.length === TAM_PAGINA };
  },
  async seguidos(antes) {
    const { data: seg, error } = await sb.rpc("feed_seguidos_v2", { p_limite: TAM_PAGINA, p_antes: antes || null });
    if (error) {                                   // atualizacao_02.sql ainda não rodou: usa o feed antigo (sem republicados)
      console.error("feed_seguidos_v2:", error);
      const { data: ant, error: e0 } = await sb.rpc("feed_seguidos", { p_limite: TAM_PAGINA, p_antes: antes || null });
      if (e0) throw e0;
      if (!ant.length) return { itens: [], mais: false };
      const { data: d0, error: e1 } = await sb.from("avaliacoes").select(SELECT_AV).in("id", ant.map((x) => x.id)).order("criado_em", { ascending: false });
      if (e1) throw e1;
      return { itens: await completar(d0), mais: ant.length === TAM_PAGINA };
    }
    if (!seg.length) return { itens: [], mais: false };
    const { data, error: e2 } = await sb.from("avaliacoes").select(SELECT_AV).in("id", seg.map((x) => x.avaliacao_id));
    if (e2) throw e2;
    const evento = Object.fromEntries(seg.map((x) => [x.avaliacao_id, x]));
    const itens = (await completar(data)).map((a) => ({ ...a, evento_em: evento[a.id].evento_em, republicado: evento[a.id].republicado }))
      .sort((p, q) => new Date(q.evento_em) - new Date(p.evento_em));
    return { itens, mais: seg.length === TAM_PAGINA };
  },
  async republicar(av) {                           // clicar de novo desfaz
    const r = av.rep_eu
      ? await sb.rpc("desfazer_republicacao", { p_avaliacao_id: av.id })
      : await sb.rpc("republicar", { p_avaliacao_id: av.id });
    if (r.error) throw r.error;
    const { data } = await sb.rpc("info_republicacoes", { p_ids: [av.id] });
    const x = (data && data[0]) || {};
    return { rep_eu: !!x.republiquei, rep_total: x.total || 0 };
  },
  async hit() {                                  // lista FIXA do último fechamento (12h); não muda com curtidas novas
    const { data: h, error } = await sb.rpc("hit_atual");
    if (error) throw error;
    if (!h.length) return { itens: [], mais: false };
    const { data, error: e2 } = await sb.from("avaliacoes").select(SELECT_AV).in("id", h.map((x) => x.avaliacao_id));
    if (e2) throw e2;
    const ordem = Object.fromEntries(h.map((x) => [x.avaliacao_id, x.posicao]));
    const itens = (await completar(data)).filter((a) => a.tipo !== "texto").sort((a, b) => ordem[a.id] - ordem[b.id]);
    itens.forEach((a) => { a.hit = true; });
    return { itens, mais: false };
  },
  async reagir(av, tipo) {                       // clicar de novo no mesmo botão tira a reação
    const r = av.minha === tipo
      ? await sb.rpc("remover_reacao", { p_avaliacao_id: av.id })
      : await sb.rpc("reagir", { p_tipo: tipo, p_avaliacao_id: av.id });
    if (r.error) throw r.error;
    const { data } = await sb.from("avaliacoes_placar").select("pontuacao").eq("avaliacao_id", av.id).maybeSingle();
    return { minha: av.minha === tipo ? null : tipo, pontuacao: data ? data.pontuacao : 0 };
  },
  async apagar(id) { const { error } = await sb.from("avaliacoes").delete().eq("id", id); if (error) throw error; }
};

// ---- desenho do cartão ----
function tempoRelativo(iso) {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return "agora";
  if (s < 3600) return Math.floor(s / 60) + "min";
  if (s < 86400) return Math.floor(s / 3600) + "h";
  if (s < 7 * 86400) return Math.floor(s / 86400) + " d";
  if (s < 30 * 86400) return Math.floor(s / (7 * 86400)) + " sem";
  return new Date(iso).toLocaleDateString("pt-BR");
}
const corOk = (c) => /^#[0-9A-Fa-f]{6}$/.test(c || "") ? c : "#CCCCCC";
function fundoHalo(cores) {
  const [a, b, c] = cores.map(corOk);
  return `radial-gradient(circle at 12% 55%, ${a} 0%, transparent 62%), radial-gradient(circle at 92% 10%, ${b} 0%, transparent 58%), radial-gradient(circle at 80% 100%, ${c} 0%, transparent 58%)`;
}
function estrelasLeitura(nota) {
  const el = document.createElement("div"); el.className = "estrelas-leitura";
  el.setAttribute("role", "img"); el.setAttribute("aria-label", "Nota " + String(nota).replace(".", ",") + " de 5");
  for (let i = 0; i < 5; i++) {
    const f = Math.max(0, Math.min(1, nota - i)), s = document.createElement("span");
    s.className = "star"; s.innerHTML = ESTRELA + `<span class="fill" style="width:${f * 100}%">${ESTRELA}</span>`; el.append(s);
  }
  return el;
}
function elemento(tag, classe, texto) { const e = document.createElement(tag); if (classe) e.className = classe; if (texto != null) e.textContent = texto; return e; }

function bolhaPrevia(av) {
  const pr = av.previa, p = elemento("div", "previa"), q = elemento("div", "quem-p"), avt = elemento("div", "avatar");
  pintarAvatar(avt, { nome_usuario: pr.nome_usuario, foto_url: pr.foto_url });
  const tx = elemento("span"); tx.append(elemento("b", "", "@" + pr.nome_usuario), document.createTextNode(" respondeu a "), elemento("b", "", "@" + (pr.responde_a || "alguém")));
  q.append(avt, tx);
  const rod = elemento("div", "rodape"), pill = elemento("button", "pill coment"); pill.type = "button";
  pill.innerHTML = '<span class="icone i-comentario"></span><span class="n"></span>'; pill.querySelector(".n").textContent = pr.respostas || 0;
  pill.setAttribute("aria-label", (pr.respostas || 0) + " respostas");
  pill.onclick = (ev) => { ev.stopPropagation(); abrirConversa(av, pr.id); };
  rod.append(pill, elemento("span", "quando", tempoRelativo(pr.criado_em)));
  p.append(q, elemento("p", "", pr.texto), rod);
  p.onclick = () => abrirConversa(av, pr.id);
  return p;
}

function textoQuem(nomes, total) {                // "por @ana", "por @ana e @bruno", "por @ana, @bruno e mais 2"
  const n = nomes.map((x) => "@" + x), resto = total - n.length;
  if (!n.length) return "";
  if (resto > 0) return "por " + n.join(", ") + " e mais " + resto;
  return "por " + (n.length > 1 ? n.slice(0, -1).join(", ") + " e " + n[n.length - 1] : n[0]);
}

function cartao(av, opc = {}) {
  const item = elemento("div", "item");
  const ehTexto = av.tipo === "texto";            // publicação de texto livre: sem música, nota, cores ou prévia
  if (av.fixado_em) {                             // fixado no perfil: só o alfinete, sem texto
    const pin = elemento("span", "tag fixado"); pin.title = "Fixado"; pin.setAttribute("aria-label", "Fixado");
    pin.innerHTML = '<span class="icone i-fixar"></span>'; item.append(pin);
  }
  if (av.republicado) {                           // aparece aqui porque alguém republicou (Seguidos ou perfil de quem republicou)
    item.append(elemento("span", "tag repub", "Republicado"));
    if (opc.quemRepublicou && av.rep_amigos && av.rep_amigos.length) item.append(elemento("span", "repub-por", textoQuem(av.rep_amigos, av.rep_amigos_total)));
  }
  const ehAlbum = av.tipo === "album";
  const tags = ehTexto ? [] : [[ehAlbum, "album", "Álbum"], [av.hit, "hit", "HIT"], [av.primeira, "primeira", "#1 Avaliação"], [av.reavaliacao, "reav", "Re-avaliação"]];
  tags.filter((t) => t[0]).forEach((t) => item.append(elemento("span", "tag " + t[1], t[2])));

  const caixa = elemento("article", "av"), corpo = elemento("div", "corpo");
  const autor = elemento("button", "autor"), avatar = elemento("div", "avatar"); autor.type = "button";
  if (opc.semAutor) autor.style.cursor = "default"; else autor.onclick = () => abrirPerfil(av.usuario_id);
  const nome = (av.autor && av.autor.nome_usuario) || "alguém";
  if (av.autor && /^https:\/\//.test(av.autor.foto_url || "")) avatar.style.backgroundImage = `url("${av.autor.foto_url}")`; else avatar.textContent = nome[0].toUpperCase();
  autor.append(avatar, elemento("span", "nome", "@" + nome));

  const m = av.musica || {};
  if (ehTexto) corpo.append(autor, elemento("p", "texto livre", av.critica || ""));
  else {
    const titulo = elemento("h3"), abrir = elemento("button", "abrir", m.titulo || "Música"); abrir.type = "button"; titulo.append(abrir);
    if (m.explicita) titulo.append(elemento("span", "selo-e", "E"));
    const nFaixas = av.album ? av.album.total_faixas : (av.faixas || []).length;
    corpo.append(autor, titulo, elemento("p", "sub2", [m.artista, ehAlbum ? nFaixas + " faixas" : m.album].filter(Boolean).join(" – ")));
    if (av.critica) corpo.append(elemento("p", "texto", av.critica));
    if (ehAlbum) {                                // nota do álbum = média das faixas
      const nl = elemento("div", "nota-album"); nl.append(estrelasLeitura(av.nota));
      if (av.media != null) nl.append(elemento("b", "media-num", formatarMedia(av.media)));
      corpo.append(nl);
    } else corpo.append(estrelasLeitura(av.nota));
  }

  const acoes = elemento("div", "acoes");
  const curtir = elemento("button", "pill curtir"), discordar = elemento("button", "pill discordar"), coment = elemento("button", "pill coment"), repub = elemento("button", "pill repub");
  curtir.type = discordar.type = coment.type = repub.type = "button";
  curtir.innerHTML = '<span class="icone i-estrela"></span><span class="n"></span>';
  discordar.innerHTML = '<span class="icone i-discordar"></span>';
  coment.innerHTML = '<span class="icone i-comentario"></span><span class="n"></span>';
  repub.innerHTML = '<span class="icone i-republicar"></span><span class="n"></span>';
  const proprio = av.usuario_id === eu.id; repub.disabled = proprio;           // não dá para republicar a própria publicação
  curtir.setAttribute("aria-label", "Curtir"); discordar.setAttribute("aria-label", "Discordar"); coment.setAttribute("aria-label", "Comentários");
  const pintar = () => {
    curtir.querySelector(".n").textContent = av.pontuacao;
    curtir.setAttribute("aria-pressed", String(av.minha === "curtir")); discordar.setAttribute("aria-pressed", String(av.minha === "discordar"));
    const rot = proprio ? "Republicações (você não pode republicar a própria publicação)" : av.rep_eu ? "Desfazer republicação" : "Republicar";
    repub.querySelector(".n").textContent = av.rep_total || 0; repub.setAttribute("aria-pressed", String(!!av.rep_eu)); repub.setAttribute("aria-label", rot); repub.title = rot;
  };
  av._pintarCom = () => { coment.querySelector(".n").textContent = av.comentarios || 0; };
  const reagir = async (tipo, botao) => {
    botao.classList.add("ocupado");
    try { const r = await dados.reagir(av, tipo); av.minha = r.minha; av.pontuacao = r.pontuacao; pintar(); }
    catch (e) { console.error(e); avisoFeed("Não foi possível registrar sua reação agora."); }
    botao.classList.remove("ocupado");
  };
  curtir.onclick = () => reagir("curtir", curtir); discordar.onclick = () => reagir("discordar", discordar);
  repub.onclick = async () => {                   // republicar / desfazer; curtidas e comentários continuam na publicação original
    repub.classList.add("ocupado");
    try {
      const r = await dados.republicar(av); av.rep_eu = r.rep_eu; av.rep_total = r.rep_total; pintar();
      if (!av.rep_eu && opc.removerAoDesfazer) { item.remove(); if (opc.aoRemover) opc.aoRemover(); }
    } catch (e) { console.error(e); (opc.aviso || avisoFeed)("Não foi possível republicar agora."); }
    repub.classList.remove("ocupado");
  };
  coment.onclick = () => abrirConversa(av);
  pintar(); av._pintarCom();
  acoes.append(curtir, discordar, coment, repub);
  corpo.append(acoes);

  const lado = elemento("div", "lado");
  if (!ehTexto) {
    const halo = elemento("div", "halo"); halo.style.backgroundImage = fundoHalo(av.cores);
    const capa = elemento("div", "capa-g");
    if (/^https:\/\//.test(m.capa_url || "")) capa.style.backgroundImage = `url("${m.capa_url}")`; else capa.textContent = "♪";
    halo.append(capa); lado.append(halo);
  }
  lado.append(elemento("span", "quando", tempoRelativo(av.criado_em)));
  if (opc.podeFixar) {                            // só no próprio perfil: até 3 fixados; o último fixado fica por cima
    const fx = elemento("button", "apagar fixar", av.fixado_em ? "Desafixar" : "Fixar"); fx.type = "button";
    fx.onclick = async () => {
      const fixando = !av.fixado_em;
      if (fixando && itensPerfil.filter((x) => x.fixado_em).length >= 3) { alert("Você já fixou 3, desafixe uma antes."); return; }
      fx.disabled = true;
      try {
        const mapa = await dadosPerfil.fixar(av.id, fixando);
        itensPerfil.forEach((x) => { x.fixado_em = mapa[x.id] || null; });
        desenharListaPerfil();
        if (fixando) $("pf-lista").scrollIntoView({ block: "start", behavior: "smooth" });
      } catch (e) {
        console.error(e); fx.disabled = false;
        alert(e.code === "P0001" && e.message ? e.message : "Não foi possível fixar agora. Tente de novo.");
      }
    };
    lado.append(fx);
  }
  if (av.usuario_id === eu.id) {
    const ap = elemento("button", "apagar", "Apagar"); ap.type = "button";
    ap.onclick = async () => {
      if (!confirm(ehTexto ? "Apagar este texto? Os comentários dele também serão apagados." : "Apagar esta avaliação? Os comentários dela também serão apagados.")) return;
      try { await dados.apagar(av.id); item.remove(); if (!$("feed").children.length) avisoFeed(VAZIO[aba]); }
      catch (e) { console.error(e); avisoFeed("Não foi possível apagar agora."); }
    };
    lado.append(ap);
  }
  caixa.append(corpo, lado); item.append(caixa);
  caixa.onclick = (ev) => { if (!ev.target.closest(".pill, .apagar, .autor")) (ehTexto ? abrirConversa(av) : ehAlbum ? abrirAlbum(av) : abrirAvaliacao(av)); };
  if (av.previa) item.append(bolhaPrevia(av));
  return item;
}

// ---- abas e carregamento ----
const VAZIO = {
  global: "Ainda não há avaliações. Seja o primeiro: toque no + para adicionar a sua.",
  seguidos: "Nada por aqui ainda: você não segue ninguém, ou quem você segue ainda não avaliou.",
  hit: "Ainda não há HITS. A primeira seleção acontece às 12h (horário de Brasília), com as avaliações das 24h anteriores."
};
let ultimoFechamento = 0;
async function garantirHits() {
  if (DEMO || Date.now() - ultimoFechamento < 600000) return;
  ultimoFechamento = Date.now();
  try { await sb.rpc("selecionar_hits"); } catch (e) { console.error("Fechamento do HIT:", e); }
}
let aba = ABA_PADRAO, cursor = null, carregando = false;
function avisoFeed(t) { const a = $("feed-aviso"); a.textContent = t; a.hidden = !t; }
function marcarAbas() { document.querySelectorAll(".aba").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.aba === aba))); $("hit-info").hidden = aba !== "hit"; }
async function carregarFeed(reiniciar) {
  if (carregando) return; carregando = true;
  const lista = $("feed");
  if (reiniciar) { lista.textContent = ""; cursor = null; $("feed-mais").hidden = true; }
  avisoFeed("Carregando...");
  const minhaAba = aba;
  try {
    if (reiniciar) await garantirHits();
    const { itens, mais } = await dados[minhaAba](cursor);
    if (minhaAba !== aba) { carregando = false; return; }        // mudou de aba durante o carregamento
    avisoFeed("");
    itens.forEach((a) => lista.append(cartao(a, { quemRepublicou: minhaAba === "seguidos" })));
    if (itens.length) cursor = itens[itens.length - 1].evento_em || itens[itens.length - 1].criado_em;
    $("feed-mais").hidden = !mais;
    if (!lista.children.length) avisoFeed(VAZIO[aba]);
  } catch (e) {
    console.error("Erro ao carregar o feed:", e);
    avisoFeed("Não foi possível carregar o feed agora. Tente de novo." + (e && e.message ? " (" + e.message + ")" : ""));
  }
  carregando = false;
}
function abrirFeed() { marcarAbas(); carregarFeed(true); }
document.querySelectorAll(".aba").forEach((b) => (b.onclick = () => { if (b.dataset.aba === aba) return; aba = b.dataset.aba; carregando = false; marcarAbas(); carregarFeed(true); }));
$("feed-mais").onclick = () => carregarFeed(false);
$("fab-add").onclick = () => ir("adicionar");


// =====================================================================
// TELA DA AVALIAÇÃO (nebulosa grande + capa + prévia de 30 s)
// =====================================================================
function semente(texto) {
  let h = 1779033703 ^ texto.length;
  for (let i = 0; i < texto.length; i++) { h = Math.imul(h ^ texto.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  return h >>> 0;
}
const aleatorio = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const gaussiana = (r) => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * r()); };

// Nebulosa de pontos nas 3 cores da avaliação. A mesma avaliação sempre gera o mesmo desenho.
function desenharNebulosa(cores, chave) {
  const cv = $("neb"), d = Math.min(window.devicePixelRatio || 1, 2);
  const w = (cv.width = Math.round(innerWidth * d)), h = (cv.height = Math.round(innerHeight * d));
  const x = cv.getContext("2d"), r = aleatorio(semente(chave));
  x.fillStyle = "#000"; x.fillRect(0, 0, w, h); x.globalCompositeOperation = "lighter";
  const n = Math.min(60000, (w * h / (1080 * 1350)) * 45000), ancoras = [[0.05, 0.12], [1.02, 0.4], [0.1, 0.97]];
  // Preto (ou quase) some em cima do fundo preto: na imagem ele é clareado o mínimo para a nuvem aparecer.
  // A cor guardada no banco continua exatamente a escolhida.
  const clarear = (hex) => { const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    return Math.max(...v) < 46 ? `rgb(${v.map((c) => Math.max(c, 46)).join(",")})` : hex; };
  cores.map(corOk).forEach((cor, i) => {
    x.fillStyle = clarear(cor);
    for (let k = 0; k < n; k++) {
      const px = ancoras[i][0] * w + gaussiana(r) * w * 0.3, py = ancoras[i][1] * h + gaussiana(r) * h * 0.2;
      if (px < 0 || px > w || py < 0 || py > h) continue;
      x.globalAlpha = 0.55 + r() * 0.45; const t = (2 + r() * 1.6) * d * 0.8; x.fillRect(px, py, t, t);
    }
  });
  x.globalAlpha = 1; x.globalCompositeOperation = "source-over";
}
addEventListener("resize", () => {
  if (!$("tela-avaliacao").hidden && pl.av) desenharNebulosa(pl.av.cores, pl.av.id);
  if (!$("tela-album").hidden && albumAtual) desenharNebulosa(albumAtual.cores, albumAtual.id);
});

// ---- player da prévia ----
const pl = { av: null, url: null, audio: null, timer: null, tentou: false, versao: 0 };
const mmss = (s) => "0:" + String(Math.floor(s || 0)).padStart(2, "0");
const avisoPlayer = (t) => { $("av-aviso").textContent = t || ""; };
function audioDemo() {                          // modo demonstração: simula 30 s sem som
  const a = { currentTime: 0, duration: 30, ended: false, paused: true, onended: null, _t: null,
    play() { a.paused = false; a._t = setInterval(() => { a.currentTime += 0.25; if (a.currentTime >= 30) { a.currentTime = 30; a.ended = true; a.pause(); if (a.onended) a.onended(); } }, 250); return Promise.resolve(); },
    pause() { a.paused = true; clearInterval(a._t); } };
  return a;
}
function pararPlayerAv() {
  clearInterval(pl.timer); pl.versao++;
  if (pl.audio) pl.audio.pause();
  pl.audio = null; $("av-play").textContent = "▶"; $("av-prog").style.width = "0"; $("av-tempo").textContent = "0:00 / 0:30";
}
async function buscarLinkPrevia(versao) {         // o link da prévia expira: sempre se pede um novo ao backend
  try {
    const { previa_url } = await chamarApi(`/api/musicas/${pl.av.musica_id}/previa`);
    if (versao !== pl.versao) return;
    if (!previa_url || (!DEMO && !/^https:\/\//.test(previa_url))) { pl.url = null; $("av-play").hidden = true; avisoPlayer("Esta música não tem prévia disponível."); return; }
    pl.url = previa_url; $("av-play").disabled = false; avisoPlayer("");
  } catch (e) {
    if (versao !== pl.versao) return;
    avisoPlayer(semConexao(e) ? "Não consegui falar com o servidor para carregar a prévia." : e.message);
  }
}
function atualizarBarra() {
  const a = pl.audio; if (!a) return;
  const dur = a.duration && isFinite(a.duration) ? a.duration : 30;
  $("av-prog").style.width = Math.min(100, (a.currentTime / dur) * 100) + "%";
  $("av-tempo").textContent = mmss(a.currentTime) + " / " + mmss(dur);
}
function tocarAgora() {                          // roda dentro do clique (o iPhone só deixa tocar assim)
  const a = DEMO ? audioDemo() : new Audio(pl.url);
  pl.audio = a; pl.timer = setInterval(atualizarBarra, 200);
  a.onended = () => { clearInterval(pl.timer); $("av-play").textContent = "▶"; $("av-prog").style.width = "100%"; pl.audio = null; };
  a.onerror = async () => {                      // link vencido? pede um novo e tenta uma vez
    if (pl.tentou) { pararPlayerAv(); return avisoPlayer("Não foi possível tocar a prévia."); }
    pl.tentou = true; pararPlayerAv(); avisoPlayer("Atualizando a prévia...");
    await buscarLinkPrevia(pl.versao); if (pl.url) { avisoPlayer(""); $("av-play").onclick(); }
  };
  const p = a.play(); if (p && p.catch) p.catch(() => a.onerror && a.onerror());
  $("av-play").textContent = "❚❚";
}
$("av-play").onclick = () => {
  if (!pl.url) return;
  if (pl.audio && !pl.audio.paused) { pl.audio.pause(); $("av-play").textContent = "▶"; return; }   // pausar
  if (pl.audio && pl.audio.paused) { pl.audio.play(); $("av-play").textContent = "❚❚"; return; }    // retomar
  pl.tentou = false; tocarAgora();
};

// Ao SAIR do app (trocar de app, bloquear a tela, trocar de aba, fechar), nenhuma prévia continua tocando.
// Não usa pararPlayerAv(): aquele também cancela o carregamento do link, e a pessoa voltaria a um botão travado.
function silenciarPrevias() {
  pararPrevia();                                                            // prévias das faixas (busca de música e de álbum)
  if (pl.audio) {                                                           // player da tela da avaliação
    pl.audio.pause(); clearInterval(pl.timer); pl.audio = null;
    $("av-play").textContent = "▶"; $("av-prog").style.width = "0"; $("av-tempo").textContent = "0:00 / 0:30";
  }
}
document.addEventListener("visibilitychange", () => { if (document.hidden) silenciarPrevias(); });
addEventListener("pagehide", silenciarPrevias);

// ---- abrir e fechar ----
function abrirAvaliacao(av, preservarOrigem) {
  if (!preservarOrigem) origemAv = capturarTela();
  mostrar("tela-avaliacao");   // (mostrar já para qualquer prévia anterior)
  pl.av = av; pl.url = null;
  const m = av.musica || {};
  const capa = $("av-capa"); capa.textContent = "";
  if (/^https:\/\//.test(m.capa_url || "")) capa.style.backgroundImage = `url("${m.capa_url}")`; else { capa.style.backgroundImage = ""; capa.textContent = "♪"; }
  $("av-titulo").textContent = m.titulo || "Música"; $("av-sub").textContent = [m.artista, m.album].filter(Boolean).join(" – ");
  const est = $("av-estrelas"); est.textContent = ""; if (!av.preferida) est.append(estrelasLeitura(av.nota));
  est.hidden = !!av.preferida; $("av-quem").hidden = !!av.preferida;
  $("av-cores").replaceChildren(...av.cores.map((c) => { const s = document.createElement("span"); s.style.background = corOk(c); s.title = corOk(c); return s; }));
  if (!av.preferida) { $("av-autor").textContent = "@" + ((av.autor && av.autor.nome_usuario) || "alguém"); $("av-quando").textContent = tempoRelativo(av.criado_em); $("av-autor").onclick = () => abrirPerfil(av.usuario_id); }
  $("av-critica").textContent = av.critica || ""; $("av-critica").hidden = !!av.preferida || !av.critica;
  const botao = $("av-play"); botao.hidden = false; botao.disabled = true; avisoPlayer("Carregando prévia...");
  desenharNebulosa(av.cores, av.id);
  buscarLinkPrevia(pl.versao);
}



// =====================================================================
// PERFIS, SEGUIR, BUSCA DE PESSOAS E MÚSICA PREFERIDA
// =====================================================================
let voltarPara = null, perfilAberto = null, infoPerfil = null, origemAv = null;

// Guarda "de onde a pessoa veio", para a seta de voltar levar de volta ao lugar certo.
function capturarTela() {
  if (!$("tela-inicio").hidden) { const y = window.scrollY, a = aba; return () => { aba = a; manterFeed = true; mostrar("tela-inicio"); marcarAbas(); window.scrollTo(0, y); }; }
  if (!$("tela-avaliacao").hidden) { const av = pl.av; return () => abrirAvaliacao(av, true); }
  if (!$("tela-album").hidden) { const av = albumAtual; return () => abrirAlbum(av, true); }
  if (!$("tela-buscar").hidden) return () => mostrar("tela-buscar");
  if (!$("tela-ver-perfil").hidden) { const id = perfilAberto; return () => abrirPerfil(id, true); }
  if (!$("tela-pessoas").hidden) { const l = { ...listaPessoas }; return () => abrirPessoas(l.dono, l.tipo, l.nome, l.origem); }
  if (!$("tela-conversa").hidden) { const a = conv.av, id = conv.foco ? conv.foco.id : null, pl2 = [...pilhaConv]; return () => { pilhaConv = pl2; abrirConversa(a, id, "voltar"); }; }
  return () => ir("inicio");
}
$("av-voltar").onclick = () => (origemAv || (() => ir("inicio")))();

// ---- álbum: lista de faixas com nota e cores; prévia de áudio só nas faixas ----
let albumAtual = null;
async function previasAlbum(av) {                  // links novos (os da Deezer vencem)
  if (av._previas) return av._previas;
  if (DEMO) return (av._previas = Object.fromEntries((av.faixas || []).map((f) => [f.musica_id, "demo"])));
  const id = av.album && av.album.id; if (!id) return {};
  const { previas } = await chamarApi(`/api/albuns/${id}/previas`);
  return (av._previas = previas || {});
}
function faixasEl(av) {
  const box = elemento("div", "faixas"), botoes = {};
  (av.faixas || []).forEach((f) => {
    const l = elemento("div", "faixa"), t = elemento("span", "fx-tit", f.titulo);
    if (f.explicita) t.append(elemento("span", "selo-e", "E"));
    const nota = elemento("span", "fx-nota"); nota.innerHTML = ESTRELA + "<span></span>"; nota.lastChild.textContent = notaTxt(f.nota);
    const pontos = elemento("span", "pontos"); f.cores.forEach((c) => { const i = document.createElement("i"); i.style.background = corOk(c); i.title = corOk(c); pontos.append(i); });
    const b = elemento("button", "play", "▶"); b.type = "button"; b.hidden = true; b.setAttribute("aria-label", "Tocar prévia de 30 segundos de " + f.titulo);
    botoes[f.musica_id] = b;
    l.append(elemento("span", "fx-n", String(f.posicao)), t, nota, pontos, b); box.append(l);
  });
  const habilitarPrevias = async () => {
    try {
      const p = await previasAlbum(av);
      (av.faixas || []).forEach((f) => {
        const url = p[f.musica_id], b = botoes[f.musica_id];
        if (url && (DEMO || /^https:\/\//.test(url))) { b.hidden = false; b.onclick = (ev) => { ev.stopPropagation(); tocarPrevia(url, b, () => {}); }; }
      });
    } catch (e) { console.error("Prévias do álbum:", e); }
  };
  return { el: box, habilitarPrevias };
}
function abrirAlbum(av, preservarOrigem) {
  if (!preservarOrigem) origemAv = capturarTela();
  mostrar("tela-album"); albumAtual = av;
  const m = av.musica || {}, n = av.album ? av.album.total_faixas : (av.faixas || []).length;
  const capa = $("al-capa"); capa.textContent = "";
  if (/^https:\/\//.test(m.capa_url || "")) capa.style.backgroundImage = `url("${m.capa_url}")`; else { capa.style.backgroundImage = ""; capa.textContent = "♪"; }
  $("al-titulo").textContent = m.titulo || "Álbum"; $("al-sub").textContent = [m.artista, n + " faixas"].filter(Boolean).join(" – ");
  const est = $("al-estrelas"); est.textContent = "";
  const nl = elemento("div", "nota-album"); nl.append(estrelasLeitura(av.nota)); if (av.media != null) nl.append(elemento("b", "media-num", formatarMedia(av.media))); est.append(nl);
  $("al-cores").replaceChildren(...av.cores.map((c) => { const s = document.createElement("span"); s.style.background = corOk(c); s.title = corOk(c); return s; }));
  $("al-autor").textContent = "@" + ((av.autor && av.autor.nome_usuario) || "alguém"); $("al-quando").textContent = tempoRelativo(av.criado_em); $("al-autor").onclick = () => abrirPerfil(av.usuario_id);
  $("al-critica").textContent = av.critica || ""; $("al-critica").hidden = !av.critica;
  const fx = faixasEl(av); $("al-faixas").replaceChildren(fx.el); fx.habilitarPrevias();
  desenharNebulosa(av.cores, av.id);
}
$("al-voltar").onclick = () => (origemAv || (() => ir("inicio")))();

// ---- acesso aos dados ----
// demo: quem segue quem (as pessoas de exemplo seguem umas às outras; x1 e x2 seguem você)
function idsListaDemo(id, tipo) {
  const outros = Object.keys(PERFIS_DEMO).filter((k) => k !== id);
  if (tipo === "seguindo") return id === eu.id ? [...SEGUINDO_DEMO] : outros;
  return id === eu.id ? ["x1", "x2"] : outros.concat(SEGUINDO_DEMO.has(id) ? [eu.id] : []);
}
const blocos = (a, n = 100) => { const r = []; for (let i = 0; i < a.length; i += n) r.push(a.slice(i, i + n)); return r; };
const dadosPerfil = DEMO ? {
  async obter(id) {
    const p = id === eu.id ? eu.perfil : PERFIS_DEMO[id]; if (!p) return null;
    return { perfil: p, seguidores: idsListaDemo(id, "seguidores").length, seguindo: idsListaDemo(id, "seguindo").length, euSigo: SEGUINDO_DEMO.has(id), preferida: PREFERIDAS_DEMO[id] || null };
  },
  async lista(id, tipo) {                          // quem segue / quem é seguido por essa pessoa
    const todos = { ...PERFIS_DEMO, [eu.id]: eu.perfil };
    const pessoas = idsListaDemo(id, tipo).map((i) => todos[i]).filter(Boolean).sort((x, y) => x.nome_usuario.localeCompare(y.nome_usuario));
    return { pessoas, sigo: new Set(SEGUINDO_DEMO), cheio: false };
  },
  async avaliacoes(id) {                           // as avaliações da pessoa + o que ela republicou
    const autor = (a) => a.autor || (a.usuario_id === eu.id ? eu.perfil : PERFIS_DEMO[a.usuario_id]);
    const orig = AVALIACOES_DEMO.filter((a) => a.usuario_id === id).map((a) => comDemo({ ...a, autor: autor(a), evento_em: a.criado_em }));
    const rep = REPUBS_DEMO.filter((r) => r.usuario_id === id).map((r) => {
      const a = AVALIACOES_DEMO.find((y) => y.id === r.avaliacao_id);
      return a && comDemo({ ...a, autor: autor(a), republicado: true, evento_em: r.criado_em });
    }).filter(Boolean);
    const todos = [...orig, ...rep];
    const pins = Object.fromEntries(FIXADOS_DEMO.filter((f) => f.usuario_id === id).map((f) => [f.avaliacao_id, f.fixado_em]));
    todos.forEach((x) => { if (pins[x.id]) x.fixado_em = pins[x.id]; });
    const fixados = todos.filter((x) => x.fixado_em).sort((x, y) => y.fixado_em.localeCompare(x.fixado_em));   // o último fixado fica por cima
    const resto = todos.filter((x) => !x.fixado_em).sort((x, y) => y.evento_em.localeCompare(x.evento_em));
    return [...fixados, ...resto];
  },
  async fixar(avId, sim) {                          // devolve { id da publicação: fixado_em } dos MEUS fixados
    const meus = FIXADOS_DEMO.filter((f) => f.usuario_id === eu.id);
    if (sim) {
      const x = AVALIACOES_DEMO.find((y) => y.id === avId);
      const meu = x && (x.usuario_id === eu.id || REPUBS_DEMO.some((r) => r.usuario_id === eu.id && r.avaliacao_id === avId));
      if (!meu) throw Object.assign(new Error("Você só pode fixar o que você publicou ou republicou."), { code: "P0001" });
      const ja = meus.find((f) => f.avaliacao_id === avId);
      if (!ja && meus.length >= 3) throw Object.assign(new Error("Você já fixou 3, desafixe uma antes."), { code: "P0001" });
      if (ja) ja.fixado_em = new Date().toISOString(); else FIXADOS_DEMO.push({ usuario_id: eu.id, avaliacao_id: avId, fixado_em: new Date().toISOString() });
    } else {
      const i = FIXADOS_DEMO.findIndex((f) => f.usuario_id === eu.id && f.avaliacao_id === avId); if (i >= 0) FIXADOS_DEMO.splice(i, 1);
    }
    return Object.fromEntries(FIXADOS_DEMO.filter((f) => f.usuario_id === eu.id).map((f) => [f.avaliacao_id, f.fixado_em]));
  },
  async idPorNome(nome) {
    const t = nome.toLowerCase();
    if (eu.perfil && eu.perfil.nome_usuario.toLowerCase() === t) return eu.id;
    const p = Object.values(PERFIS_DEMO).find((x) => x.nome_usuario.toLowerCase() === t);
    return p ? p.id : null;
  },
  async buscar(q) { const t = q.toLowerCase(); return Object.values(PERFIS_DEMO).filter((p) => !t || p.nome_usuario.toLowerCase().includes(t)); },
  async seguir(id) { SEGUINDO_DEMO.add(id); },
  async deixar(id) { SEGUINDO_DEMO.delete(id); }
} : {
  async obter(id) {
    const { data: perfil, error } = await sb.from("perfis").select("id,nome_usuario,bio,foto_url,banner_url,criado_em").eq("id", id).maybeSingle();
    if (error) throw error; if (!perfil) return null;
    const contar = (col) => sb.from("seguidores").select("*", { count: "exact", head: true }).eq(col, id);
    const [a, b, c, d] = await Promise.all([
      contar("seguido_id"), contar("seguidor_id"),
      sb.from("seguidores").select("seguido_id").eq("seguidor_id", eu.id).eq("seguido_id", id).maybeSingle(),
      sb.from("musica_preferida").select("musica_id,cor1,cor2,cor3,avaliacao_id,musicas(titulo,artista,album,capa_url,explicita)").eq("usuario_id", id).maybeSingle()
    ]);
    const pr = d.data;
    return { perfil, seguidores: a.count || 0, seguindo: b.count || 0, euSigo: !!c.data,
      preferida: pr ? { musica_id: pr.musica_id, musica: pr.musicas || {}, cores: [pr.cor1, pr.cor2, pr.cor3], avaliacao_id: pr.avaliacao_id } : null };
  },
  async idPorNome(nome) {                          // ilike ignora maiúsculas; \_ e \% evitam que "_" funcione como curinga
    const { data, error } = await sb.from("perfis").select("id,nome_usuario").ilike("nome_usuario", nome.replace(/[\\%_]/g, "\\$&")).limit(5);
    if (error) throw error;
    const achados = (data || []).filter((p) => p.nome_usuario.toLowerCase() === nome.toLowerCase());
    const exato = achados.find((p) => p.nome_usuario === nome) || achados[0];
    return exato ? exato.id : null;
  },
  async lista(id, tipo) {                          // quem segue / quem é seguido por essa pessoa
    const [col, outra] = tipo === "seguidores" ? ["seguido_id", "seguidor_id"] : ["seguidor_id", "seguido_id"];
    const { data: rel, error } = await sb.from("seguidores").select(outra).eq(col, id).limit(1000);
    if (error) throw error;
    const ids = rel.map((r) => r[outra]);
    if (!ids.length) return { pessoas: [], sigo: new Set(), cheio: false };
    const partes = await Promise.all(blocos(ids).map((b) => Promise.all([
      sb.from("perfis").select("id,nome_usuario,bio,foto_url").in("id", b),
      sb.from("seguidores").select("seguido_id").eq("seguidor_id", eu.id).in("seguido_id", b)
    ])));
    const pessoas = [], sigo = new Set();
    partes.forEach(([p, s]) => { if (p.error) throw p.error; if (s.error) throw s.error; pessoas.push(...p.data); s.data.forEach((r) => sigo.add(r.seguido_id)); });
    pessoas.sort((x, y) => x.nome_usuario.localeCompare(y.nome_usuario));
    return { pessoas, sigo, cheio: ids.length >= 1000 };
  },
  async avaliacoes(id) {                           // as avaliações da pessoa + o que ela republicou
    const [o, r, fx] = await Promise.all([
      sb.from("avaliacoes").select(SELECT_AV).eq("usuario_id", id).order("criado_em", { ascending: false }).limit(50),
      sb.from("republicacoes").select("avaliacao_id,criado_em").eq("usuario_id", id).order("criado_em", { ascending: false }).limit(50),
      sb.from("fixados").select("avaliacao_id,fixado_em").eq("usuario_id", id)                      // até 3
    ]);
    if (o.error) throw o.error;
    const originais = await completar(o.data); originais.forEach((a) => { a.evento_em = a.criado_em; });
    const reps = r.error ? [] : r.data;            // sem a tabela nova (SQL ainda não rodou): só as avaliações
    let repub = [];
    if (reps.length) {
      const { data, error } = await sb.from("avaliacoes").select(SELECT_AV).in("id", reps.map((x) => x.avaliacao_id));
      if (error) throw error;
      const quando = Object.fromEntries(reps.map((x) => [x.avaliacao_id, x.criado_em]));
      repub = (await completar(data)).map((a) => ({ ...a, republicado: true, evento_em: quando[a.id] }));
    }
    const todos = [...originais, ...repub];
    const pins = fx.error ? {} : Object.fromEntries((fx.data || []).map((x) => [x.avaliacao_id, x.fixado_em]));   // sem a tabela nova: ninguém fixado
    const faltam = Object.keys(pins).filter((pid) => !todos.some((x) => x.id === pid));                       // fixado antigo, fora dos 50 mais recentes
    if (faltam.length) {
      const { data, error } = await sb.from("avaliacoes").select(SELECT_AV).in("id", faltam);
      if (error) throw error;
      (await completar(data)).forEach((x) => todos.push({ ...x, republicado: x.usuario_id !== id, evento_em: pins[x.id] }));
    }
    todos.forEach((x) => { if (pins[x.id]) x.fixado_em = pins[x.id]; });
    const fixados = todos.filter((x) => x.fixado_em).sort((x, y) => new Date(y.fixado_em) - new Date(x.fixado_em));   // o último fixado fica por cima
    const resto = todos.filter((x) => !x.fixado_em).sort((x, y) => new Date(y.evento_em) - new Date(x.evento_em)).slice(0, 50);
    return [...fixados, ...resto];
  },
  async fixar(avId, sim) {                          // devolve { id da publicação: fixado_em } dos MEUS fixados
    const r = await sb.rpc(sim ? "fixar_post" : "desafixar_post", { p_avaliacao_id: avId });
    if (r.error) throw r.error;
    const { data, error } = await sb.from("fixados").select("avaliacao_id,fixado_em").eq("usuario_id", eu.id);
    if (error) throw error;
    return Object.fromEntries(data.map((x) => [x.avaliacao_id, x.fixado_em]));
  },
  async buscar(q) {
    let c = sb.from("perfis").select("id,nome_usuario,bio,foto_url,criado_em").neq("id", eu.id).limit(20);
    c = q ? c.ilike("nome_usuario", `%${q}%`).order("nome_usuario") : c.order("criado_em", { ascending: false });
    const { data, error } = await c; if (error) throw error; return data;
  },
  async seguir(id) { const { error } = await sb.from("seguidores").insert({ seguidor_id: eu.id, seguido_id: id }); if (error && error.code !== "23505") throw error; },
  async deixar(id) { const { error } = await sb.from("seguidores").delete().eq("seguidor_id", eu.id).eq("seguido_id", id); if (error) throw error; }
};

function tempoDeConta(iso) { const d = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5); return d <= 0 ? "Hoje" : d === 1 ? "1 Dia" : d + " Dias"; }
function pintarAvatar(el, perfil) {
  const nome = (perfil && perfil.nome_usuario) || "?";
  if (perfil && /^https:\/\//.test(perfil.foto_url || "")) { el.style.backgroundImage = `url("${perfil.foto_url}")`; el.textContent = ""; }
  else { el.style.backgroundImage = ""; el.textContent = nome[0].toUpperCase(); }
}

// ---- tela de perfil ----
const avisoPerfil = (t) => { const a = $("pf-aviso"); a.textContent = t || ""; a.hidden = !t; };
function pintarSeguir() {
  const b = $("pf-seguir"), sigo = infoPerfil.euSigo;
  b.textContent = sigo ? "Seguindo" : "Seguir"; b.classList.toggle("sigo", sigo); b.classList.toggle("amarelo", !sigo);
  $("pf-seguidores").textContent = infoPerfil.seguidores;
}
function desenharListaPerfil() {
  const lista = $("pf-lista"); lista.textContent = ""; avisoPerfil("");
  const t = (a) => new Date(a.evento_em || a.criado_em).getTime();      // republicado conta pela data em que foi republicado
  const por = { recentes: (a, b) => t(b) - t(a), curtidas: (a, b) => b.pontuacao - a.pontuacao || t(b) - t(a), nota: (a, b) => (b.nota || 0) - (a.nota || 0) || t(b) - t(a) };
  const dono = perfilAberto === eu.id;
  const fixados = itensPerfil.filter((a) => a.fixado_em).sort((a, b) => new Date(b.fixado_em) - new Date(a.fixado_em));   // o último fixado fica por cima
  const resto = itensPerfil.filter((a) => !a.fixado_em).sort(por[$("pf-ordem").value]);
  [...fixados, ...resto].forEach((a) => lista.append(cartao(a, {
    semAutor: !a.republicado, aviso: avisoPerfil, podeFixar: dono,
    removerAoDesfazer: a.republicado && dono,       // desfazer no próprio perfil tira o cartão da lista
    aoRemover: () => { itensPerfil = itensPerfil.filter((x) => !(x.id === a.id && x.republicado)); if (!lista.children.length) avisoPerfil("Ainda não avaliou nenhuma música."); }
  })));
  if (!itensPerfil.length) avisoPerfil("Ainda não avaliou nenhuma música.");
  else if (itensPerfil.length >= 50) avisoPerfil("Mostrando as 50 avaliações mais recentes.");
}
let itensPerfil = [];
async function abrirPerfil(id, semOrigem) {
  if (!semOrigem) voltarPara = capturarTela();
  perfilAberto = id; infoPerfil = null; mostrar("tela-ver-perfil");
  $("pf-lista").textContent = ""; $("pf-pref").hidden = true; $("pf-seguir").hidden = true; $("pf-editar").hidden = true; $("pf-definir").hidden = true; $("pf-compartilhar").hidden = true; $("pf-compartilhar").querySelector(".copiado").hidden = true;
  $("pf-nome").textContent = ""; $("pf-bio").textContent = ""; $("pf-tempo").textContent = ""; $("pf-banner").style.backgroundImage = ""; pintarAvatar($("pf-foto"), null);
  avisoPerfil("Carregando...");
  try {
    const info = await dadosPerfil.obter(id);
    if (perfilAberto !== id) return;                       // a pessoa já abriu outro perfil
    if (!info) return avisoPerfil("Perfil não encontrado.");
    infoPerfil = info; const p = info.perfil, meu = id === eu.id;
    $("pf-nome").textContent = "@" + p.nome_usuario; $("pf-bio").textContent = p.bio || ""; $("pf-bio").hidden = !p.bio;
    $("pf-tempo").textContent = tempoDeConta(p.criado_em);
    $("pf-banner").style.backgroundImage = /^https:\/\//.test(p.banner_url || "") ? `url("${p.banner_url}")` : "";
    pintarAvatar($("pf-foto"), p);
    $("pf-seguindo").textContent = info.seguindo; $("pf-seguidores").textContent = info.seguidores;
    $("pf-editar").hidden = !meu; $("pf-seguir").hidden = meu; if (!meu) pintarSeguir(); $("pf-compartilhar").hidden = false;
    $("pf-definir").hidden = !meu; $("pf-definir").textContent = info.preferida ? "Trocar música preferida" : "Definir música preferida";
    if (info.preferida) {
      const m = info.preferida.musica || {};
      $("pf-pref").hidden = false; $("pf-pref-halo").style.backgroundImage = fundoHalo(info.preferida.cores);
      const capa = $("pf-pref-capa"); capa.textContent = "";
      if (/^https:\/\//.test(m.capa_url || "")) capa.style.backgroundImage = `url("${m.capa_url}")`; else { capa.style.backgroundImage = ""; capa.textContent = "♪"; }
      $("pf-pref-titulo").textContent = m.titulo || "Música"; $("pf-pref-sub").textContent = [m.artista, m.album].filter(Boolean).join(" – ");
    }
    itensPerfil = await dadosPerfil.avaliacoes(id);
    if (perfilAberto === id) desenharListaPerfil();
  } catch (e) {
    console.error("Erro ao abrir o perfil:", e);
    avisoPerfil("Não foi possível carregar o perfil agora. Tente de novo." + (e && e.message ? " (" + e.message + ")" : ""));
  }
}
function abrirPreferida() {
  const pr = infoPerfil && infoPerfil.preferida; if (!pr) return;
  abrirAvaliacao({ id: "pref-" + infoPerfil.perfil.id, preferida: true, musica_id: pr.musica_id, musica: pr.musica, cores: pr.cores });
}
$("pf-pref-corpo").onclick = abrirPreferida;
$("pf-pref-corpo").onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirPreferida(); } };
$("pf-voltar").onclick = () => (voltarPara || (() => ir("inicio")))();
$("pf-ordem").onchange = desenharListaPerfil;
$("pf-definir").onclick = () => { iniciarAdicionar("preferida"); mostrar("tela-adicionar"); };
$("pf-seguir").onclick = async () => {
  const b = $("pf-seguir"), id = perfilAberto; b.disabled = true;
  try {
    if (infoPerfil.euSigo) await dadosPerfil.deixar(id); else await dadosPerfil.seguir(id);
    infoPerfil.euSigo = !infoPerfil.euSigo; infoPerfil.seguidores += infoPerfil.euSigo ? 1 : -1; pintarSeguir();
  } catch (e) { console.error(e); avisoPerfil("Não foi possível atualizar agora. Tente de novo."); }
  b.disabled = false;
};

// ---- lista de seguidores / seguindo (clicando nos números do perfil) ----
let listaPessoas = { dono: null, tipo: null, nome: "", origem: null }, versaoLista = 0;
const avisoPessoas = (t) => { const x = $("ps-aviso"); x.textContent = t || ""; x.hidden = !t; };
async function abrirPessoas(id, tipo, nome, origem = voltarPara) {
  const v = ++versaoLista; listaPessoas = { dono: id, tipo, nome, origem };
  mostrar("tela-pessoas");
  $("ps-titulo").textContent = tipo === "seguidores" ? "Seguidores" : "Seguindo"; $("ps-sub").textContent = "@" + nome;
  $("ps-lista").textContent = ""; avisoPessoas("Carregando...");
  try {
    const { pessoas, sigo, cheio } = await dadosPerfil.lista(id, tipo);
    if (v !== versaoLista) return;                          // a pessoa já saiu desta lista
    const lista = $("ps-lista"); lista.textContent = ""; avisoPessoas("");
    pessoas.forEach((p) => {
      const linha = elemento("div", "pessoa linha"), ver = elemento("button", "pessoa-ver"), av = elemento("div", "avatar"), info = elemento("div", "info");
      ver.type = "button"; pintarAvatar(av, p); info.append(elemento("b", "", "@" + p.nome_usuario)); if (p.bio) info.append(elemento("small", "", p.bio));
      ver.append(av, info); ver.onclick = () => abrirPerfil(p.id); linha.append(ver);
      if (p.id === eu.id) linha.append(elemento("span", "voce", "Você"));
      else {
        const b = elemento("button", "seg-btn"); b.type = "button";
        const pintar = () => { const s = sigo.has(p.id); b.textContent = s ? "Seguindo" : "Seguir"; b.classList.toggle("sigo", s); b.setAttribute("aria-pressed", s); };
        pintar();
        b.onclick = async () => {
          b.disabled = true;
          try {
            if (sigo.has(p.id)) { await dadosPerfil.deixar(p.id); sigo.delete(p.id); } else { await dadosPerfil.seguir(p.id); sigo.add(p.id); }
            pintar(); avisoPessoas("");
          } catch (e) { console.error(e); avisoPessoas("Não foi possível atualizar agora. Tente de novo."); }
          b.disabled = false;
        };
        linha.append(b);
      }
      lista.append(linha);
    });
    if (!pessoas.length) avisoPessoas(tipo === "seguidores" ? "Ainda não tem seguidores." : "Ainda não segue ninguém.");
    else if (cheio) avisoPessoas("Mostrando as primeiras 1000 pessoas.");
  } catch (e) {
    console.error("Erro ao abrir a lista:", e);
    if (v === versaoLista) avisoPessoas("Não foi possível carregar a lista agora. Tente de novo.");
  }
}
const verLista = (tipo) => { if (infoPerfil) abrirPessoas(perfilAberto, tipo, infoPerfil.perfil.nome_usuario); };
$("pf-ver-seguidores").onclick = () => verLista("seguidores");
$("pf-ver-seguindo").onclick = () => verLista("seguindo");
$("ps-voltar").onclick = () => { voltarPara = listaPessoas.origem; abrirPerfil(listaPessoas.dono, true); };

// ---- editar o próprio perfil (reaproveita a tela de criar perfil) ----
let editandoPerfil = false;
function restaurarFormPerfil() { editandoPerfil = false; limparImgPerfil(); $("perfil-titulo").textContent = "Seu perfil"; $("perfil-nome").disabled = false; $("cancelar-perfil").hidden = true; }
$("pf-editar").onclick = () => {
  editandoPerfil = true; const p = eu.perfil; erro("erro-perfil");
  $("perfil-titulo").textContent = "Editar perfil"; $("perfil-nome").value = p.nome_usuario; $("perfil-nome").disabled = true;
  $("perfil-bio").value = p.bio || ""; $("arq-foto").value = ""; $("arq-banner").value = ""; limparImgPerfil(); $("cancelar-perfil").hidden = false;
  $("previa-banner").style.backgroundImage = /^https:\/\//.test(p.banner_url || "") ? `url("${p.banner_url}")` : ""; pintarAvatar($("previa-foto"), p);
  mostrar("tela-perfil");
};
$("cancelar-perfil").onclick = () => { restaurarFormPerfil(); abrirPerfil(eu.id, true); };
$("form-perfil").onsubmit = async (ev) => {                  // substitui o do primeiro acesso: agora serve para criar e para editar
  ev.preventDefault(); erro("erro-perfil");
  const nome = $("perfil-nome").value.trim(), bio = $("perfil-bio").value.trim();
  if (!editandoPerfil && !/^[A-Za-z0-9_.]{3,20}$/.test(nome)) return erro("erro-perfil", "Nome de usuário: 3 a 20 caracteres, só letras, números, _ e ponto.");
  const b = ev.submitter; ocupado(b, true);
  try {
    const { data } = await sb.auth.getSession(), uid = data.session.user.id;
    const foto_url = await enviarImagem("fotos-perfil", uid, (imgPerfil.foto && imgPerfil.foto.blob), "foto");
    const banner_url = await enviarImagem("banners", uid, (imgPerfil.banner && imgPerfil.banner.blob), "banner");
    if (editandoPerfil) {
      const campos = { bio: bio || null }; if (foto_url) campos.foto_url = foto_url; if (banner_url) campos.banner_url = banner_url;
      const { error } = await sb.from("perfis").update(campos).eq("id", uid); if (error) throw error;
      Object.assign(eu.perfil, campos); restaurarFormPerfil(); abrirPerfil(uid, true);
    } else {
      const { error } = await sb.from("perfis").insert({ id: uid, nome_usuario: nome, bio: bio || null, foto_url, banner_url });
      if (error) { if (error.code === "23505") throw new Error("Esse nome de usuário já está em uso."); throw new Error(traduzir(error)); }
      rotear();
    }
  } catch (e) {
    erro("erro-perfil", e.message && /usuário|Imagem/.test(e.message) ? e.message : "Não foi possível salvar o perfil. Tente de novo.");
  }
  ocupado(b, false);
};

// ---- busca de pessoas ----
const avisoBusca = (t) => { const a = $("bu-aviso"); a.textContent = t || ""; a.hidden = !t; };
let esperaBusca = null, versaoBusca = 0;
async function carregarPessoas() {
  const q = $("bu-q").value.replace(/[^A-Za-z0-9_.]/g, ""), v = ++versaoBusca;
  if (q.length === 1) return;                                // espera pelo menos 2 letras
  $("bu-titulo").textContent = q ? "Resultados" : "Pessoas novas"; avisoBusca("Buscando...");
  try {
    const pessoas = await dadosPerfil.buscar(q); if (v !== versaoBusca) return;
    const lista = $("bu-lista"); lista.textContent = ""; avisoBusca("");
    pessoas.forEach((p) => {
      const b = elemento("button", "pessoa"), av = elemento("div", "avatar"), info = elemento("div", "info");
      b.type = "button"; pintarAvatar(av, p); info.append(elemento("b", "", "@" + p.nome_usuario)); if (p.bio) info.append(elemento("small", "", p.bio));
      b.append(av, info); b.onclick = () => abrirPerfil(p.id); lista.append(b);
    });
    if (!pessoas.length) avisoBusca(q ? "Ninguém encontrado com esse nome." : "Ainda não há outras pessoas por aqui.");
  } catch (e) { console.error(e); if (v === versaoBusca) avisoBusca("Não foi possível buscar agora. Tente de novo."); }
}
function abrirBuscar() { mostrar("tela-buscar"); carregarPessoas(); }
$("bu-q").addEventListener("input", () => { clearTimeout(esperaBusca); esperaBusca = setTimeout(carregarPessoas, 300); });
$("bu-q").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); clearTimeout(esperaBusca); carregarPessoas(); } });
$("bu-ir").onclick = carregarPessoas;


// =====================================================================
// COMENTÁRIOS (conversas estilo Twitter: um nível por vez)
// =====================================================================
const normCom = (r) => ({
  id: r.id, avaliacao_id: r.avaliacao_id, pai_id: r.comentario_pai_id || null, usuario_id: r.usuario_id,
  autor: { nome_usuario: r.nome_usuario, foto_url: r.foto_url }, texto: r.texto, criado_em: r.criado_em,
  pontuacao: r.pontuacao || 0, minha: r.minha || null, respostas: r.respostas || 0, responde_a: r.responde_a || null
});
const dadosCom = DEMO ? {
  async lista(avId, paiId) { return COMENTARIOS_DEMO.filter((c) => c.avaliacao_id === avId && (c.pai_id || null) === (paiId || null)).map((c) => ({ ...c, autor: autorDemo(c.usuario_id), respostas: respostasDemo(c.id) })); },
  async foco(id) {
    const c = COMENTARIOS_DEMO.find((x) => x.id === id); if (!c) return null;
    return { ...c, autor: autorDemo(c.usuario_id), respostas: respostasDemo(c.id), responde_a: respondeADemo(c) };
  },
  async comentar(avId, paiId, texto) { COMENTARIOS_DEMO.push({ id: "c" + Date.now() + Math.random(), avaliacao_id: avId, pai_id: paiId || null, usuario_id: eu.id, texto, criado_em: new Date().toISOString(), pontuacao: 0, minha: null }); },
  async apagar(id) { const ids = new Set(), colher = (i) => { ids.add(i); COMENTARIOS_DEMO.filter((c) => c.pai_id === i).forEach((c) => colher(c.id)); }; colher(id); COMENTARIOS_DEMO.splice(0, COMENTARIOS_DEMO.length, ...COMENTARIOS_DEMO.filter((c) => !ids.has(c.id))); },
  async reagir(c, tipo) {
    const o = COMENTARIOS_DEMO.find((x) => x.id === c.id), v = (m) => (m === "curtir" ? 1 : m === "discordar" ? -1 : 0), nova = o.minha === tipo ? null : tipo;
    o.pontuacao = Math.max(0, o.pontuacao + v(nova) - v(o.minha)); o.minha = nova; return { minha: nova, pontuacao: o.pontuacao };
  },
  async total(avId) { return COMENTARIOS_DEMO.filter((c) => c.avaliacao_id === avId).length; }
} : {
  async lista(avId, paiId) { const { data, error } = await sb.rpc("conversa_comentarios", { p_avaliacao_id: avId, p_pai_id: paiId || null }); if (error) throw error; return data.map((r) => normCom({ ...r, avaliacao_id: avId, comentario_pai_id: paiId || null })); },
  async foco(id) { const { data, error } = await sb.rpc("comentario_foco", { p_id: id }); if (error) throw error; return data && data[0] ? normCom(data[0]) : null; },
  async comentar(avId, paiId, texto) { const { error } = await sb.from("comentarios").insert({ avaliacao_id: avId, comentario_pai_id: paiId || null, texto }); if (error) throw error; },
  async apagar(id) { const { error } = await sb.from("comentarios").delete().eq("id", id); if (error) throw error; },
  async reagir(c, tipo) {
    const r = c.minha === tipo ? await sb.rpc("remover_reacao", { p_comentario_id: c.id }) : await sb.rpc("reagir", { p_tipo: tipo, p_comentario_id: c.id });
    if (r.error) throw r.error;
    const { data } = await sb.from("comentarios_placar").select("pontuacao").eq("comentario_id", c.id).maybeSingle();
    return { minha: c.minha === tipo ? null : tipo, pontuacao: data ? data.pontuacao : 0 };
  },
  async total(avId) { const { data } = await sb.from("avaliacoes_comentarios").select("total").eq("avaliacao_id", avId).maybeSingle(); return data ? data.total : 0; }
};

let conv = { av: null, foco: null }, pilhaConv = [], versaoConv = 0, alvoApagar = null;
const COM_MAX = 1000;
const avisoConv = (t) => { const a = $("conv-aviso"); a.textContent = t || ""; a.hidden = !t; };
const podeApagar = (c) => c.usuario_id === eu.id || (conv.av && conv.av.usuario_id === eu.id);

// Abre a conversa de uma avaliação (comentarioId vazio) ou de um comentário em destaque.
// modo: "novo" (vem de fora), "dentro" (desce/sobe um nível), "voltar" (restaura sem mexer no histórico).
function abrirConversa(av, comentarioId = null, modo = "novo") {
  if (modo === "novo") pilhaConv = [capturarTela()];
  else if (modo === "dentro") { const a = conv.av, id = conv.foco ? conv.foco.id : null; pilhaConv.push(() => abrirConversa(a, id, "voltar")); }
  conv = { av, foco: null, focoId: comentarioId };
  mostrar("tela-conversa"); carregarConversa();
}
function voltarConv() { const f = pilhaConv.pop(); if (f) f(); else ir("inicio"); }
$("voltar-conv").onclick = voltarConv;

function pillsCom(c) {
  const box = elemento("div", "acoes"), cur = elemento("button", "pill curtir"), dis = elemento("button", "pill discordar");
  cur.type = dis.type = "button";
  cur.innerHTML = '<span class="icone i-estrela"></span><span class="n"></span>'; dis.innerHTML = '<span class="icone i-discordar"></span>';
  cur.setAttribute("aria-label", "Curtir"); dis.setAttribute("aria-label", "Discordar");
  const pintar = () => { cur.querySelector(".n").textContent = c.pontuacao; cur.setAttribute("aria-pressed", String(c.minha === "curtir")); dis.setAttribute("aria-pressed", String(c.minha === "discordar")); };
  const reagir = async (tipo, b) => {
    b.classList.add("ocupado");
    try { const r = await dadosCom.reagir(c, tipo); c.minha = r.minha; c.pontuacao = r.pontuacao; pintar(); }
    catch (e) { console.error(e); erro("erro-conversa", "Não foi possível registrar sua reação agora."); }
    b.classList.remove("ocupado");
  };
  cur.onclick = (ev) => { ev.stopPropagation(); reagir("curtir", cur); }; dis.onclick = (ev) => { ev.stopPropagation(); reagir("discordar", dis); };
  pintar(); box.append(cur, dis); return box;
}
function pillRespostas(c, aoClicar) {
  const b = elemento("button", "pill coment"); b.type = "button"; b.innerHTML = '<span class="icone i-comentario"></span><span class="n"></span>';
  b.querySelector(".n").textContent = c.respostas; b.setAttribute("aria-label", c.respostas + " respostas");
  b.onclick = (ev) => { ev.stopPropagation(); aoClicar(); }; return b;
}
function cartaoCom(c, destaque) {
  const d = elemento("div", "com" + (destaque ? " foco" : "")), cab = elemento("div", "cab");
  const quem = elemento("button", "autor-com"); quem.type = "button";
  const av = elemento("div", "avatar"); pintarAvatar(av, c.autor); quem.append(av, elemento("span", "nome", "@" + ((c.autor && c.autor.nome_usuario) || "alguém")));
  quem.onclick = (ev) => { ev.stopPropagation(); abrirPerfil(c.usuario_id); };
  cab.append(quem, elemento("span", "t", tempoRelativo(c.criado_em)));
  d.append(cab, elemento("p", "texto-c", c.texto));
  const acoes = pillsCom(c);
  acoes.append(pillRespostas(c, () => (destaque ? $("texto-com").focus() : abrirConversa(conv.av, c.id, "dentro"))));
  if (podeApagar(c)) { const ap = elemento("button", "apagar", "Apagar"); ap.type = "button"; ap.onclick = (ev) => { ev.stopPropagation(); pedirApagar(c); }; acoes.append(ap); }
  d.append(acoes);
  if (!destaque) { d.classList.add("clicavel"); d.onclick = () => abrirConversa(conv.av, c.id, "dentro"); }
  return d;
}
function desenharContexto() {
  const ctx = $("conv-contexto"); ctx.textContent = "";
  const emFoco = !!conv.foco;
  $("conv-titulo").textContent = emFoco ? "Conversa" : "Comentários";
  $("texto-com").placeholder = emFoco ? "Responder a @" + conv.foco.autor.nome_usuario + "..." : "Escreva um comentário...";
  $("enviar-com").textContent = emFoco ? "Responder" : "Comentar";
  if (!emFoco) {
    const av = conv.av, m = av.musica || {}, r = elemento("div", "resumo"), corpo = elemento("div", "corpo"), autor = elemento("div", "autor"), avt = elemento("div", "avatar");
    pintarAvatar(avt, av.autor); autor.append(avt, elemento("span", "nome", "@" + ((av.autor && av.autor.nome_usuario) || "alguém")));
    if (av.tipo === "texto") {                       // texto livre: mostra o texto, sem música nem prévia
      corpo.append(autor, elemento("p", "texto-resumo", av.critica || "")); r.append(corpo); r.style.cursor = "default"; ctx.append(r);
    } else {
      const ehAlbum = av.tipo === "album";
      let nota = estrelasLeitura(av.nota);
      if (ehAlbum) { nota = elemento("div", "nota-album"); nota.append(estrelasLeitura(av.nota)); if (av.media != null) nota.append(elemento("b", "media-num", formatarMedia(av.media))); }
      corpo.append(autor, elemento("h3", "", m.titulo || "Música"), nota);
      const halo = elemento("div", "halo"), capa = elemento("div", "capa-g"); halo.style.backgroundImage = fundoHalo(av.cores);
      if (/^https:\/\//.test(m.capa_url || "")) capa.style.backgroundImage = `url("${m.capa_url}")`; else capa.textContent = "♪";
      halo.append(capa); r.append(corpo, halo); r.onclick = () => (ehAlbum ? abrirAlbum(av) : abrirAvaliacao(av)); ctx.append(r);
      if (ehAlbum) { const fx = faixasEl(av); ctx.append(fx.el); fx.habilitarPrevias(); }
    }
  } else {
    const p = elemento("p", "contexto"), b = elemento("button", "", conv.foco.pai_id ? "Ver o comentário anterior" : "Ver todos os comentários"); b.type = "button";
    b.onclick = () => abrirConversa(conv.av, conv.foco.pai_id || null, "dentro");
    p.append(document.createTextNode("Respondendo a "), elemento("b", "", "@" + (conv.foco.responde_a || "alguém")), document.createTextNode(" · "), b);
    ctx.append(p, cartaoCom(conv.foco, true));
  }
}
const ordenarCom = (l) => {
  const f = { recentes: (a, b) => b.criado_em.localeCompare(a.criado_em), antigos: (a, b) => a.criado_em.localeCompare(b.criado_em),
    curtidas: (a, b) => b.pontuacao - a.pontuacao || b.criado_em.localeCompare(a.criado_em) }[$("ordem-com").value];
  return [...l].sort(f);
};
function desenharListaCom() {
  const lista = $("conv-lista"); lista.textContent = "";
  ordenarCom(conv.itens || []).forEach((c) => lista.append(cartaoCom(c, false)));
  const vazio = $("conv-vazio"); vazio.hidden = (conv.itens || []).length > 0;
  vazio.textContent = conv.foco ? "Ninguém respondeu ainda. Seja a primeira pessoa." : "Ainda não há comentários. Seja a primeira pessoa a comentar.";
}
async function carregarConversa() {
  const v = ++versaoConv; erro("erro-conversa"); avisoConv("Carregando..."); $("conv-lista").textContent = ""; $("conv-vazio").hidden = true;
  try {
    const foco = conv.focoId ? await dadosCom.foco(conv.focoId) : null;
    if (v !== versaoConv) return;
    if (conv.focoId && !foco) { avisoConv(""); return voltarConv(); }       // o comentário foi apagado
    conv.foco = foco; conv.itens = await dadosCom.lista(conv.av.id, foco ? foco.id : null);
    if (v !== versaoConv) return;
    avisoConv(""); desenharContexto(); desenharListaCom();
  } catch (e) {
    console.error("Erro ao carregar comentários:", e);
    if (v === versaoConv) avisoConv("Não foi possível carregar os comentários agora. Tente de novo." + (e && e.message ? " (" + e.message + ")" : ""));
  }
}
async function atualizarTotalCartao() {
  try { conv.av.comentarios = await dadosCom.total(conv.av.id); if (conv.av._pintarCom) conv.av._pintarCom(); } catch (e) { console.error(e); }
}
$("ordem-com").onchange = desenharListaCom;
$("texto-com").addEventListener("input", () => { const t = $("texto-com"); $("contador-com").textContent = t.value.length + "/" + COM_MAX; $("enviar-com").disabled = !t.value.trim(); });
$("enviar-com").onclick = async () => {
  const texto = $("texto-com").value.trim(); if (!texto) return;
  const b = $("enviar-com"); b.disabled = true; erro("erro-conversa");
  try {
    await dadosCom.comentar(conv.av.id, conv.foco ? conv.foco.id : null, texto);
    $("texto-com").value = ""; $("texto-com").dispatchEvent(new Event("input"));
    await carregarConversa(); await atualizarTotalCartao();
  } catch (e) {
    console.error(e); erro("erro-conversa", semConexao(e) ? "Não consegui falar com o servidor. Tente de novo em instantes." : "Não foi possível publicar o comentário agora. Tente de novo.");
    b.disabled = false;
  }
};

// ---- apagar (com confirmação) ----
function pedirApagar(c) {
  alvoApagar = c;
  $("m-p").textContent = c.respostas ? `As ${c.respostas} respostas dele também serão apagadas.` : "Esta ação não pode ser desfeita.";
  $("modal").hidden = false; $("m-cancelar").focus();
}
function fecharModal() { $("modal").hidden = true; alvoApagar = null; }
$("m-cancelar").onclick = fecharModal;
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("modal").hidden) fecharModal(); });
$("m-apagar").onclick = async () => {
  const c = alvoApagar; fecharModal(); if (!c) return;
  try {
    await dadosCom.apagar(c.id);
    if (conv.foco && conv.foco.id === c.id) voltarConv(); else await carregarConversa();
    await atualizarTotalCartao();
  } catch (e) { console.error(e); erro("erro-conversa", "Não foi possível apagar agora. Tente de novo."); }
};

// =====================================================================
// COMPARTILHAR PERFIL (link: seusite/?u=nome_de_usuario)
// =====================================================================
const linkPerfil = (nome) => location.origin + location.pathname + "?u=" + encodeURIComponent(nome);
let tempoCopiado = null;
$("pf-compartilhar").onclick = async () => {
  if (!infoPerfil) return;
  const b = $("pf-compartilhar"), nome = infoPerfil.perfil.nome_usuario, url = linkPerfil(nome);
  const celular = window.matchMedia && matchMedia("(pointer: coarse)").matches;   // celular: folha de compartilhar; computador: copia o link
  if (celular && navigator.share) {
    try { await navigator.share({ title: "@" + nome + " no Syncthesia", text: "Veja o perfil de @" + nome + " no Syncthesia", url }); return; }
    catch (e) { if (e && e.name === "AbortError") return; }                      // fechou a folha: nada a fazer; outro erro: copia o link
  }
  try { await navigator.clipboard.writeText(url); }
  catch (_) { window.prompt("Copie o link do perfil:", url); return; }            // navegador sem acesso à área de transferência
  const aviso = b.querySelector(".copiado"); aviso.hidden = false; clearTimeout(tempoCopiado);
  tempoCopiado = setTimeout(() => { aviso.hidden = true; }, 2200);
};

// Quem abre o link sem estar logado entra primeiro e depois cai no perfil.
const CHAVE_CONVITE = "syncthesia_perfil_pendente";
let conviteMemoria = null;
(function lerConvite() {
  const u = new URLSearchParams(location.search).get("u");
  if (u === null) return;
  history.replaceState(null, "", location.pathname + location.hash);              // limpa o ?u= da barra de endereço
  if (!/^[A-Za-z0-9_.]{3,20}$/.test(u)) return;
  conviteMemoria = u;
  try { localStorage.setItem(CHAVE_CONVITE, JSON.stringify({ nome: u, ate: Date.now() + 864e5 })); } catch (_) {}   // guarda por 24 h (cadastro com e-mail de confirmação)
})();
function pegarConvite() {
  if (conviteMemoria) return conviteMemoria;
  try { const c = JSON.parse(localStorage.getItem(CHAVE_CONVITE) || "null"); if (c && c.nome && c.ate > Date.now()) return c.nome; } catch (_) {}
  return null;
}
function limparConvite() { conviteMemoria = null; try { localStorage.removeItem(CHAVE_CONVITE); } catch (_) {} }
function avisoConvite() {
  const nome = pegarConvite();
  document.querySelectorAll(".aviso-convite").forEach((el) => { el.hidden = !nome; if (nome) el.textContent = "Entre ou crie sua conta para ver o perfil de @" + nome + "."; });
}
const ID_INEXISTENTE = "00000000-0000-0000-0000-000000000000";                    // faz a tela de perfil mostrar "Perfil não encontrado."
async function abrirConvite() {
  const nome = pegarConvite(); if (!nome) return;
  limparConvite();
  let id = null;
  try { id = await dadosPerfil.idPorNome(nome); } catch (e) { console.error("Link de perfil:", e); }
  abrirPerfil(id || ID_INEXISTENTE);
}

sb.auth.onAuthStateChange((evento) => { if (evento === "SIGNED_OUT") mostrar("tela-entrar"); });
rotear();
