// Fases do Mercado do Festival (frações simples).
import { createPad } from './pad.js';
import { check } from './recognizer.js';
import { fracName } from './content.js';

// ---------- desenhos ----------
const PAINT = '#ff8fb1', EMPTY = '#fff7e8', LINE = '#8a5a3a';

export function shapeSVG(kind, n, painted, { size = 260, interactive = false } = {}) {
  const on = (i) => (painted instanceof Set ? painted.has(i) : i < painted);
  if (kind === 'bar') {
    const w = 100 / n;
    const parts = Array.from({ length: n }, (_, i) =>
      `<rect class="part" data-i="${i}" x="${i * w}" y="0" width="${w}" height="30" fill="${on(i) ? PAINT : EMPTY}" stroke="${LINE}" stroke-width=".8"${interactive ? ' tabindex="0" role="button"' : ''} aria-label="pedaço ${i + 1}"/>`).join('');
    return `<svg viewBox="-2 -2 104 34" class="shape bar" style="width:${size * 1.6}px;max-width:100%">${parts}</svg>`;
  }
  const r = 48, c = 50;
  const parts = Array.from({ length: n }, (_, i) => {
    const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
    const x0 = c + r * Math.cos(a0), y0 = c + r * Math.sin(a0), x1 = c + r * Math.cos(a1), y1 = c + r * Math.sin(a1);
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const d = n === 1 ? `M${c} ${c - r} A${r} ${r} 0 1 1 ${c - 0.01} ${c - r}Z` : `M${c} ${c} L${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}Z`;
    return `<path class="part" data-i="${i}" d="${d}" fill="${on(i) ? PAINT : EMPTY}" stroke="${LINE}" stroke-width="1"${interactive ? ' tabindex="0" role="button"' : ''} aria-label="pedaço ${i + 1}"/>`;
  }).join('');
  return `<svg viewBox="-1 -1 102 102" class="shape pizza" style="width:${size}px;max-width:100%"><circle cx="50" cy="50" r="49.5" fill="#d9a066"/>${parts}</svg>`;
}

export const fracHTML = ([n, d], cls = '') => `<span class="frac ${cls}"><b>${n}</b><i>${d}</i></span>`;

// ---------- uma fase ----------
// ctx: { view, $, speak, feedback, setProg, shell, stat, save, wait, pick, PRAISE, esc, finish }
export function fractionStation(ctx, st, onDone) {
  const items = st.type === 'mix' ? st.items : st.items.map((it) => normalize(st, it));
  let k = 0, okCount = 0;
  ctx.shell(st, items.length);
  const next = async (firstTry) => {
    if (firstTry) okCount++;
    ctx.setProg(k, firstTry ? 'on' : 'half');
    k++;
    if (k < items.length) run();
    else onDone(1 + (2 * okCount) / items.length);
  };
  const run = () => {
    const it = st.type === 'mix' ? normalize(it2st(items[k]), items[k]) : items[k];
    ctx.setProg(k, 'cur');
    ({ paint, write: writeFrac, story: writeFrac, compare })[it.type](ctx, it, next);
  };
  run();
}

const it2st = (it) => ({ type: it.type, shape: it.shape });
function normalize(st, it) {
  if (st.type === 'paint') return { type: 'paint', shape: it.shape || st.shape, f: it.f || it };
  if (st.type === 'write') return { type: 'write', shape: it.shape || st.shape, f: it.f || it };
  if (st.type === 'compare') return { type: 'compare', pair: it.pair || it };
  if (st.type === 'story') return { type: 'story', shape: it.shape, f: it.f, t: it.t };
  return it;
}

function paint(ctx, it, next) {
  const [n, d] = it.f;
  const painted = new Set();
  let tries = 0;
  const body = ctx.$('#stage');
  const name = fracName(it.f);
  body.innerHTML = `<div class="q"><p class="ask">Pinte ${fracHTML(it.f, 'big')} <span>(${name})</span></p>
    <div class="shape-wrap" id="shape">${shapeSVG(it.shape, d, painted, { interactive: true, size: 300 })}</div>
    <p class="hint">Toque nos pedaços para pintar ou despintar.</p></div>`;
  ctx.speak(`Pinte ${name}.`);
  const redraw = () => { ctx.$('#shape').innerHTML = shapeSVG(it.shape, d, painted, { interactive: true, size: 300 }); };
  ctx.$('#shape').onclick = (e) => {
    const p = e.target.closest('.part'); if (!p) return;
    const i = +p.dataset.i; painted.has(i) ? painted.delete(i) : painted.add(i); redraw();
  };
  ctx.$('#clear').onclick = () => { painted.clear(); redraw(); };
  ctx.$('#help').onclick = () => ctx.speak(`A fração ${name} quer dizer: o inteiro foi dividido em ${d} pedaços iguais, e você pinta ${n}.`, { force: true });
  ctx.$('#done').onclick = ctx.once(async () => {
    const s = ctx.stat('frac-pintar'); s.tries++; tries++;
    if (painted.size === n) {
      s.ok++; const p = ctx.pick(ctx.PRAISE);
      ctx.feedback(`<b>${p}</b> <span>${painted.size} de ${d} pedaços = ${fracHTML(it.f)}</span>`, 'good');
      ctx.speak(`${p} ${name}.`); ctx.save(); await ctx.wait(1500); return next(tries === 1);
    }
    const got = [painted.size, d];
    const tip = painted.size === 0 ? 'Toque nos pedaços para pintar.' : `Você pintou ${painted.size} de ${d} pedaços, isso é ${fracName(got)}. O número de cima de ${fracHTML(it.f)} diz quantos pedaços pintar: ${n}.`;
    ctx.save();
    if (tries >= 2) {
      painted.clear(); for (let i = 0; i < n; i++) painted.add(i); redraw();
      ctx.feedback(`<b>Olha só:</b> <span>${fracHTML(it.f)} é pintar ${n} de ${d} pedaços.</span>`, 'soft');
      ctx.speak(`Olha só: ${name} é pintar ${n} de ${d} pedaços.`); s.help++;
      await ctx.wait(2600); return next(false);
    }
    ctx.feedback(`<b>Quase!</b> <span>${tip}</span>`, 'soft');
    ctx.speak(tip.replace(/<[^>]+>/g, ''));
  });
}

function writeFrac(ctx, it, next) {
  const [n, d] = it.f;
  let tries = 0;
  const body = ctx.$('#stage');
  const ask = it.type === 'story' ? ctx.esc(it.t) : 'Que fração está pintada?';
  body.innerHTML = `<div class="q write"><p class="ask">${ask}</p>
    <div class="write-row">
      <div class="shape-wrap">${shapeSVG(it.shape, d, n, { size: 240 })}</div>
      <div class="frac-pads"><div class="pad small" id="padN"></div><div class="frac-line"></div><div class="pad small" id="padD"></div></div>
    </div></div>`;
  ctx.speak(it.type === 'story' ? it.t : 'Que fração está pintada? Escreva em cima os pedaços pintados, e embaixo o total de pedaços.');
  const pn = createPad(ctx.$('#padN'), [{ type: 'letter', key: String(n), box: true, active: true, mode: 'none', width: 1.3 }], { rows: 2 });
  const pd = createPad(ctx.$('#padD'), [{ type: 'letter', key: String(d), box: true, active: true, mode: 'none', width: 1.3 }], { rows: 2 });
  ctx.addPad(pn); ctx.addPad(pd);
  ctx.$('#clear').onclick = () => { pn.clear(); pd.clear(); };
  ctx.$('#help').onclick = ctx.once(async () => {
    ctx.speak(`Conte os pedaços pintados: ${n}. Agora conte todos os pedaços: ${d}.`, { force: true });
    pn.clear(); pd.clear(); await pn.demo(String(n)); await pd.demo(String(d));
  });
  ctx.$('#done').onclick = ctx.once(async () => {
    if (!pn.hasInk() || !pd.hasInk()) { ctx.feedback('Escreva os dois números: em cima e embaixo.'); return; }
    const rn = check(pn.strokes, String(n), 'digit'), rd = check(pd.strokes, String(d), 'digit');
    const s = ctx.stat('frac-escrever'); s.tries++; tries++;
    const dig = (k, r) => { const ds = ctx.stat('num-' + k); ds.tries++; if (r.ok) ds.ok++; if (r.mirrored) { ds.mirror++; } };
    dig(n, rn); dig(d, rd);
    if (rn.ok && rd.ok) {
      s.ok++; const p = ctx.pick(ctx.PRAISE);
      ctx.feedback(`<b>${p}</b> <span>${fracHTML(it.f)} = ${fracName(it.f)}</span>`, 'good');
      ctx.speak(`${p} ${fracName(it.f)}.`); ctx.save(); await ctx.wait(1700); return next(tries === 1);
    }
    let tip;
    if (rn.mirrored || rd.mirrored) tip = `Opa, o Sopro do Avesso virou um número! Olhe pra que lado ele fica e tente de novo.`;
    else if (rn.read === String(d) && rd.read === String(n)) tip = 'Os números trocaram de lugar! Em cima vão os pedaços pintados, embaixo o total.';
    else if (!rn.ok && rd.ok) tip = 'O número de baixo está certo! Agora conte de novo os pedaços pintados, pro número de cima.';
    else if (rn.ok && !rd.ok) tip = 'O número de cima está certo! Agora conte todos os pedaços, pro número de baixo.';
    else tip = 'Conte os pedaços pintados pro número de cima, e todos os pedaços pro número de baixo.';
    ctx.save();
    if (tries >= 2) {
      s.help++;
      ctx.feedback(`<b>Tudo bem!</b> <span>A resposta é ${fracHTML(it.f)}: ${fracName(it.f)}.</span>`, 'soft');
      ctx.speak(`Tudo bem! A resposta é ${fracName(it.f)}.`);
      pn.clear(); pd.clear(); await pn.demo(String(n)); await pd.demo(String(d));
      return next(false);
    }
    ctx.feedback(`<b>Quase!</b> <span>${tip}</span>`, 'soft');
    ctx.speak(tip);
    pn.clear(); pd.clear();
  });
}

function compare(ctx, it, next) {
  const [a, b] = it.pair;
  const big = a[0] / a[1] > b[0] / b[1] ? 0 : 1;
  let tries = 0;
  const body = ctx.$('#stage');
  const card = (f, i) => `<button class="cmp" data-i="${i}">${shapeSVG(f[1] > 6 && f[1] !== 8 ? 'bar' : 'pizza', f[1], f[0], { size: 190 })}${fracHTML(f, 'big')}<span>${fracName(f)}</span></button>`;
  body.innerHTML = `<div class="q"><p class="ask">Qual fração é MAIOR?</p><div class="cmp-row">${card(a, 0)}${card(b, 1)}</div></div>`;
  ctx.speak(`Qual é maior: ${fracName(a)} ou ${fracName(b)}?`);
  ctx.$('#clear').hidden = true; ctx.$('#done').hidden = true;
  ctx.$('#help').onclick = () => ctx.speak(a[1] === b[1]
    ? `As duas foram divididas em ${a[1]} pedaços. Quem tem mais pedaços pintados é maior.`
    : 'Quando o inteiro é dividido em mais pedaços, cada pedaço fica menor. Compare o tamanho da parte pintada.', { force: true });
  ctx.$('.cmp-row').onclick = ctx.once(async (e) => {
    const btn = e.target.closest('.cmp'); if (!btn) return;
    const s = ctx.stat('frac-comparar'); s.tries++; tries++;
    if (+btn.dataset.i === big) {
      s.ok++; btn.classList.add('right');
      const p = ctx.pick(ctx.PRAISE);
      ctx.feedback(`<b>${p}</b> <span>${fracHTML(it.pair[big])} é maior.</span>`, 'good');
      ctx.speak(`${p} ${fracName(it.pair[big])} é maior.`); ctx.save();
      await ctx.wait(1600); ctx.$('#clear').hidden = false; ctx.$('#done').hidden = false; return next(tries === 1);
    }
    btn.classList.add('wrong');
    const tip = a[1] === b[1] ? `Os dois inteiros têm ${a[1]} pedaços. Qual tem mais pedaços pintados?` : 'Olhe o tamanho da parte pintada: quando o inteiro tem mais pedaços, cada pedaço é menor!';
    ctx.save();
    if (tries >= 2) {
      s.help++;
      app().querySelectorAll('.cmp')[big].classList.add('right');
      ctx.feedback(`<b>Olha só:</b> <span>${fracHTML(it.pair[big])} é maior.</span>`, 'soft');
      ctx.speak(`${fracName(it.pair[big])} é maior.`);
      await ctx.wait(2400); ctx.$('#clear').hidden = false; ctx.$('#done').hidden = false; return next(false);
    }
    ctx.feedback(`<b>Quase!</b> <span>${tip}</span>`, 'soft');
    ctx.speak(tip);
  });
}
const app = () => document.getElementById('app');
