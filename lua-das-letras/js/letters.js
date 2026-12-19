import { check } from './recognizer.js';
import { UPPER, DIGITS, LOWER, widthOf } from './glyphs.js';
// Geometria das letras, avaliação do traçado e classificador.
// Coordenadas "de pauta": x cresce para a direita; y: 0 = linha de cima (ascendente),
// 1 = linha do meio, 2 = linha de base ("chão"), 3 = linha de baixo (descendente).
// Uma unidade = altura da letra pequena (x-height).

const arc = (cx, cy, r, a0, a1, step = 12) => {
  const pts = [];
  const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / step));
  for (let i = 0; i <= n; i++) {
    const a = ((a0 + (a1 - a0) * i / n) * Math.PI) / 180;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return pts;
};
const line = (x0, y0, x1, y1) => [[x0, y0], [x1, y1]];

// Ordem dos traços como costuma ser ensinada na letra de forma minúscula.
// Pode ser ajustada para seguir o que a psicopedagoga ensina.
export const LETTERS = {
  b: {
    width: 1.05,
    strokes: [line(0.1, 0, 0.1, 2), arc(0.55, 1.5, 0.45, 180, 540)],
    hint: 'Primeiro o pauzinho: desce lá do alto até o chão. Depois faz a barriguinha virada pra frente, pro lado que a gente escreve.',
    short: 'pauzinho alto e barriguinha pra frente',
  },
  d: {
    width: 1.05,
    strokes: [arc(0.5, 1.5, 0.45, 330, -30), line(0.95, 0, 0.95, 2)],
    hint: 'Primeiro a bolinha, girando pra trás. Depois o pauzinho alto, do lado de frente da bolinha, descendo até o chão.',
    short: 'bolinha primeiro, pauzinho alto depois',
  },
  p: {
    width: 1.05,
    strokes: [line(0.1, 1, 0.1, 3), arc(0.55, 1.5, 0.45, 180, 540)],
    hint: 'O pauzinho começa na linha do meio e desce até o porão, abaixo do chão. A barriguinha fica em cima, virada pra frente.',
    short: 'pauzinho desce pro porão e barriguinha em cima',
  },
  q: {
    width: 1.05,
    strokes: [arc(0.5, 1.5, 0.45, 330, -30), line(0.95, 1, 0.95, 3)],
    hint: '',
    short: '',
  },
  m: {
    width: 1.4,
    strokes: [line(0.1, 1, 0.1, 2), [...arc(0.4, 1.3, 0.3, 180, 360), [0.7, 2]], [...arc(1.0, 1.3, 0.3, 180, 360), [1.3, 2]]],
    hint: 'No m a boca fica fechadinha: mmm. Ele tem três pauzinhos e duas pontes.',
    short: 'três pauzinhos, duas pontes',
  },
  n: {
    width: 0.95,
    strokes: [line(0.1, 1, 0.1, 2), [...arc(0.45, 1.3, 0.35, 180, 360), [0.8, 2]]],
    hint: 'No n a pontinha da língua encosta atrás dos dentes de cima: nnn. Ele tem dois pauzinhos e uma ponte.',
    short: 'dois pauzinhos, uma ponte',
  },
};

// ---------- utilidades ----------
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

export function resample(stroke, spacing = 0.05) {
  if (!stroke.length) return [];
  const out = [stroke[0]];
  let prev = stroke[0];
  let carry = 0;
  for (let i = 1; i < stroke.length; i++) {
    let cur = stroke[i];
    let d = dist(prev, cur);
    while (carry + d >= spacing) {
      const t = (spacing - carry) / d;
      const p = [prev[0] + (cur[0] - prev[0]) * t, prev[1] + (cur[1] - prev[1]) * t];
      out.push(p);
      prev = p;
      d = dist(prev, cur);
      carry = 0;
    }
    carry += d;
    prev = cur;
  }
  const last = stroke[stroke.length - 1];
  if (dist(out[out.length - 1], last) > spacing * 0.3) out.push(last);
  return out;
}

const nearest = (p, pts) => {
  let m = Infinity;
  for (const q of pts) {
    const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
    if (d < m) m = d;
  }
  return Math.sqrt(m);
};

const signedArea = (pts) => {
  let s = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    s += a[0] * b[1] - b[0] * a[1];
  }
  return s / 2;
};

const pathLen = (s) => s.reduce((acc, p, i) => (i ? acc + dist(s[i - 1], p) : 0), 0);

// Remove traços minúsculos (toques acidentais da mão/caneta).
export const cleanStrokes = (strokes) => strokes.filter((s) => s.length > 1 && pathLen(s) > 0.08);

// ---------- classificador ----------
// Devolve 'b' | 'd' | 'p' | 'q' | 'm' | 'n' | null, mais detalhes.
export function classify(rawStrokes) {
  const strokes = cleanStrokes(rawStrokes);
  const pts = strokes.flatMap((s) => resample(s, 0.04));
  if (pts.length < 6) return { letter: null, reason: 'vazio' };
  const ys = pts.map((p) => p[1]);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const hasAsc = minY < 0.6;
  const hasDesc = maxY > 2.4;

  if (hasAsc !== hasDesc) {
    const tall = hasAsc ? pts.filter((p) => p[1] < 0.8) : pts.filter((p) => p[1] > 2.2);
    const xs = tall.map((p) => p[0]).sort((a, b) => a - b);
    const stemX = xs[Math.floor(xs.length / 2)];
    const body = pts.filter((p) => p[1] > 0.9 && p[1] < 2.1 && Math.abs(p[0] - stemX) > 0.15);
    if (body.length < 5) return { letter: null, reason: 'sem-barriga' };
    const bodyX = body.reduce((a, p) => a + p[0], 0) / body.length;
    const right = bodyX > stemX;
    const letter = hasAsc ? (right ? 'b' : 'd') : right ? 'p' : 'q';
    return { letter, reason: 'ok' };
  }
  if (hasAsc && hasDesc) return { letter: null, reason: 'muito-alta' };

  // Letras baixas: conta os pauzinhos cruzando uma linha horizontal na parte de baixo.
  const cy = minY + (maxY - minY) * 0.7;
  const xs = [];
  for (const s of strokes) {
    for (let i = 1; i < s.length; i++) {
      const [x0, y0] = s[i - 1], [x1, y1] = s[i];
      if ((y0 - cy) * (y1 - cy) <= 0 && y0 !== y1) xs.push(x0 + ((cy - y0) / (y1 - y0)) * (x1 - x0));
    }
  }
  xs.sort((a, b) => a - b);
  const width = Math.max(...pts.map((p) => p[0])) - Math.min(...pts.map((p) => p[0]));
  const gap = Math.max(0.12, width * 0.15);
  let clusters = 0, last = -Infinity;
  for (const x of xs) {
    if (x - last > gap) clusters++;
    last = x;
  }
  if (clusters >= 3) return { letter: 'm', reason: 'ok', stems: clusters };
  if (clusters === 2) return { letter: 'n', reason: 'ok', stems: clusters };
  return { letter: null, reason: 'baixa-indefinida', stems: clusters };
}

export const MIRROR = { b: 'd', d: 'b', p: 'q', q: 'p' };
export const FLIP = { b: 'p', p: 'b', d: 'q', q: 'd' };

// ---------- avaliação do traçado ----------
// free = escrevendo sem modelo: alinha horizontalmente antes de comparar.
export function evaluateTrace(rawStrokes, key, { free = false } = {}) {
  const tpl = getGlyph(key);
  let strokes = cleanStrokes(rawStrokes);
  if (!strokes.length) return { stars: 0, empty: true };
  if (free) {
    const xs = strokes.flat().map((p) => p[0]);
    const dx = tpl.width / 2 - (Math.min(...xs) + Math.max(...xs)) / 2;
    strokes = strokes.map((s) => s.map(([x, y]) => [x + dx, y]));
  }
  const tol = free ? 0.32 : 0.24;
  const tplPts = tpl.strokes.flatMap((s) => resample(s));
  const usrPts = strokes.flatMap((s) => resample(s));
  const coverage = tplPts.filter((p) => nearest(p, usrPts) < tol).length / tplPts.length;
  const precision = usrPts.filter((p) => nearest(p, tplPts) < tol + 0.06).length / usrPts.length;

  // Direção e ordem: cada traço do modelo deve ter um traço da criança feito no mesmo sentido.
  let directionOK = true;
  const used = [];
  tpl.strokes.forEach((ts) => {
    const tr = resample(ts);
    let best = -1, bestScore = 0;
    strokes.forEach((us, i) => {
      const ur = resample(us);
      const score = ur.filter((p) => nearest(p, tr) < tol).length / ur.length;
      if (score > bestScore) { bestScore = score; best = i; }
    });
    if (best < 0 || bestScore < 0.5) return;
    used.push(best);
    const us = strokes[best];
    const closed = dist(ts[0], ts[ts.length - 1]) < 0.2;
    if (closed) {
      if (Math.sign(signedArea(resample(us))) !== Math.sign(signedArea(tr))) directionOK = false;
    } else if (dist(us[0], ts[0]) > dist(us[0], ts[ts.length - 1])) directionOK = false;
  });
  const orderOK = used.every((v, i) => i === 0 || v >= used[i - 1]);

  let mirrored, read;
  if (LETTERS[key]) {
    const cls = classify(strokes);
    read = cls.letter;
    mirrored = !!(cls.letter && cls.letter !== key && (MIRROR[key] === cls.letter || FLIP[key] === cls.letter));
  } else {
    const r = check(strokes, key, /[0-9]/.test(key) ? 'digit' : 'letter');
    read = r.read;
    mirrored = !!r.mirrored;
  }
  const good = coverage >= 0.72 && precision >= 0.65 && !mirrored;
  let stars = 1;
  if (good) stars = coverage >= 0.85 && precision >= 0.8 && directionOK && orderOK ? 3 : 2;

  let tip = '';
  if (mirrored) tip = 'mirror';
  else if (coverage < 0.72) tip = 'faltou';
  else if (precision < 0.65) tip = 'caminho';
  else if (!directionOK || !orderOK) tip = 'direcao';
  return { stars, good, coverage, precision, directionOK, orderOK, mirrored, read, tip };
}

// ---------- acesso unificado: minúsculas (acima), maiúsculas e números (glyphs.js) ----------
const UPPER_HINTS = {
  B: 'Primeiro o pauzinho, de cima até o chão. Depois as duas barriguinhas, viradas pra frente.',
  D: 'Primeiro o pauzinho, de cima até o chão. Depois uma barrigona virada pra frente.',
  P: 'Primeiro o pauzinho, de cima até o chão. A barriguinha fica só em cima, virada pra frente.',
  R: 'Faz um P e depois a perninha, saindo da barriguinha até o chão.',
  N: 'Pauzinho, desce na diagonal, e outro pauzinho. O N tem dois pés no chão.',
  M: 'Pauzinho, um V no meio e outro pauzinho. O M tem dois pauzinhos e um V.',
  S: 'Começa lá em cima, do lado da frente, e faz uma cobrinha pra trás e pra frente.',
  Z: 'Risquinho em cima, desce na diagonal pra trás, risquinho no chão.',
  J: 'Desce o pauzinho e faz o ganchinho pra trás no final.',
  E: 'Pauzinho, depois três risquinhos virados pra frente.',
  F: 'Pauzinho, depois dois risquinhos virados pra frente: em cima e no meio.',
};
const LOWER_HINTS = {
  a: 'Primeiro a bolinha, girando pra trás. Depois o pauzinho baixinho, do lado de frente.',
  c: 'Começa em cima, do lado da frente, e faz uma meia-lua girando pra trás.',
  e: 'Risquinho no meio da casa, indo pra frente, e depois gira pra trás e pra baixo.',
  f: 'Começa com o ganchinho lá no alto e desce até o chão. Depois o risquinho na linha do meio.',
  g: 'Bolinha girando pra trás, depois o pauzinho desce pro porão e faz o ganchinho.',
  h: 'Pauzinho alto, do céu até o chão. Depois uma ponte só.',
  i: 'Pauzinho baixinho, só na casa. Depois o pingo.',
  j: 'Pauzinho desce até o porão e faz o ganchinho pra trás. Depois o pingo.',
  k: 'Pauzinho alto. Depois um bracinho e uma perninha.',
  l: 'Um pauzinho alto, lá do céu até o chão.',
  o: 'Uma bolinha redondinha dentro da casa, girando pra trás.',
  r: 'Pauzinho baixinho e um galhinho pra frente.',
  s: 'Começa em cima, do lado da frente, e faz uma cobrinha.',
  t: 'Pauzinho que não chega no alto, com uma curvinha no chão. Depois o risquinho.',
  u: 'Desce, faz a curvinha e sobe. Depois o pauzinho do lado de frente.',
  v: 'Desce na diagonal e sobe de novo, igual um vale.',
  w: 'Desce, sobe, desce, sobe: dois vales juntinhos.',
  x: 'Dois risquinhos que se cruzam no meio.',
  y: 'Risquinho curto, depois um risco comprido que desce até o porão.',
  z: 'Risquinho em cima, desce na diagonal pra trás, risquinho no chão.',
};
export function getGlyph(key) {
  if (LETTERS[key]) return LETTERS[key];
  if (LOWER[key]) return { width: Math.max(0.5, widthOf(LOWER[key]) + 0.15), strokes: LOWER[key], hint: LOWER_HINTS[key] || '', short: '' };
  const strokes = UPPER[key] || DIGITS[key];
  if (!strokes) return null;
  return { width: widthOf(strokes) + 0.1, strokes, hint: UPPER_HINTS[key] || '', short: '' };
}

// Confere uma letra qualquer (maiúscula ou minúscula) escrita num quadradinho.
// Para b, d, p, q, m e n usa o classificador próprio, que olha a pauta.
export function checkLetter(strokes, expected) {
  // Letra grande que ficou pequena (só dentro da casa): em nome e começo de frase isso conta.
  if (/^[A-Z]$/.test(expected)) {
    const big = cleanStrokes(strokes).filter((st) => st.length > 2);
    const ys = big.flat().map((p) => p[1]);
    if (ys.length && Math.min(...ys) > 0.6) return { ok: false, read: expected.toLowerCase(), mirrored: false, small: true };
  }
  if (LETTERS[expected]) {
    const c = classify(strokes);
    if (c.letter) {
      const mirrored = c.letter !== expected && (MIRROR[expected] === c.letter || FLIP[expected] === c.letter);
      return { ok: c.letter === expected, read: c.letter, mirrored };
    }
  }
  const r = check(strokes, expected, /[0-9]/.test(expected) ? 'digit' : 'letter');
  let read = r.read;
  // b↔d e p↔q: o "espelho" é outra letra, então o reconhecedor lê a letra trocada.
  const mirrored = !!r.mirrored || (!!read && (MIRROR[expected] === read || FLIP[expected] === read));
  return { ok: r.ok, read, mirrored };
}
