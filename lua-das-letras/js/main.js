import { LETTERS, getGlyph, evaluateTrace, classify, MIRROR, FLIP, cleanStrokes, checkLetter } from './letters.js';
import { fractionStation } from './fractions.js';
import { check } from './recognizer.js';
import { createPad } from './pad.js';
import { heroine, faisca, creature, mapSVG, OUTFITS, CARDS } from './art.js';
import { INTRO, PRAISE, TIPS, WORLDS, BOSSES } from './content.js';
import { state, loadState, connectCloud, save, reset, speak, stopSpeaking, startClock, today } from './services.js';

const app = document.getElementById('app');
const $ = (s, el = app) => el.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const S = () => state();
const nm = (t) => t.replaceAll('{nome}', S().nick);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let pad = null, extraPads = [];
let W = WORLDS[0];
const STATIONS_OF = () => W.stations;
let snooze = () => {};

const ICON = {
  lock: '<svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2.4" fill="none"/></svg>',
  back: '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ear: '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  album: '<svg viewBox="0 0 24 24" width="26" height="26"><rect x="4" y="3" width="12" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="8" y="6" width="12" height="16" rx="2" fill="currentColor"/></svg>',
  moon: '<svg viewBox="0 0 24 24" width="28" height="28"><path d="M14 3a9 9 0 100 18 11 11 0 010-18z" fill="currentColor"/></svg>',
};

function setPad(p) { pad?.destroy(); extraPads.forEach((x) => x.destroy()); extraPads = []; pad = p; }
const addPad = (p) => extraPads.push(p);
const backTo = () => (app.dataset.from === 'home' ? home() : map());
function view(html, cls = '') {
  stopSpeaking();
  setPad(null);
  app.className = cls;
  app.innerHTML = html;
  app.scrollTop = 0;
  const h = app.querySelector('h1,h2');
  h?.setAttribute('tabindex', '-1');
}

// ---------- boas-vindas ----------
function welcome() {
  const s = S();
  view(`<section class="welcome">
    <div class="hero-art">${heroine(OUTFITS[s.outfit], 200)}</div>
    <div class="panel">
      <h1>Lua das Letras</h1>
      <p>Uma aventura no Bairro das Lanternas.</p>
      <h3>Como a Faísca vai te chamar?</h3>
      <div class="row" id="nicks">${['Gigi', 'Makoto'].map((n) => `<button class="chip${s.nick === n ? ' sel' : ''}" data-n="${n}">${n}</button>`).join('')}</div>
      <h3>Cor da sua roupa de guardiã</h3>
      <div class="row" id="outfits">${OUTFITS.map((o, i) => `<button class="swatch${s.outfit === i ? ' sel' : ''}" data-i="${i}" style="--c:${o.main}" aria-label="${o.name}"><span></span>${o.name}</button>`).join('')}</div>
      <button class="big primary" id="go">Começar a aventura</button>
    </div>
  </section>`, 'night');
  $('#nicks').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; s.nick = b.dataset.n; save(); welcome(); };
  $('#outfits').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; s.outfit = +b.dataset.i; save(); welcome(); };
  $('#go').onclick = () => { s.started = true; (s.seen ||= {}).lanternas = true; save(); W = WORLDS[0]; story(INTRO, map, 'Começar'); };
}

// ---------- história ----------
function story(lines, next, lastLabel = 'Continuar') {
  let i = 0;
  const show = () => {
    const text = nm(lines[i]);
    view(`<section class="story">
      <div class="story-art">${i === lines.length - 1 && lines === INTRO ? heroine(OUTFITS[S().outfit], 220) : ''}${faisca(200)}</div>
      <div class="bubble"><p>${esc(text)}</p>
        <div class="row end">
          <button class="icon" id="listen" aria-label="Ouvir">${ICON.ear}</button>
          <button class="big primary" id="next">${i < lines.length - 1 ? 'Continuar' : esc(lastLabel)}</button>
        </div>
        <div class="dots">${lines.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>
      </div></section>`, 'night');
    $('#listen').onclick = () => speak(text, { force: true });
    $('#next').onclick = () => { i++; i < lines.length ? show() : next(); };
    speak(text);
  };
  show();
}

// ---------- mapa ----------
const doneIn = (w) => w.stations.filter((st) => S().stations[st.id]?.done).length;
const doneIdx = () => STATIONS_OF().map((st, i) => (S().stations[st.id]?.done ? i : -1)).filter((i) => i >= 0);
const unlocked = (i) => i === 0 || S().stations[STATIONS_OF()[i - 1].id]?.done;
// Chefão: aparece quando as 6 lanternas estão acesas.
const bossRec = (w) => ((S().bosses ||= {})[w.id] ||= { won: false, beaten: [] });
const bossState = (w) => (!BOSSES[w.id] ? null : bossRec(w).won ? 'won' : doneIn(w) === w.stations.length ? 'open' : 'locked');
// Um capítulo de escrita abre quando o chefão do anterior foi vencido.
// Se ela já tinha começado o capítulo, ele continua aberto: nada de perder progresso.
const prevOf = (w) => WORLDS.find((x) => x.id === w.needs);
const worldLocked = (w) => {
  const prev = prevOf(w);
  if (!prev || !BOSSES[prev.id]) return false;
  if (doneIn(w) > 0 || S().seen?.[w.id]) return false;
  return !bossRec(prev).won;
};

function map() {
  const s = S();
  app.dataset.from = 'map';
  const lit = doneIdx();
  const STATIONS = STATIONS_OF();
  const nextI = STATIONS.findIndex((st) => !s.stations[st.id]?.done);
  view(`<header class="top">
      <button class="icon" id="home" aria-label="Escolher outra aventura">${ICON.back}</button>
      <h2>${esc(W.name)}</h2>
      <div class="row">
        <button class="pill" id="album">${ICON.album}<span>Álbum ${s.cards.length}/${CARDS.length}</span></button>
        <button class="icon ghost" id="parents" aria-label="Área dos pais (segure)">${ICON.moon}</button>
      </div>
    </header>
    <div class="map-wrap">${mapSVG(lit, W.scene, bossState(W))}</div>
    <div class="map-foot">
      <div class="mini">${faisca(64)}</div>
      <p id="say">${nextI >= 0 ? `${esc(s.nick)}, toque na lanterna ${nextI + 1}: ${esc(STATIONS[nextI].name)}.` : bossState(W) === 'open' ? `${esc(s.nick)}, o chefão apareceu! Toque nele quando estiver pronta.` : `Tudo aceso por aqui! Treine de novo para achar as cartas raras.`}</p>
    </div>`, 'night');
  const bossEl = app.querySelector('.stop.boss');
  if (bossEl) {
    const openBoss = () => {
      if (bossState(W) === 'locked') { const t = 'O chefão só aparece quando todas as lanternas estiverem acesas.'; $('#say').textContent = t; speak(t); return; }
      bossStation();
    };
    bossEl.addEventListener('click', openBoss);
    bossEl.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') openBoss(); });
  }
  app.querySelectorAll('.stop:not(.boss)').forEach((g) => {
    if (+g.dataset.i === nextI) g.classList.add('next');
    if (!unlocked(+g.dataset.i)) g.classList.add('locked');
    const open = () => {
      const i = +g.dataset.i;
      if (!unlocked(i)) {
        const t = 'Essa lanterna ainda está longe. Acenda a anterior primeiro!';
        $('#say').textContent = t; speak(t); return;
      }
      station(i);
    };
    g.addEventListener('click', open);
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') open(); });
  });
  $('#album').onclick = album;
  $('#home').onclick = home;
  holdToOpen($('#parents'), parentsGate);
}

// ---------- escolha da aventura ----------
function home() {
  const s = S();
  app.dataset.from = 'home';
  view(`<header class="top">
      <h2>Escolha a aventura</h2>
      <div class="row">
        <button class="pill" id="album">${ICON.album}<span>Álbum ${s.cards.length}/${CARDS.length}</span></button>
        <button class="icon ghost" id="parents" aria-label="Área dos pais (segure)">${ICON.moon}</button>
      </div>
    </header>
    <div class="worlds">${WORLDS.map((w, i) => {
      const n = doneIn(w), cards = CARDS.filter((c) => c.world === w.id);
      const got = cards.filter((c) => s.cards.includes(c.id)).length;
      const locked = worldLocked(w);
      const b = bossState(w);
      return `<button class="world${locked ? ' locked' : ''}" data-i="${i}">
        <div class="world-art">${mapSVG(w.stations.map((_, k) => k).filter((k) => s.stations[w.stations[k].id]?.done), w.scene, b)}${locked ? `<div class="lock">${ICON.lock}</div>` : ''}</div>
        <div class="world-info"><span class="subj">${esc(w.subject)}</span><h3>${esc(w.name)}</h3>
        <p>${locked ? `Vença o chefão de ${esc(prevOf(w).name)} pra abrir` : `${n} de ${w.stations.length} lanternas · ${got} de ${cards.length} cartas${b === 'won' ? ' · chefão vencido' : ''}`}</p></div></button>`;
    }).join('')}</div>
    <div class="map-foot"><div class="mini">${faisca(64)}</div><p id="say">${esc(s.nick)}, pra onde vamos hoje?</p></div>`, 'night');
  app.querySelectorAll('.world').forEach((b) => (b.onclick = () => {
    const w = WORLDS[+b.dataset.i];
    if (worldLocked(w)) {
      const t = `Esse capítulo abre quando você vencer o chefão de ${prevOf(w).name}.`;
      $('#say').textContent = t; speak(t); return;
    }
    W = w;
    const seen = (s.seen ||= {});
    if (!seen[W.id] && W.intro) { seen[W.id] = true; save(); story(W.intro, map, 'Vamos lá!'); }
    else map();
  }));
  $('#album').onclick = album;
  holdToOpen($('#parents'), parentsGate);
}

function holdToOpen(btn, fn) {
  let t = null;
  const say = () => { const p = $('#say'); if (p) p.textContent = 'Área dos responsáveis: segure a lua por 2 segundos.'; };
  btn.addEventListener('pointerdown', () => { btn.classList.add('holding'); t = setTimeout(() => { btn.classList.remove('holding'); fn(); }, 2000); });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) btn.addEventListener(ev, () => { btn.classList.remove('holding'); if (t) { clearTimeout(t); t = null; } });
  btn.addEventListener('click', say);
}

// ---------- estação ----------
function station(i) {
  const st = STATIONS_OF()[i];
  const go = () => {
    if (st.type === 'trace') return traceStation(i);
    if (st.type === 'dict') return dictStation(i);
    if (st.type === 'word') return wordStation(i);
    if (st.type === 'sentence') return sentenceStation(i);
    return fractionStation(fracCtx(), st, (avg) => finishStation(i, avg));
  };
  story([st.story], go, 'Vamos lá!');
}

function exerciseShell(st, total, extra = '') {
  view(`<header class="top light">
      <button class="icon" id="back" aria-label="Voltar ao mapa">${ICON.back}</button>
      <h2>${esc(st.name)}</h2>
      <div class="lanterns" id="prog">${Array.from({ length: total }, () => '<i></i>').join('')}</div>
    </header>
    ${extra}
    <div class="pad" id="pad"></div>
    <div class="feedback" id="fb" aria-live="polite"></div>
    <footer class="tools">
      <button class="big soft" id="clear">Apagar</button>
      <button class="big soft" id="help">Mostrar como faz</button>
      <button class="big primary" id="done">Pronto!</button>
    </footer>`, 'paper');
  $('#back').onclick = map;
}
function fracShell(st, total) {
  view(`<header class="top light">
      <button class="icon" id="back" aria-label="Voltar ao mapa">${ICON.back}</button>
      <h2>${esc(st.name)}</h2>
      <div class="lanterns" id="prog">${Array.from({ length: total }, () => '<i></i>').join('')}</div>
    </header>
    <div class="stage" id="stage"></div>
    <div class="feedback" id="fb" aria-live="polite"></div>
    <footer class="tools">
      <button class="big soft" id="clear">Apagar</button>
      <button class="big soft" id="help">Dica</button>
      <button class="big primary" id="done">Pronto!</button>
    </footer>`, 'paper');
  $('#back').onclick = map;
}
const fracCtx = () => ({
  $: (q) => $(q), speak, save, wait, pick, PRAISE, esc, addPad, stat,
  shell: fracShell,
  setProg: (k, cls) => setProg(k, cls),
  feedback: (h, k) => feedback(h, k),
});
const setProg = (k, cls) => { const el = app.querySelectorAll('#prog i')[k]; if (el) el.className = cls; };
function feedback(html, kind = '') {
  const fb = $('#fb'); if (!fb) return;
  fb.className = 'feedback show ' + kind;
  fb.innerHTML = html;
}
const moons = (n) => `<span class="moons" aria-label="${n} de 3 luas">${[1, 2, 3].map((k) => `<i class="${k <= n ? 'on' : ''}"></i>`).join('')}</span>`;

function stat(key) { const s = S().stats; return (s[key] ||= { tries: 0, ok: 0, mirror: 0, swap: 0, help: 0, stars: 0 }); }
function sample(key, strokes) {
  const simple = cleanStrokes(strokes).map((s) => s.filter((_, i) => i % 2 === 0 || i === s.length - 1).map(([x, y]) => [Math.round(x * 100) / 100, Math.round(y * 100) / 100]));
  if (!simple.length) return;
  const e = (S().samples[key] ||= {});
  const entry = { d: today(), s: simple };
  if (!e.first) e.first = entry;
  e.last = entry;
}

// Pauta completa (com porão) quando tem minúscula; só céu e casa quando é tudo maiúsculo.
const rowsFor = (texts) => (texts.some((t) => /[a-zà-ú]/.test(t)) ? 3 : 2);

function traceStation(i) {
  const st = STATIONS_OF()[i];
  const letters = st.letters || [st.letter];
  const plan = letters.length === 1
    ? ['guided', 'guided', 'faded', 'faded', 'free', 'free'].map((m) => [letters[0], m])
    : letters.flatMap((L) => ['guided', 'faded', 'free'].map((m) => [L, m]));
  const steps = plan.map((p) => p[1]);
  let key = plan[0][0];
  let k = 0, tries = 0, starSum = 0;
  exerciseShell(st, steps.length, `<p class="instr" id="instr"></p>`);
  setPad(createPad($('#pad'), [{ type: 'letter', key, mode: steps[0], active: true }], { rows: rowsFor(letters) }));
  const instrFor = (m) => m === 'guided' ? `Siga o caminho brilhante: comece na estrela 1.` : m === 'faded' ? `Agora o caminho está mais clarinho. Comece na estrela.` : `Agora é com você! Escreva o ${key} sozinha.`;
  const load = () => {
    tries = 0;
    const changed = key !== plan[k][0];
    key = plan[k][0];
    if (changed) speak(getGlyph(key).hint);
    pad.setCells([{ type: 'letter', key, mode: steps[k], active: true }]);
    $('#instr').textContent = instrFor(steps[k]);
    setProg(k, 'cur');
    $('#fb').className = 'feedback';
  };
  load();
  speak(getGlyph(key).hint);
  $('#clear').onclick = () => pad.clear();
  $('#help').onclick = async () => { pad.clear(); speak(getGlyph(key).hint, { force: true }); await pad.demo(key); };
  $('#done').onclick = async () => {
    const strokes = pad.strokes;
    const r = evaluateTrace(strokes, key, { free: steps[k] === 'free' });
    if (r.empty) { feedback('Desenhe a letra com a caneta primeiro.'); return; }
    const sst = stat(key);
    sst.tries++; tries++;
    if (r.mirrored) sst.mirror++;
    if (steps[k] === 'free') sample(key, strokes);
    if (r.good) {
      sst.ok++; sst.stars += r.stars; starSum += r.stars;
      const p = pick(PRAISE);
      feedback(`${moons(r.stars)}<b>${p}</b>${r.stars < 3 && r.tip === 'direcao' ? ` <span>${TIPS.direcao()}</span>` : ''}`, 'good');
      speak(p);
      setProg(k, 'on');
      save();
      await wait(1300);
      return advance();
    }
    const tip = r.tip === 'mirror' ? TIPS.mirror(key, LETTERS) : TIPS[r.tip]?.() || TIPS.faltou();
    save();
    if (tries >= 2) {
      feedback(`<b>Tudo bem!</b> <span>Olha como faz, e vamos para a próxima.</span>`, 'soft');
      speak('Tudo bem! Olha como faz.');
      starSum += 1;
      setProg(k, 'half');
      pad.clear();
      await pad.demo(key);
      return advance();
    }
    feedback(`<b>Quase!</b> <span>${esc(tip)}</span>`, 'soft');
    speak(tip);
    await wait(700);
    pad.clear();
    if (r.tip === 'mirror' || r.tip === 'direcao') await pad.demo(key);
  };
  const advance = () => {
    k++;
    if (k < steps.length) return load();
    finishStation(i, starSum / steps.length);
  };
}

function dictStation(i) {
  const st = STATIONS_OF()[i];
  const words = st.words;
  let k = 0, tries = 0, okCount = 0;
  exerciseShell(st, words.length, `<div class="listen-row"><button class="big listen" id="hear">${ICON.ear}<span>Ouvir a palavra</span></button><p class="instr">Escreva a letra que falta no quadradinho.</p></div>`);
  $('#help').textContent = 'Dica';
  const cellsFor = (wd) => {
    const ans = wd.w[wd.i];
    const pre = wd.w.slice(0, wd.i), post = wd.w.slice(wd.i + 1);
    return [
      ...(pre ? [{ type: 'text', ch: pre }] : []),
      { type: 'letter', key: ans, box: true, active: true, mode: 'none', width: ans === 'm' || ans === 'M' ? 1.6 : 1.3 },
      ...(post ? [{ type: 'text', ch: post }] : []),
    ];
  };
  setPad(createPad($('#pad'), cellsFor(words[0]), { rows: rowsFor(words.map((wd) => wd.w)) }));
  const say = () => speak(words[k].w.toLowerCase(), { rate: 0.85, force: true });
  const load = () => {
    tries = 0;
    pad.setCells(cellsFor(words[k]));
    setProg(k, 'cur');
    $('#fb').className = 'feedback';
    say();
  };
  load();
  $('#hear').onclick = say;
  $('#clear').onclick = () => pad.clear();
  $('#help').onclick = async () => {
    const ans = words[k].w[words[k].i];
    stat(ans).help++;
    pad.clear();
    speak(getGlyph(ans).hint, { force: true });
    await pad.demo(ans);
  };
  $('#done').onclick = async () => {
    const wd = words[k];
    const ans = wd.w[wd.i];
    const strokes = pad.strokes;
    if (!cleanStrokes(strokes).length) { feedback('Escreva a letra no quadradinho primeiro.'); return; }
    const upper = ans !== ans.toLowerCase();
    let r;
    if (upper || !LETTERS[ans]) {
      const c = checkLetter(strokes, ans);
      r = { letter: c.ok ? ans : c.read, mirroredUpper: upper && !!c.mirrored };
    } else r = classify(strokes);
    const sst = stat(ans);
    sst.tries++; tries++;
    sample(ans, strokes);
    if (r.letter === ans) {
      sst.ok++;
      if (tries === 1) okCount++;
      const p = pick(PRAISE);
      feedback(`<b>${p}</b> <span class="word">${esc(wd.w)}</span>`, 'good');
      speak(`${p} ${wd.w.toLowerCase()}.`);
      setProg(k, 'on');
      save();
      await wait(1600);
      return advance();
    }
    let tip;
    const lw = wd.w.toLowerCase();
    const A = ans.toLowerCase(), got = (r.letter || '').toLowerCase();
    const soundBD = { b: `No B a boca fecha e abre: bbb, de ${lw}.`, d: `No D a pontinha da língua encosta atrás dos dentes de cima: ddd, de ${lw}.` };
    if (r.mirroredUpper) { sst.mirror++; tip = TIPS.mirror(ans, LETTERS); }
    else if (!upper && r.letter && (MIRROR[ans] === r.letter || FLIP[ans] === r.letter)) {
      sst.mirror++; tip = TIPS.mirror(ans, LETTERS) + ((A === 'b' && got === 'd') || (A === 'd' && got === 'b') ? ' ' + soundBD[A] : '');
    } else if ((A === 'b' && got === 'd') || (A === 'd' && got === 'b')) {
      sst.swap++; tip = `Escuta de novo: ${lw}. ${soundBD[A]}`;
    } else if ((A === 'm' && got === 'n') || (A === 'n' && got === 'm')) {
      sst.swap++;
      const shapeM = upper ? 'dois pauzinhos e um V no meio' : LETTERS.m.short, shapeN = upper ? 'dois pauzinhos e uma diagonal' : LETTERS.n.short;
      tip = A === 'm' ? `Escuta de novo: ${lw}. Com a boca fechadinha, mmm. O M tem ${shapeM}.` : `Escuta de novo: ${lw}. Com a língua lá em cima, nnn. O N tem ${shapeN}.`;
    } else if (r.letter) tip = `Hum, parece outra letra. Escute de novo com calma.`;
    else tip = r.reason === 'sem-barriga' || r.reason === 'baixa-indefinida' ? 'Não consegui ler direitinho. Use bem as linhas da pauta e tente de novo.' : 'Não consegui ler direitinho. Vamos tentar de novo, com calma?';
    save();
    if (tries >= 2) {
      sst.help++;
      feedback(`<b>Tudo bem!</b> <span>A palavra é <span class="word">${esc(wd.w)}</span>. Olha como se faz o ${esc(ans)}.</span>`, 'soft');
      speak(`Tudo bem! A palavra é ${wd.w.toLowerCase()}.`);
      setProg(k, 'half');
      pad.clear();
      await pad.demo(ans);
      return advance();
    }
    feedback(`<b>Quase!</b> <span>${esc(tip)}</span>`, 'soft');
    await speak(tip);
    pad.clear();
  };
  const advance = () => {
    k++;
    if (k < words.length) return load();
    finishStation(i, 1 + (2 * okCount) / words.length);
  };
}

// Ditado da palavra inteira: um quadradinho por letra.
function wordStation(i) {
  const st = STATIONS_OF()[i];
  const words = st.words.map(withNick);
  let k = 0, tries = 0, okCount = 0;
  exerciseShell(st, words.length, `<div class="listen-row"><button class="big listen" id="hear">${ICON.ear}<span>Ouvir a palavra</span></button><p class="instr">Escreva a palavra, uma letra em cada quadradinho.</p></div>`);
  $('#help').textContent = 'Dica';
  const cellsFor = (w) => [...w].map((ch, j) => ({ type: 'letter', key: ch, box: true, active: j === 0, mode: 'none', width: Math.max(0.9, getGlyph(ch).width) }));
  setPad(createPad($('#pad'), cellsFor(words[0]), { rows: rowsFor(words) }));
  const isName = (w) => w[0] !== w[0].toLowerCase() && w.slice(1) === w.slice(1).toLowerCase();
  const say = () => speak(words[k].toLowerCase() + (isName(words[k]) ? '. É um nome: começa com letra maiúscula.' : ''), { rate: 0.85, force: true });
  const load = () => { tries = 0; pad.setCells(cellsFor(words[k])); setProg(k, 'cur'); $('#fb').className = 'feedback'; say(); };
  load();
  $('#hear').onclick = say;
  $('#clear').onclick = () => { pad.clear(); pad.markCells([]); };
  $('#help').onclick = async () => {
    const w = words[k];
    speak(`${w.toLowerCase()}: ${[...w].join(', ')}.`, { force: true });
    pad.clear(); pad.markCells([]);
    for (let j = 0; j < w.length; j++) await pad.demo(w[j], '#ff8a3d', j);
    stat('palavras').help++;
  };
  $('#done').onclick = async () => {
    const w = words[k];
    const per = pad.cellStrokes();
    if (per.some((p) => !cleanStrokes(p).length)) { feedback('Escreva uma letra em cada quadradinho.'); return; }
    const { res, tip } = judgeWord(w, per);
    const bad = res.map((r, j) => (r.ok ? null : j)).filter((j) => j !== null);
    const ws = stat('palavras'); ws.tries++; tries++;
    pad.markCells(res.map((r) => (r.ok ? 'ok' : 'bad')));
    if (!bad.length) {
      ws.ok++; if (tries === 1) okCount++;
      const p = pick(PRAISE);
      feedback(`<b>${p}</b> <span class="word">${esc(w)}</span>`, 'good');
      speak(`${p} ${w.toLowerCase()}.`); setProg(k, 'on'); save();
      await wait(1700); return advance();
    }
    save();
    if (tries >= 2) {
      ws.help++;
      feedback(`<b>Tudo bem!</b> <span>A palavra é <span class="word">${esc(w)}</span>. Olha como se escreve.</span>`, 'soft');
      speak(`Tudo bem! A palavra é ${w.toLowerCase()}.`);
      setProg(k, 'half');
      pad.clear(); pad.markCells([]);
      for (const j of bad) await pad.demo(w[j], '#ff8a3d', j);
      return advance();
    }
    feedback(`<b>Quase!</b> <span>${esc(tip)}</span>`, 'soft');
    speak(tip);
  };
  const advance = () => { k++; if (k < words.length) return load(); finishStation(i, 1 + (2 * okCount) / words.length); };
}

// Confere a palavra escrita (um quadradinho por letra) e escolhe a dica mais útil.
function judgeWord(w, per) {
  const res = per.map((strokes, j) => checkLetter(strokes, w[j]));
  res.forEach((r, j) => { const ls = stat(w[j]); ls.tries++; if (r.ok) ls.ok++; if (r.mirrored) ls.mirror++; });
  const bad = res.map((r, j) => (r.ok ? null : j)).filter((j) => j !== null);
  const mirrored = bad.filter((j) => res[j].mirrored);
  const low = (c) => (c || '').toLowerCase();
  const swapOf = (pair) => bad.find((j) => pair.includes(low(w[j])) && low(res[j].read) && pair.includes(low(res[j].read)) && low(res[j].read) !== low(w[j]));
  const bd = swapOf('bd'), mn = swapOf('mn'), pb = swapOf('pb');
  const lw = w.toLowerCase();
  let tip = '';
  const small = bad.find((j) => res[j].small);
  if (small !== undefined) tip = `O ${w[small]} aqui é letra grande: ele sobe até a linha de cima.`;
  else if (bd !== undefined) tip = low(w[bd]) === 'b' ? `Escute: ${lw}. No B a boca fecha: bbb.` : `Escute: ${lw}. No D a língua encosta atrás dos dentes: ddd.`;
  else if (pb !== undefined) tip = low(w[pb]) === 'p' ? `Escute: ${lw}. No P sai um ventinho da boca: ppp.` : `Escute: ${lw}. No B a voz vibra: bbb.`;
  else if (mirrored.length) tip = `A letra ${w[mirrored[0]]} ficou virada. Ela olha pra frente, pro lado que a gente escreve!`;
  else if (mn !== undefined) tip = low(w[mn]) === 'm' ? `Escute: ${lw}. No M a boca fecha: mmm. São três pauzinhos.` : `Escute: ${lw}. No N a língua sobe: nnn. São dois pauzinhos.`;
  else if (bad.length === 1) tip = `Quase tudo certo! Olhe de novo a ${bad[0] + 1}ª letra.`;
  else tip = 'Escute de novo e confira as letras laranjas.';
  return { res, bad, tip };
}

// Troca "Gigi" pelo apelido escolhido (só quando o apelido tem letras simples).
const withNick = (t) => (/^[A-Za-z]+$/.test(S().nick) ? t.replaceAll('Gigi', S().nick) : t);

// Ditado de frases: escreve palavra por palavra; o ponto final aparece sozinho.
function sentenceStation(i) {
  const st = STATIONS_OF()[i];
  const sentences = st.sentences.map(withNick);
  let k = 0, wi = 0, tries = 0, okCount = 0, cleanSentence = true;
  exerciseShell(st, sentences.length, `<div class="listen-row"><button class="big listen" id="hear">${ICON.ear}<span>Ouvir a frase</span></button><p class="sentence" id="sent"></p></div>`);
  $('#help').textContent = 'Dica';
  const wordsOf = (t) => t.replace(/\.$/, '').split(' ');
  const cellsFor = (w) => [...w].map((ch, j) => ({ type: 'letter', key: ch, box: true, active: j === 0, mode: 'none', width: Math.max(0.9, getGlyph(ch).width) }));
  const words = () => wordsOf(sentences[k]);
  const showSentence = () => {
    const ws = words();
    $('#sent').innerHTML = ws.map((w, j) => (j < wi ? `<span class="done">${esc(w)}</span>` : j === wi ? `<span class="cur">${'_ '.repeat(w.length).trim()}</span>` : `<span class="todo">${'_ '.repeat(w.length).trim()}</span>`)).join(' ') + (wi >= ws.length ? '.' : '');
  };
  setPad(createPad($('#pad'), cellsFor(words()[0]), { rows: 3 }));
  const sayAll = () => speak(sentences[k], { rate: 0.85, force: true });
  const sayWord = () => speak(`${wi === 0 ? 'A frase começa com letra grande. ' : ''}Escreva: ${words()[wi].toLowerCase()}.`, { rate: 0.85, force: true });
  const loadWord = () => { tries = 0; pad.setCells(cellsFor(words()[wi])); showSentence(); $('#fb').className = 'feedback'; };
  const loadSentence = async () => { wi = 0; cleanSentence = true; setProg(k, 'cur'); loadWord(); await sayAll(); sayWord(); };
  loadSentence();
  $('#hear').onclick = async () => { await sayAll(); sayWord(); };
  $('#clear').onclick = () => { pad.clear(); pad.markCells([]); };
  $('#help').onclick = async () => {
    const w = words()[wi];
    speak(`${w.toLowerCase()}: ${[...w].join(', ')}.`, { force: true });
    pad.clear(); pad.markCells([]);
    for (let j = 0; j < w.length; j++) await pad.demo(w[j], '#ff8a3d', j);
    stat('frases').help++; cleanSentence = false;
  };
  const nextWord = async () => {
    wi++;
    if (wi < words().length) { loadWord(); return sayWord(); }
    showSentence();
    const fs = stat('frases'); fs.tries++;
    if (cleanSentence) { fs.ok++; okCount++; }
    const p = pick(PRAISE);
    feedback(`<b>${p}</b> <span class="word">${esc(sentences[k])}</span>`, 'good');
    setProg(k, cleanSentence ? 'on' : 'half'); save();
    await speak(`${p} ${sentences[k]}`);
    await wait(900);
    k++;
    if (k < sentences.length) return loadSentence();
    finishStation(i, 1 + (2 * okCount) / sentences.length);
  };
  $('#done').onclick = async () => {
    const w = words()[wi];
    const per = pad.cellStrokes();
    if (per.some((p) => !cleanStrokes(p).length)) { feedback('Escreva uma letra em cada quadradinho.'); return; }
    const { res, bad, tip } = judgeWord(w, per);
    tries++;
    pad.markCells(res.map((r) => (r.ok ? 'ok' : 'bad')));
    if (!bad.length) { save(); feedback(`<b>${pick(PRAISE)}</b> <span class="word">${esc(w)}</span>`, 'good'); await wait(900); return nextWord(); }
    cleanSentence = false;
    save();
    if (tries >= 2) {
      feedback(`<b>Tudo bem!</b> <span>A palavra é <span class="word">${esc(w)}</span>. Olha como se escreve.</span>`, 'soft');
      speak(`Tudo bem! A palavra é ${w.toLowerCase()}.`);
      pad.clear(); pad.markCells([]);
      for (const j of bad) await pad.demo(w[j], '#ff8a3d', j);
      return nextWord();
    }
    const t = bad.includes(0) && wi === 0 && w[0] !== w[0].toLowerCase() && res[0].read && res[0].read.toLowerCase() === w[0].toLowerCase() ? 'A frase começa com letra grande!' : tip;
    feedback(`<b>Quase!</b> <span>${esc(t)}</span>`, 'soft');
    speak(t);
  };
}

// Chefão do capítulo: escrever as palavras dele. Tentativas sem limite,
// dica a cada erro, e cada palavra vencida fica guardada.
function bossStation() {
  const B = BOSSES[W.id];
  const rec = bossRec(W);
  const words = B.words.map(withNick);
  const left = () => words.map((_, j) => j).filter((j) => !rec.beaten.includes(j));
  let k = left()[0] ?? 0, tries = 0;
  const hearts = () => words.map((_, j) => `<span class="heart${rec.beaten.includes(j) ? ' gone' : ''}"></span>`).join('');
  const go = () => {
    view(`<header class="top light">
        <button class="icon" id="back" aria-label="Voltar ao mapa">${ICON.back}</button>
        <h2>${esc(B.name)}</h2>
        <div class="hearts" id="hearts" aria-label="Força do chefão">${hearts()}</div>
      </header>
      <div class="listen-row"><div class="boss-face">${creature('sopro', 76)}</div><button class="big listen" id="hear">${ICON.ear}<span>Ouvir a palavra</span></button><p class="instr">Escreva a palavra, uma letra em cada quadradinho.</p></div>
      <div class="pad" id="pad"></div>
      <div class="feedback" id="fb" aria-live="polite"></div>
      <footer class="tools">
        <button class="big soft" id="clear">Apagar</button>
        <button class="big soft" id="help">Dica</button>
        <button class="big primary" id="done">Pronto!</button>
      </footer>`, 'paper');
    $('#back').onclick = map;
    const cellsFor = (w) => [...w].map((ch, j) => ({ type: 'letter', key: ch, box: true, active: j === 0, mode: 'none', width: Math.max(0.9, getGlyph(ch).width) }));
    setPad(createPad($('#pad'), cellsFor(words[k]), { rows: rowsFor(words) }));
    const isName = (w) => w[0] !== w[0].toLowerCase();
    const say = () => speak(words[k].toLowerCase() + (isName(words[k]) ? '. É um nome: começa com letra grande.' : ''), { rate: 0.85, force: true });
    const load = () => { tries = 0; pad.setCells(cellsFor(words[k])); $('#fb').className = 'feedback'; say(); };
    const showDemo = async (js) => { pad.clear(); pad.markCells([]); for (const j of js) await pad.demo(words[k][j], '#ff8a3d', j); };
    load();
    $('#hear').onclick = say;
    $('#clear').onclick = () => { pad.clear(); pad.markCells([]); };
    $('#help').onclick = async () => {
      const w = words[k];
      speak(`${w.toLowerCase()}: ${[...w].join(', ')}.`, { force: true });
      stat('chefao').help++; save();
      await showDemo([...w].map((_, j) => j));
    };
    $('#done').onclick = async () => {
      const w = words[k];
      const per = pad.cellStrokes();
      if (per.some((p) => !cleanStrokes(p).length)) { feedback('Escreva uma letra em cada quadradinho.'); return; }
      const { res, bad, tip } = judgeWord(w, per);
      const bs = stat('chefao'); bs.tries++; tries++;
      pad.markCells(res.map((r) => (r.ok ? 'ok' : 'bad')));
      if (!bad.length) {
        bs.ok++;
        rec.beaten.push(k); save();
        $('#hearts').innerHTML = hearts();
        const rest = left();
        if (!rest.length) {
          rec.won = true; save();
          feedback(`<b>Você venceu!</b> <span class="word">${esc(w)}</span>`, 'good');
          await speak(`Você venceu o chefão!`);
          await wait(600);
          return story([B.done], map, 'Voltar ao mapa');
        }
        const p = pick(PRAISE);
        feedback(`<b>${p}</b> <span>O chefão perdeu força! Faltam ${rest.length}.</span>`, 'good');
        speak(`${p} O chefão perdeu força!`);
        await wait(1700);
        k = rest[0];
        return load();
      }
      save();
      feedback(`<b>Quase!</b> <span>${esc(tip)}</span>`, 'soft');
      await speak(tip);
      // A cada duas tentativas, mostra como se escrevem as letras que faltam e ela tenta de novo.
      if (tries % 2 === 0) {
        feedback(`<b>Olha como faz</b> <span>e depois tente de novo. Você consegue!</span>`, 'soft');
        await showDemo(bad);
      }
    };
  };
  story([B.story], go, 'Enfrentar o chefão!');
}

function finishStation(i, avg) {
  const s = S();
  const STATIONS = STATIONS_OF();
  const st = STATIONS[i];
  const rec = (s.stations[st.id] ||= { done: false, plays: 0, best: 0 });
  const first = !rec.done;
  rec.done = true; rec.plays++; rec.best = Math.max(rec.best, Math.round(avg * 10) / 10);
  let card = null;
  if (!s.cards.includes(st.card)) card = st.card;
  else card = CARDS.find((c) => c.world === W.id && c.rare && !s.cards.includes(c.id))?.id || null;
  if (card) s.cards.push(card);
  save();
  const lines = [st.done];
  const after = () => (card ? reward(card, after2) : after2());
  const after2 = () => (first && doneIdx().length === STATIONS.length ? story([W.ending], map, 'Voltar ao mapa') : map());
  story(lines, after, card ? 'Ver a carta nova' : 'Voltar ao mapa');
}

// ---------- cartas ----------
function cardHTML(c, big = false) {
  return `<div class="card${c.rare ? ' rare' : ''}${big ? ' big' : ''}">
    <div class="card-art">${creature(c.id, big ? 220 : 120)}</div>
    <div class="card-name">${esc(c.name)}</div>
    ${c.rare ? '<div class="tag">Rara</div>' : ''}
    ${big ? `<p class="fact">${esc(c.fact)}</p>` : ''}
  </div>`;
}
function reward(id, next) {
  const c = CARDS.find((x) => x.id === id);
  view(`<section class="reward">
    <h1>Nova carta!</h1>
    <div class="reveal">${cardHTML(c, true)}</div>
    <div class="row center"><button class="icon" id="listen" aria-label="Ouvir">${ICON.ear}</button><button class="big primary" id="ok">Guardar no álbum</button></div>
  </section>`, 'night');
  const t = `Você ganhou a carta ${c.name}! ${c.fact}`;
  speak(t);
  $('#listen').onclick = () => speak(t, { force: true });
  $('#ok').onclick = next;
}
function album() {
  const s = S();
  view(`<header class="top">
      <button class="icon" id="back" aria-label="Voltar">${ICON.back}</button>
      <h2>Álbum de cartas</h2><span class="count">${s.cards.length} de ${CARDS.length}</span>
    </header>
    <p class="album-note">As cartas raras aparecem quando você treina de novo uma lanterna que já acendeu.</p>
    ${WORLDS.map((w) => `<h3 class="album-h">${esc(w.name)}</h3><div class="album">${CARDS.filter((c) => c.world === w.id).map((c) => s.cards.includes(c.id)
      ? `<button class="slot" data-id="${c.id}">${cardHTML(c)}</button>`
      : `<div class="slot empty"><div class="card ghost"><div class="card-art">?</div><div class="card-name">${c.rare ? 'Carta rara' : '???'}</div></div></div>`).join('')}</div>`).join('')}
    <div class="modal" id="modal" hidden></div>`, 'night');
  $('#back').onclick = backTo;
  app.querySelectorAll('.slot[data-id]').forEach((b) => (b.onclick = () => {
    const c = CARDS.find((x) => x.id === b.dataset.id);
    const m = $('#modal');
    m.hidden = false;
    m.innerHTML = `<div class="modal-box">${cardHTML(c, true)}<div class="row center"><button class="icon" id="ml" aria-label="Ouvir">${ICON.ear}</button><button class="big primary" id="mc">Fechar</button></div></div>`;
    $('#ml').onclick = () => speak(`${c.name}. ${c.fact}`, { force: true });
    $('#mc').onclick = () => { m.hidden = true; stopSpeaking(); };
  }));
}

// ---------- área dos responsáveis ----------
function parentsGate() {
  const a = 3 + Math.floor(Math.random() * 7), b = 3 + Math.floor(Math.random() * 7);
  let typed = '';
  view(`<section class="gate panel">
    <h2>Área dos responsáveis</h2>
    <p>Quanto é ${a} × ${b}?</p>
    <div class="typed" id="typed">&nbsp;</div>
    <div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, 'OK'].map((k) => `<button class="key" data-k="${k}">${k}</button>`).join('')}</div>
    <button class="big soft" id="back">Voltar</button>
  </section>`, 'night');
  $('#back').onclick = backTo;
  $('.keys').onclick = (e) => {
    const k = e.target.closest('button')?.dataset.k;
    if (k == null) return;
    if (k === '⌫') typed = typed.slice(0, -1);
    else if (k === 'OK') { if (+typed === a * b) return parents(); typed = ''; }
    else if (typed.length < 3) typed += k;
    $('#typed').innerHTML = typed ? esc(typed) : '&nbsp;';
  };
}

function strokesSVG(entry) {
  if (!entry) return '<div class="nosample">ainda sem amostra</div>';
  const pts = entry.s.flat();
  const xs = pts.map((p) => p[0]);
  const minX = Math.min(...xs) - 0.3, maxX = Math.max(...xs) + 0.3;
  const w = Math.max(1.4, maxX - minX);
  const paths = entry.s.map((s) => `<polyline points="${s.map(([x, y]) => `${(x - minX).toFixed(2)},${y.toFixed(2)}`).join(' ')}"/>`).join('');
  return `<svg viewBox="0 -0.2 ${w.toFixed(2)} 3.4" class="sample">
    <rect x="0" y="0" width="${w}" height="1" fill="#e3f1ff"/><rect x="0" y="1" width="${w}" height="1" fill="#fff6e3"/><rect x="0" y="2" width="${w}" height="1" fill="#efe3d6"/>
    <line x1="0" x2="${w}" y1="2" y2="2" stroke="#7a4f2a" stroke-width=".04"/>
    <g fill="none" stroke="#4a2d8a" stroke-width=".08" stroke-linecap="round" stroke-linejoin="round">${paths}</g></svg>
    <small>${esc(entry.d.split('-').reverse().join('/'))}</small>`;
}

function parents() {
  const s = S();
  const focus = ['b', 'd', 'p', 'm', 'n'];
  const others = Object.keys(s.stats).filter((k) => /^[A-Za-z]$/.test(k) && !focus.includes(k) && s.stats[k]?.tries)
    .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()) || (a < b ? -1 : 1));
  const keys = [...focus, ...others];
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { k, label: d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', ''), min: Math.round((s.days[k] || 0) / 60) };
  });
  const maxMin = Math.max(15, ...last7.map((d) => d.min));
  const totalMin = Math.round(Object.values(s.days).reduce((a, b) => a + b, 0) / 60);
  const daysCount = Object.keys(s.days).length;
  const rows = keys.map((k) => {
    const st = s.stats[k];
    if (!st?.tries) return `<tr><td class="lt">${k}</td><td colspan="4" class="muted">ainda não treinou</td></tr>`;
    const pct = Math.round((st.ok / st.tries) * 100);
    return `<tr><td class="lt">${k}</td>
      <td><div class="bar"><span style="width:${pct}%"></span></div><b>${pct}%</b> <small>${st.ok} de ${st.tries}</small></td>
      <td>${st.mirror}</td><td>${'bdmnBDMN'.includes(k) ? st.swap : '–'}</td><td>${st.help}</td></tr>`;
  }).join('');
  view(`<header class="top light">
      <button class="icon" id="back" aria-label="Voltar ao mapa">${ICON.back}</button>
      <h2>Como ${esc(s.nick)} está indo</h2>
    </header>
    <section class="parents">
      <div class="figs">
        <div><b>${totalMin}</b><span>minutos de treino no total</span></div>
        <div><b>${daysCount}</b><span>dias com treino</span></div>
        <div><b>${WORLDS.reduce((a, w) => a + doneIn(w), 0)}/${WORLDS.reduce((a, w) => a + w.stations.length, 0)}</b><span>lanternas acesas</span></div>
        <div><b>${s.cards.length}/${CARDS.length}</b><span>cartas</span></div>
      </div>
      <h3>Últimos 7 dias (minutos)</h3>
      <div class="week">${last7.map((d) => `<div><div class="col"><span style="height:${(d.min / maxMin) * 100}%"></span></div><b>${d.min}</b><small>${esc(d.label)}</small></div>`).join('')}</div>
      <h3>Acertos por letra</h3>
      <div class="scroll"><table>
        <thead><tr><th>Letra</th><th>Acertos</th><th>Espelhou</th><th>Trocou b/d ou m/n</th><th>Pediu ajuda</th></tr></thead>
        <tbody>${rows}</tbody></table></div>
      <h3>Palavras e frases</h3>
      <div class="scroll"><table>
        <thead><tr><th>Exercício</th><th>Acertos</th><th>Pediu ajuda</th></tr></thead>
        <tbody>${[['palavras', 'Palavras inteiras'], ['frases', 'Frases']].map(([k, t]) => {
          const st = s.stats[k];
          if (!st?.tries) return `<tr><td>${t}</td><td colspan="2" class="muted">ainda não treinou</td></tr>`;
          const pct = Math.round((st.ok / st.tries) * 100);
          return `<tr><td>${t}</td><td><div class="bar"><span style="width:${pct}%"></span></div><b>${pct}%</b> <small>${st.ok} de ${st.tries}</small></td><td>${st.help}</td></tr>`;
        }).join('')}</tbody></table></div>
      <h3>Frações</h3>
      <div class="scroll"><table>
        <thead><tr><th>Habilidade</th><th>Acertos</th><th>Pediu ajuda</th></tr></thead>
        <tbody>${[['frac-pintar', 'Pintar a fração'], ['frac-escrever', 'Escrever a fração'], ['frac-comparar', 'Comparar frações']].map(([k, t]) => {
          const st = s.stats[k];
          if (!st?.tries) return `<tr><td>${t}</td><td colspan="2" class="muted">ainda não treinou</td></tr>`;
          const pct = Math.round((st.ok / st.tries) * 100);
          return `<tr><td>${t}</td><td><div class="bar"><span style="width:${pct}%"></span></div><b>${pct}%</b> <small>${st.ok} de ${st.tries}</small></td><td>${st.help}</td></tr>`;
        }).join('')}</tbody></table></div>
      ${(() => {
        const ds = Object.keys(s.stats).filter((k) => k.startsWith('num-') && s.stats[k].tries).sort();
        if (!ds.length) return '';
        return `<h3>Números escritos nas frações</h3><div class="digits">${ds.map((k) => {
          const st = s.stats[k];
          return `<div><b>${k.slice(4)}</b><span>${st.ok}/${st.tries}</span>${st.mirror ? `<em>virou ${st.mirror}×</em>` : ''}</div>`;
        }).join('')}</div>`;
      })()}
      <p class="muted">"Espelhou" conta as vezes em que o app leu a letra virada (b↔d, p↔q) ou de cabeça pra baixo (b↔p). A leitura automática pode errar, então use como pista, não como nota.</p>
      <h3>Primeira escrita e mais recente</h3>
      <div class="samples">${keys.map((k) => `<div class="smp"><h4>${k}</h4><div class="pair"><div>${strokesSVG(s.samples[k]?.first)}<em>primeira</em></div><div>${strokesSVG(s.samples[k]?.last)}<em>mais recente</em></div></div></div>`).join('')}</div>
      <h3>Ajustes</h3>
      <div class="settings">
        <label>Apelido <span class="row">${['Gigi', 'Makoto'].map((n) => `<button class="chip${s.nick === n ? ' sel' : ''}" data-nick="${n}">${n}</button>`).join('')}</span></label>
        <label>Aviso de pausa depois de <span class="row">${[10, 15, 20].map((n) => `<button class="chip${s.settings.sessionMin === n ? ' sel' : ''}" data-min="${n}">${n} min</button>`).join('')}</span></label>
        <label>Voz <span class="row">${[['Ligada', true], ['Desligada', false]].map(([t, v]) => `<button class="chip${s.settings.voice === v ? ' sel' : ''}" data-voice="${v}">${t}</button>`).join('')}</span></label>
      </div>
      <div class="danger"><button class="big soft" id="reset">Recomeçar o progresso</button><span id="rs"></span></div>
    </section>`, 'paper');
  $('#back').onclick = backTo;
  app.querySelectorAll('[data-nick]').forEach((b) => (b.onclick = () => { s.nick = b.dataset.nick; save(); parents(); }));
  app.querySelectorAll('[data-min]').forEach((b) => (b.onclick = () => { s.settings.sessionMin = +b.dataset.min; save(); parents(); }));
  app.querySelectorAll('[data-voice]').forEach((b) => (b.onclick = () => { s.settings.voice = b.dataset.voice === 'true'; save(); parents(); }));
  let armed = false;
  $('#reset').onclick = () => {
    if (!armed) { armed = true; $('#reset').textContent = 'Toque de novo para apagar tudo'; $('#rs').textContent = 'Isso apaga lanternas, cartas e estatísticas.'; return; }
    reset(); parents();
  };
}

// ---------- pausa ----------
function breakModal() {
  const m = document.createElement('div');
  m.className = 'modal';
  const t = `${S().nick}, você treinou ${S().settings.sessionMin} minutos! A Faísca está muito orgulhosa. Que tal descansar a mão?`;
  m.innerHTML = `<div class="modal-box">${faisca(110)}<p>${esc(t)}</p>
    <div class="row center"><button class="big soft" id="more">Só mais um pouquinho</button><button class="big primary" id="stop">Terminar por hoje</button></div></div>`;
  document.body.appendChild(m);
  speak(t);
  m.querySelector('#more').onclick = () => { snooze(); m.remove(); };
  m.querySelector('#stop').onclick = () => {
    m.querySelector('.modal-box').innerHTML = `${faisca(110)}<p>Até amanhã, ${esc(S().nick)}! As lanternas vão ficar esperando por você.</p>`;
    speak(`Até amanhã, ${S().nick}!`);
  };
}

// ---------- início ----------
async function start(hot) {
  await loadState(hot);
  window.claude?.hot?.snapshot?.(() => ({ save: S() }));
  S().started ? home() : welcome();
  snooze = startClock(breakModal);
  connectCloud(() => { if (!app.querySelector('.pad, .q')) (S().started ? home() : welcome()); });
}
const hot = window.claude?.hot;
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
