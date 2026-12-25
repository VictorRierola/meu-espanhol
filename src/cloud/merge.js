/** Junta o progresso de dois aparelhos sem perder estudo. Funções puras.
 *  Contadores: nuvem + local - base, onde base é o que os dois lados tinham na última sincronização. */
import { DAY } from "../logic/dates.js";

export const countersOf = (p) => ({ correct: p.exercises.correct, total: p.exercises.total, xp: p.xp, sessions: p.sessions, perfect: p.perfect, activity: { ...p.activity } });
const ZERO = { correct: 0, total: 0, xp: 0, sessions: 0, perfect: 0, activity: {} };

const pickBy = (a, b, choose) => {
  const out = { ...a };
  for (const k in b) out[k] = k in out ? choose(out[k], b[k]) : b[k];
  return out;
};
const reviewed = (s) => s.due - (s.interval || 0) * DAY;

/** adopt: o progresso local é de quem estudou sem conta e entra inteiro na conta. */
export function merge(remote, local, base, { adopt = false } = {}) {
  if (!adopt && (remote.resetAt || 0) !== (local.resetAt || 0)) return (remote.resetAt || 0) > (local.resetAt || 0) ? remote : local;
  const b = base || ZERO;
  const sum = (r, l, x) => Math.max(0, r + l - (x || 0));
  const activity = {};
  for (const d of new Set([...Object.keys(remote.activity), ...Object.keys(local.activity)])) {
    const n = sum(remote.activity[d] || 0, local.activity[d] || 0, b.activity[d]);
    if (n) activity[d] = n;
  }
  const exams = new Map([...remote.examHistory, ...local.examHistory].map((e) => [e.date, e]));
  return {
    ...local, ...(adopt ? remote : {}),
    learnedVocab: [...new Set([...remote.learnedVocab, ...local.learnedVocab])],
    learnedVerbs: [...new Set([...remote.learnedVerbs, ...local.learnedVerbs])],
    exercises: { correct: sum(remote.exercises.correct, local.exercises.correct, b.correct), total: sum(remote.exercises.total, local.exercises.total, b.total) },
    xp: sum(remote.xp, local.xp, b.xp), sessions: sum(remote.sessions, local.sessions, b.sessions), perfect: sum(remote.perfect, local.perfect, b.perfect),
    activity,
    bestStreak: Math.max(remote.bestStreak || 0, local.bestStreak || 0),
    streakBonus: remote.streakBonus || local.streakBonus,
    srs: pickBy(remote.srs, local.srs, (r, l) => (reviewed(r) > reviewed(l) ? r : l)),
    skillMastery: pickBy(remote.skillMastery, local.skillMastery, (r, l) => ((r.lastSeen || 0) > (l.lastSeen || 0) ? r : l)),
    units: pickBy(remote.units, local.units, (r, l) => ({ ...r, ...l, theory: !!(r.theory || l.theory), best: Math.max(r.best || 0, l.best || 0) })),
    done: pickBy(remote.done, local.done, Math.max),
    examHistory: [...exams.values()].sort((x, y) => x.date - y.date).slice(-20),
    settings: adopt && remote.settings.onboarded ? remote.settings : local.settings,
  };
}
/** Há algo que valha a pena levar para a conta? */
export const hasStudy = (p) => p.exercises.total > 0 || p.learnedVocab.length > 0 || p.learnedVerbs.length > 0 || Object.keys(p.done).length > 0 || Object.keys(p.units).length > 0 || p.settings.onboarded;
