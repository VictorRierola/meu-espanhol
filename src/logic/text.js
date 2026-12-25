/** Comparação de respostas digitadas. */
export const stripAccents = (s) => s.replace(/ñ/g, "\u0001").replace(/Ñ/g, "\u0001").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u0001/g, "ñ");
export const clean = (s) => s.toLowerCase().normalize("NFC").replace(/[¿?¡!.,;:«»"“”…()]/g, " ").replace(/[’']/g, "").replace(/\s+/g, " ").trim();

const ARTICLE = /^(el|la|los|las|un|una|unos|unas) /;
/** "el/la médico/a" → ["el médico", "la médica"]; sem barra, devolve só a própria entrada. */
export function variants(entry) {
  const base = entry.replace(/\([^)]*\)/g, " ").replace(/\.\.\.|…/g, " ").replace(/\s+/g, " ").trim();
  return [...new Set(base.split(" / ").flatMap((part) => [0, 1].map((g) => part.split(" ").map((tok) => {
    const m = tok.match(/^(\p{L}+)\/(\p{L}+)$/u);
    if (!m) return tok;
    if (!g) return m[1];
    return m[2] === "a" ? (/[oe]$/.test(m[1]) ? m[1].slice(0, -1) : m[1]) + "a" : m[2];
  }).join(" "))))];
}
/** Formas aceitas ao digitar: todas as variantes, com ou sem o artigo. */
export function vocabAnswers(entry) {
  const out = new Set(variants(entry).map(clean));
  [...out].forEach((a) => { if (ARTICLE.test(a) && a.split(" ").length === 2) out.add(a.replace(ARTICLE, "")); });
  return [...out].filter(Boolean);
}
/** O que a voz lê: "médico, médica" em vez de "médico barra a". */
export const spoken = (text) => (text.includes("/") ? variants(text).join(", ") : text.replace(/\([^)]*\)/g, " ").replace(/\.\.\./g, " "));

/** "ok" · "accent" (só faltou acento) · "no". Com strict, acento conta como erro, mas é explicado. */
export function checkTyped(value, accepted) {
  const v = clean(value);
  const list = accepted.map(clean);
  if (list.includes(v)) return "ok";
  const bare = stripAccents(v);
  if (list.some((a) => stripAccents(a) === bare)) return "accent";
  return "no";
}

const shuffleOnce = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const shuffle = (list) => shuffleOnce([...list]);
export const sample = (list, n) => shuffle(list).slice(0, n);
export const pick = (list) => list[Math.floor(Math.random() * list.length)];

/** Troca a primeira aparição exata de `form` por uma lacuna; null se não aparece como palavra inteira. */
export function blank(sentence, form) {
  const esc = form.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(^|[^\\p{L}])(${esc})(?=$|[^\\p{L}])`, "iu");
  const m = sentence.match(re);
  if (!m) return null;
  const at = m.index + m[1].length;
  return { text: `${sentence.slice(0, at)}___${sentence.slice(at + m[2].length)}`, found: m[2] };
}
