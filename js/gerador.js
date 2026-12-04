// Gera as grades de letras (sempre iguais para a mesma página e nível).
function norm(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z]/g, ''); }
function hashStr(s) { let h = 2166136261 >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }
function makeRng(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const FILL = 'AAAAAAEEEEEEOOOOOSSSSRRRRIIIINNNNDDDMMMUUUTTTCCCLLLPPVVGGHQBFZJXK';
function countOcc(grid, w) {
  const seen = new Set(); const all = DIFFS.dificil.dirs;
  for (let r = 0; r < N; r++) for (let col = 0; col < N; col++) {
    if (grid[r][col] !== w[0]) continue;
    for (const [dr, dc] of all) {
      let ok = true;
      for (let i = 0; i < w.length; i++) { const rr = r + dr * i, cc = col + dc * i; if (rr < 0 || rr >= N || cc < 0 || cc >= N || grid[rr][cc] !== w[i]) { ok = false; break; } }
      if (ok) { const a = r * N + col, b = (r + dr * (w.length - 1)) * N + (col + dc * (w.length - 1)); seen.add(Math.min(a, b) + ':' + Math.max(a, b)); }
    }
  }
  return seen.size;
}
const _cache = {};
function buildPuzzle(magIdx, pageIdx, diff) {
  const ck = magIdx + '|' + pageIdx + '|' + diff; if (_cache[ck]) return _cache[ck];
  const mag = MAGS[magIdx], page = mag.pages[pageIdx], dirs = DIFFS[diff].dirs;
  const words = page.w.map(d => ({ display: d, key: norm(d) }));
  const order = [...words].sort((a, b) => b.key.length - a.key.length);
  const base = hashStr(mag.id + '|' + pageIdx + '|' + diff);
  let best = null;
  for (let attempt = 0; attempt < 80; attempt++) {
    const R = makeRng(base + attempt * 7919);
    const grid = Array.from({ length: N }, () => Array(N).fill(null));
    const places = []; let ok = true;
    for (const w of order) {
      let placed = false; const L = w.key.length;
      for (let t = 0; t < 600 && !placed; t++) {
        const [dr, dc] = dirs[Math.floor(R() * dirs.length)];
        const r = Math.floor(R() * N), c = Math.floor(R() * N);
        const er = r + dr * (L - 1), ec = c + dc * (L - 1);
        if (er < 0 || er >= N || ec < 0 || ec >= N) continue;
        let fits = true;
        for (let i = 0; i < L; i++) { const ch = grid[r + dr * i][c + dc * i]; if (ch !== null && ch !== w.key[i]) { fits = false; break; } }
        if (!fits) continue;
        for (let i = 0; i < L; i++) grid[r + dr * i][c + dc * i] = w.key[i];
        places.push({ ...w, r, c, dr, dc, len: L }); placed = true;
      }
      if (!placed) { ok = false; break; }
    }
    if (!ok) continue;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (grid[r][c] === null) grid[r][c] = FILL[Math.floor(R() * FILL.length)];
    const pz = { grid, places: words.map(w => places.find(p => p.key === w.key)) };
    if (places.every(p => countOcc(grid, p.key) === 1)) { _cache[ck] = pz; return pz; }
    if (!best) best = pz;
  }
  _cache[ck] = best; return best;
}
