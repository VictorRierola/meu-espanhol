import { PRESENT_EXAMPLES } from "../data/examples-presente.js";
import { IMPERATIVO_EXAMPLES, TENSE_EXAMPLES } from "../data/examples-tiempos.js";
import * as es from "./conjugation.js";
import * as pt from "./conjugation-pt.js";

/** Todos os tempos do app num só lugar: rótulo, formas em espanhol e português, frases e tema de teoria. */
export const TENSES = [
  { id: "present", label: "Presente", skill: "presente", topic: "presente-indicativo", level: "A1", forms: (v) => es.PRONOUN_KEYS.map((k) => v.forms[k]), pt: pt.ptPresente },
  { id: "perfectoCompuesto", label: "Pretérito perfecto", skill: "preterito-perfecto", topic: "preterito-perfecto-compuesto", level: "A2", forms: es.perfectoCompuesto, pt: pt.ptPerfeito },
  { id: "indefinido", label: "Pretérito indefinido", skill: "indefinido-imperfecto", topic: "preterito-indefinido", level: "A2", forms: es.indefinido, pt: pt.ptPerfeito },
  { id: "imperfecto", label: "Pretérito imperfecto", skill: "indefinido-imperfecto", topic: "preterito-imperfecto", level: "A2", forms: es.imperfecto, pt: pt.ptImperfeito },
  { id: "futuro", label: "Futuro", skill: "futuro", topic: "futuro", level: "A2", forms: es.futuro, pt: pt.ptFuturo },
  { id: "imperativo", label: "Imperativo", skill: "imperativo", topic: "imperativo", level: "A2" },
  { id: "pluscuamperfecto", label: "Pluscuamperfecto", skill: "pluscuamperfecto", topic: "pluscuamperfecto", level: "B1", forms: es.pluscuamperfecto, pt: pt.ptMaisQuePerfeito },
  { id: "condicional", label: "Condicional", skill: "condicional", topic: "condicional", level: "B1", forms: es.condicional, pt: pt.ptCondicional },
  { id: "subjuntivo", label: "Subjuntivo presente", skill: "subjuntivo-presente", topic: "subjuntivo-presente", level: "B1", forms: es.subjuntivo, pt: pt.ptSubjuntivo },
];
export const TENSE_BY_ID = Object.fromEntries(TENSES.map((t) => [t.id, t]));
export const PERSONS = ["yo", "tú", "él, ella, usted", "nosotros", "vosotros", "ellos, ustedes"];
export const VOSOTROS = 4;

/** As seis frases de exemplo (es/pt) de um verbo num tempo; [] se não houver. */
export function examplesFor(verb, tenseId) {
  if (tenseId === "imperativo") return [];
  const src = tenseId === "present" ? PRESENT_EXAMPLES : TENSE_EXAMPLES[tenseId];
  return (src && src[verb.inf]) || [];
}
export const imperativeExamples = (verb) => IMPERATIVO_EXAMPLES[verb.inf];
export const { imperativoAfirmativo, imperativoNegativo, baseInf, NO_IMPERATIVE, isGustarLike } = es;
export const { ptImperativo } = pt;
