/** O caminho A1–C2: módulos, estado de cada um e o que vem depois. Nada aqui grava: só lê o progresso. */
import { LISTENING_BANK } from "../data/listening.js";
import { READINGS } from "../data/readings.js";
import { SCENARIOS } from "../data/scenarios.js";
import { SPEAKING_BANK } from "../data/speaking.js";
import { LEVELS, UNITS } from "../data/units.js";
import { VOCAB } from "../data/vocab.js";
import { VERBS } from "../data/verbs.js";
import { WRITING_BANK } from "../data/writing.js";
import { ESCRITA } from "../exames/data/escrita.js";
import { ESCUTA } from "../exames/data/escuta.js";
import { LEITURA } from "../exames/data/leitura.js";
import { ORAL } from "../exames/data/oral.js";
import { THEMES } from "../exames/data/vocabulario.js";
import { DAY } from "../logic/dates.js";
import { unitProgress, weakSkills } from "../logic/progress.js";
import a1 from "./data/a1.js";
import a2 from "./data/a2.js";
import b1 from "./data/b1.js";
import b2 from "./data/b2.js";
import c1 from "./data/c1.js";
import c2 from "./data/c2.js";
import { ler } from "./leitor.js";

export { LEVELS };
export const MODULES = [[a1, "A1"], [a2, "A2"], [b1, "B1"], [b2, "B2"], [c1, "C1"], [c2, "C2"]].flatMap(([t, l]) => ler(t, l));
export const MODULE_BY_ID = Object.fromEntries(MODULES.map((m) => [m.id, m]));
export const modulesOf = (level) => MODULES.filter((m) => m.level === level);
export const nextModule = (m) => MODULES[MODULES.indexOf(m) + 1];

export const PASS = 0.7;
/** Um módulo aprovado volta para revisão depois deste prazo. */
const REVIEW = 30 * DAY;
/** Parte do nível que abre a avaliação final. */
export const UNLOCK = 0.8;

export const STATE = {
  novo: ["Não iniciado", ""], andamento: ["Em andamento", ""], completo: ["Concluído", "ok"],
  revisar: ["Para rever", "sun"], bloqueado: ["Bloqueado", ""],
};
/* Chaves em progress.done: mt: explicação, m: prática, me: avaliação (melhor nota), mf: data da última aprovação, nv: avaliação do nível. */
export function moduleState(p, m) {
  const d = p.done, theory = !!d[`mt:${m.id}`], practice = d[`m:${m.id}`], exam = d[`me:${m.id}`];
  const passed = practice > 0 && exam >= PASS;
  const due = passed && Date.now() - (d[`mf:${m.id}`] || 0) > REVIEW;
  const state = passed ? (due ? "revisar" : "completo") : exam > 0 && exam < PASS ? "revisar" : theory || practice || exam ? "andamento" : "novo";
  return { theory, practice, exam, passed, due, state };
}
export function levelState(p, level) {
  const mods = modulesOf(level), units = UNITS.filter((u) => u.level === level);
  const states = mods.map((m) => moduleState(p, m));
  const modsDone = states.filter((s) => s.passed).length, unitsDone = units.filter((u) => unitProgress(p, u).complete).length;
  const need = Math.ceil(mods.length * UNLOCK), exam = p.done[`nv:${level}`];
  const n = modsDone + unitsDone, total = mods.length + units.length;
  return { level, mods, units, states, modsDone, unitsDone, n, total, pct: Math.floor((n / total) * 100), need, open: modsDone >= need || exam > 0, exam, passed: exam >= PASS };
}
/** Nível atual: o escolhido pela pessoa, ou o seguinte quando ela já passou na avaliação final. */
export function currentLevel(p) {
  let i = Math.max(0, LEVELS.indexOf(p.settings.level || "A1"));
  while (i < LEVELS.length - 1 && levelState(p, LEVELS[i]).passed) i++;
  return LEVELS[i];
}
export function currentModule(p) {
  const from = modulesOf(currentLevel(p));
  const open = (l) => l.find((m) => !moduleState(p, m).passed);
  return open(from) || open(MODULES.slice(MODULES.indexOf(from[0]))) || open(MODULES) || null;
}
export const toReview = (p) => MODULES.filter((m) => moduleState(p, m).state === "revisar");
/** Habilidades fracas com o módulo que as trabalha, do nível mais próximo ao da pessoa. */
export function weakModules(p) {
  const at = LEVELS.indexOf(currentLevel(p));
  return weakSkills(p).map((s) => {
    const all = MODULES.filter((m) => m.skill === s.id).sort((a, b) => Math.abs(LEVELS.indexOf(a.level) - at) - Math.abs(LEVELS.indexOf(b.level) - at));
    return all[0] && { skill: s, m: all[0] };
  }).filter(Boolean);
}

/* ---------- o que cada módulo usa do resto do app ---------- */
const pool = (level, ...lists) => lists.flatMap(([items, href, key]) => items.filter((x) => x.level === level).map((x) => ({ id: x.id, title: x.title || x.task, pt: key === "t", href: [...href, x.id], key: `${key}:${x.id}` })));
const POOLS = Object.fromEntries(LEVELS.map((l) => [l, {
  ler: pool(l, [READINGS, ["biblioteca", "leituras"], "rd"], [LEITURA, ["exames", "leitura"], "ex"]),
  ouvir: pool(l, [LISTENING_BANK, ["praticar", "escuta"], "li"], [ESCUTA, ["exames", "escuta"], "ex"]),
  escrever: pool(l, [WRITING_BANK, ["praticar", "escrita"], "wr"], [ESCRITA, ["exames", "escrita"], "ex"]),
  falar: pool(l, [SCENARIOS, ["praticar", "conversas"], "t"], [SPEAKING_BANK, ["praticar", "fala"], "sp"], [ORAL, ["exames", "fala"], "ex"]),
}]));
export const SKILLS4 = [["ler", "Ler"], ["ouvir", "Escutar"], ["escrever", "Escrever"], ["falar", "Falar"]];
/** Uma atividade de cada habilidade, distribuídas para que o nível inteiro passe por todas. */
export function applyOf(m) {
  const i = modulesOf(m.level).indexOf(m);
  return SKILLS4.map(([k, label]) => { const l = POOLS[m.level][k]; return { label, ...l[i % l.length] }; });
}

const rank = (l) => LEVELS.indexOf(l);
/** Até 12 palavras do módulo: primeiro as do nível, depois as anteriores. */
export function wordsOf(m) {
  const near = (l, lv) => l.filter((w) => rank(lv(w)) <= rank(m.level)).sort((a, b) => rank(lv(b)) - rank(lv(a)));
  const fromThemes = m.themes.flatMap((id) => near(THEMES.find((t) => t.id === id).words, (w) => w.level).slice(0, Math.ceil(10 / m.themes.length)))
    .map((w) => ({ es: w.es, pt: w.pt, ex: w.ex, exPt: w.exPt }));
  const each = Math.ceil((12 - Math.min(fromThemes.length, 8)) / Math.max(1, m.cats.length));
  // Módulos que dividem uma categoria começam em pontos diferentes dela.
  const fromCats = m.cats.flatMap((c) => {
    const l = near(VOCAB.filter((v) => v.cat === c), (v) => v.level), same = l.filter((v) => v.level === l[0].level);
    const users = MODULES.filter((x) => x.level === m.level && x.cats.includes(c)), at = (users.indexOf(m) * each) % same.length;
    return [...same.slice(at), ...same.slice(0, at), ...l.slice(same.length)].slice(0, each);
  }).map((v) => ({ es: v.fr, pt: v.es, ex: v.ex, exPt: v.exEs }));
  const seen = new Set();
  return [...fromThemes, ...fromCats].filter((w) => !seen.has(w.es) && seen.add(w.es)).slice(0, 12);
}
const CORE = new Set(VERBS.map((v) => v.inf));
export const verbHref = (inf) => (CORE.has(inf) ? ["biblioteca", "verbos", inf] : ["exames", "verbos", inf]);

/** Avaliação do nível: perguntas de módulos diferentes, mais uma leitura e uma escuta. */
export function levelExam(level, mix, pick) {
  const mods = mix(modulesOf(level)), used = new Set(), items = [];
  for (let round = 0; items.length < 18 && round < 3; round++) for (const m of mods) {
    if (items.length >= 18) break;
    const free = m.prova.filter((b) => !used.has(b));
    if (!free.length) continue;
    const b = pick(free); used.add(b); items.push({ b, m });
  }
  return { items, read: pick(LEITURA.filter((a) => a.level === level)), listen: pick(ESCUTA.filter((a) => a.level === level)) };
}

/** O que se espera em cada nível, resumido com palavras nossas a partir do Quadro Europeu (MCER). */
export const AIMS = {
  A1: ["Apresentar-se e falar da família, da casa e da rotina", "Entender frases curtas e fazer perguntas simples", "Escrever um bilhete ou um formulário"],
  A2: ["Contar o que fez e fazer planos", "Resolver compras, viagens e saúde do dia a dia", "Escrever mensagens e relatos curtos"],
  B1: ["Contar experiências e explicar opiniões", "Falar de desejos, dúvidas e condições", "Escrever e-mails e textos ligados sobre temas conhecidos"],
  B2: ["Argumentar e defender um ponto de vista", "Entender notícias, relatórios e conversas entre nativos", "Escrever textos claros, com matizes"],
  C1: ["Expressar-se com fluidez e no registro certo", "Entender textos longos e o que fica implícito", "Resumir, sintetizar e estruturar textos complexos"],
  C2: ["Perceber matizes finos, ironia e alusões", "Reformular e mediar entre pessoas e textos", "Escrever ensaios e falar em público com precisão"],
};
