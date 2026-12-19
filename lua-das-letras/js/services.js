// Voz, salvamento e tempo de uso.
const KEY = 'luaDasLetras.v1';
const cl = () => window.claude;

export const fresh = () => ({
  v: 1,
  nick: 'Gigi',
  outfit: 0,
  started: false,
  stations: {},
  cards: [],
  stats: {},
  days: {},
  samples: {},
  settings: { sessionMin: 15, voice: true },
  updatedAt: 0,
});

let S = fresh();
let db = null, docRef = null, saveTimer = null;
export const state = () => S;

export async function loadState(hotData) {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) S = { ...fresh(), ...JSON.parse(raw) };
  } catch {}
  if (hotData?.save && (hotData.save.updatedAt || 0) >= (S.updatedAt || 0)) S = { ...fresh(), ...hotData.save };
  return S;
}

// Liga o salvamento na conta (db). Chama onUpdate se a nuvem tiver algo mais novo.
export async function connectCloud(onUpdate) {
  try {
    const c = cl();
    if (!c?.use) return;
    const [d, user] = await Promise.all([c.use('db'), c.use('user')]);
    if (!d || !user) return;
    const id = await user.id();
    if (!id) return;
    db = d;
    docRef = db.doc(`data/users/${id}/save`);
    const snap = await docRef.get();
    if (snap.exists) {
      const remote = snap.data();
      if ((remote.updatedAt || 0) > (S.updatedAt || 0)) {
        S = { ...fresh(), ...JSON.parse(JSON.stringify(remote)) };
        try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
        onUpdate?.();
      } else if ((S.updatedAt || 0) > (remote.updatedAt || 0)) save();
    } else if (S.started && !snap.metadata?.fromCache) save();
  } catch (e) { console.warn('nuvem indisponível', e); }
}

export function save() {
  S.updatedAt = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
  if (!docRef) return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    docRef.set(JSON.parse(JSON.stringify(S))).catch((e) => console.warn('não salvou na nuvem', e));
  }, 1200);
}

export function reset() {
  const keep = { nick: S.nick, outfit: S.outfit, settings: S.settings };
  S = { ...fresh(), ...keep };
  save();
}

// ---------- voz ----------
let tts = null;
cl()?.use?.('tts').then((t) => { tts = t; }).catch(() => {});

function browserSpeak(text, rate) {
  return new Promise((res) => {
    const s = window.speechSynthesis;
    if (!s) return res();
    s.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'pt-BR';
    u.rate = rate;
    const v = s.getVoices().find((v) => v.lang === 'pt-BR') || s.getVoices().find((v) => v.lang?.startsWith('pt'));
    if (v) u.voice = v;
    u.onend = u.onerror = () => res();
    s.speak(u);
  });
}

export function speak(text, { rate = 1, force = false } = {}) {
  if (!S.settings.voice && !force) return Promise.resolve();
  if (tts) {
    return tts.speak(text, { language: 'pt-BR', rate }).catch((e) => {
      if (e?.code === 'not_granted') tts = null;
      if (e?.code === 'viewer_stopped') return;
      return browserSpeak(text, rate);
    });
  }
  return browserSpeak(text, rate);
}
export function stopSpeaking() {
  try { tts?.stop(); } catch {}
  try { window.speechSynthesis?.cancel(); } catch {}
}

// ---------- tempo de uso ----------
export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

let lastInput = Date.now(), sessionSec = 0;
export const sessionSeconds = () => sessionSec;
export function startClock(onLimit) {
  for (const ev of ['pointerdown', 'keydown']) addEventListener(ev, () => (lastInput = Date.now()), true);
  let warned = false, extra = 0;
  setInterval(() => {
    if (document.hidden || Date.now() - lastInput > 60000) return;
    sessionSec += 10;
    const k = today();
    S.days[k] = (S.days[k] || 0) + 10;
    if (sessionSec % 60 === 0) save();
    if (!warned && sessionSec >= S.settings.sessionMin * 60 + extra) { warned = true; onLimit?.(); }
  }, 10000);
  // "Só mais um pouquinho": avisa de novo daqui a 5 minutos.
  return () => { warned = false; extra = sessionSec - S.settings.sessionMin * 60 + 300; };
}
