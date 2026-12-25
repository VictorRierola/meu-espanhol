// Conjugação de apoio em português do Brasil: eu, você, ele/ela, nós, vocês, eles/elas.
// Serve só para mostrar a tradução ao lado das formas espanholas.
// Parte do infinitivo (v.es) e da 1ª pessoa do presente (v.esForms.je), que já traz
// as irregularidades de raiz (faço, durmo, consigo, passeio…).

const PERFEITO = {
  ser: "fui foi foi fomos foram", ir: "fui foi foi fomos foram", estar: "estive esteve esteve estivemos estiveram",
  ter: "tive teve teve tivemos tiveram", fazer: "fiz fez fez fizemos fizeram", poder: "pude pôde pôde pudemos puderam",
  querer: "quis quis quis quisemos quiseram", saber: "soube soube soube soubemos souberam", dizer: "disse disse disse dissemos disseram",
  ver: "vi viu viu vimos viram", dar: "dei deu deu demos deram", vir: "vim veio veio viemos vieram", "pôr": "pus pôs pôs pusemos puseram",
  propor: "propus propôs propôs propusemos propuseram", trazer: "trouxe trouxe trouxe trouxemos trouxeram",
};
const IMPERFEITO = {
  ser: "era era era éramos eram", ter: "tinha tinha tinha tínhamos tinham", vir: "vinha vinha vinha vínhamos vinham",
  "pôr": "punha punha punha púnhamos punham", propor: "propunha propunha propunha propúnhamos propunham",
};
const FUTURO_RAIZ = { fazer: "far", dizer: "dir", trazer: "trar", "pôr": "por" };
const SUBJUNTIVO = {
  ser: "seja seja seja sejamos sejam", estar: "esteja esteja esteja estejamos estejam", ir: "vá vá vá vamos vão",
  saber: "saiba saiba saiba saibamos saibam", querer: "queira queira queira queiramos queiram", dar: "dê dê dê demos deem",
};
const PARTICIPIO = {
  fazer: "feito", dizer: "dito", ver: "visto", "pôr": "posto", propor: "proposto", escrever: "escrito", abrir: "aberto",
  vir: "vindo", gastar: "gasto", pagar: "pago", morrer: "morrido",
};
const PRON = ["me ", "se ", "se ", "nos ", "se ", "se "];
const six = (s) => { const f = s.split(" "); return [f[0], f[1], f[2], f[3], f[4], f[4]]; };

/** Separa "se casar", "pentear-se", "sair de casa", "tomar banho", "perder (um jogo)". */
export function ptParts(v) {
  let s = v.es.replace(/ \(.*?\)/g, "").split(/ \/ |, /)[0].trim();
  const refl = /^se /.test(s) || /^\S+-se\b/.test(s);
  s = s.replace(/^se /, "").replace(/-se\b/, "");
  const [base, ...rest] = s.split(" ");
  const eu = (v.esForms?.je || "").split(" / ")[0].replace(/^eu /, "").replace(/^me /, "").split(" ")[0];
  return { base, tail: rest.length ? " " + rest.join(" ") : "", refl, eu };
}
const cls = (b) => (b.endsWith("ar") ? "ar" : b.endsWith("ir") ? "ir" : "er");
const vowelEnd = (r) => /[aeiou]$/.test(r) && !/[gq]u$/.test(r);
// Mantém o som da raiz antes de -e: chegar → cheguei, trocar → troquei, começar → comecei.
const beforeE = (r) => r.replace(/ç$/, "c§").replace(/c$/, "qu").replace(/g$/, "gu").replace("c§", "c");
const wrap = (v, forms) => { if (v.inf === "doler") forms = forms.map(() => forms[2]); const { refl, tail } = ptParts(v); return forms.map((f, i) => (refl ? PRON[i] : "") + f + tail); };

export function ptPresente(v) {
  const f = v.esForms; if (!f) return null;
  const clean = (s) => s.split(" / ")[0].replace(/^(eu|você|ele|nós|eles) /, "");
  return [clean(f.je), clean(f.tu), clean(f.il), clean(f.nous), clean(f.ils), clean(f.ils)];
}
export function ptPerfeito(v) {
  const { base } = ptParts(v);
  if (PERFEITO[base]) return wrap(v, six(PERFEITO[base]));
  const r = base.slice(0, -2), c = cls(base), h = vowelEnd(r);
  if (c === "ar") return wrap(v, [beforeE(r) + "ei", r + "ou", r + "ou", r + "amos", r + "aram", r + "aram"]);
  if (c === "er") return wrap(v, [r + (base === "doer" ? "í" : "i"), r + "eu", r + "eu", r + "emos", r + "eram", r + "eram"]);
  if (base === "rir") return wrap(v, six("ri riu riu rimos riram"));
  const i = h ? "í" : "i";
  return wrap(v, [r + i, r + "iu", r + "iu", r + i + "mos", r + i + "ram", r + i + "ram"]);
}
export function ptImperfeito(v) {
  const { base } = ptParts(v);
  if (IMPERFEITO[base]) return wrap(v, six(IMPERFEITO[base]));
  const r = base.slice(0, -2);
  if (cls(base) === "ar") return wrap(v, [r + "ava", r + "ava", r + "ava", r + "ávamos", r + "avam", r + "avam"]);
  const i = vowelEnd(r) ? "í" : "i";
  return wrap(v, [r + i + "a", r + i + "a", r + i + "a", r + "íamos", r + i + "am", r + i + "am"]);
}
export function ptFuturo(v) {
  const { base } = ptParts(v); const s = FUTURO_RAIZ[base] || base;
  return wrap(v, [s + "ei", s + "á", s + "á", s + "emos", s + "ão", s + "ão"]);
}
export function ptCondicional(v) {
  const { base } = ptParts(v); const s = FUTURO_RAIZ[base] || base;
  return wrap(v, [s + "ia", s + "ia", s + "ia", s + "íamos", s + "iam", s + "iam"]);
}
export function ptParticipio(v) {
  const { base } = ptParts(v);
  if (PARTICIPIO[base]) return PARTICIPIO[base];
  const r = base.slice(0, -2);
  return r + (cls(base) === "ar" ? "ado" : vowelEnd(r) ? "ído" : "ido");
}
export function ptSubjuntivo(v) {
  const { base, eu } = ptParts(v);
  if (SUBJUNTIVO[base]) return wrap(v, six(SUBJUNTIVO[base]));
  const c = cls(base), root = base.slice(0, -2);
  const strong = eu.endsWith("o") ? eu.slice(0, -1) : root;
  if (c === "ar") {
    const s = beforeE(strong), n = beforeE(root);
    return wrap(v, [s + "e", s + "e", s + "e", n + "emos", s + "em", s + "em"]);
  }
  const s = base === "doer" ? "do" : strong, n = s.replace("ú", "u").replace("í", "i");
  return wrap(v, [s + "a", s + "a", s + "a", n + "amos", s + "am", s + "am"]);
}
export function ptMaisQuePerfeito(v) {
  const { refl, tail } = ptParts(v), p = ptParticipio(v);
  return ["tinha", "tinha", "tinha", "tínhamos", "tinham", "tinham"].map((h, i) => (refl ? PRON[i] : "") + h + " " + p + tail);
}
export const ptImperativo = (v) => ptSubjuntivo(v)[1];
