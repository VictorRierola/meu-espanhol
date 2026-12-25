// Conjugador completo desta seção. Para os verbos que já existem no app usa logic/conjugation.js, sem alterá-lo.
import { REFLEXIVE_VERBS } from "../../data/verbs-reflexivos.js";
import { VERBS } from "../../data/verbs.js";
import * as old from "../../logic/conjugation.js";
import { NEW_VERBS } from "../data/verbos.js";
import { attach, noAccent } from "./fonetica.js";

export const PERSONS = ["yo", "tú", "él, ella, usted", "nosotros", "vosotros", "ellos, ustedes"];
const PRON = ["me", "te", "se", "nos", "os", "se"], DAT = ["me", "te", "le", "nos", "os", "les"];
const HABER = { pres: ["he", "has", "ha", "hemos", "habéis", "han"], imperf: ["había", "habías", "había", "habíamos", "habíais", "habían"], indef: ["hube", "hubiste", "hubo", "hubimos", "hubisteis", "hubieron"], fut: ["habré", "habrás", "habrá", "habremos", "habréis", "habrán"], cond: ["habría", "habrías", "habría", "habríamos", "habríais", "habrían"], subj: ["haya", "hayas", "haya", "hayamos", "hayáis", "hayan"], subjimp: ["hubiera", "hubieras", "hubiera", "hubiéramos", "hubierais", "hubieran"] };
const strip = (f) => f.replace(/^(me|te|se|le|nos|os|les) /, "");
const byInf = Object.fromEntries(VERBS.map((v) => [v.inf, v]));
const last = (s, from, to) => { const i = s.lastIndexOf(from); return i < 0 ? s : s.slice(0, i) + to + s.slice(i + from.length); };

/** Formas de base (sem pronome) de um verbo que já está no app. */
function fromApp(v) {
  const gust = old.isGustarLike(v);
  const f = (l) => l.map(strip);
  return { gust, pres: f(old.PRONOUN_KEYS.map((k) => v.forms[k])), indef: f(old.indefinido(v)), imperf: f(old.imperfecto(v)), fut: f(old.futuro(v)), cond: f(old.condicional(v)), subj: f(old.subjuntivo(v)), part: old.participio(v), tu: old.IRREGULAR_IMPERATIVO_TU[old.baseInf(v.inf)] };
}
const COMPOUND = { obtener: ["ob", "tener"], mantener: ["man", "tener"], proponer: ["pro", "poner"], suponer: ["su", "poner"], intervenir: ["inter", "venir"], deshacer: ["des", "hacer"], contradecir: ["contra", "decir"], satisfacer: ["satisf", "hacer", 1], irse: ["", "ir"], ponerse: ["", "poner"], hacerse: ["", "hacer"] };
const TU = { obtener: "obtén", mantener: "mantén", proponer: "propón", suponer: "supón", intervenir: "intervén", deshacer: "deshaz", contradecir: "contradice", satisfacer: "satisface" };
const YO = { traer: "traigo", caer: "caigo", caber: "quepo", valer: "valgo" };
const STRONG = { traer: "traj", caber: "cup", traducir: "traduj", producir: "produj" };
const FUT = { caber: "cabr", valer: "valdr", freír: "freir" };
const PART = { resolver: "resuelto", devolver: "devuelto", freír: "frito" };

function fromRules(inf, change) {
  if (COMPOUND[inf]) {
    const [pre, b, cut = 0] = COMPOUND[inf], x = fromApp(byInf[b]);
    const f = (l) => (Array.isArray(l) ? l.map((y) => pre + y.slice(cut)) : pre + l.slice(cut));
    return { pres: f(x.pres), indef: f(x.indef), imperf: f(x.imperf), fut: f(x.fut), cond: f(x.cond), subj: f(x.subj), part: f(x.part), tu: TU[inf] || x.tu };
  }
  if (inf === "haber") return { pres: ["", "", "hay", "", "", ""], indef: HABER.indef, imperf: HABER.imperf, fut: HABER.fut, cond: HABER.cond, subj: HABER.subj, part: "habido" };
  const base = inf.replace(/se$/, ""), root = base.slice(0, -2), cls = noAccent(base.slice(-2));
  const [first, , ir2] = [change.split("-")[0], 0, change === "ie-i" || change === "i"];
  const bend = (r) => (first === "ie" ? (r === "adquir" ? "adquier" : last(r, "e", "ie")) : first === "ue" ? (r === "ol" ? "huel" : last(r, "o", "ue")) : first === "i" ? last(r, "e", "i") : first === "í" ? r.slice(0, -1) + "í" : first === "ú" ? r.slice(0, -1) + "ú" : first === "y" ? r + "y" : r);
  const weak = ir2 ? last(root, "e", "i") : root;
  const yoCons = (r) => (cls === "ar" ? r : /[aeiou]c$/.test(r) ? r.slice(0, -1) + "zc" : /c$/.test(r) ? r.slice(0, -1) + "z" : /gu$/.test(r) ? r.slice(0, -1) : /g$/.test(r) ? r.slice(0, -1) + "j" : r);
  const b = bend(root), E = cls === "ar" ? ["o", "as", "a", "amos", "áis", "an"] : cls === "er" ? ["o", "es", "e", "emos", "éis", "en"] : ["o", "es", "e", "imos", "ís", "en"];
  let pres = [yoCons(b), b, b, root, root, b].map((r, i) => r + E[i]);
  if (YO[base]) pres[0] = YO[base];
  if (base === "freír") pres = ["frío", "fríes", "fríe", "freímos", "freís", "fríen"];
  if (base === "huir") pres[4] = "huis";
  const ortho = (r) => (cls !== "ar" ? r : /c$/.test(r) ? r.slice(0, -1) + "qu" : /g$/.test(r) ? r + "u" : /z$/.test(r) ? r.slice(0, -1) + "c" : r);
  let indef;
  if (STRONG[base]) { const s = STRONG[base]; indef = [s + "e", s + "iste", s + "o", s + "imos", s + "isteis", s + (/j$/.test(s) ? "eron" : "ieron")]; }
  else if (cls === "ar") indef = [ortho(root) + "é", root + "aste", root + "ó", root + "amos", root + "asteis", root + "aron"];
  else if (base === "freír") indef = ["freí", "freíste", "frio", "freímos", "freísteis", "frieron"];
  else if (/[aeo]$/.test(root)) indef = [root + "í", root + "íste", root + "yó", root + "ímos", root + "ísteis", root + "yeron"];
  else if (first === "y") indef = [root + (base === "huir" ? "i" : "í"), root + "iste", root + "yó", root + "imos", root + "isteis", root + "yeron"];
  else indef = [root + "í", root + "iste", weak + "ió", root + "imos", root + "isteis", weak + "ieron"];
  const S = cls === "ar" ? ["e", "es", "e", "emos", "éis", "en"] : ["a", "as", "a", "amos", "áis", "an"];
  const yo = pres[0].slice(0, -1), same = YO[base] || first === "y" || first === "i";
  const plain = same ? yo : ortho(yoCons(cls === "ir" ? weak : root));
  let subj = [0, 1, 2, 3, 4, 5].map((i) => (i === 3 || i === 4 ? plain : ortho(yo)) + S[i]);
  if (base === "freír") subj = ["fría", "frías", "fría", "friamos", "friáis", "frían"];
  const fs = FUT[base] || base;
  return {
    pres, indef, subj, imperf: cls === "ar" ? ["aba", "abas", "aba", "ábamos", "abais", "aban"].map((e) => root + e) : ["ía", "ías", "ía", "íamos", "íais", "ían"].map((e) => root + e),
    fut: ["é", "ás", "á", "emos", "éis", "án"].map((e) => fs + e), cond: ["ía", "ías", "ía", "íamos", "íais", "ían"].map((e) => fs + e),
    part: PART[base] || (cls === "ar" ? root + "ado" : root + (/[aeo]$/.test(root) ? "ído" : "ido")),
  };
}

function gerund(base, indef) {
  if (base === "ir") return "yendo";
  if (base === "poder") return "pudiendo";
  if (base === "decir" || base === "contradecir") return base.replace("decir", "diciendo");
  const root = base.slice(0, -2);
  if (base.endsWith("ar")) return root + "ando";
  const t = indef[5];
  if (/yeron$/.test(t)) return t.replace(/eron$/, "endo");
  if (/ir$|ír$/.test(base) && /ieron$/.test(t)) return t.replace(/ieron$/, "iendo");
  return root + (/[aeo]$/.test(root) ? "yendo" : "iendo");
}

const cache = new Map();
/** Todas as formas de um verbo da lista: { gerund, part, t: { pres: [6], … } }. Células vazias = não se usa. */
export function conj(v) {
  if (cache.has(v.inf)) return cache.get(v.inf);
  const b = v.app ? fromApp(v.app) : fromRules(v.inf, v.change);
  const base = v.app ? old.baseInf(v.app.inf) : v.inf.replace(/se$/, "");
  const refl = /(ar|er|ir|ír)se$/.test(v.inf);
  const r = (b.gust ? base.slice(0, -2) + (base.endsWith("ar") ? "aron" : "ieron") : b.indef[5]).replace(/ron$/, "");
  const acc = noAccent(r).slice(0, -1) + "áéíóú"["aeiou".indexOf(noAccent(r).slice(-1))];
  const si = (x) => [r + x + "a", r + x + "as", r + x + "a", acc + x + "amos", r + x + "ais", r + x + "an"];
  const ra = si("r"), se = [r + "se", r + "ses", r + "se", acc + "semos", r + "seis", r + "sen"];
  const comp = (h) => h.map((x) => `${x} ${b.part}`);
  let t = { pres: b.pres, perf: comp(HABER.pres), indef: b.indef, imperf: b.imperf, plusc: comp(HABER.imperf), anterior: comp(HABER.indef), fut: b.fut, futp: comp(HABER.fut), cond: b.cond, condc: comp(HABER.cond), subj: b.subj, subjperf: comp(HABER.subj), subjimp: ra, subjimp2: se, subjplusc: comp(HABER.subjimp) };
  const impers = v.groups?.includes("imp");
  if (b.gust) for (const k in t) t[k] = t[k].map((_, i, l) => `${DAT[i]} ${l[2]}`);
  else if (impers) for (const k in t) t[k] = t[k].map((x, i) => (i === 2 ? x : ""));
  else if (refl) for (const k in t) t[k] = t[k].map((x, i) => `${PRON[i]} ${x}`);
  const noImp = b.gust || impers || v.inf === "soler" || old.NO_IMPERATIVE.some((x) => old.baseInf(x) === base && !refl);
  if (noImp) { t.imp = Array(6).fill(""); t.impn = Array(6).fill(""); }
  else {
    const tu = b.tu || b.pres[2], vos = base.slice(0, -1) + "d";
    const plain = ["", tu, b.subj[2], b.subj[3], vos, b.subj[5]];
    t.imp = !refl ? plain : ["", attach(tu, "te"), attach(plain[2], "se"), attach(plain[3].slice(0, -1), "nos"), base === "ir" ? "idos" : attach(vos.slice(0, -1).replace(/([aei])$/, (_, c) => ({ a: "á", e: "é", i: "í" })[c]), "os"), attach(plain[5], "se")];
    t.impn = ["", 1, 2, 3, 4, 5].map((i) => (i ? `no ${refl ? PRON[i] + " " : ""}${b.subj[i]}` : ""));
    if (v.inf === "irse") t.imp[3] = "vámonos"; else if (v.inf === "ir") t.imp[3] = "vamos";
  }
  if (v.inf === "soler") for (const k in t) if (!["pres", "imperf", "perf", "subj"].includes(k)) t[k] = Array(6).fill("");
  const g = gerund(base, b.gust ? [,,,,, r + "ron"] : b.indef);
  const out = { gerund: refl ? attach(g, "se") : g, part: b.part, t };
  cache.set(v.inf, out);
  return out;
}

const seen = new Set();
/** Verbos da Biblioteca (sem repetições) e os novos, em ordem alfabética. */
export const ALL_VERBS = [
  ...[...VERBS, ...REFLEXIVE_VERBS].map((v) => { const inf = v.inf.replace(/ \(.*\)$/, ""); return { inf, pt: v.es.replace(/\s*\(.*\)$/, ""), level: v.level, ex: v.ex, exPt: v.exEs, app: v, groups: [], prep: "" }; })
    .filter((v) => !/ /.test(v.inf) && !seen.has(v.inf) && seen.add(v.inf)),
  ...NEW_VERBS.filter((v) => !seen.has(v.inf)),
].sort((a, b) => a.inf.localeCompare(b.inf, "es"));
export const verbOf = (inf) => ALL_VERBS.find((v) => v.inf === inf);
