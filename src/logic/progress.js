import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { writeDrafts } from "../cloud/drafts.js";
import { ALL_SKILLS } from "../data/skills.js";
import { UNITS } from "../data/units.js";
import { DAY, dayKey, daysAgo, startOfDay, todayKey } from "./dates.js";

/** A chave e as formas antigas não mudam: quem já usava o app conserva tudo. */
export const PROGRESS_KEY = "progreso-frances-v4";
export const DEFAULT_SETTINGS = { level: null, goal: 20, variant: "es", rate: 0.9, onboarded: false };
export const emptyProgress = () => ({
  learnedVocab: [], learnedVerbs: [], exercises: { correct: 0, total: 0 }, xp: 0,
  lastVisit: null, streak: 0, streakBonus: null, bestStreak: 0,
  activity: {}, srs: {}, dailyPlan: { date: null, done: [] },
  skillMastery: {}, examHistory: [],
  units: {}, done: {}, sessions: 0, perfect: 0, settings: { ...DEFAULT_SETTINGS },
});

/* ---------- repetição espaçada (SM-2 simplificado) ---------- */
export function srsUpdate(state, correct) {
  let { ease = 2.5, interval = 0, reps = 0 } = state || {};
  if (!correct) { reps = 0; interval = 1; ease = Math.max(1.3, ease - 0.2); }
  else {
    reps += 1;
    interval = reps === 1 ? 1 : reps === 2 ? 4 : Math.min(180, Math.max(interval + 1, Math.round(interval * ease)));
    ease = Math.min(2.8, ease + 0.05);
  }
  return { ease, interval, reps, due: startOfDay(Date.now()) + interval * DAY };
}
export const isDue = (s) => !!s && s.due <= Date.now();
export const dueKeys = (srs) => Object.keys(srs).filter((k) => isDue(srs[k]));

export function skillUpdate(state, correct) {
  const s = state || { correct: 0, total: 0 };
  return { ...srsUpdate(s, correct), correct: s.correct + (correct ? 1 : 0), total: s.total + 1, lastResult: correct, lastSeen: Date.now() };
}
/** "novo" | "fraco" | "andamento" | "firme" */
export function masteryLevel(m) {
  if (!m || !m.total) return "novo";
  const acc = m.correct / m.total;
  if (m.total >= 3 && acc < 0.6) return "fraco";
  if (acc >= 0.8 && m.reps >= 3 && m.total >= 5) return "firme";
  return "andamento";
}
export function skillRows(progress) {
  return ALL_SKILLS.map((s) => {
    const m = progress.skillMastery[s.id];
    return { ...s, m, state: masteryLevel(m), accuracy: m?.total ? m.correct / m.total : null };
  });
}
export const weakSkills = (progress) => skillRows(progress)
  .filter((r) => r.state === "fraco" || (r.m && r.m.lastResult === false && r.state !== "firme"))
  .sort((a, b) => a.accuracy - b.accuracy);

/* ---------- sequência de dias ---------- */
export function computeStreak(activity, bonus) {
  let n = 0;
  for (let i = activity[todayKey()] ? 0 : 1; i < 4000; i++) {
    const k = dayKey(daysAgo(i));
    if (bonus && k === bonus.date) return n + bonus.count;
    if (!activity[k]) break;
    n++;
  }
  return n;
}

/* ---------- unidades ---------- */
export function unitSteps(u) {
  return [
    { id: "theory", label: "Entender" }, { id: "practice", label: "Praticar" },
    u.cloze && { id: "cloze", label: "Texto com lacunas" },
    u.reading && { id: "reading", label: "Ler" }, u.listen && { id: "listen", label: "Escutar" },
    u.talk && { id: "talk", label: "Conversar" },
  ].filter(Boolean);
}
export function unitProgress(progress, u) {
  const st = progress.units[u.id] || {};
  const d = progress.done;
  const has = {
    theory: !!st.theory, practice: (st.best || 0) >= 0.7,
    cloze: !!d[`c:${u.cloze}`], reading: !!d[`rd:${u.reading}`], listen: !!d[`li:${u.listen}`], talk: !!d[`t:${u.talk}`],
  };
  const steps = unitSteps(u).map((s) => ({ ...s, done: has[s.id] }));
  const n = steps.filter((s) => s.done).length;
  return { steps, n, total: steps.length, complete: has.practice && n >= steps.length - 1, best: st.best || 0 };
}
export function currentUnit(progress) {
  const from = Math.max(0, UNITS.findIndex((u) => u.level === (progress.settings.level || "A1")));
  return UNITS.slice(from).find((u) => !unitProgress(progress, u).complete) || UNITS.find((u) => !unitProgress(progress, u).complete) || UNITS[UNITS.length - 1];
}

/* ---------- conquistas: sempre calculadas a partir dos dados ---------- */
export function achievements(p, streak) {
  const known = knownWords(p).size;
  const units = UNITS.filter((u) => unitProgress(p, u).complete).length;
  const talks = Object.keys(p.done).filter((k) => k.startsWith("t:")).length;
  const reads = Object.keys(p.done).filter((k) => k.startsWith("rd:")).length;
  const firm = skillRows(p).filter((r) => r.state === "firme").length;
  const mk = (id, title, what, value, target) => ({ id, title, what, value: Math.min(value, target), target, got: value >= target });
  return [
    mk("s1", "Primeiro passo", "Termine uma sessão", p.sessions, 1),
    mk("d3", "Três dias seguidos", "Estude três dias seguidos", Math.max(streak, p.bestStreak), 3),
    mk("d7", "Uma semana inteira", "Estude sete dias seguidos", Math.max(streak, p.bestStreak), 7),
    mk("d30", "Um mês de espanhol", "Estude trinta dias seguidos", Math.max(streak, p.bestStreak), 30),
    mk("w50", "50 palavras", "Aprenda 50 palavras", known, 50),
    mk("w250", "250 palavras", "Aprenda 250 palavras", known, 250),
    mk("w1000", "Mil palavras", "Aprenda 1.000 palavras", known, 1000),
    mk("u1", "Unidade fechada", "Conclua uma unidade", units, 1),
    mk("u6", "Seis unidades", "Conclua seis unidades", units, 6),
    mk("p1", "Sem um erro", "Termine uma sessão sem errar", p.perfect, 1),
    mk("t3", "Bom de papo", "Conclua três conversas", talks, 3),
    mk("r10", "Leitor", "Leia dez textos e responda às perguntas", reads, 10),
    mk("k5", "Terreno firme", "Deixe cinco temas firmes", firm, 5),
  ];
}
/** Palavras conhecidas: marcadas à mão ou acertadas ao menos duas vezes seguidas. */
export function knownWords(p) {
  const s = new Set(p.learnedVocab);
  for (const k in p.srs) if (k.startsWith("v:") && p.srs[k].reps >= 2) s.add(k.slice(2));
  return s;
}

/* ---------- leitura e migração ---------- */
const RENAMED = { "aún así": "aun así" };
const obj = (x) => (x && typeof x === "object" && !Array.isArray(x) ? x : {});
const num = (x) => (Number.isFinite(x) && x >= 0 ? x : 0);
export function migrate(raw) {
  const base = emptyProgress();
  const d = obj(raw);
  const arr = (x) => (Array.isArray(x) ? x : []);
  const p = {
    ...base, ...d,
    learnedVocab: [...new Set(arr(d.learnedVocab).filter((x) => typeof x === "string").map((w) => RENAMED[w] || w))],
    learnedVerbs: [...new Set(arr(d.learnedVerbs).filter((x) => typeof x === "string"))],
    exercises: { correct: num(d.exercises?.correct), total: num(d.exercises?.total) },
    xp: num(d.xp), sessions: num(d.sessions), perfect: num(d.perfect), bestStreak: num(d.bestStreak),
    activity: Object.fromEntries(Object.entries(obj(d.activity)).filter(([, n]) => num(n) > 0)),
    skillMastery: Object.fromEntries(Object.entries(obj(d.skillMastery)).filter(([, m]) => m && Number.isFinite(m.total) && Number.isFinite(m.correct))),
    srs: Object.fromEntries(Object.entries(obj(d.srs)).filter(([, s]) => s && Number.isFinite(s.due))),
    units: obj(d.units), done: obj(d.done),
    examHistory: arr(d.examHistory).filter((e) => e && Number.isFinite(e.total)),
    settings: { ...DEFAULT_SETTINGS, ...obj(d.settings) },
  };
  for (const [a, b] of Object.entries(RENAMED)) if (p.srs["v:" + a]) { p.srs["v:" + b] ??= p.srs["v:" + a]; delete p.srs["v:" + a]; }
  // A sequência antiga contava aberturas do app. Fica guardada como ponto de partida.
  if (!p.streakBonus && num(d.streak) > 1 && d.lastVisit && !d.settings) {
    const last = new Date(d.lastVisit);
    if (!Number.isNaN(+last)) p.streakBonus = { date: dayKey(last), count: d.streak };
  }
  p.bestStreak = Math.max(p.bestStreak, computeStreak(p.activity, p.streakBonus));
  return p;
}

/* ---------- estado do app ---------- */
/** Com conta aberta, cada pessoa tem a sua chave; sem conta, a de sempre. */
const keyFor = (uid) => (uid ? `${PROGRESS_KEY}:${uid}` : PROGRESS_KEY);
const readKey = (uid) => { try { return migrate(JSON.parse(localStorage.getItem(keyFor(uid)))); } catch { return migrate(null); /* sem dados legíveis: começa vazio */ } };

export function useProgressStore(startUid = null) {
  const [progress, setProgress] = useState(null);
  const [saveFailed, setSaveFailed] = useState(false);
  const ref = useRef(null);
  const dirty = useRef(false);
  const timer = useRef(0);
  const scope = useRef(startUid);
  const listener = useRef(null);

  const flush = useCallback(() => {
    clearTimeout(timer.current);
    if (!dirty.current) return;
    dirty.current = false;
    try { localStorage.setItem(keyFor(scope.current), JSON.stringify(ref.current)); setSaveFailed(false); }
    catch { setSaveFailed(true); }
  }, []);

  useEffect(() => {
    ref.current = readKey(scope.current);
    setProgress(ref.current);
    const hide = () => { if (document.visibilityState === "hidden") flush(); };
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", hide);
    return () => { window.removeEventListener("pagehide", flush); document.removeEventListener("visibilitychange", hide); };
  }, [flush]);

  const update = useCallback((fn) => {
    ref.current = fn(ref.current);
    dirty.current = true;
    setProgress(ref.current);
    clearTimeout(timer.current);
    timer.current = setTimeout(flush, 300);
    listener.current?.();
  }, [flush]);

  const actions = useRef(null);
  if (!actions.current) {
    const bump = (p) => {
      const activity = { ...p.activity, [todayKey()]: (p.activity[todayKey()] || 0) + 1 };
      return { activity, bestStreak: Math.max(p.bestStreak, computeStreak(activity, p.streakBonus)) };
    };
    actions.current = {
      /** Uma resposta vale para tudo: item, habilidades, XP, atividade do dia. */
      answer: ({ key, skills = [], correct, xp = 5 }) => update((p) => {
        const skillMastery = { ...p.skillMastery };
        skills.forEach((id) => { if (id) skillMastery[id] = skillUpdate(skillMastery[id], correct); });
        return {
          ...p, ...bump(p), skillMastery,
          srs: key ? { ...p.srs, [key]: srsUpdate(p.srs[key], correct) } : p.srs,
          exercises: { correct: p.exercises.correct + (correct ? 1 : 0), total: p.exercises.total + 1 },
          xp: p.xp + (correct ? xp : 1),
        };
      }),
      finishSession: ({ correct, total, unit }) => update((p) => ({
        ...p, sessions: p.sessions + 1, perfect: p.perfect + (total >= 8 && correct === total ? 1 : 0),
        units: unit ? { ...p.units, [unit]: { ...p.units[unit], best: Math.max(p.units[unit]?.best || 0, total ? correct / total : 0) } } : p.units,
      })),
      unitTheory: (id) => update((p) => ({ ...p, units: { ...p.units, [id]: { ...p.units[id], theory: true } } })),
      markDone: (key, score = 1) => update((p) => ({ ...p, done: { ...p.done, [key]: Math.max(p.done[key] || 0, score || 0.01) } })),
      toggleWord: (fr) => update((p) => toggle(p, "learnedVocab", "v:", fr)),
      toggleVerb: (inf) => update((p) => toggle(p, "learnedVerbs", "b:", inf)),
      examResult: (r) => update((p) => ({ ...p, examHistory: [...p.examHistory, { ...r, date: Date.now() }].slice(-20) })),
      setSettings: (s) => update((p) => ({ ...p, settings: { ...p.settings, ...s } })),
      /** Volta ao primeiro dia: progresso, ajustes e rascunhos de escrita. */
      reset: () => { writeDrafts({}); update(() => ({ ...emptyProgress(), resetAt: Date.now() })); flush(); },
      importData: (raw) => {
        const d = obj(raw);
        if (!("srs" in d || "learnedVocab" in d || "exercises" in d)) return false;
        update(() => { const p = migrate(d); return { ...p, resetAt: Date.now(), settings: { ...p.settings, onboarded: true, level: p.settings.level || "A1" } }; });
        return true;
      },
      flush,
      /* ---------- usado só pela conta (src/cloud) ---------- */
      peek: () => ref.current,
      onChange: (fn) => { listener.current = fn; },
      /** Troca de pessoa: grava a atual e abre o progresso da outra. */
      swap: (uid) => { flush(); scope.current = uid; ref.current = readKey(uid); setProgress(ref.current); },
      /** Progresso vindo da nuvem: grava sem avisar a sincronização. */
      replace: (p) => { ref.current = p; dirty.current = true; setProgress(p); flush(); },
      discard: (uid) => { if (uid !== scope.current) try { localStorage.removeItem(keyFor(uid)); } catch { /* nada a fazer */ } },
    };
  }
  return { progress, saveFailed, ...actions.current };
}
/** Marcar "já sei" também agenda a revisão, para confirmar daqui a alguns dias. */
function toggle(p, field, prefix, id) {
  const has = p[field].includes(id);
  const srs = { ...p.srs };
  if (has) delete srs[prefix + id];
  else if (!srs[prefix + id] || srs[prefix + id].reps < 2) srs[prefix + id] = { ease: 2.5, interval: 6, reps: 2, due: startOfDay(Date.now()) + 6 * DAY };
  return { ...p, srs, [field]: has ? p[field].filter((x) => x !== id) : [...p[field], id] };
}

export const ProgressContext = createContext(null);
export const useApp = () => useContext(ProgressContext);
