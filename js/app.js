// Telas, menu de temas, seleção das palavras, marca-texto e progresso.
/* ---------- estrutura em árvore ----------
   Cada revistinha tem um "caminho" (categoria > grupo > subgrupo...). Os grupos nascem dos caminhos. */
const pathOf = m => m.caminho && m.caminho.length ? m.caminho : ['Outros'];
const CATEGORIAS = [...new Set(MAGS.map(m => pathOf(m)[0]))];
const startsWith = (p, path) => path.every((g, i) => p[i] === g);
function childrenOf(path) {
  const groups = [], mags = [];
  MAGS.forEach((m, mi) => {
    const p = pathOf(m);
    if (p.length < path.length || !startsWith(p, path)) return;
    if (p.length === path.length) mags.push(mi);
    else if (!groups.includes(p[path.length])) groups.push(p[path.length]);
  });
  return { groups, mags };
}
const magsUnder = path => MAGS.map((m, mi) => mi).filter(mi => startsWith(pathOf(MAGS[mi]), path) && pathOf(MAGS[mi]).length >= path.length);

/* Destaques do carrossel. Use id (revistinha) ou grupo (caminho). Com pi, abre direto a página (pi: 0 é a página 1). cor é opcional. */
const DESTAQUES = [
  { id: 'festas', pi: 9, cor: '#1F6B4A', selo: 'Especial de fim de ano', titulo: 'Clima de Natal', texto: 'Panetone, rabanada, pisca-pisca e amigo secreto: doze palavras para entrar no espírito das festas.' },
  { grupo: ['Cinema e Livros', 'Saga Crepúsculo'], selo: 'Saga completa', titulo: 'Saga Crepúsculo', texto: 'Cinco revistinhas, uma para cada livro, incluindo Sol da Meia-Noite. Volte para Forks!' },
  { grupo: ['Territórios', 'América', 'Brasil'], selo: 'Novidade', titulo: 'Brasil de ponta a ponta', texto: 'Símbolos nacionais, folclore, festas populares e culinária. Em breve, um caça-palavras para cada estado.' },
  { id: 'comidas', selo: 'Hora do lanche', titulo: 'Sabores do Brasil', texto: 'Comidas típicas, doces caseiros, café da manhã e feira livre. Dá até fome.' },
  { id: 'cinema', selo: 'Luz, câmera, letras', titulo: 'Cinema em Cartaz', texto: 'Clássicos, animações, cinema brasileiro e muito mais. Pegue a pipoca e comece.' }
];
const COLORS = [
  { n: 'Amarelo', c: '#FFE14D' }, { n: 'Rosa', c: '#FF7EB6' }, { n: 'Verde', c: '#5EE08A' },
  { n: 'Azul', c: '#5BB8FF' }, { n: 'Laranja', c: '#FF9F43' }, { n: 'Lilás', c: '#B98BFF' }
];
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

/* ---------- armazenamento local ---------- */
function load(k, d) { try { const v = localStorage.getItem('universo-cp:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
function save(k, v) { try { localStorage.setItem('universo-cp:' + k, JSON.stringify(v)); } catch (e) {} }
const state = {
  view: 'home', mi: 0, pi: 0, path: [],
  diff: load('diff', 'medio'),
  color: load('color', COLORS[0].c),
  progress: load('progress', {}),
  withKey: load('withKey', true)
};
if (!DIFFS[state.diff]) state.diff = 'medio';
const pkey = (mi, pi, d) => MAGS[mi].id + ':' + pi + ':' + (d || state.diff);
const getProg = (mi, pi, d) => state.progress[pkey(mi, pi, d)] || { found: {}, done: false };
function setProg(mi, pi, p) { state.progress[pkey(mi, pi)] = p; save('progress', state.progress); }

function toast(msg) {
  const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), 2400);
}

/* ---------- modo claro e escuro ---------- */
const themeBtn = document.getElementById('themeBtn');
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? '☀' : '☾';
  themeBtn.title = t === 'dark' ? 'Mudar para o modo claro' : 'Mudar para o modo escuro';
  themeBtn.setAttribute('aria-label', themeBtn.title);
}
applyTheme(load('theme', 'light'));
themeBtn.onclick = () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  save('theme', t); applyTheme(t);
};

/* ---------- menu de temas ---------- */
const drawer = document.getElementById('drawer'), scrim = document.getElementById('scrim'), burger = document.getElementById('burger');
function renderDrawer() {
  const curPath = state.view === 'grupo' ? state.path : state.view === 'home' ? [] : pathOf(MAGS[state.mi]);
  const magLink = mi => {
    const cur = (state.view === 'mag' || state.view === 'play') && state.mi === mi;
    return `<button class="dr-link${cur ? ' cur' : ''}" style="--c:${MAGS[mi].color}" data-go="mag:${mi}" ${cur ? 'aria-current="page"' : ''}>
      <span class="dot"></span><span>${esc(MAGS[mi].title)}</span></button>`;
  };
  /* grupo (saga, continente, país...) aparece como um item; o + abre o que tem dentro */
  const groupNode = path => {
    const { groups, mags } = childrenOf(path), first = magsUnder(path)[0];
    const open = startsWith(curPath, path) && curPath.length >= path.length;
    return `<details class="dr-grp" ${open ? 'open' : ''}>
      <summary class="dr-link" style="--c:${MAGS[first].color}"><span class="dot stack"></span><span>${esc(path[path.length - 1])}</span></summary>
      <div class="dr-sub">
        ${mags.map(magLink).join('')}
        ${groups.map(g => groupNode([...path, g])).join('')}
        <button class="dr-link all" data-grp="${esc(JSON.stringify(path))}">Ver tudo de ${esc(path[path.length - 1])}</button>
      </div>
    </details>`;
  };
  drawer.innerHTML = `
    <div class="drawer-head"><h2>Temas</h2><button class="x" id="drClose" aria-label="Fechar o menu">×</button></div>
    <button class="dr-link home" data-go="home">Início</button>
    ${CATEGORIAS.map(cat => {
      const { groups, mags } = childrenOf([cat]);
      return `<details class="dr-cat" ${curPath[0] === cat ? 'open' : ''}>
        <summary>${esc(cat)}</summary>
        <div class="dr-pages">
          ${mags.map(magLink).join('')}
          ${groups.map(g => groupNode([cat, g])).join('')}
        </div>
      </details>`;
    }).join('')}`;
  drawer.querySelector('#drClose').onclick = closeDrawer;
}
function openDrawer() {
  renderDrawer(); drawer.classList.add('on'); scrim.classList.add('on');
  burger.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden';
  setTimeout(() => {
    drawer.querySelector('#drClose').focus();
  }, 50);
}
function closeDrawer(refocus = true) {
  if (!drawer.classList.contains('on')) return;
  drawer.classList.remove('on'); scrim.classList.remove('on');
  burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '';
  if (refocus) burger.focus();
}
burger.onclick = () => openDrawer();
scrim.onclick = () => closeDrawer();
document.getElementById('brand').onclick = () => go('home');
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrawer(); document.getElementById('overlay').classList.remove('on'); } });
drawer.addEventListener('click', e => {
  const g = e.target.closest('[data-grp]');
  if (g) { closeDrawer(false); go('grupo', JSON.parse(g.dataset.grp)); return; }
  const b = e.target.closest('[data-go]'); if (!b) return;
  const [v, mi, pi] = b.dataset.go.split(':');
  closeDrawer(false);
  if (v === 'home') go('home'); else if (v === 'mag') go('mag', +mi); else go('play', +mi, +pi);
});

/* ---------- capas ---------- */
function coverHTML(mi, cor) {
  const m = MAGS[mi]; const R = makeRng(hashStr('capa' + m.id));
  const word = (m.capa || m.pages[0].w.map(norm).find(w => w.length >= 4 && w.length <= 6) || 'LETRAS').slice(0, 6);
  let cells = '';
  for (let i = 0; i < 28; i++) {
    const row = Math.floor(i / 7), col = i % 7;
    if (row === 1 && col >= 1 && col <= word.length) cells += `<span class="hit">${word[col - 1]}</span>`;
    else cells += `<span>${FILL[Math.floor(R() * FILL.length)]}</span>`;
  }
  const done = m.pages.filter((_, pi) => getProg(mi, pi).done).length;
  return `<div class="cover-face" style="--c:${cor || m.color};--ci:${cor ? '#FFFFFF' : m.ink}">
      <div class="cover-top"><span class="cover-brand">Universo<small>caça-palavras</small></span></div>
      <div class="cover-title${m.title.length > 14 ? ' long' : ''}">${esc(m.title)}</div>
      <div class="cover-grid" aria-hidden="true">${cells}</div>
      <div class="cover-meta"><span>${m.pages.length} páginas</span><span>${done ? done + ' feitas' : 'Nova'}</span></div>
    </div>`;
}

/* ---------- telas ---------- */
let carTimer = null;
function render() {
  clearTimeout(carTimer);
  if (state.view === 'home') renderHome();
  else if (state.view === 'grupo') renderGrupo();
  else if (state.view === 'mag') renderMag();
  else renderPlay();
}
function go(view, a, b) {
  state.view = view;
  if (view === 'grupo') state.path = a;
  else { if (a !== undefined) state.mi = a; if (b !== undefined) state.pi = b; }
  render(); window.scrollTo({ top: 0 });
}

/* ---------- caminho (Início › Categoria › ...) ---------- */
function crumbsHTML(path, atual) {
  const parts = ['<button class="crumb" data-crumb="-1">Início</button>'];
  path.forEach((g, i) => parts.push(i === path.length - 1 && !atual
    ? `<span class="crumb cur" aria-current="page">${esc(g)}</span>`
    : `<button class="crumb" data-crumb="${i}">${esc(g)}</button>`));
  if (atual) parts.push(`<span class="crumb cur" aria-current="page">${esc(atual)}</span>`);
  return `<nav class="crumbs" aria-label="Caminho">${parts.join('<span class="sep" aria-hidden="true">›</span>')}</nav>`;
}
function bindCrumbs(path) {
  app.querySelectorAll('[data-crumb]').forEach(b => b.onclick = () => {
    const i = +b.dataset.crumb; if (i < 0) go('home'); else go('grupo', path.slice(0, i + 1));
  });
}
function groupCardHTML(path) {
  const ms = magsUnder(path), temas = ms.reduce((s, mi) => s + MAGS[mi].pages.length, 0);
  return `<button class="col-card" data-grp="${esc(JSON.stringify(path))}">
    <span class="spines" aria-hidden="true">${ms.slice(0, 8).map(mi => `<i style="--c:${MAGS[mi].color}"></i>`).join('')}</span>
    <span class="col-name">${esc(path[path.length - 1])}</span>
    <span class="col-meta">${ms.length} ${ms.length === 1 ? 'revistinha' : 'revistinhas'}, ${temas} temas</span>
  </button>`;
}
function bindGroupCards() {
  app.querySelectorAll('[data-grp]').forEach(b => b.onclick = () => go('grupo', JSON.parse(b.dataset.grp)));
}

function renderGrupo() {
  const path = state.path, { groups, mags } = childrenOf(path);
  if (!mags.length && !groups.length) return go('home');
  const total = magsUnder(path).length;
  app.innerHTML = `
  ${crumbsHTML(path)}
  <header class="grp-head">
    <h1 class="grp-title">${esc(path[path.length - 1])}</h1>
    <p class="mag-sub">${total} ${total === 1 ? 'revistinha' : 'revistinhas'} para jogar e imprimir.</p>
  </header>
  ${mags.length ? `<section class="shelf">
    ${mags.map(mi => `<button class="cover" data-mag="${mi}" aria-label="Abrir ${esc(MAGS[mi].title)}">${coverHTML(mi)}</button>`).join('')}
  </section>` : ''}
  ${groups.length ? `<div class="sec-head"><h2 class="sec-title">Explore também</h2></div>
  <section class="col-grid">${groups.map(g => groupCardHTML([...path, g])).join('')}</section>` : ''}`;
  bindCrumbs(path); bindGroupCards();
  app.querySelectorAll('[data-mag]').forEach(b => b.onclick = () => go('mag', +b.dataset.mag));
}

function renderHome() {
  const dest = DESTAQUES.map(d => ({ ...d, mi: d.grupo ? (magsUnder(d.grupo)[0] ?? -1) : MAGS.findIndex(m => m.id === d.id) })).filter(d => d.mi >= 0);
  app.innerHTML = `
  <header class="hero">
    <p class="kicker">★ Passatempos para todas as idades ★</p>
    <h1 class="logo"><span class="l1">Universo</span><span class="l2">Caça-Palavras</span></h1>
    <p class="tagline">Revistinhas de caça-palavras sobre filmes, música, séries e muito mais. Jogue aqui mesmo ou baixe em PDF para imprimir.</p>
    <div class="hero-actions">
      <button class="btn" id="surpresa">Me surpreenda</button>
      <button class="btn ghost" id="verTemas">Ver todos os temas</button>
    </div>
    <div class="badge" aria-hidden="true"><span>Grátis!<small>pra jogar e imprimir</small></span></div>
  </header>

  ${dest.length ? `
  <div class="sec-head">
    <h2 class="sec-title">Em destaque</h2>
    <div class="car-ctrl"><button class="car-btn" id="carPrev" aria-label="Destaque anterior">‹</button><button class="car-btn" id="carNext" aria-label="Próximo destaque">›</button></div>
  </div>
  <section class="carousel" aria-roledescription="carrossel" aria-label="Destaques">
    <div class="track" id="track">
      ${dest.map((d, k) => {
        const m = MAGS[d.mi];
        return `<article class="slide" style="--c:${d.cor || m.color};--ci:${d.cor ? '#FFFFFF' : m.ink};--cs:${d.cor || m.ink === '#FFFFFF' ? '#2B1E16' : '#FFF6E0'}" aria-roledescription="slide" aria-label="${k + 1} de ${dest.length}">
          <div class="slide-text">
            <span class="selo">${esc(d.selo)}</span>
            <h3 class="slide-title">${esc(d.titulo)}</h3>
            <p>${esc(d.texto)}</p>
            <button class="btn" data-dest="${k}">${d.pi !== undefined ? 'Jogar agora' : d.grupo ? 'Explorar' : 'Abrir revistinha'}</button>
          </div>
          <div class="slide-art" aria-hidden="true"><div class="cover">${coverHTML(d.mi, d.cor)}</div></div>
        </article>`;
      }).join('')}
    </div>
  </section>
  <div class="car-foot">${dest.map((d, k) => `<button class="dot-btn" data-go-slide="${k}" aria-label="Ir para o destaque ${k + 1}"><i></i></button>`).join('')}</div>` : ''}

  <div class="sec-head"><h2 class="sec-title">Categorias</h2></div>
  <section class="col-grid">${CATEGORIAS.map(cat => groupCardHTML([cat])).join('')}</section>

  <div class="sec-head"><h2 class="sec-title">Como funciona</h2></div>
  <section class="how">
    <div><h3>Jogue online</h3><p>Arraste o dedo ou o mouse sobre as letras. Se preferir, toque na primeira e depois na última letra da palavra.</p></div>
    <div><h3>Escolha seu marca-texto</h3><p>Seis cores prontas ou qualquer outra que você quiser. Cada palavra fica com a cor que estava ativa quando você achou.</p></div>
    <div><h3>Imprima quando quiser</h3><p>Baixe de graça uma página ou a revistinha completa em PDF, com capa e gabarito.</p></div>
  </section>`;

  app.querySelector('#verTemas').onclick = () => openDrawer();
  app.querySelector('#surpresa').onclick = () => {
    const mi = Math.floor(Math.random() * MAGS.length), pi = Math.floor(Math.random() * MAGS[mi].pages.length);
    go('play', mi, pi);
  };
  bindGroupCards();
  app.querySelectorAll('[data-dest]').forEach(b => b.onclick = () => {
    const d = dest[+b.dataset.dest];
    if (d.pi !== undefined) go('play', d.mi, d.pi); else if (d.grupo) go('grupo', d.grupo); else go('mag', d.mi);
  });
  if (dest.length) setupCarousel();
}

/* ---------- carrossel ---------- */
function setupCarousel() {
  const car = app.querySelector('.carousel'), track = app.querySelector('#track');
  const slides = [...track.children], dots = [...app.querySelectorAll('.dot-btn')];
  const DUR = 6500, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let idx = 0, paused = false;
  car.style.setProperty('--dur', DUR + 'ms');
  if (!reduce) car.classList.add('auto');
  function mark(i) {
    idx = i;
    slides.forEach((s, k) => s.classList.toggle('on', k === i));
    dots.forEach((d, k) => {
      d.classList.toggle('on', k === i); d.setAttribute('aria-current', k === i ? 'true' : 'false');
      const bar = d.querySelector('i'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
    });
    schedule();
  }
  function schedule() {
    clearTimeout(carTimer);
    if (!reduce && !paused) carTimer = setTimeout(() => goTo(idx + 1), DUR);
  }
  function goTo(i) {
    const n = (i + slides.length) % slides.length;
    track.scrollTo({ left: n * track.clientWidth });
    if (n === idx) mark(n);
  }
  let t = null;
  track.addEventListener('scroll', () => {
    clearTimeout(t);
    t = setTimeout(() => { const n = Math.round(track.scrollLeft / track.clientWidth); if (n !== idx || !slides[n].classList.contains('on')) mark(n); }, 90);
  });
  const pause = () => { paused = true; car.classList.add('paused'); clearTimeout(carTimer); };
  const resume = () => { paused = false; car.classList.remove('paused'); mark(idx); };
  car.addEventListener('pointerenter', pause); car.addEventListener('pointerleave', resume);
  car.addEventListener('focusin', pause); car.addEventListener('focusout', resume);
  app.querySelector('#carPrev').onclick = () => goTo(idx - 1);
  app.querySelector('#carNext').onclick = () => goTo(idx + 1);
  dots.forEach((d, k) => d.onclick = () => goTo(k));
  mark(0);
}

function dlNote() { return ''; }

function renderMag() {
  const m = MAGS[state.mi], mi = state.mi;
  app.innerHTML = `
  ${crumbsHTML(pathOf(m), m.title)}
  <header class="mag-head" style="--c:${m.color}">
    <div class="cover">${coverHTML(mi)}</div>
    <div>
      <h1 class="mag-title">${esc(m.title)}</h1>
      <p class="mag-sub">${m.pages.length} caça-palavras, nível ${DIFFS[state.diff].label.toLowerCase()}.</p>
      <div class="buy">
        <button class="btn" id="dlMag">Baixar revistinha em PDF</button>
        <div class="seg" role="group" aria-label="Nível" style="--c:${m.color};--ci:${m.ink};margin:0">
          ${Object.entries(DIFFS).map(([k, d]) => `<button data-diff="${k}" aria-pressed="${k === state.diff}">${d.label}</button>`).join('')}
        </div>
      </div>
      ${dlNote()}
    </div>
  </header>
  <section class="pages" style="--c:${m.color}">
    ${m.pages.map((p, pi) => {
      const pr = getProg(mi, pi); const f = Object.keys(pr.found).length;
      return `<button class="page-tile" data-page="${pi}">
        ${pr.done ? '<span class="pt-done">Completa</span>' : ''}
        <span class="pt-num">${pi + 1}</span>
        <span class="pt-title">${esc(p.t)}</span>
        <span class="pt-bar"><i style="width:${f / p.w.length * 100}%"></i></span>
        <span class="pt-meta">${f} de ${p.w.length} palavras</span>
      </button>`;
    }).join('')}
  </section>`;
  bindCrumbs(pathOf(m));
  app.querySelectorAll('[data-page]').forEach(b => b.onclick = () => go('play', mi, +b.dataset.page));
  app.querySelectorAll('[data-diff]').forEach(b => b.onclick = () => { state.diff = b.dataset.diff; save('diff', state.diff); render(); });
  app.querySelector('#dlMag').onclick = e => downloadMag(mi, e.currentTarget);
}

function renderPlay() {
  const mi = state.mi, pi = state.pi, m = MAGS[mi], page = m.pages[pi];
  const pz = buildPuzzle(mi, pi, state.diff); const prog = getProg(mi, pi);
  let letters = '';
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) letters += `<span data-rc="${r}-${c}">${pz.grid[r][c]}</span>`;
  app.innerHTML = `
  <div class="topbar"><button class="back" id="back">Voltar à revistinha</button></div>
  <div class="play" style="--c:${m.color};--ci:${m.ink}">
    <div>
      <h1 class="play-title">${esc(page.t)}</h1>
      <div class="play-sub"><span>${esc(m.title)}, página ${pi + 1} de ${m.pages.length}</span>${prog.done ? '<span>Página completa</span>' : ''}</div>
      <div class="seg" role="group" aria-label="Nível">
        ${Object.entries(DIFFS).map(([k, d]) => `<button data-diff="${k}" aria-pressed="${k === state.diff}" title="${esc(d.hint)}">${d.label}</button>`).join('')}
      </div>
      <div class="board" id="board">
        <div class="board-inner" id="inner">
          <svg viewBox="0 0 ${N} ${N}" aria-hidden="true"><g id="hls"></g><line id="live" class="hl live" stroke-width="0.78" visibility="hidden"/></svg>
          <div class="letters" id="letters">${letters}</div>
        </div>
      </div>
      <p class="tip">${esc(DIFFS[state.diff].hint)}. Arraste sobre a palavra ou toque na primeira e na última letra.</p>
      <div class="nav-pages">
        <button class="btn ghost" id="prev" ${pi === 0 ? 'disabled style="visibility:hidden"' : ''}>Página anterior</button>
        <button class="btn ghost" id="next" ${pi === m.pages.length - 1 ? 'disabled style="visibility:hidden"' : ''}>Próxima página</button>
      </div>
    </div>
    <aside class="side">
      <div class="panel">
        <h3>Marca-texto</h3>
        <div class="swatches" role="group" aria-label="Cor do marca-texto">
          ${COLORS.map(c => `<button class="sw" style="--sw:${c.c}" data-color="${c.c}" aria-label="${c.n}" aria-pressed="${c.c.toLowerCase() === state.color.toLowerCase()}"></button>`).join('')}
          <label class="sw sw-custom" title="Outra cor" aria-label="Escolher outra cor"><input type="color" id="custom" value="${state.color}"></label>
        </div>
        <div class="marker-preview" style="--mk:${state.color}">Cor atual: <mark>assim</mark></div>
      </div>
      <div class="panel">
        <div class="count" id="count"></div>
        <ul class="words" id="words"></ul>
      </div>
      <div class="panel actions">
        <div class="row">
          <button class="btn ghost" id="hint">Dica</button>
          <button class="btn ghost" id="reset">Recomeçar</button>
        </div>
        <button class="btn" id="dlPage">Baixar esta página em PDF</button>
        <label class="check"><input type="checkbox" id="withKey" ${state.withKey ? 'checked' : ''}> Incluir o gabarito</label>
        ${dlNote()}
      </div>
    </aside>
  </div>`;

  const inner = app.querySelector('#inner'), hls = app.querySelector('#hls'), live = app.querySelector('#live');
  const cellEl = (r, c) => app.querySelector(`[data-rc="${r}-${c}"]`);

  function drawFound() {
    const p = getProg(mi, pi);
    hls.innerHTML = pz.places.filter(pl => p.found[pl.key]).map(pl =>
      `<line class="hl" stroke="${esc(p.found[pl.key])}" stroke-width="0.78" x1="${pl.c + .5}" y1="${pl.r + .5}" x2="${pl.c + pl.dc * (pl.len - 1) + .5}" y2="${pl.r + pl.dr * (pl.len - 1) + .5}"/>`).join('');
    const ul = app.querySelector('#words');
    ul.innerHTML = pz.places.map(pl => `<li class="${p.found[pl.key] ? 'found' : ''}" style="--wc:${esc(p.found[pl.key] || 'transparent')}">${esc(pl.display)}</li>`).join('');
    const f = Object.keys(p.found).length;
    app.querySelector('#count').textContent = `${f} de ${pz.places.length} palavras encontradas`;
  }
  drawFound();

  /* seleção */
  const clamp = v => Math.max(0, Math.min(N - 1, v));
  function cellAt(e) {
    const b = inner.getBoundingClientRect();
    return { r: clamp(Math.floor((e.clientY - b.top) / b.height * N)), c: clamp(Math.floor((e.clientX - b.left) / b.width * N)) };
  }
  function snap(a, b) {
    const dr = b.r - a.r, dc = b.c - a.c; if (!dr && !dc) return { ...a };
    const oct = Math.round(Math.atan2(dr, dc) / (Math.PI / 4));
    const sr = Math.round(Math.sin(oct * Math.PI / 4)), sc = Math.round(Math.cos(oct * Math.PI / 4));
    let len = (sr === 0) ? Math.abs(dc) : (sc === 0) ? Math.abs(dr) : Math.round((Math.abs(dr) + Math.abs(dc)) / 2);
    while (len > 0) { const er = a.r + sr * len, ec = a.c + sc * len; if (er >= 0 && er < N && ec >= 0 && ec < N) break; len--; }
    return { r: a.r + sr * len, c: a.c + sc * len };
  }
  function showLive(a, b) {
    live.setAttribute('x1', a.c + .5); live.setAttribute('y1', a.r + .5);
    live.setAttribute('x2', b.c + .5); live.setAttribute('y2', b.r + .5);
    live.setAttribute('stroke', state.color); live.setAttribute('visibility', 'visible');
  }
  const hideLive = () => live.setAttribute('visibility', 'hidden');
  let drag = null, pending = null;
  function setPending(c) {
    app.querySelectorAll('.letters .pending').forEach(s => s.classList.remove('pending'));
    pending = c; if (c) cellEl(c.r, c.c).classList.add('pending');
  }
  function tryMatch(a, b) {
    const p = getProg(mi, pi);
    const hit = pz.places.find(pl => {
      if (p.found[pl.key]) return false;
      const er = pl.r + pl.dr * (pl.len - 1), ec = pl.c + pl.dc * (pl.len - 1);
      return (pl.r === a.r && pl.c === a.c && er === b.r && ec === b.c) || (pl.r === b.r && pl.c === b.c && er === a.r && ec === a.c);
    });
    if (hit) {
      p.found[hit.key] = state.color; setProg(mi, pi, p); drawFound();
      if (Object.keys(p.found).length === pz.places.length && !p.done) {
        p.done = true; setProg(mi, pi, p);
        setTimeout(celebrate, 450);
      } else toast(`Achou: ${hit.display}`);
    } else if (Math.max(Math.abs(a.r - b.r), Math.abs(a.c - b.c)) >= 2) toast('Essa não está na lista. Tente de novo.');
  }
  inner.addEventListener('pointerdown', e => {
    e.preventDefault(); try { inner.setPointerCapture(e.pointerId); } catch (_) {}
    const c = cellAt(e); drag = { start: c, end: c, moved: false }; showLive(c, c);
  });
  inner.addEventListener('pointermove', e => {
    if (!drag) return; const end = snap(drag.start, cellAt(e));
    if (end.r !== drag.start.r || end.c !== drag.start.c) drag.moved = true;
    drag.end = end; showLive(drag.start, end);
  });
  const finish = () => {
    if (!drag) return; hideLive();
    if (!drag.moved) {
      const c = drag.start;
      if (pending && (pending.r !== c.r || pending.c !== c.c)) { const end = snap(pending, c); const a = pending; setPending(null); tryMatch(a, end); }
      else if (pending) setPending(null);
      else setPending(c);
    } else { setPending(null); tryMatch(drag.start, drag.end); }
    drag = null;
  };
  inner.addEventListener('pointerup', finish);
  inner.addEventListener('pointercancel', () => { drag = null; hideLive(); });

  /* controles */
  app.querySelector('#back').onclick = () => go('mag');
  app.querySelector('#prev').onclick = () => go('play', mi, pi - 1);
  app.querySelector('#next').onclick = () => go('play', mi, pi + 1);
  app.querySelectorAll('[data-diff]').forEach(b => b.onclick = () => { state.diff = b.dataset.diff; save('diff', state.diff); render(); });
  const setColor = c => {
    state.color = c; save('color', c);
    app.querySelectorAll('.sw[data-color]').forEach(s => s.setAttribute('aria-pressed', s.dataset.color.toLowerCase() === c.toLowerCase()));
    app.querySelector('.marker-preview').style.setProperty('--mk', c);
  };
  app.querySelectorAll('.sw[data-color]').forEach(s => s.onclick = () => setColor(s.dataset.color));
  app.querySelector('#custom').addEventListener('input', e => setColor(e.target.value));
  app.querySelector('#hint').onclick = () => {
    const p = getProg(mi, pi); const left = pz.places.filter(pl => !p.found[pl.key]);
    if (!left.length) return toast('Você já achou todas!');
    const pl = left[Math.floor(Math.random() * left.length)]; const el = cellEl(pl.r, pl.c);
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
    toast(`${pl.display} começa na letra piscando`);
  };
  app.querySelector('#reset').onclick = () => confirmBox('Recomeçar esta página?', 'As palavras marcadas nesta página vão ser apagadas.', 'Recomeçar', () => {
    setProg(mi, pi, { found: {}, done: false }); render();
  });
  app.querySelector('#withKey').onchange = e => { state.withKey = e.target.checked; save('withKey', state.withKey); };
  app.querySelector('#dlPage').onclick = e => downloadPage(mi, pi, e.currentTarget);
}

/* ---------- diálogos ---------- */
function openDialog(html, color) {
  const ov = document.getElementById('overlay'), dg = document.getElementById('dialog');
  dg.style.setProperty('--c', color || 'var(--ink)'); dg.innerHTML = html; ov.classList.add('on');
  const close = () => ov.classList.remove('on');
  ov.onclick = e => { if (e.target === ov) close(); };
  const first = dg.querySelector('button'); if (first) first.focus();
  return close;
}
function confirmBox(title, text, okLabel, onOk) {
  const close = openDialog(`<h2>${esc(title)}</h2><p>${esc(text)}</p><div class="row"><button class="btn ghost" id="dCancel">Cancelar</button><button class="btn" id="dOk">${esc(okLabel)}</button></div>`);
  document.getElementById('dCancel').onclick = close;
  document.getElementById('dOk').onclick = () => { close(); onOk(); };
}
function celebrate() {
  const m = MAGS[state.mi], last = state.pi === m.pages.length - 1;
  const close = openDialog(`<h2>Página completa!</h2><p>Você achou todas as palavras de “${esc(m.pages[state.pi].t)}”.</p>
    <div class="row"><button class="btn ghost" id="dMag">Voltar à revistinha</button>
    <button class="btn" id="dNext">${last ? 'Ver outras revistinhas' : 'Próxima página'}</button></div>`, m.color);
  document.getElementById('dMag').onclick = () => { close(); go('mag'); };
  document.getElementById('dNext').onclick = () => { close(); last ? go('home') : go('play', state.mi, state.pi + 1); };
}


render();
