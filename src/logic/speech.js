/** Voz do navegador. As vozes carregam tarde no Chrome: por isso tudo espera por voices(). */
const synth = typeof window !== "undefined" ? window.speechSynthesis : null;
const NICE = ["Natural", "Elvira", "Álvaro", "Dalia", "Jorge", "Google", "Mónica", "Monica", "Paulina", "Helena", "Laura", "Sabina"];
let prefs = { variant: "es", rate: 0.9 };
let run = 0;
export const setSpeechPrefs = (p) => { prefs = { ...prefs, ...p }; };

function voices() {
  if (!synth) return Promise.resolve([]);
  const now = synth.getVoices();
  if (now.length) return Promise.resolve(now);
  return new Promise((done) => {
    const end = () => { synth.removeEventListener("voiceschanged", end); done(synth.getVoices()); };
    synth.addEventListener("voiceschanged", end);
    setTimeout(end, 1500);
  });
}
async function spanishVoices() {
  const all = (await voices()).filter((v) => /^es/i.test(v.lang));
  const wanted = prefs.variant === "lat" ? /^es[-_](mx|us|419|co|ar|cl|pe)/i : /^es[-_]es/i;
  const score = (v) => (wanted.test(v.lang) ? 100 : 0) + (NICE.length - ((NICE.findIndex((n) => v.name.includes(n)) + NICE.length + 1) % (NICE.length + 1)));
  return all.sort((a, b) => score(b) - score(a));
}
export const hasSpanishVoice = async () => (await spanishVoices()).length > 0;

export function stopSpeaking() { run++; synth?.cancel(); }

/** Frases curtas: o Chrome perde a voz escolhida em trechos longos. */
function chunks(text) {
  const out = [];
  for (const s of text.match(/[^.!?]+[.!?]*(\s+|$)/g) || [text]) {
    const last = out[out.length - 1];
    if (last && last.length + s.length < 150) out[out.length - 1] = last + s; else out.push(s);
  }
  return out.map((s) => s.trim()).filter(Boolean);
}
/** Lê em espanhol. " — " separa vozes de um diálogo. Devolve false se não há voz espanhola. */
export async function speak(text, { slow = false } = {}) {
  if (!synth) return false;
  stopSpeaking();
  const mine = run;
  const list = await spanishVoices();
  if (!list.length || mine !== run) return list.length > 0;
  const second = list.find((v) => v.name !== list[0].name && v.lang === list[0].lang);
  const turns = text.replace(/^—\s*/, "").split(/\s—\s?/);
  for (let i = 0; i < turns.length; i++) {
    for (const part of chunks(turns[i])) {
      if (mine !== run) return true;
      await new Promise((done) => {
        const u = new SpeechSynthesisUtterance(part);
        u.voice = i % 2 && second ? second : list[0];
        u.lang = u.voice.lang;
        u.rate = slow ? Math.max(0.5, prefs.rate - 0.3) : prefs.rate;
        u.pitch = i % 2 && !second ? 0.8 : 1;
        u.onend = done; u.onerror = done;
        synth.speak(u);
      });
    }
  }
  return true;
}
