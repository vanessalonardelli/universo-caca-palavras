// Telas, menu de temas, seleção das palavras, marca-texto e progresso.
const SHOWCASE = { cinema: 'PIPOCA', musica: 'SAMBA', series: 'CHAVES', variedades: 'ACAI', crepusculo: 'MACA', 'lua-nova': 'LOBO', eclipse: 'ANEL', amanhecer: 'BERCO', 'sol-da-meia-noite': 'PIANO' };
const colecaoDe = m => m.colecao || 'Temas variados';
const COLECOES = [...new Set(MAGS.map(colecaoDe))];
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
  view: 'home', mi: 0, pi: 0,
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

/* ---------- menu de temas ---------- */
const drawer = document.getElementById('drawer'), scrim = document.getElementById('scrim'), burger = document.getElementById('burger');
function renderDrawer() {
  drawer.innerHTML = `
    <div class="drawer-head"><h2>Temas</h2><button class="x" id="drClose" aria-label="Fechar o menu">×</button></div>
    <button class="dr-link home" data-go="home">Início: todas as revistinhas</button>
        ${COLECOES.map(col => `<h3 class="dr-col">${esc(col)}</h3>` + MAGS.map((m, mi) => colecaoDe(m) !== col ? '' : `
      <details ${state.view !== 'home' && state.mi === mi ? 'open' : ''} style="--c:${m.color}">
        <summary><span class="dot"></span>nº ${m.n} ${esc(m.title)}</summary>
        <div class="dr-pages">
          ${m.pages.map((p, pi) => {
            const cur = state.view === 'play' && state.mi === mi && state.pi === pi;
            return `<button class="dr-link${cur ? ' cur' : ''}" data-go="play:${mi}:${pi}" ${cur ? 'aria-current="page"' : ''}>
              <span class="n">${pi + 1}</span><span>${esc(p.t)}</span>${getProg(mi, pi).done ? '<span class="ok">feita</span>' : ''}</button>`;
          }).join('')}
          <button class="dr-link all" data-go="mag:${mi}">Ver a revistinha inteira</button>
        </div>
      </details>`).join('')).join('')}`;
  drawer.querySelector('#drClose').onclick = closeDrawer;
}
function openDrawer() {
  renderDrawer(); drawer.classList.add('on'); scrim.classList.add('on');
  burger.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden';
  setTimeout(() => drawer.querySelector('#drClose').focus(), 50);
}
function closeDrawer(refocus = true) {
  if (!drawer.classList.contains('on')) return;
  drawer.classList.remove('on'); scrim.classList.remove('on');
  burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '';
  if (refocus) burger.focus();
}
burger.onclick = openDrawer;
scrim.onclick = () => closeDrawer();
document.getElementById('brand').onclick = () => go('home');
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrawer(); document.getElementById('overlay').classList.remove('on'); } });
drawer.addEventListener('click', e => {
  const b = e.target.closest('[data-go]'); if (!b) return;
  const [v, mi, pi] = b.dataset.go.split(':');
  closeDrawer(false);
  if (v === 'home') go('home'); else if (v === 'mag') go('mag', +mi); else go('play', +mi, +pi);
});

/* ---------- capas ---------- */
function coverHTML(mi) {
  const m = MAGS[mi]; const R = makeRng(hashStr('capa' + m.id));
  const word = SHOWCASE[m.id] || m.pages[0].w.map(norm).find(w => w.length >= 4 && w.length <= 6) || 'LETRAS';
  let cells = '';
  for (let i = 0; i < 28; i++) {
    const row = Math.floor(i / 7), col = i % 7;
    if (row === 1 && col >= 1 && col <= word.length) cells += `<span class="hit">${word[col - 1]}</span>`;
    else cells += `<span>${FILL[Math.floor(R() * FILL.length)]}</span>`;
  }
  const done = m.pages.filter((_, pi) => getProg(mi, pi).done).length;
  return `<div class="cover-face" style="--c:${m.color};--ci:${m.ink}">
      <div class="cover-top"><span class="cover-brand">Universo<small>caça-palavras</small></span><span class="cover-num">nº ${m.n}</span></div>
      <div class="cover-title">${esc(m.title)}</div>
      <div class="cover-grid" aria-hidden="true">${cells}</div>
      <div class="cover-meta"><span>${m.pages.length} páginas</span><span>${done ? done + ' feitas' : 'Nova'}</span></div>
    </div>`;
}

/* ---------- telas ---------- */
let timerId = null, startTime = 0;
function render() {
  clearInterval(timerId);
  if (state.view === 'home') renderHome();
  else if (state.view === 'mag') renderMag();
  else renderPlay();
}
function go(view, mi, pi) {
  state.view = view; if (mi !== undefined) state.mi = mi; if (pi !== undefined) state.pi = pi;
  render(); window.scrollTo({ top: 0 });
}

function renderHome() {
  app.innerHTML = `
  <header class="masthead">
    <h1 class="logo"><span class="l1">Universo</span><span class="l2">Caça-Palavras</span></h1>
    <p class="tagline">Revistinhas de caça-palavras sobre filmes, música, séries e muito mais. Jogue aqui mesmo ou baixe em PDF para imprimir.</p>
  </header>
  ${COLECOES.map(col => `
    <h2 class="shelf-label">${esc(col)}</h2>
    <section class="shelf">
      ${MAGS.map((m, mi) => colecaoDe(m) !== col ? '' : `<button class="cover" data-mag="${mi}" aria-label="Abrir ${esc(m.title)}">${coverHTML(mi)}</button>`).join('')}
    </section>`).join('')}
  <section class="how">
    <div><h3>Jogue online</h3><p>Arraste o dedo ou o mouse sobre as letras. Se preferir, toque na primeira e depois na última letra da palavra.</p></div>
    <div><h3>Escolha seu marca-texto</h3><p>Seis cores prontas ou qualquer outra que você quiser. Cada palavra fica com a cor que estava ativa quando você achou.</p></div>
    <div><h3>Imprima quando quiser</h3><p>Baixe de graça uma página ou a revistinha completa em PDF, com capa e gabarito.</p></div>
  </section>`;
  app.querySelectorAll('[data-mag]').forEach(b => b.onclick = () => go('mag', +b.dataset.mag));
}

function dlNote() { return ''; }

function renderMag() {
  const m = MAGS[state.mi], mi = state.mi;
  app.innerHTML = `
  <div class="topbar"><button class="back" id="back">Voltar à banca</button></div>
  <header class="mag-head">
    <div class="cover">${coverHTML(mi)}</div>
    <div>
      <h1 class="mag-title">${esc(m.title)}</h1>
      <p class="mag-sub">Revistinha nº ${m.n}. ${m.pages.length} caça-palavras, nível ${DIFFS[state.diff].label.toLowerCase()}.</p>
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
  app.querySelector('#back').onclick = () => go('home');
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
      <div class="play-sub"><span>${esc(m.title)}, página ${pi + 1} de ${m.pages.length}</span><span class="timer" id="timer">00:00</span></div>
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

  /* cronômetro */
  startTime = Date.now();
  const timerEl = app.querySelector('#timer');
  const fmt = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  if (!prog.done) timerId = setInterval(() => { timerEl.textContent = fmt(Math.floor((Date.now() - startTime) / 1000)); }, 1000);
  else timerEl.textContent = 'Completa';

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
        p.done = true; p.time = Math.floor((Date.now() - startTime) / 1000); setProg(mi, pi, p);
        clearInterval(timerId); timerEl.textContent = 'Completa'; setTimeout(() => celebrate(fmt(p.time)), 450);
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
function celebrate(time) {
  const m = MAGS[state.mi], last = state.pi === m.pages.length - 1;
  const close = openDialog(`<h2>Página completa!</h2><p>Você achou todas as palavras de “${esc(m.pages[state.pi].t)}” em ${time}.</p>
    <div class="row"><button class="btn ghost" id="dMag">Voltar à revistinha</button>
    <button class="btn" id="dNext">${last ? 'Ver outras revistinhas' : 'Próxima página'}</button></div>`, m.color);
  document.getElementById('dMag').onclick = () => { close(); go('mag'); };
  document.getElementById('dNext').onclick = () => { close(); last ? go('home') : go('play', state.mi, state.pi + 1); };
}


render();
