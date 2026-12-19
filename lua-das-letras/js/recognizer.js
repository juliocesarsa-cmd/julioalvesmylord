// Reconhecedor de letras maiúsculas e números, no estilo "$P" (nuvem de pontos):
// compara o desenho com modelos depois de normalizar tamanho e posição.
// Os modelos saem de glyphs.js, com pequenas variações, mais as versões espelhadas
// (marcadas com "~") para perceber quando a criança vira a letra.
import { UPPER, DIGITS, MIRRORABLE, LOWER, MIRRORABLE_LOWER } from './glyphs.js';

const N = 40;
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

function resampleCloud(strokes, n = N) {
  const pts = strokes.flatMap((s, si) => s.map((p) => [p[0], p[1], si]));
  let len = 0;
  for (let i = 1; i < pts.length; i++) if (pts[i][2] === pts[i - 1][2]) len += dist(pts[i - 1], pts[i]);
  const I = len / (n - 1) || 1;
  const out = [pts[0].slice(0, 2)];
  let D = 0;
  for (let i = 1; i < pts.length; i++) {
    if (pts[i][2] !== pts[i - 1][2]) continue;
    let a = pts[i - 1], b = pts[i];
    let d = dist(a, b);
    while (D + d >= I && out.length < n) {
      const t = (I - D) / d;
      const q = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), a[2]];
      out.push(q.slice(0, 2));
      a = q; d = dist(a, b); D = 0;
    }
    D += d;
  }
  while (out.length < n) out.push(pts[pts.length - 1].slice(0, 2));
  return out;
}

function normalize(pts) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const minX = Math.min(...xs), minY = Math.min(...ys);
  const size = Math.max(Math.max(...xs) - minX, Math.max(...ys) - minY) || 1;
  const sc = pts.map(([x, y]) => [(x - minX) / size, (y - minY) / size]);
  const cx = sc.reduce((a, p) => a + p[0], 0) / sc.length, cy = sc.reduce((a, p) => a + p[1], 0) / sc.length;
  return sc.map(([x, y]) => [x - cx, y - cy]);
}

function cloudDistance(a, b, start) {
  const matched = new Array(a.length).fill(false);
  let sum = 0, i = start;
  do {
    let min = Infinity, idx = -1;
    for (let j = 0; j < b.length; j++) {
      if (matched[j]) continue;
      const d = (a[i][0] - b[j][0]) ** 2 + (a[i][1] - b[j][1]) ** 2;
      if (d < min) { min = d; idx = j; }
    }
    matched[idx] = true;
    const w = 1 - ((i - start + a.length) % a.length) / a.length;
    sum += w * Math.sqrt(min);
    i = (i + 1) % a.length;
  } while (i !== start);
  return sum;
}

function greedy(a, b) {
  const step = Math.floor(Math.sqrt(a.length));
  let min = Infinity;
  for (let i = 0; i < a.length; i += step) min = Math.min(min, cloudDistance(a, b, i), cloudDistance(b, a, i));
  return min;
}

const mirror = (strokes) => strokes.map((s) => s.map(([x, y]) => [-x, y]));
const variants = (strokes) => {
  const v = [strokes];
  // um pouco mais estreita, mais larga e levemente inclinada
  v.push(strokes.map((s) => s.map(([x, y]) => [x * 0.75, y])));
  v.push(strokes.map((s) => s.map(([x, y]) => [x * 1.25, y])));
  v.push(strokes.map((s) => s.map(([x, y]) => [x + (2 - y) * 0.12, y])));
  return v;
};

// Onde a letra fica na pauta: sobe até o alto? desce pro porão?
// Pingos (traços minúsculos) não contam para a posição.
const zoneOf = (strokes) => {
  const big = strokes.filter((s) => {
    const xs = s.map((p) => p[0]), ys = s.map((p) => p[1]);
    return Math.max(...xs) - Math.min(...xs) + Math.max(...ys) - Math.min(...ys) > 0.25;
  });
  const ys = (big.length ? big : strokes).flat().map((p) => p[1]);
  return { asc: Math.min(...ys) < 0.65, desc: Math.max(...ys) > 2.4 };
};

function buildSet(glyphs, mirrorable = MIRRORABLE) {
  const T = [];
  for (const [ch, strokes] of Object.entries(glyphs)) {
    const zone = zoneOf(strokes);
    for (const v of variants(strokes)) T.push({ ch, mirrored: false, zone, pts: normalize(resampleCloud(v)) });
    if (mirrorable.has(ch)) for (const v of variants(mirror(strokes))) T.push({ ch, mirrored: true, zone, pts: normalize(resampleCloud(v)) });
  }
  return T;
}

let LETTER_SET = null, DIGIT_SET = null, LOWER_SET = null;
const sets = () => {
  LETTER_SET ||= buildSet(UPPER);
  DIGIT_SET ||= buildSet(DIGITS);
  LOWER_SET ||= buildSet(LOWER, MIRRORABLE_LOWER);
};

// Um toque só (o pingo do i) vira um tracinho, para não sumir.
const usable = (strokes) => strokes.filter((s) => s.length).map((s) => (s.length > 1 ? s : [s[0], [s[0][0] + 0.02, s[0][1] + 0.02]]));

// Devolve a lista de candidatos ordenada: [{ch, mirrored, score}], score menor = mais parecido.
export function rank(strokes, kind = 'letter') {
  sets();
  const s = usable(strokes);
  if (!s.length) return [];
  const pts = normalize(resampleCloud(s));
  const best = new Map();
  // Nas minúsculas a posição na pauta conta: um "l" e um "i" têm a mesma forma.
  // A penalidade é suave, porque a criança nem sempre acerta as linhas.
  const zone = kind === 'lower' ? zoneOf(s) : null;
  const set = kind === 'digit' ? DIGIT_SET : kind === 'lower' ? LOWER_SET : LETTER_SET;
  for (const t of set) {
    let d = greedy(pts, t.pts);
    if (zone) d *= 1 + 0.3 * ((zone.asc !== t.zone.asc) + (zone.desc !== t.zone.desc));
    const key = t.ch + (t.mirrored ? '~' : '');
    if (!best.has(key) || d < best.get(key).score) best.set(key, { ch: t.ch, mirrored: t.mirrored, score: d });
  }
  return [...best.values()].sort((a, b) => a.score - b.score);
}

// Confere se o desenho é o símbolo esperado.
// Generoso: aceita se o esperado está entre os primeiros e perto do melhor.
// Só aponta "espelhou" quando a versão virada ganha com folga.
export function check(strokes, expected, kind = 'letter') {
  if (kind === 'letter' && expected !== expected.toUpperCase()) kind = 'lower';
  const r = rank(strokes, kind);
  if (!r.length) return { ok: false, empty: true };
  const top = r[0];
  const exp = r.find((c) => c.ch === expected && !c.mirrored);
  const expMirror = r.find((c) => c.ch === expected && c.mirrored);
  const pos = r.indexOf(exp);
  if (top.ch === expected && !top.mirrored) return { ok: true, read: expected, top };
  if (expMirror && top === expMirror && exp && exp.score > expMirror.score * 1.15) return { ok: false, mirrored: true, read: expected, top };
  if (exp && pos <= 2 && exp.score <= top.score * 1.12) return { ok: true, read: expected, top, lenient: true };
  return { ok: false, read: top.mirrored ? null : top.ch, top };
}
