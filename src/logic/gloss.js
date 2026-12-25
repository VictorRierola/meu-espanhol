import { VERBS } from "../data/verbs.js";
import { VOCAB } from "../data/vocab.js";
import { participio } from "./conjugation.js";
import { PERSONS, TENSES, baseInf } from "./tenses.js";
import { clean, vocabAnswers } from "./text.js";

/** Dicionário de toque: forma → tradução. Criado só quando a primeira palavra é tocada. */
let dict = null;
const SMALL = { el: "o", la: "a; ela", los: "os", las: "as", lo: "o, isso", un: "um", una: "uma", unos: "uns", unas: "umas", al: "ao", del: "do", de: "de", en: "em", a: "a, para", y: "e", e: "e", o: "ou", u: "ou", que: "que", se: "se", me: "me", te: "te", le: "lhe, a ele, a ela", les: "lhes, a eles", nos: "nos", os: "vocês (objeto)", con: "com", sin: "sem", por: "por", para: "para", su: "seu, dele, dela", sus: "seus, deles", mi: "meu, minha", mis: "meus, minhas", tu: "seu, teu", tus: "seus, teus", más: "mais", muy: "muito (com adjetivo)", pero: "mas", si: "se", sí: "sim", no: "não", ya: "já", cuando: "quando", como: "como", este: "este", esta: "esta", ese: "esse", esa: "essa", eso: "isso", esto: "isto", desde: "desde", hasta: "até", entre: "entre", sobre: "sobre", yo: "eu", tú: "você", él: "ele", ella: "ela", ellos: "eles", ellas: "elas", usted: "o senhor, a senhora", nosotros: "nós", hay: "há, tem", fue: "foi", era: "era", también: "também", porque: "porque", donde: "onde", quien: "quem", todo: "tudo, todo", todos: "todos", toda: "toda", todas: "todas", otro: "outro", otra: "outra", cada: "cada", mucho: "muito", mucha: "muita", muchos: "muitos", muchas: "muitas", algo: "algo", nada: "nada", nadie: "ninguém", nunca: "nunca", siempre: "sempre", después: "depois", antes: "antes", ahora: "agora", aunque: "embora", mientras: "enquanto", nuestro: "nosso", nuestra: "nossa" };
function build() {
  dict = new Map();
  const put = (k, v) => {
    if (!k) return;
    const have = dict.get(k);
    if (!have) dict.set(k, [v]);
    else if (have.length < 2 && have.every((h) => h.es !== v.es)) have.push(v);
  };
  Object.entries(SMALL).forEach(([k, pt]) => put(k, { es: k, pt }));
  const COMPOUND = ["perfectoCompuesto", "pluscuamperfecto"];
  const verbs = VERBS.filter((v) => !v.inf.includes(" ")).concat(VERBS.filter((v) => / \(/.test(v.inf)));
  for (const v of verbs) {
    put(baseInf(v.inf), { es: baseInf(v.inf), pt: v.es });
    put(clean(participio(v)), { es: baseInf(v.inf), pt: v.es, form: "particípio" });
    for (const t of TENSES) if (t.forms && !COMPOUND.includes(t.id)) {
      let pt; try { pt = t.pt(v); } catch { pt = []; }
      t.forms(v).forEach((f, i) => { if (f) put(clean(f).split(" ").pop(), { es: baseInf(v.inf), pt: v.es, form: `${t.label.toLowerCase()}, ${PERSONS[i]}${pt[i] ? `: ${pt[i]}` : ""}` }); });
    }
  }
  for (const v of VOCAB) for (const a of vocabAnswers(v.fr)) {
    if (a.includes(" ")) continue;
    put(a, { es: v.fr, pt: v.es });
    put(/[aeiouáéó]$/.test(a) ? a + "s" : a.endsWith("z") ? a.slice(0, -1) + "ces" : a + "es", { es: v.fr, pt: v.es });
    if (/o$/.test(a) && !/^(el|la) /.test(v.fr)) { put(a.slice(0, -1) + "a", { es: v.fr, pt: v.es }); put(a.slice(0, -1) + "as", { es: v.fr, pt: v.es }); }
  }
}
export function lookup(word) { if (!dict) build(); return dict.get(clean(word)) || []; }
