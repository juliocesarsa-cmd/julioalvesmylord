// Área de escrita: pauta colorida (céu, casa, porão), guias da letra e captura da caneta.
import { LETTERS } from './letters.js';

const LETTER_FONT = '"Andika", "Comic Sans MS", system-ui, sans-serif';

export function createPad(host, cells) {
  host.innerHTML = '<canvas class="base"></canvas><canvas class="ink"></canvas>';
  const base = host.querySelector('.base');
  const ink = host.querySelector('.ink');
  const bctx = base.getContext('2d');
  const ictx = ink.getContext('2d');
  let u = 100, ox = 0, oy = 0, dpr = 1, layout = [];
  let strokes = []; // em coordenadas de pauta, relativas à célula ativa
  let current = null;
  let penSeen = false;
  let anim = null;
  const active = () => layout.find((c) => c.active) || layout[0];

  function measureText(ch, size) {
    bctx.font = `${size}px ${LETTER_FONT}`;
    return bctx.measureText(ch).width;
  }
  function xRatio() {
    bctx.font = `100px ${LETTER_FONT}`;
    const m = bctx.measureText('x');
    return (m.actualBoundingBoxAscent || 50) / 100;
  }

  function doLayout() {
    const w = host.clientWidth, h = host.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const c of [base, ink]) {
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      c.style.width = w + 'px'; c.style.height = h + 'px';
    }
    const fontSize = (unit) => unit / xRatio();
    const widthUnits = (unit) =>
      cells.reduce((acc, c) => acc + (c.type === 'text' ? measureText(c.ch, fontSize(unit)) / unit + 0.12 : (c.width || LETTERS[c.key]?.width || 1.3) + 0.5), 0);
    u = Math.min(h / 3.6, 200);
    const total = widthUnits(u);
    if (total * u > w * 0.92) u = (w * 0.92) / total;
    const totalPx = widthUnits(u) * u;
    ox = (w - totalPx) / 2; oy = (h - 3 * u) / 2;
    let x = 0;
    layout = cells.map((c) => {
      const width = c.type === 'text' ? measureText(c.ch, fontSize(u)) / u + 0.12 : (c.width || LETTERS[c.key]?.width || 1.3) + 0.5;
      const cell = { ...c, x, width, pad: c.type === 'text' ? 0.06 : 0.25 };
      x += width;
      return cell;
    });
    drawBase();
    redrawInk();
  }

  const P = (cell, [x, y]) => [(ox + (cell.x + cell.pad + x) * u) * dpr, (oy + y * u) * dpr];

  function drawBase() {
    const W = base.width, H = base.height;
    bctx.setTransform(1, 0, 0, 1, 0, 0);
    bctx.clearRect(0, 0, W, H);
    const y = (k) => (oy + k * u) * dpr;
    const zones = [['#e3f1ff', 0, 1], ['#fff6e3', 1, 2], ['#efe3d6', 2, 3]];
    for (const [col, a, b] of zones) { bctx.fillStyle = col; bctx.fillRect(0, y(a), W, y(b) - y(a)); }
    const rule = (k, col, wdt, dash) => {
      bctx.beginPath(); bctx.setLineDash(dash.map((d) => d * dpr));
      bctx.strokeStyle = col; bctx.lineWidth = wdt * dpr;
      bctx.moveTo(0, y(k)); bctx.lineTo(W, y(k)); bctx.stroke();
    };
    rule(0, '#8fb8e8', 2, [10, 8]);
    rule(1, '#d9a74a', 2, [10, 8]);
    rule(2, '#7a4f2a', 4, []);
    rule(3, '#b99a7a', 2, [10, 8]);
    bctx.setLineDash([]);
    // direção da escrita
    bctx.fillStyle = '#7a6aa8'; bctx.font = `${Math.max(14, u * 0.16) * dpr}px Fredoka, system-ui, sans-serif`;
    bctx.fillText('→', 10 * dpr, y(0) + u * 0.22 * dpr);

    for (const cell of layout) {
      if (cell.type === 'text') {
        bctx.fillStyle = '#2b2140';
        bctx.font = `${(u / xRatio()) * dpr}px ${LETTER_FONT}`;
        bctx.textBaseline = 'alphabetic';
        bctx.fillText(cell.ch, (ox + (cell.x + cell.pad) * u) * dpr, y(2));
      } else {
        const x0 = (ox + (cell.x + 0.06) * u) * dpr, x1 = (ox + (cell.x + cell.width - 0.06) * u) * dpr;
        if (cell.box) {
          bctx.fillStyle = 'rgba(255,255,255,.55)';
          roundRect(bctx, x0, y(-0.05), x1 - x0, y(3.05) - y(-0.05), 14 * dpr); bctx.fill();
          bctx.strokeStyle = '#ff7fa6'; bctx.lineWidth = 3 * dpr; bctx.setLineDash([8 * dpr, 6 * dpr]);
          roundRect(bctx, x0, y(-0.05), x1 - x0, y(3.05) - y(-0.05), 14 * dpr); bctx.stroke(); bctx.setLineDash([]);
        }
        if (cell.mode && cell.mode !== 'none') drawGuide(cell);
      }
    }
  }

  function drawGuide(cell) {
    const tpl = LETTERS[cell.key];
    const guided = cell.mode === 'guided';
    const faded = cell.mode === 'faded';
    if (guided || faded) {
      for (const s of tpl.strokes) {
        bctx.beginPath();
        s.forEach((p, i) => { const [x, y] = P(cell, p); i ? bctx.lineTo(x, y) : bctx.moveTo(x, y); });
        bctx.lineCap = 'round'; bctx.lineJoin = 'round';
        if (guided) { bctx.strokeStyle = 'rgba(255,200,90,.45)'; bctx.lineWidth = u * 0.28 * dpr; bctx.setLineDash([]); }
        else { bctx.strokeStyle = 'rgba(122,106,168,.55)'; bctx.lineWidth = 3 * dpr; bctx.setLineDash([3 * dpr, 9 * dpr]); }
        bctx.stroke(); bctx.setLineDash([]);
      }
    }
    if (guided) {
      tpl.strokes.forEach((s, si) => {
        // setas ao longo do traço
        const n = s.length;
        const marks = n > 3 ? [Math.floor(n * 0.3), Math.floor(n * 0.62), Math.floor(n * 0.88)] : [0];
        for (const i of marks) {
          const a = n > 3 ? s[i] : s[0], b = n > 3 ? s[Math.min(i + 1, n - 1)] : s[1];
          const at = n > 3 ? a : [(s[0][0] + s[1][0]) / 2, (s[0][1] + s[1][1]) / 2];
          arrow(P(cell, at), Math.atan2(b[1] - a[1], b[0] - a[0]));
        }
        star(P(cell, s[0]), si + 1);
      });
    } else if (faded) {
      star(P(cell, tpl.strokes[0][0]), 1);
    }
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

  function inkStyle(color = '#4a2d8a') {
    ictx.lineCap = 'round'; ictx.lineJoin = 'round';
    ictx.strokeStyle = color; ictx.lineWidth = Math.max(5, u * 0.075) * dpr;
  }
  function drawStroke(s, cell, color) {
    if (!s.length) return;
    inkStyle(color);
    ictx.beginPath();
    s.forEach((p, i) => { const [x, y] = P(cell, p); i ? ictx.lineTo(x, y) : ictx.moveTo(x, y); });
    if (s.length === 1) { const [x, y] = P(cell, s[0]); ictx.lineTo(x + 0.1, y); }
    ictx.stroke();
  }
  function redrawInk() {
    ictx.clearRect(0, 0, ink.width, ink.height);
    const cell = active();
    for (const s of strokes) drawStroke(s, cell);
  }

  const toLetter = (e) => {
    const r = ink.getBoundingClientRect();
    const cell = active();
    return [((e.clientX - r.left - ox) / u) - cell.x - cell.pad, (e.clientY - r.top - oy) / u];
  };
  const accept = (e) => {
    if (e.pointerType === 'pen') penSeen = true;
    return !(penSeen && e.pointerType === 'touch');
  };
  ink.addEventListener('pointerdown', (e) => {
    if (!accept(e) || anim) return;
    e.preventDefault();
    ink.setPointerCapture(e.pointerId);
    current = [toLetter(e)];
    strokes.push(current);
    host.dispatchEvent(new CustomEvent('inkstart'));
    redrawInk();
  });
  ink.addEventListener('pointermove', (e) => {
    if (!current || !accept(e)) return;
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of evs.length ? evs : [e]) current.push(toLetter(ev));
    redrawInk();
  });
  const end = () => { if (current) { current = null; host.dispatchEvent(new CustomEvent('inkend')); } };
  ink.addEventListener('pointerup', end);
  ink.addEventListener('pointercancel', end);
  ink.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });

  const ro = new ResizeObserver(() => doLayout());
  ro.observe(host);
  if (document.fonts?.ready) document.fonts.ready.then(() => doLayout());
  doLayout();

  return {
    get strokes() { return strokes.map((s) => s.slice()); },
    clear() { strokes = []; redrawInk(); },
    setCells(next) { cells = next; strokes = []; doLayout(); },
    showInk(color) { ictx.clearRect(0, 0, ink.width, ink.height); for (const s of strokes) drawStroke(s, active(), color); },
    // Anima o traçado modelo da letra; resolve quando termina.
    demo(key, color = '#ff8a3d') {
      const cell = active();
      const tpl = LETTERS[key || cell.key];
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      return new Promise((res) => {
        const pts = tpl.strokes.map((s) => densify(s));
        const total = pts.reduce((a, s) => a + s.length, 0);
        let k = reduce ? total : 0;
        const step = () => {
          ictx.clearRect(0, 0, ink.width, ink.height);
          let left = k;
          for (const s of pts) {
            if (left <= 0) break;
            drawStroke(s.slice(0, Math.min(left, s.length)), cell, color);
            left -= s.length;
          }
          if (k < total) { k += 2; anim = requestAnimationFrame(step); }
          else { anim = setTimeout(() => { anim = null; redrawInk(); res(); }, 900); }
        };
        step();
      });
    },
    destroy() { ro.disconnect(); },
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
