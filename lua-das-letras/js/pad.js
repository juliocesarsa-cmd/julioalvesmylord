// Área de escrita: pauta colorida, guias da letra e captura da caneta.
// rows: 3 = pauta completa (céu, casa, porão) para minúsculas;
//       2 = céu e casa, para maiúsculas e números.
// Os traços ficam guardados em unidades da pauta, em coordenadas globais,
// e são divididos entre as células (quadradinhos) pela posição.
import { getGlyph } from './letters.js';

// Letras impressas na pauta: cursiva escolar (Playwrite BR), como no caderno.
const LETTER_FONT = '"Playwrite BR", "Andika", cursive';

export function createPad(host, cells, { rows = 3 } = {}) {
  host.innerHTML = '<canvas class="base"></canvas><canvas class="ink"></canvas>';
  const base = host.querySelector('.base');
  const ink = host.querySelector('.ink');
  const bctx = base.getContext('2d');
  const ictx = ink.getContext('2d');
  let u = 100, ox = 0, oy = 0, dpr = 1, layout = [];
  let strokes = [];
  let current = null;
  let penSeen = false;
  let anim = null;
  let dead = false;
  const activeIndex = () => Math.max(0, layout.findIndex((c) => c.active));
  const writable = () => layout.filter((c) => c.type !== 'text');

  function measureText(ch, size) {
    bctx.font = `${size}px ${LETTER_FONT}`;
    return bctx.measureText(ch).width;
  }
  // Tamanho da fonte para que a letra impressa encaixe na pauta.
  function fontSize(unit) {
    bctx.font = `100px ${LETTER_FONT}`;
    if (rows === 3) return unit / ((bctx.measureText('x').actualBoundingBoxAscent || 50) / 100);
    return (2 * unit) / ((bctx.measureText('H').actualBoundingBoxAscent || 70) / 100);
  }
  const cellWidth = (c, unit) =>
    c.type === 'text' ? measureText(c.ch, fontSize(unit)) / unit + 0.12 : (c.width || getGlyph(c.key)?.width || 1.3) + 0.5;

  function doLayout() {
    const w = host.clientWidth, h = host.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const c of [base, ink]) {
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      c.style.width = w + 'px'; c.style.height = h + 'px';
    }
    const total = (unit) => cells.reduce((a, c) => a + cellWidth(c, unit), 0);
    u = Math.min(h / (rows + 0.6), 200);
    if (total(u) * u > w * 0.94) u = (w * 0.94) / total(u);
    if (total(u) * u > w * 0.94) u = (w * 0.94) / total(u);
    ox = (w - total(u) * u) / 2; oy = (h - rows * u) / 2;
    let x = 0;
    layout = cells.map((c) => {
      const width = cellWidth(c, u);
      const cell = { ...c, x, width, pad: c.type === 'text' ? 0.06 : 0.25 };
      x += width;
      return cell;
    });
    // Geometria publicada no elemento (ajuda a testar o app sem adivinhar posições).
    host.dataset.geo = JSON.stringify({ u, ox, oy, rows, cells: layout.map((c) => [c.x, c.pad, c.type]) });
    drawBase();
    redrawInk();
  }

  const G = ([x, y]) => [(ox + x * u) * dpr, (oy + y * u) * dpr];
  const toGlobal = (cell, [x, y]) => [x + cell.x + cell.pad, y];

  function drawBase() {
    const W = base.width, H = base.height;
    bctx.setTransform(1, 0, 0, 1, 0, 0);
    bctx.clearRect(0, 0, W, H);
    const y = (k) => (oy + k * u) * dpr;
    const zones = rows === 3 ? [['#e3f1ff', 0, 1], ['#fff6e3', 1, 2], ['#efe3d6', 2, 3]] : [['#e3f1ff', 0, 1], ['#fff6e3', 1, 2]];
    for (const [col, a, b] of zones) { bctx.fillStyle = col; bctx.fillRect(0, y(a), W, y(b) - y(a)); }
    const rule = (k, col, wdt, dash) => {
      bctx.beginPath(); bctx.setLineDash(dash.map((d) => d * dpr));
      bctx.strokeStyle = col; bctx.lineWidth = wdt * dpr;
      bctx.moveTo(0, y(k)); bctx.lineTo(W, y(k)); bctx.stroke();
    };
    rule(0, '#8fb8e8', 2, [10, 8]);
    rule(1, '#d9a74a', 2, [10, 8]);
    rule(2, '#7a4f2a', 4, []);
    if (rows === 3) rule(3, '#b99a7a', 2, [10, 8]);
    bctx.setLineDash([]);
    bctx.fillStyle = '#7a6aa8'; bctx.font = `${Math.max(14, u * 0.16) * dpr}px Fredoka, system-ui, sans-serif`;
    bctx.fillText('→', 10 * dpr, y(0) + u * 0.22 * dpr);

    for (const cell of layout) {
      if (cell.type === 'text') {
        bctx.fillStyle = '#2b2140';
        bctx.font = `${fontSize(u) * dpr}px ${LETTER_FONT}`;
        bctx.textBaseline = 'alphabetic';
        bctx.fillText(cell.ch, (ox + (cell.x + cell.pad) * u) * dpr, y(2));
        continue;
      }
      const x0 = (ox + (cell.x + 0.06) * u) * dpr, x1 = (ox + (cell.x + cell.width - 0.06) * u) * dpr;
      if (cell.box) {
        const top = y(-0.05), bot = y(rows + 0.05);
        bctx.fillStyle = 'rgba(255,255,255,.55)';
        roundRect(bctx, x0, top, x1 - x0, bot - top, 14 * dpr); bctx.fill();
        bctx.strokeStyle = cell.state === 'ok' ? '#3cb371' : cell.state === 'bad' ? '#e0702e' : '#ff7fa6';
        bctx.lineWidth = 3 * dpr; bctx.setLineDash(cell.state ? [] : [8 * dpr, 6 * dpr]);
        roundRect(bctx, x0, top, x1 - x0, bot - top, 14 * dpr); bctx.stroke(); bctx.setLineDash([]);
      }
      if (cell.mode && cell.mode !== 'none') drawGuide(cell);
    }
  }

  function drawGuide(cell) {
    const tpl = getGlyph(cell.key);
    const guided = cell.mode === 'guided', faded = cell.mode === 'faded';
    const P = (p) => G(toGlobal(cell, p));
    if (guided || faded) {
      for (const s of tpl.strokes) {
        bctx.beginPath();
        s.forEach((p, i) => { const [x, y] = P(p); i ? bctx.lineTo(x, y) : bctx.moveTo(x, y); });
        bctx.lineCap = 'round'; bctx.lineJoin = 'round';
        if (guided) { bctx.strokeStyle = 'rgba(255,200,90,.45)'; bctx.lineWidth = u * 0.2 * dpr; bctx.setLineDash([]); }
        else { bctx.strokeStyle = 'rgba(122,106,168,.55)'; bctx.lineWidth = 3 * dpr; bctx.setLineDash([3 * dpr, 9 * dpr]); }
        bctx.stroke(); bctx.setLineDash([]);
      }
    }
    if (guided) {
      tpl.strokes.forEach((s, si) => {
        const n = s.length;
        if (n > 3) {
          // uma setinha a cada pedaço do caminho (letra cursiva tem caminhos compridos)
          const cum = [0];
          for (let k = 1; k < n; k++) cum.push(cum[k - 1] + Math.hypot(s[k][0] - s[k - 1][0], s[k][1] - s[k - 1][1]));
          const L = cum[n - 1], count = Math.max(3, Math.round(L / 0.9));
          const at = [];
          for (let q = 0; q < count; q++) { const target = (L * (q + 0.6)) / (count + 0.2); at.push(Math.min(n - 2, cum.findIndex((c) => c >= target))); }
          for (const i of at) {
            const a = s[i], b = s[Math.min(i + 1, n - 1)];
            arrow(P(a), Math.atan2(b[1] - a[1], b[0] - a[0]));
          }
        } else {
          for (let k = 1; k < n; k++) {
            const a = s[k - 1], b = s[k];
            arrow(P([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]), Math.atan2(b[1] - a[1], b[0] - a[0]));
          }
        }
        star(P(s[0]), si + 1);
      });
    } else if (faded) star(P(tpl.strokes[0][0]), 1);
  }

  function arrow([x, y], ang) {
    const s = u * 0.1 * dpr;
    bctx.save(); bctx.translate(x, y); bctx.rotate(ang);
    bctx.beginPath(); bctx.moveTo(s, 0); bctx.lineTo(-s * 0.7, -s * 0.7); bctx.lineTo(-s * 0.7, s * 0.7); bctx.closePath();
    bctx.fillStyle = '#e0702e'; bctx.fill(); bctx.restore();
  }
  function star([x, y], num) {
    const r = u * 0.13 * dpr;
    bctx.save(); bctx.translate(x, y); bctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI / 5) * i - Math.PI / 2, rr = i % 2 ? r * 0.45 : r;
      bctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    bctx.closePath(); bctx.fillStyle = '#3cb371'; bctx.fill();
    bctx.fillStyle = '#fff'; bctx.font = `bold ${r * 0.8}px Fredoka, system-ui, sans-serif`;
    bctx.textAlign = 'center'; bctx.textBaseline = 'middle'; bctx.fillText(String(num), 0, r * 0.08);
    bctx.restore(); bctx.textAlign = 'start';
  }

  function drawStroke(s, color = '#4a2d8a') {
    if (!s.length) return;
    ictx.lineCap = 'round'; ictx.lineJoin = 'round';
    ictx.strokeStyle = color; ictx.lineWidth = Math.max(5, u * 0.075) * dpr;
    ictx.beginPath();
    s.forEach((p, i) => { const [x, y] = G(p); i ? ictx.lineTo(x, y) : ictx.moveTo(x, y); });
    if (s.length === 1) { const [x, y] = G(s[0]); ictx.lineTo(x + 0.1, y); }
    ictx.stroke();
  }
  function redrawInk(color) {
    ictx.clearRect(0, 0, ink.width, ink.height);
    for (const s of strokes) drawStroke(s, color);
  }

  // Traços de uma célula, em coordenadas da letra.
  function strokesFor(i) {
    const cell = layout[i];
    if (!cell) return [];
    const w = writable();
    const inside = (s) => {
      const mx = s.reduce((a, p) => a + p[0], 0) / s.length;
      if (w.length === 1) return true;
      return mx >= cell.x && mx < cell.x + cell.width;
    };
    return strokes.filter(inside).map((s) => s.map(([x, y]) => [x - cell.x - cell.pad, y]));
  }

  const toUnits = (e) => {
    const r = ink.getBoundingClientRect();
    return [(e.clientX - r.left - ox) / u, (e.clientY - r.top - oy) / u];
  };
  const accept = (e) => {
    if (e.pointerType === 'pen') penSeen = true;
    return !(penSeen && e.pointerType === 'touch');
  };
  ink.addEventListener('pointerdown', (e) => {
    if (!accept(e) || anim) return;
    e.preventDefault();
    ink.setPointerCapture(e.pointerId);
    current = [toUnits(e)];
    strokes.push(current);
    redrawInk();
  });
  ink.addEventListener('pointermove', (e) => {
    if (!current || !accept(e)) return;
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    for (const ev of evs.length ? evs : [e]) current.push(toUnits(ev));
    redrawInk();
  });
  const end = () => { if (current) { current = null; host.dispatchEvent(new CustomEvent('inkend')); } };
  ink.addEventListener('pointerup', end);
  ink.addEventListener('pointercancel', end);
  ink.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });

  const ro = new ResizeObserver(() => doLayout());
  ro.observe(host);
  // A fonte cursiva só é baixada quando alguém pede; sem isso o canvas usaria outra letra.
  if (document.fonts?.load) document.fonts.load(`40px ${LETTER_FONT}`).then(() => { if (!dead) doLayout(); }, () => {});
  if (document.fonts?.ready) document.fonts.ready.then(() => { if (!dead) doLayout(); });
  doLayout();

  return {
    get strokes() { return strokesFor(activeIndex()).map((s) => s.slice()); },
    // Traços de cada quadradinho, na ordem dos quadradinhos.
    cellStrokes() { return layout.map((c, i) => (c.type === 'text' ? null : strokesFor(i))).filter(Boolean); },
    hasInk() { return strokes.some((s) => s.length > 1); },
    clear() { strokes = []; redrawInk(); },
    setCells(next) { cells = next; strokes = []; doLayout(); },
    // Marca o estado de cada quadradinho ('ok' / 'bad' / undefined).
    markCells(states) {
      let k = 0;
      cells = cells.map((c) => (c.type === 'text' ? c : { ...c, state: states[k++] }));
      const keep = strokes; doLayout(); strokes = keep; redrawInk();
    },
    // Anima o traçado modelo da letra no quadradinho indicado (padrão: o ativo).
    demo(key, color = '#ff8a3d', cellIndex) {
      // Depois que a tela fechou, a demonstração não roda nem termina.
      if (dead) return new Promise(() => {});
      const ci = cellIndex ?? activeIndex();
      const cell = layout[ci];
      const tpl = getGlyph(key || cell.key);
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      return new Promise((res) => {
        const pts = tpl.strokes.map((s) => densify(s).map((p) => toGlobal(cell, p)));
        const total = pts.reduce((a, s) => a + s.length, 0);
        let k = reduce ? total : 0;
        const step = () => {
          if (dead) return;
          redrawInk();
          let left = k;
          for (const s of pts) {
            if (left <= 0) break;
            drawStroke(s.slice(0, Math.min(left, s.length)), color);
            left -= s.length;
          }
          if (k < total) { k += Math.max(2, Math.round(total / 140)); anim = requestAnimationFrame(step); }
          else { anim = setTimeout(() => { anim = null; redrawInk(); res(); }, 900); }
        };
        step();
      });
    },
    destroy() { dead = true; ro.disconnect(); if (anim) { cancelAnimationFrame(anim); clearTimeout(anim); } },
  };
}

function densify(s) {
  const out = [];
  for (let i = 1; i < s.length; i++) {
    const [x0, y0] = s[i - 1], [x1, y1] = s[i];
    const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 0.04));
    for (let k = 0; k < n; k++) out.push([x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n]);
  }
  out.push(s[s.length - 1]);
  return out;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
