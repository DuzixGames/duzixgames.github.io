// Monta as páginas a partir de dados.js e das versões publicadas no GitHub (Releases).
{
const main = document.getElementById("conteudo");
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const link = u => /^https:\/\//.test(u) ? esc(u) : "#inicio";

// Descobre o repositório pelo endereço: dono.github.io/repo ou dono.github.io
function repositorio() {
  if (SITE.repositorio) return SITE.repositorio;
  const dono = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
  if (!dono) return "";
  const pasta = location.pathname.split("/").filter(p => p && !p.endsWith(".html"))[0];
  return `${dono[1]}/${pasta || location.hostname}`;
}
const REPO = repositorio();
let versoes = [], estado = REPO ? "buscando" : "vazio";

// survivors-1.0 pertence ao jogo "survivors". Etiqueta sem jogo (v0.41.0) vale para o primeiro da lista.
const jogoDe = tag => (SITE.jogos.find(j => tag.toLowerCase().startsWith(j.id.toLowerCase() + "-")) || SITE.jogos[0]).id;
const numero = tag => (tag.match(/\d+(\.\d+)*/) || [tag])[0];

async function buscar() {
  if (!REPO) return;
  try {
    let dados = null;
    try { const g = JSON.parse(sessionStorage.getItem("versoes")); if (g && g.repo === REPO && Date.now() - g.em < 300000) dados = g.dados; } catch {}
    if (!dados) {
      const r = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100`);
      if (!r.ok) throw new Error(r.status);
      dados = (await r.json()).filter(v => !v.draft && !v.prerelease).map(v => {
        const apk = (v.assets || []).find(a => a.name.toLowerCase().endsWith(".apk"));
        return { jogo: jogoDe(v.tag_name), versao: numero(v.tag_name), data: (v.published_at || "").slice(0, 10), titulo: v.name || v.tag_name, texto: v.body || "", apk: apk ? { url: apk.browser_download_url, mb: apk.size / 1048576 } : null };
      });
      try { sessionStorage.setItem("versoes", JSON.stringify({ repo: REPO, em: Date.now(), dados })); } catch {}
    }
    versoes = dados.sort((a, b) => b.data.localeCompare(a.data) || b.versao.localeCompare(a.versao, "pt", { numeric: true }));
    estado = "pronto";
  } catch { estado = "erro"; }
  mostrar(true);
}

const dia = d => { const [a, m, x] = d.split("-").map(Number); return a ? new Date(a, m - 1, x).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" }) : ""; };

function baixar(jogo) {
  const v = versoes.find(x => x.jogo === jogo.id && x.apk);
  if (v) return `<a class="botao" href="${link(v.apk.url)}">Baixar para Android</a><p class="dados">Versão ${esc(v.versao)}, ${v.apk.mb.toFixed(0)} MB, ${dia(v.data)}. <a href="#instalar">Como instalar</a></p>`;
  if (estado === "buscando") return `<span class="botao parado">Procurando a versão mais nova</span>`;
  if (estado === "erro") return `<a class="botao" href="https://github.com/${esc(REPO)}/releases">Ver versões no GitHub</a><p class="dados">Não deu para achar a versão mais nova agora. O arquivo está na lista do GitHub.</p>`;
  return `<span class="botao parado">Download em breve</span><p class="dados">O primeiro APK ainda não foi publicado. <a href="#novidades">Veja as novidades</a></p>`;
}

function posts(limite) {
  const chave = p => p.jogo + p.versao, deLa = new Set(versoes.map(chave));
  const todos = [...versoes, ...SITE.novidades.filter(n => !deLa.has(chave(n)))].sort((a, b) => b.data.localeCompare(a.data) || String(b.versao).localeCompare(String(a.versao), "pt", { numeric: true }));
  return `<ol class="posts">${todos.slice(0, limite).map(p => {
    const jogo = SITE.jogos.find(j => j.id === p.jogo);
    return `<li class="post"><div><time datetime="${esc(p.data)}">${dia(p.data)}</time><small>${esc(jogo ? jogo.nome : "")}${p.versao ? " " + esc(p.versao) : ""}</small></div><div><h3>${esc(p.titulo)}</h3>${corpo(p.texto)}</div></li>`;
  }).join("")}</ol>`;
}
// Texto simples: linha que começa com - vira item de lista; # e ** são ignorados.
function corpo(t) {
  if (Array.isArray(t)) return `<ul>${t.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  let html = "", lista = false;
  for (const crua of String(t).split(/\r?\n/)) {
    const l = crua.replace(/\*\*|^#+\s*/g, "").trim(), item = /^[-*]\s+/.test(l);
    if (lista && !item) { html += "</ul>"; lista = false; }
    if (!l) continue;
    if (item && !lista) { html += "<ul>"; lista = true; }
    html += item ? `<li>${esc(l.replace(/^[-*]\s+/, ""))}</li>` : `<p>${esc(l)}</p>`;
  }
  return html + (lista ? "</ul>" : "");
}

const passos = `<ol class="passos"><li>Toque em “Baixar para Android” e espere o arquivo terminar.</li><li>Abra o arquivo baixado. Se o Android avisar que o navegador não pode instalar apps, toque em Configurações e permita só para esse navegador.</li><li>Volte e toque em Instalar.</li><li>Para atualizar, repita os passos por cima do jogo que você já tem. Não desinstale: é isso que mantém seu progresso.</li></ol>`;

function inicio() {
  const novo = SITE.jogos[0];
  return `<section class="abertura"><h1>Jogos de celular da DuzixGames</h1><p>Baixe direto daqui e jogue no seu Android.</p>
  <div class="prateleira">${SITE.jogos.length < 2 ? `<div class="vazio">Em breve</div>` : ""}${SITE.jogos.map(j => `<a class="cartucho" style="--cor:${esc(j.cor)}" href="#jogo-${esc(j.id)}"><img src="${esc(j.icone)}" alt="" width="512" height="512">${esc(j.nome)}</a>`).join("")}<div class="vazio">Em breve</div></div>
  <div class="console"><div class="cruz" aria-hidden="true"></div><div>${baixar(novo)}</div><div class="bolas" aria-hidden="true"><i></i><i></i></div></div></section>
  <section class="faixa"><h2>Novidades</h2>${posts(3)}<a class="mais" href="#novidades">Ver todas as novidades</a></section>
  <section class="faixa convite"><h2>${esc(SITE.apoio.titulo)}</h2><p>${esc(SITE.apoio.texto)}</p><a class="botao" href="#apoiar">Apoiar</a></section>`;
}

function apoiar() {
  const a = SITE.apoio, pronto = a.chave || a.qr;
  return `<section class="faixa apoio"><h1>${esc(a.titulo)}</h1><p>${esc(a.texto)}</p>${pronto ? `<div class="pix">${a.qr ? `<img src="${esc(a.qr)}" alt="QR Code do Pix para apoiar o jogo" width="300" height="300">` : ""}<div>${a.qr ? `<p><b>No computador ou em outro celular:</b> abra o app do banco, escolha Pix e aponte para o QR Code.</p>` : ""}${a.chave ? `<p><b>Neste celular:</b> copie a chave e cole em Pix, no app do banco.</p><code>${esc(a.chave)}</code><button type="button" class="botao" data-copiar="${esc(a.chave)}">Copiar chave Pix</button><p class="dados" role="status"></p>` : ""}</div></div>` : `<span class="botao parado">Em breve</span>`}<p class="dados">${esc(a.aviso)}</p></section>`;
}

let mapa = 0;
function paginaJogo(j) {
  const mapas = Object.keys(j.partida || {});
  return `<section class="capa"><img src="${esc(j.capa)}" alt=""><div class="faixa"><h1>${esc(j.nome)}</h1><p>${esc(j.frase)}</p>${baixar(j)}</div></section>
  <section class="faixa sobre"><img src="${esc(j.icone)}" alt="Ícone do jogo" width="512" height="512"><p>${esc(j.sobre)}</p></section>
  ${mapas.length ? `<section class="faixa partida"><h2>Uma partida, minuto a minuto</h2><div class="mapas" role="group" aria-label="Mapa">${mapas.map((m, i) => `<button type="button" data-mapa="${i}" aria-pressed="${i === mapa}">${esc(m)}</button>`).join("")}</div><ol class="relogio">${relogio(j)}</ol></section>` : ""}
  <section class="faixa" style="padding-bottom:24px"><h2>No jogo</h2></section><div class="telas" tabindex="0" role="region" aria-label="Imagens do jogo">${j.telas.map(([s, t]) => `<figure><img src="${esc(s)}" alt="${esc(t)}" width="1280" height="576" loading="lazy"><figcaption>${esc(t)}</figcaption></figure>`).join("")}</div>
  ${j.herois ? `<section class="faixa"><h2>Escolha o seu herói</h2><ul class="herois">${j.herois.map(([s, n]) => `<li><img src="${esc(s)}" alt="" width="160" height="160" loading="lazy">${esc(n)}</li>`).join("")}</ul></section>` : ""}
  <section class="faixa instala"><h2>Como instalar</h2>${passos}</section>`;
}
const relogio = j => Object.values(j.partida)[mapa].map(([t, n, d, img]) => `<li class="${img ? "chefe" : ""}"><b>${esc(t)}</b><i></i><div class="fato">${img ? `<img src="${esc(img)}" alt="" width="128" height="128">` : ""}<div>${esc(n)}${d ? `<small>${esc(d)}</small>` : ""}</div></div></li>`).join("");

let atual = null;
function mostrar(mesma) {
  const onde = location.hash.slice(1) || "inicio", jogo = SITE.jogos.find(j => "jogo-" + j.id === onde);
  if (onde === "conteudo") return;
  if (!mesma && onde !== atual) mapa = 0;
  atual = onde;
  main.innerHTML = jogo ? paginaJogo(jogo) : onde === "novidades" ? `<section class="faixa"><h1 style="margin-bottom:.6em">Novidades</h1>${posts()}</section>` : onde === "instalar" ? `<section class="faixa instala"><h1 style="margin-bottom:.6em">Como instalar</h1>${passos}</section>` : onde === "apoiar" ? apoiar() : inicio();
  document.title = (jogo ? jogo.nome + " | " : onde === "novidades" ? "Novidades | " : onde === "instalar" ? "Como instalar | " : onde === "apoiar" ? "Apoiar | " : "") + "DuzixGames";
  for (const a of document.querySelectorAll(".topo nav a")) { const h = a.hash.slice(1); if (h === onde || (h === "inicio" && !["novidades", "instalar", "apoiar"].includes(onde))) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); }
  if (!mesma) scrollTo(0, 0);
}
main.addEventListener("click", async e => {
  const c = e.target.closest("[data-copiar]");
  if (c) {
    const fala = main.querySelector("[role=status]");
    try { await navigator.clipboard.writeText(c.dataset.copiar); fala.textContent = "Chave copiada. Agora cole no app do banco."; }
    catch { getSelection().selectAllChildren(main.querySelector(".pix code")); fala.textContent = "Não deu para copiar sozinho. A chave está marcada: segure nela e toque em Copiar."; }
    return;
  }
  const b = e.target.closest("[data-mapa]"); if (!b) return;
  mapa = Number(b.dataset.mapa);
  for (const x of main.querySelectorAll("[data-mapa]")) x.setAttribute("aria-pressed", x === b);
  main.querySelector(".relogio").innerHTML = relogio(SITE.jogos.find(j => "jogo-" + j.id === atual));
});
addEventListener("hashchange", () => { mostrar(); main.focus({ preventScroll: true }); });
mostrar(); buscar();
}
