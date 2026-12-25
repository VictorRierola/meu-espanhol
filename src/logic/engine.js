import { GRAMMAR_DRILLS } from "../data/grammar-drills.js";
import { GRAMMAR_DRILLS_2 } from "../data/grammar-drills-2.js";
import { NIVEL } from "../data/nivelamento.js";
import { SKILL_BY_ID } from "../data/skills.js";
import { LEVELS } from "../data/units.js";
import { VERBS } from "../data/verbs.js";
import { VOCAB_DRILLS } from "../data/vocab-drills.js";
import { VOCAB } from "../data/vocab.js";
import { dueKeys, knownWords, weakSkills } from "./progress.js";
import { NO_IMPERATIVE, PERSONS, TENSES, TENSE_BY_ID, VOSOTROS, baseInf, examplesFor, imperativeExamples, imperativoAfirmativo, imperativoNegativo, isGustarLike, ptImperativo } from "./tenses.js";
import { blank, clean, pick, sample, shuffle, stripAccents, vocabAnswers } from "./text.js";

/* Um exercício pronto para o Player:
 * { uid, kind: intro|choice|type|order|dictation|listen, key, skills, prompt, q, qLang, hint,
 *   options, answer, accept, strict, say, full:{es,pt}, x } */
export const DRILLS = [...GRAMMAR_DRILLS, ...GRAMMAR_DRILLS_2, ...VOCAB_DRILLS];
const DRILL_BY_ID = Object.fromEntries(DRILLS.map((d) => [d.id, d]));
const WORD = Object.fromEntries(VOCAB.map((v) => [v.fr, v]));
const VERB = Object.fromEntries(VERBS.map((v) => [v.inf, v]));
const BY_CAT = {};
VOCAB.forEach((v) => (BY_CAT[v.cat] ??= []).push(v));
const rank = (l) => LEVELS.indexOf(l);
export const upTo = (list, level) => list.filter((x) => rank(x.level) <= rank(level));
let n = 0;
const uid = () => `i${++n}`;

/* ---------- palavras ---------- */
/** Três distratores da mesma categoria, sem tradução nem forma repetida. */
function rivals(v, field) {
  const seen = new Set([v.fr.toLowerCase(), v.es.toLowerCase()]);
  const out = [];
  const near = BY_CAT[v.cat].filter((w) => Math.abs(rank(w.level) - rank(v.level)) <= 1);
  for (const w of [...shuffle(near), ...shuffle(BY_CAT[v.cat]), ...sample(VOCAB, 30)]) {
    const key = w[field].toLowerCase();
    if (seen.has(key) || seen.has(w.es.toLowerCase()) || seen.has(w.fr.toLowerCase())) continue;
    seen.add(key); seen.add(w.es.toLowerCase()); seen.add(w.fr.toLowerCase());
    out.push(w[field]);
    if (out.length === 3) break;
  }
  return out;
}
const wordBase = (v) => ({ uid: uid(), key: "v:" + v.fr, skills: ["lexico-tematico"], say: v.fr, full: { es: v.fr, pt: v.es }, example: v.ex ? { es: v.ex, pt: v.exEs } : null });
const typeable = (v) => { const a = vocabAnswers(v.fr); return a[0].split(" ").length <= 3 && a[0].length <= 24 && !/\d/.test(a[0]); };
const wordGap = (v) => { for (const a of [v.fr, ...vocabAnswers(v.fr).filter((x) => x.length > 2)]) { const b = v.ex && blank(v.ex, a); if (b && b.text.replace(/[_\s.!?¿¡]/g, "").length > 4) return b; } return null; };

export const wordItem = {
  intro: (v) => ({ ...wordBase(v), kind: "intro", prompt: "Palavra nova" }),
  es2pt: (v) => ({ ...wordBase(v), kind: "choice", prompt: "O que quer dizer?", q: v.fr, qLang: "es", options: shuffle([v.es, ...rivals(v, "es")]), answer: v.es, optLang: "pt" }),
  pt2es: (v) => ({ ...wordBase(v), kind: "choice", prompt: "Como se diz em espanhol?", q: v.es, qLang: "pt", options: shuffle([v.fr, ...rivals(v, "fr")]), answer: v.fr, optLang: "es" }),
  listen: (v) => ({ ...wordBase(v), kind: "listen", skills: ["lexico-tematico"], prompt: "Escute e escolha o significado", options: shuffle([v.es, ...rivals(v, "es")]), answer: v.es, optLang: "pt" }),
  type: (v) => ({ ...wordBase(v), kind: "type", prompt: "Escreva em espanhol", q: v.es, qLang: "pt", answer: v.fr, accept: vocabAnswers(v.fr) }),
  dictation: (v) => ({ ...wordBase(v), kind: "dictation", skills: ["ortografia"], prompt: "Escreva o que você ouvir", answer: v.fr, accept: vocabAnswers(v.fr) }),
  gap: (v) => {
    const b = wordGap(v);
    return { ...wordBase(v), kind: "type", prompt: "Complete com a palavra que falta", q: b.text, qLang: "es", hint: v.exEs, answer: b.found, accept: [b.found], say: v.ex, full: { es: v.ex, pt: v.exEs }, example: null };
  },
};
/** "descansar" = "descansar": reconhecer não prova nada; ouvir ou completar uma frase, sim. */
const twin = (v) => { const bare = (s) => clean(stripAccents(s.toLowerCase())).replace(/^(el|la|los|las|o|a|os|as) /, ""); return bare(v.fr) === bare(v.es); };
/** Quanto mais firme a palavra, mais a pessoa produz em vez de reconhecer. */
function wordFor(v, reps, audio = true) {
  const kinds = reps <= 0 ? ["es2pt", "es2pt", audio ? "listen" : "pt2es"] : reps === 1 ? ["pt2es", audio ? "listen" : "pt2es", "gap"] : ["type", "gap", audio ? "dictation" : "type", "pt2es"];
  let k = pick(kinds);
  if (twin(v) && (k === "es2pt" || k === "pt2es")) k = wordGap(v) ? "gap" : audio ? "listen" : k;
  if (k === "gap" && !wordGap(v)) k = reps > 1 ? "type" : "pt2es";
  if ((k === "type" || k === "dictation") && !typeable(v)) k = "pt2es";
  if (k === "dictation" && v.fr.includes("/")) k = "type"; // duas formas: ouve-se uma lista, não uma palavra
  return wordItem[k](v);
}
export function newWords(progress, level, count, cats) {
  const known = knownWords(progress);
  const fresh = VOCAB.filter((v) => !known.has(v.fr) && !progress.srs["v:" + v.fr] && rank(v.level) <= rank(level) && (!cats || cats.includes(v.cat)));
  const byLevel = shuffle(fresh).sort((a, b) => rank(b.level) - rank(a.level));
  return byLevel.slice(0, count);
}

/* ---------- verbos ---------- */
const persons = (variant) => [0, 1, 2, 3, 4, 5].filter((i) => variant !== "lat" || i !== VOSOTROS);
export function verbItem(v, tenseId, { variant = "es", typed = Math.random() < 0.6 } = {}) {
  const t = TENSE_BY_ID[tenseId];
  const base = { uid: uid(), key: "b:" + v.inf, skills: [t.skill], strict: true, topic: t.topic };
  if (tenseId === "imperativo") {
    const ex = imperativeExamples(v);
    if (!ex || NO_IMPERATIVE.includes(v.inf)) return null;
    const neg = Math.random() < 0.5;
    const form = neg ? imperativoNegativo(v) : imperativoAfirmativo(v);
    const pair = neg ? ex.neg : ex.aff;
    const b = blank(pair.es, form);
    if (!b) return null;
    const other = neg ? imperativoAfirmativo(v) : imperativoNegativo(v);
    return finish(base, v, t, "tú", b, pair, [other, v.forms.tu, v.forms.il, baseInf(v.inf)], typed,
      neg ? `Ordem negativa usa o subjuntivo: no ${form}.` : `Ordem afirmativa com tú: ${form}. Na negativa seria no ${other}.`);
  }
  const forms = t.forms(v);
  const ex = examplesFor(v, tenseId);
  for (const i of shuffle(persons(variant))) {
    if (!forms[i] || !ex[i]) continue;
    const b = blank(ex[i].es, forms[i]);
    if (!b) continue;
    const alt = TENSES.filter((x) => x.forms && x.id !== tenseId).map((x) => x.forms(v)[i]);
    const wrong = [...shuffle(forms.filter((f, j) => j !== i)).slice(0, 2), ...shuffle(alt)];
    return finish(base, v, t, isGustarLike(v) ? "" : PERSONS[i], b, ex[i], wrong, typed, `${t.label} de ${baseInf(v.inf)}${isGustarLike(v) ? "" : `, ${PERSONS[i]}`}: ${forms[i]}.`);
  }
  return null;
}
function finish(base, v, t, person, b, pair, wrong, typed, x) {
  const common = { ...base, q: b.text, qLang: "es", answer: b.found, say: pair.es, full: { es: pair.es, pt: pair.pt }, x };
  const hint = `${baseInf(v.inf)}, ${t.label.toLowerCase()}${person ? `, ${person}` : ""}`;
  if (typed) return { ...common, kind: "type", prompt: "Conjugue o verbo", hint, note: pair.pt, accept: [b.found] };
  const opts = [...new Set(wrong.filter((w) => w && w.toLowerCase() !== b.found.toLowerCase()))].slice(0, 3);
  const cap = /^\p{Lu}/u.test(b.found);
  const fix = (s) => (cap ? s[0].toUpperCase() + s.slice(1) : s);
  return { ...common, kind: "choice", prompt: "Escolha a forma certa", hint: `${baseInf(v.inf)}, ${t.label.toLowerCase()}`, note: pair.pt, options: shuffle([b.found, ...opts.map(fix)]), optLang: "es" };
}

/* ---------- gramática ---------- */
export function drillItem(d) {
  const base = { uid: uid(), key: `${d.id.startsWith("vd") ? "vd" : "gd"}:${d.id}`, skills: [d.skill], x: d.x };
  if (d.type === "order") {
    return { ...base, kind: "order", prompt: "Monte a frase em espanhol", q: d.pt, qLang: "pt", answer: d.a, accept: [d.a, ...(d.alt || [])], say: d.a, full: { es: d.a, pt: d.pt } };
  }
  const gap = d.q.includes("___");
  const answer = d.type === "type" ? d.a[0] : d.o[0];
  let full = null;
  if (gap && !/^[^¿¡]*\p{L}+.*:$/u.test(d.q)) {
    const parts = answer.split(/,\s*/);
    let i = 0;
    const blanks = (d.q.match(/___/g) || []).length;
    const fill = blanks > 1 ? (parts.length === blanks ? parts : answer.split(" ")) : [answer];
    if (fill.length >= blanks) full = { es: d.q.replace(/___/g, () => fill[i++]).replace(/\s*\([^)]*\)/g, "").replace(" — ", " "), pt: d.pt };
    if (full && /—|:$/.test(answer)) full = null;
  }
  if (d.type === "type") return { ...base, kind: "type", strict: true, prompt: d.i || "Complete a frase", q: d.q, qLang: "es", answer, accept: d.a, full, say: full?.es };
  return { ...base, kind: "choice", prompt: d.i || (gap ? "Complete a frase" : "Escolha a melhor resposta"), q: d.q, qLang: gap || /^[¿¡]/.test(d.q) ? "es" : "pt", options: shuffle(d.o), answer, optLang: "es", full, say: full?.es };
}
/** Exercícios de uma habilidade: primeiro os vencidos, depois os inéditos, depois os mais antigos. */
export function drillsFor(progress, skill, level, count) {
  const now = Date.now();
  const all = DRILLS.filter((d) => d.skill === skill);
  const pool = upTo(all, level).length >= 2 ? upTo(all, level) : all;
  const score = (d) => { const s = progress.srs[(d.id.startsWith("vd") ? "vd:" : "gd:") + d.id]; return !s ? 1 : s.due <= now ? 0 : 2 + s.due / 1e13; };
  return shuffle(pool).sort((a, b) => score(a) - score(b)).slice(0, count).map(drillItem);
}

/* ---------- montar sessões ---------- */
const TENSE_FOR_SKILL = {};
TENSES.forEach((t) => (TENSE_FOR_SKILL[t.skill] ??= []).push(t.id));

function fromKey(key, progress, opt) {
  const [kind, id] = [key.slice(0, key.indexOf(":")), key.slice(key.indexOf(":") + 1)];
  if (kind === "v" && WORD[id]) return wordFor(WORD[id], progress.srs[key].reps, opt.audio);
  if (kind === "b" && VERB[id]) {
    const ok = TENSES.filter((t) => rank(t.level) <= rank(opt.level));
    return verbItem(VERB[id], pick(ok).id, opt) || verbItem(VERB[id], "present", opt);
  }
  if ((kind === "gd" || kind === "vd") && DRILL_BY_ID[id]) return drillItem(DRILL_BY_ID[id]);
  return null;
}
export const reviewCount = (progress) => dueKeys(progress.srs).filter((k) => {
  const id = k.slice(k.indexOf(":") + 1);
  return k.startsWith("v:") ? WORD[id] : k.startsWith("b:") ? VERB[id] : /^[gv]d:/.test(k) && DRILL_BY_ID[id];
}).length;

/** Mistura tipos: evita dois seguidos do mesmo e mantém cada palavra nova antes da sua pergunta. */
function interleave(items) {
  const rest = shuffle(items);
  const out = [];
  while (rest.length) {
    const last = out[out.length - 1];
    let i = rest.findIndex((x) => !last || (x.kind !== last.kind && x.skills[0] !== last.skills[0]));
    if (i < 0) i = rest.findIndex((x) => x.key !== last.key);
    out.push(...rest.splice(Math.max(i, 0), 1));
  }
  return out;
}
function withNewWords(core, words, opt) {
  const out = [...core];
  words.forEach((v, i) => {
    const at = Math.min(out.length, i * 3);
    out.splice(at, 0, wordItem.intro(v));
    out.splice(Math.min(out.length, at + 3), 0, wordFor(v, 0, opt.audio));
  });
  return out;
}
const compact = (l) => l.filter(Boolean);
const uniqueKeys = (l) => { const s = new Set(); return l.filter((x) => !s.has(x.key) && s.add(x.key)); };

export function verbSet(progress, tenseId, verbs, count, opt) {
  const list = shuffle(verbs);
  const out = [];
  for (let round = 0; out.length < count && round < 3; round++) {
    for (const v of list) { if (out.length >= count) break; const it = verbItem(v, tenseId, { ...opt, typed: opt.typed }); if (it && !out.some((o) => o.q === it.q)) out.push(it); }
  }
  return out;
}

/** focus: { type: daily|review|unit|skill|tense|cat|dictation|order|weak, ... } */
export function buildSession(progress, focus, { audio = true } = {}) {
  const level = progress.settings.level || "A1";
  const opt = { level, variant: progress.settings.variant, audio };
  const verbsUp = (l) => upTo(VERBS, l);
  switch (focus.type) {
    case "review": {
      const keys = shuffle(dueKeys(progress.srs)).sort((a, b) => progress.srs[a].due - progress.srs[b].due);
      return interleave(compact(keys.map((k) => fromKey(k, progress, opt))).slice(0, 15));
    }
    case "unit": {
      const u = focus.unit;
      const per = Math.ceil(6 / u.skills.length);
      const drills = u.skills.flatMap((s) => drillsFor(progress, s, u.level, per));
      const verbs = verbSet(progress, u.tense, u.verbs.map((i) => VERB[i]), 3, { ...opt, level: u.level });
      const words = newWords(progress, u.level, 3, u.cats);
      const old = sample(VOCAB.filter((v) => u.cats.includes(v.cat) && progress.srs["v:" + v.fr]), 3 - words.length + 1).map((v) => wordFor(v, progress.srs["v:" + v.fr].reps, audio));
      return withNewWords(interleave(uniqueKeys([...drills, ...verbs, ...old])), words, opt);
    }
    case "skill": {
      const drills = drillsFor(progress, focus.skill, focus.level || level, 10);
      const tense = TENSE_FOR_SKILL[focus.skill];
      const verbs = tense ? tense.flatMap((id) => verbSet(progress, id, verbsUp(level), Math.ceil((12 - drills.length) / tense.length), opt)) : [];
      return interleave([...drills, ...verbs].slice(0, 12));
    }
    case "tense": {
      const pool = focus.verb ? [VERB[focus.verb]] : verbsUp(focus.level || level);
      return verbSet(progress, focus.tense, pool, focus.verb ? 5 : 12, { ...opt, typed: focus.typed });
    }
    case "cat": {
      const pool = BY_CAT[focus.cat] || [];
      const seen = pool.filter((v) => progress.srs["v:" + v.fr]);
      const words = newWords(progress, level, 5, [focus.cat]);
      const more = words.length ? words : shuffle(pool).slice(0, 5);
      const old = shuffle(seen).sort((a, b) => progress.srs["v:" + a.fr].due - progress.srs["v:" + b.fr].due).slice(0, words.length ? 5 : 10);
      const core = interleave(uniqueKeys([...old, ...(words.length ? [] : more)].map((v) => wordFor(v, progress.srs["v:" + v.fr]?.reps ?? 0, audio))));
      return withNewWords(core, words, opt);
    }
    case "dictation": return sample(upTo(VOCAB, level).filter((v) => typeable(v) && !v.fr.includes("/")), 60)
      .sort((a, b) => rank(b.level) - rank(a.level)).slice(0, 10).map((v) => wordItem.dictation(v));
    case "order": {
      const all = DRILLS.filter((d) => d.type === "order");
      const pool = upTo(all, level);
      return shuffle(pool.length >= 8 ? pool : all).slice(0, 8).map(drillItem);
    }
    case "weak": {
      const weak = weakSkills(progress).filter((s) => DRILLS.some((d) => d.skill === s.id)).slice(0, 4);
      return interleave(uniqueKeys(weak.flatMap((s) => drillsFor(progress, s.id, level, Math.ceil(12 / weak.length)))));
    }
    default: {
      const due = shuffle(dueKeys(progress.srs)).sort((a, b) => progress.srs[a].due - progress.srs[b].due);
      const review = compact(due.map((k) => fromKey(k, progress, opt))).slice(0, 7);
      const weak = weakSkills(progress).slice(0, 2).map((s) => s.id);
      const skills = [...weak, ...shuffle([...focus.unit.skills, ...levelSkills(level)])];
      const drills = [];
      for (const s of new Set(skills)) { if (drills.length + review.length >= 10) break; drills.push(...drillsFor(progress, s, level, 1)); }
      const verbs = compact([verbItem(pick(verbsUp(level)), focus.unit.tense, opt)]);
      const words = newWords(progress, level, review.length > 6 ? 2 : 3, focus.unit.cats);
      return withNewWords(interleave(uniqueKeys([...review, ...drills, ...verbs])), words.length ? words : newWords(progress, level, 2), opt);
    }
  }
}
export const levelSkills = (level) => [...new Set(DRILLS.filter((d) => rank(d.level) <= rank(level) && rank(d.level) >= rank(level) - 1).map((d) => d.skill))].filter((s) => SKILL_BY_ID[s]);

/** Prova: sem dicas nem palavras novas, só questões de resposta objetiva. */
export function buildExam(level, variant) {
  const exact = shuffle(DRILLS.filter((d) => d.level === level && d.type === "choice"));
  const seen = {};
  const spread = exact.filter((d) => (seen[d.skill] = (seen[d.skill] || 0) + 1) <= 2).slice(0, 8).map(drillItem);
  const words = sample(VOCAB.filter((v) => v.level === level && !twin(v)), 4).map((v) => wordItem.pt2es(v));
  const t = TENSES.filter((x) => rank(x.level) <= rank(level) && x.id !== "imperativo");
  const verbs = compact(sample(upTo(VERBS, level), 6).map((v) => verbItem(v, pick(t).id, { variant, typed: false }))).slice(0, 3);
  return shuffle([...spread, ...words, ...verbs]);
}
const LABEL = { ler: "Leia e responda", ouvir: "Escute e responda", uso: "Escolha o que se diz nessa situação" };
/** Nivelamento: por nível, duas de gramática, uma de verbo, uma de vocabulário, leitura, escuta (se houver voz) e uso prático. */
export function buildPlacement(audio = true) {
  const skills = ["lexico-tematico"];
  return LEVELS.map((level) => {
    const ds = shuffle(GRAMMAR_DRILLS.concat(GRAMMAR_DRILLS_2).filter((d) => d.level === level && d.type === "choice"));
    const used = new Set();
    const g = ds.filter((d) => !used.has(d.skill) && used.add(d.skill)).slice(0, 2).map(drillItem);
    const tenses = TENSES.filter((t) => t.level === (level > "B1" ? "B1" : level) && t.id !== "imperativo");
    const verb = compact(sample(upTo(VERBS, level), 8).map((v) => tenses.length && verbItem(v, pick(tenses).id, { variant: "lat", typed: false }))).slice(0, 1);
    const more = NIVEL[level].filter((x) => audio || x.kind !== "ouvir").map((x) => ({ prompt: LABEL[x.kind], text: x.kind === "ler" ? x.text : null, heard: x.kind === "ouvir" ? x.text : null, q: x.q, qLang: "es", options: shuffle(x.o), answer: x.o[0] }));
    return { level, items: [...g, { ...wordItem.pt2es(pick(VOCAB.filter((v) => v.level === level && typeable(v)))), skills }, ...verb, ...more] };
  });
}
