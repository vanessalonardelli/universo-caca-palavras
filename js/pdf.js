// Monta os PDFs (página avulsa e revistinha completa).
/* ---------- PDF ---------- */
const rgb = hex => { const n = parseInt(hex.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const INK = [26, 28, 46];
function pdfHeader(doc, m, right) {
  const c = rgb(m.color), ink = m.ink === '#FFFFFF' ? [255, 255, 255] : INK;
  doc.setFillColor(...c); doc.rect(0, 0, 210, 20, 'F');
  doc.setTextColor(...ink); doc.setFont('helvetica', 'bold'); doc.setFontSize(18); doc.text('UNIVERSO CAÇA-PALAVRAS', 14, 13);
  doc.setFontSize(10); doc.text(right, 196, 13, { align: 'right' });
}
function pdfFooter(doc, n) {
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(140, 144, 160);
  doc.text('Universo Caça-Palavras', 14, 288);
  if (n) doc.text(String(n), 196, 288, { align: 'right' });
}
function pdfPuzzle(doc, mi, pi, diff, folio) {
  const m = MAGS[mi], page = m.pages[pi], pz = buildPuzzle(mi, pi, diff), c = rgb(m.color);
  pdfHeader(doc, m, `nº ${m.n}  ${m.title}`);
  doc.setTextColor(...INK); doc.setFont('helvetica', 'bold'); doc.setFontSize(24); doc.text(page.t, 105, 36, { align: 'center' });
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(90, 95, 120);
  doc.text(`Página ${pi + 1} de ${m.pages.length}. Nível ${DIFFS[diff].label.toLowerCase()}: ${DIFFS[diff].hint.toLowerCase()}.`, 105, 43, { align: 'center' });
  const cell = 10.6, size = cell * N, x0 = (210 - size) / 2, y0 = 50;
  doc.setDrawColor(...INK); doc.setLineWidth(0.8); doc.roundedRect(x0 - 3, y0 - 3, size + 6, size + 6, 4, 4, 'S');
  doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.setTextColor(...INK);
  for (let r = 0; r < N; r++) for (let col = 0; col < N; col++) doc.text(pz.grid[r][col], x0 + col * cell + cell / 2, y0 + r * cell + cell / 2, { align: 'center', baseline: 'middle' });
  const wy = y0 + size + 15, colW = size / 3;
  doc.setFont('helvetica', 'normal'); doc.setFontSize(12.5);
  pz.places.forEach((p, i) => {
    const x = x0 + (i % 3) * colW, y = wy + Math.floor(i / 3) * 8.5;
    doc.setDrawColor(...c); doc.setLineWidth(0.6); doc.roundedRect(x, y - 3.6, 4, 4, .8, .8, 'S');
    doc.setTextColor(...INK); doc.text(p.display, x + 6.5, y);
  });
  pdfFooter(doc, folio);
}
function pdfAnswers(doc, mi, list, diff, folio) {
  const m = MAGS[mi], c = rgb(m.color);
  pdfHeader(doc, m, `nº ${m.n}  ${m.title}`);
  doc.setTextColor(...INK); doc.setFont('helvetica', 'bold'); doc.setFontSize(22); doc.text('Gabarito', 105, 34, { align: 'center' });
  const cell = 5, size = cell * N, xs = [22, 113], ys = [52, 166];
  list.forEach((pi, k) => {
    const pz = buildPuzzle(mi, pi, diff), x0 = xs[k % 2], y0 = ys[Math.floor(k / 2)];
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...INK);
    doc.text(`Página ${pi + 1}: ${m.pages[pi].t}`, x0, y0 - 5);
    doc.setDrawColor(...INK); doc.setLineWidth(0.4); doc.roundedRect(x0 - 1.5, y0 - 1.5, size + 3, size + 3, 2, 2, 'S');
    doc.setGState(new doc.GState({ opacity: 0.45 })); doc.setDrawColor(...c); doc.setLineWidth(cell * 0.78); doc.setLineCap('round');
    pz.places.forEach(p => doc.line(x0 + p.c * cell + cell / 2, y0 + p.r * cell + cell / 2, x0 + (p.c + p.dc * (p.len - 1)) * cell + cell / 2, y0 + (p.r + p.dr * (p.len - 1)) * cell + cell / 2));
    doc.setGState(new doc.GState({ opacity: 1 })); doc.setLineCap('butt');
    doc.setFont('helvetica', 'bold'); doc.setFontSize(7.5); doc.setTextColor(...INK);
    for (let r = 0; r < N; r++) for (let col = 0; col < N; col++) doc.text(pz.grid[r][col], x0 + col * cell + cell / 2, y0 + r * cell + cell / 2, { align: 'center', baseline: 'middle' });
  });
  pdfFooter(doc, folio);
}
function pdfCover(doc, mi, diff) {
  const m = MAGS[mi], c = rgb(m.color), ink = m.ink === '#FFFFFF' ? [255, 255, 255] : INK;
  doc.setFillColor(...c); doc.rect(0, 0, 210, 297, 'F');
  const R = makeRng(hashStr('pdfcapa' + m.id));
  doc.setGState(new doc.GState({ opacity: 0.14 })); doc.setTextColor(...ink); doc.setFont('helvetica', 'bold'); doc.setFontSize(30);
  for (let r = 0; r < 15; r++) for (let col = 0; col < 10; col++) doc.text(FILL[Math.floor(R() * FILL.length)], 14 + col * 20.5, 128 + r * 12, { align: 'center' });
  doc.setGState(new doc.GState({ opacity: 1 }));
  doc.setTextColor(...ink); doc.setFontSize(54); doc.text('UNIVERSO', 14, 38);
  doc.setFontSize(30); doc.text('CAÇA-PALAVRAS', 15, 52);
  doc.setFontSize(16); doc.text(`Revistinha nº ${m.n}`, 16, 66);
  doc.setFontSize(40); doc.text(doc.splitTextToSize(m.title, 180), 14, 90);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(14);
  doc.text(`${m.pages.length} caça-palavras com gabarito. Nível ${DIFFS[diff].label.toLowerCase()}.`, 16, 112);
  doc.setFillColor(255, 255, 255); doc.roundedRect(14, 172, 182, 108, 5, 5, 'F');
  doc.setTextColor(...INK); doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.text('Nesta edição', 24, 186);
  doc.setFontSize(12);
  m.pages.forEach((p, i) => {
    const x = 24 + (i < 5 ? 0 : 86), y = 198 + (i % 5) * 15;
    doc.setFont('helvetica', 'bold'); doc.setTextColor(...(m.id === 'musica' ? INK : c)); doc.text(String(i + 1).padStart(2, '0'), x, y);
    doc.setFont('helvetica', 'normal'); doc.setTextColor(...INK); doc.text(p.t, x + 10, y);
  });
}
async function deliver(doc, filename) {
  try {
    doc.save(filename);
    toast('PDF pronto. Bom passatempo!');
  } catch (e) {
    toast('Não deu para baixar agora. Tente de novo em instantes.');
  }
}
function newDoc() {
  if (!window.jspdf) { toast('O gerador de PDF ainda está carregando. Tente de novo.'); return null; }
  return new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' });
}
async function downloadPage(mi, pi, btn) {
  const doc = newDoc(); if (!doc) return;
  btn.disabled = true;
  try {
    pdfPuzzle(doc, mi, pi, state.diff);
    if (state.withKey) { doc.addPage(); pdfAnswers(doc, mi, [pi], state.diff); }
    await deliver(doc, `universo-caca-palavras-${MAGS[mi].id}-pagina-${pi + 1}-${state.diff}.pdf`, btn);
  } finally { btn.disabled = false; }
}
async function downloadMag(mi, btn) {
  const doc = newDoc(); if (!doc) return;
  btn.disabled = true;
  try {
    const m = MAGS[mi]; pdfCover(doc, mi, state.diff); let folio = 2;
    m.pages.forEach((_, pi) => { doc.addPage(); pdfPuzzle(doc, mi, pi, state.diff, folio++); });
    for (let k = 0; k < m.pages.length; k += 4) { doc.addPage(); pdfAnswers(doc, mi, m.pages.map((_, i) => i).slice(k, k + 4), state.diff, folio++); }
    await deliver(doc, `universo-caca-palavras-n${m.n}-${m.id}-${state.diff}.pdf`, btn);
  } finally { btn.disabled = false; }
}

