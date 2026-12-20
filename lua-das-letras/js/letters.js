import { check, rank } from './recognizer.js';
import { DIGITS, widthOf } from './glyphs.js';
import { CURSIVE_LOWER, CURSIVE_UPPER, wordGlyph } from './cursive.js';
// Geometria das letras, avaliação do traçado e classificador.
// Coordenadas "de pauta": x cresce para a direita; y: 0 = linha de cima (ascendente),
// 1 = linha do meio, 2 = linha de base ("chão"), 3 = linha de baixo (descendente).
// Uma unidade = altura da letra pequena (x-height).


// As letras são cursivas (modelo de caderno). b, d, p, q, m e n têm dicas próprias,
// porque são as que a Gigi mais troca. A ordem dos traços pode ser ajustada
// para seguir o que a psicopedagoga ensina.
const LOWER_HINTS = {
  a: 'Sobe do chão até a linha do meio, faz a bolinha girando pra trás, desce o pauzinho e sai pra frente.',
  b: 'Sobe fazendo uma laçada bem alta, desce até o chão, faz a barriguinha pra frente e termina com um lacinho na linha do meio.',
  c: 'Sobe até a linha do meio, faz a meia-lua girando pra trás e sai pra frente.',
  d: 'Sobe até a linha do meio, faz a bolinha girando pra trás, sobe o pauzinho bem alto, desce até o chão e sai pra frente.',
  e: 'Sobe fazendo uma laçadinha dentro da casa, desce e sai pra frente.',
  f: 'Sobe fazendo a laçada no alto, desce até o porão, faz a voltinha lá embaixo e sai na linha do chão.',
  g: 'Faz a bolinha girando pra trás, desce até o porão e faz a laçada.',
  h: 'Sobe fazendo uma laçada alta, desce até o chão, sobe de novo e faz uma ponte.',
  i: 'Sobe até a linha do meio, desce e sai pra frente. No fim, o pingo.',
  j: 'Sobe até a linha do meio, desce até o porão e faz a laçada. No fim, o pingo.',
  k: 'Laçada alta, desce até o chão, sobe fazendo um lacinho e sai com a perninha.',
  l: 'Sobe fazendo uma laçada bem alta, desce até o chão e sai pra frente.',
  m: 'Sobe e faz três pontes, uma do lado da outra. O m tem três pontes.',
  n: 'Sobe e faz duas pontes. O n tem duas pontes.',
  o: 'Sobe até a linha do meio, faz a bolinha girando pra trás e termina com um lacinho lá em cima.',
  p: 'Sobe até a linha do meio, desce reto até o porão, volta subindo e faz a barriguinha pra frente.',
  q: 'Faz a bolinha girando pra trás, desce até o porão e volta com um lacinho pra frente.',
  r: 'Sobe até a linha do meio, faz um ombrinho, desce e sai pra frente.',
  s: 'Sobe até a linha do meio, desce fazendo uma barriguinha e fecha embaixo.',
  t: 'Sobe alto, mas sem chegar na linha de cima, desce e sai pra frente. No fim, o risquinho.',
  u: 'Desce, faz a curvinha embaixo, sobe, desce de novo e sai pra frente.',
  v: 'Desce até o chão, sobe de novo e termina com um lacinho em cima.',
  w: 'Desce e sobe duas vezes e termina com um lacinho em cima.',
  x: 'Faz uma voltinha que desce pra frente. Depois um risquinho cruzando no meio.',
  y: 'Desce, faz a curvinha, sobe e desce até o porão com uma laçada.',
  z: 'Risquinho na linha do meio, desce na diagonal pra trás, risquinho no chão e sai.',
};
const SHORT = {
  b: 'laçada alta primeiro, depois a barriguinha pra frente',
  d: 'bolinha primeiro, pauzinho alto depois',
  p: 'desce até o porão e a barriguinha fica pra frente',
  m: 'três pontes',
  n: 'duas pontes',
};
export const LETTERS = Object.fromEntries([...'bdpqmn'].map((k) => [k, { hint: LOWER_HINTS[k], short: SHORT[k] || '' }]));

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

  const r = check(strokes, key, /[0-9]/.test(key) ? 'digit' : 'letter');
  const read = r.read;
  const mirrored = !!r.mirrored || (!!read && read !== key && (MIRROR[key] === read || FLIP[key] === read));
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

// ---------- acesso unificado: letras cursivas, números (glyphs.js) e palavras ----------
const UPPER_HINTS = {
  A: 'Começa em cima, faz uma bolona girando pra trás, sobe o pauzinho e desce até o chão.',
  B: 'Primeiro o pauzinho, de cima até o chão. Depois as duas barriguinhas, viradas pra frente.',
  D: 'Primeiro o pauzinho, de cima até o chão. Depois a barrigona virada pra frente, que começa embaixo e fecha lá em cima.',
  E: 'Começa em cima: uma barriguinha pequena em cima e outra maior embaixo, as duas abertas pro lado que a gente escreve.',
  G: 'Começa em cima, faz a bolona girando pra trás, desce até o porão e faz a laçada.',
  J: 'Um risquinho em cima, depois desce até o porão e faz a laçada.',
  M: 'Sobe e faz três pontes até o chão.',
  N: 'Sobe e faz duas pontes até o chão.',
  O: 'Uma bolona girando pra trás, que fecha lá em cima com um lacinho.',
  P: 'Primeiro o pauzinho, até o chão. Depois a barriguinha só em cima, virada pra frente.',
  R: 'Faz um P e depois a perninha, saindo da barriguinha até o chão.',
  S: 'Começa em cima, do lado da frente, e faz uma cobrinha.',
  Z: 'Risquinho em cima, desce na diagonal pra trás e faz o risquinho no chão.',
};
const OTHER_HINT = 'Siga o modelo devagar, começando pela estrelinha.';
const span = (strokes) => {
  const xs = strokes.flat().map((p) => p[0]);
  return Math.max(...xs) - Math.min(...xs);
};
export function getGlyph(key) {
  if (!key) return null;
  if (CURSIVE_LOWER[key]) return { width: Math.max(0.5, span(CURSIVE_LOWER[key]) + 0.15), strokes: CURSIVE_LOWER[key], hint: LOWER_HINTS[key] || OTHER_HINT, short: SHORT[key] || '' };
  if (CURSIVE_UPPER[key]) return { width: span(CURSIVE_UPPER[key]) + 0.15, strokes: CURSIVE_UPPER[key], hint: UPPER_HINTS[key] || OTHER_HINT, short: '' };
  if (DIGITS[key]) return { width: widthOf(DIGITS[key]) + 0.1, strokes: DIGITS[key], hint: '', short: '' };
  if (key.length > 1) {
    const g = wordGlyph(key);
    return { width: g.width, strokes: g.strokes, hint: '', short: '', word: g };
  }
  return null;
}

// Confere uma letra sozinha (maiúscula ou minúscula) escrita num quadradinho.
// Também percebe maiúscula onde vai minúscula e vice-versa (quando as formas são diferentes).
const SAME_SHAPE = new Set([...'cosuvwxz']);
const scoreOf = (r, ch) => r.find((c) => c.ch === ch && !c.mirrored)?.score ?? Infinity;
export function checkLetter(strokes, expected) {
  const isUp = /^[A-Z]$/.test(expected), isLow = /^[a-z]$/.test(expected);
  if (isUp || isLow) {
    const big = cleanStrokes(strokes).filter((st) => st.length > 2);
    const ys = big.flat().map((p) => p[1]);
    if (!ys.length) return { ok: false, read: null, mirrored: false };
    const lo = expected.toLowerCase(), up = expected.toUpperCase();
    if (isUp && Math.min(...ys) > 0.6) return { ok: false, read: lo, mirrored: false, small: true };
    if (!SAME_SHAPE.has(lo)) {
      // Só acusa o tamanho quando a outra forma ganha de todas as letras do tipo esperado.
      const rL = rank(strokes, 'lower'), rU = rank(strokes, 'letter');
      const bestL = rL[0]?.score ?? Infinity, bestU = rU[0]?.score ?? Infinity;
      if (isUp && scoreOf(rL, lo) < bestU * 0.8) return { ok: false, read: lo, mirrored: false, small: true };
      if (isLow && scoreOf(rU, up) < bestL * 0.8) return { ok: false, read: up, mirrored: false, big: true };
    }
  }
  const r = check(strokes, expected, /[0-9]/.test(expected) ? 'digit' : 'letter');
  const read = r.read;
  // b↔d e p↔q: o "espelho" é outra letra, então o reconhecedor lê a letra trocada.
  const mirrored = !!r.mirrored || (!!read && (MIRROR[expected] === read || FLIP[expected] === read));
  return { ok: r.ok, read, mirrored };
}

// ---------- palavra inteira, escrita emendada ----------
// Compara a escrita com o modelo da palavra certa e com as "palavras vizinhas" que
// aparecem quando uma letra é trocada (b/d, p/b, p/q, m/n) ou esquecida.
// A comparação segue o caminho da caneta, do começo ao fim (alinhamento elástico, DTW).
// Se uma vizinha ficar bem mais parecida que a certa, dá pra dizer qual letra trocou.
const SWAPS = { b: 'dp', d: 'b', p: 'bq', q: 'p', m: 'n', n: 'm', B: 'D', D: 'B', M: 'N', N: 'M' };
const BODY_MIN = 0.55; // traços menores que isso são pingos, cortes e acentos

function bodyPoints(strokes) {
  return strokes.filter((st) => st.length > 1 && pathLen(st) >= BODY_MIN).flatMap((st) => resample(st, 0.07));
}

let STALL = 0.08;
export const setStall = (v) => { STALL = v; };
function dtw(a, b) {
  const n = a.length, m = b.length;
  const D = new Float64Array((n + 1) * (m + 1)).fill(Infinity);
  const at = (i, j) => i * (m + 1) + j;
  D[0] = 0;
  for (let i = 1; i <= n; i++) {
    const [ax, ay] = a[i - 1];
    for (let j = 1; j <= m; j++) {
      const c = Math.hypot(ax - b[j - 1][0], ay - b[j - 1][1]);
      // Ficar parado num ponto custa um pouquinho: assim um pedaço a mais (uma ponte extra no m)
      // não some "esticado" em cima do modelo.
      D[at(i, j)] = c + Math.min(D[at(i - 1, j)] + STALL, D[at(i, j - 1)] + STALL, D[at(i - 1, j - 1)]);
    }
  }
  return { D, n, m, at, cost: D[at(n, m)] / (n + m) };
}

// Caminho do alinhamento: para cada ponto do modelo, a distância até o ponto da criança.
function localCosts(a, b, r) {
  const { D, at } = r;
  let i = r.n, j = r.m;
  const per = new Array(r.m).fill(0), cnt = new Array(r.m).fill(0);
  while (i > 0 && j > 0) {
    per[j - 1] += Math.hypot(a[i - 1][0] - b[j - 1][0], a[i - 1][1] - b[j - 1][1]); cnt[j - 1]++;
    const d = D[at(i - 1, j - 1)], u = D[at(i - 1, j)], l = D[at(i, j - 1)];
    if (d <= u && d <= l) { i--; j--; } else if (u <= l) i--; else j--;
  }
  return per.map((v, k) => (cnt[k] ? v / cnt[k] : 0));
}

// Leva a escrita da criança para a largura do modelo (cada um escreve de um tamanho).
function fitX(user, tpl) {
  const ux = user.map((p) => p[0]), tx = tpl.map((p) => p[0]);
  const u0 = Math.min(...ux), u1 = Math.max(...ux), t0 = Math.min(...tx), t1 = Math.max(...tx);
  const k = (t1 - t0) / Math.max(0.3, u1 - u0);
  return user.map(([x, y]) => [t0 + (x - u0) * k, y]);
}

function costFor(user, word) {
  const g = wordGlyph(word);
  const tpl = bodyPoints(g.strokes.slice(0, g.main));
  const u = fitX(user, tpl);
  const r = dtw(u, tpl);
  return { cost: r.cost, u, tpl, r, g };
}

export const WORD_LIMITS = { maxCost: 0.16, margin: 0.92, maxLetter: 0.3, maxAlt: 0.13 };

// Distância média de cada letra do modelo até a escrita, seguindo o alinhamento.
function letterCosts(exp) {
  const per = localCosts(exp.u, exp.tpl, exp.r);
  const spans = exp.g.spans;
  const score = spans.map(() => [0, 0]);
  exp.tpl.forEach((p, k) => {
    // o ponto pertence à letra cujo pedaço contém o x (a mais à direita, nas emendas)
    let j = -1;
    spans.forEach((sp, i) => { if (p[0] >= sp.x0 - 0.02 && p[0] <= sp.x1 + 0.02) j = i; });
    if (j >= 0) { score[j][0] += per[k]; score[j][1]++; }
  });
  return score.map(([v, c]) => (c ? v / c : 0));
}

export function checkWord(strokes, word) {
  const user = bodyPoints(cleanStrokes(strokes));
  if (user.length < 6) return { ok: false, empty: true };
  const exp = costFor(user, word);
  // vizinhas: uma letra trocada ou esquecida
  const alts = [];
  [...word].forEach((ch, j) => {
    for (const o of SWAPS[ch] || '') alts.push({ j, read: o, w: word.slice(0, j) + o + word.slice(j + 1) });
    if (word.length > 2 && /[a-z]/.test(ch)) alts.push({ j, read: null, missing: true, w: word.slice(0, j) + word.slice(j + 1) });
  });
  // começou com letra pequena onde vai letra grande
  if (/^[A-Z]/.test(word)) alts.push({ j: 0, read: word[0].toLowerCase(), case: true, w: word[0].toLowerCase() + word.slice(1) });
  let best = null;
  for (const a of alts) {
    const c = costFor(user, a.w).cost;
    if (!best || c < best.cost) best = { ...a, cost: c };
  }
  const low = (c) => (c || '').toLowerCase();
  // A vizinha só explica o erro se ela mesma ficou bem parecida com a escrita.
  if (best && best.cost < exp.cost * WORD_LIMITS.margin && best.cost <= WORD_LIMITS.maxAlt) {
    const e = word[best.j];
    const swap = !best.missing && /^(bd|db|mn|nm|pb|bp)$/.test(low(e) + low(best.read));
    const mirrored = !best.missing && /^(bd|db|pq|qp)$/.test(low(e) + low(best.read));
    return { ok: false, cost: exp.cost, alt: best.cost, bad: best.j, read: best.read, missing: !!best.missing, case: !!best.case, swap: swap && !best.case, mirrored };
  }
  // Qual letra ficou mais longe do modelo?
  const means = letterCosts(exp);
  const worst = Math.max(...means);
  if (exp.cost > WORD_LIMITS.maxCost || worst > WORD_LIMITS.maxLetter) {
    return { ok: false, cost: exp.cost, alt: best?.cost, bad: means.indexOf(worst), read: null, unclear: true, worst };
  }
  return { ok: true, cost: exp.cost, alt: best?.cost, worst };
}
