/** Sílabas, acento e transcrição (fonêmica, espanhol da Espanha). Usado no conjugador e no vocabulário. */
const V = "aeiouáéíóúü", STRONG = "aeoáéóíú", ACC = "áéíóú", PLAIN = "aeiou";
const isV = (c) => !!c && V.includes(c);
const ONSET = /^(?:[pbcfgkt]l|[pbcfgktd]r|ch|ll|rr|qu)$/;
export const noAccent = (s) => s.replace(/[áéíóú]/g, (c) => PLAIN[ACC.indexOf(c)]);
/** Núcleos vocálicos: [início, fim] de cada sílaba, sem o u mudo de que/gui. */
function nuclei(w) {
  const out = [];
  for (let i = 0; i < w.length; i++) {
    if (!isV(w[i])) continue;
    if (w[i] === "u" && ((w[i - 1] === "q") || (w[i - 1] === "g" && "eiéí".includes(w[i + 1] || "-")))) continue;
    let j = i;
    while (isV(w[j + 1]) && !(STRONG.includes(w[j]) && STRONG.includes(w[j + 1])) && !(w[j] === w[j + 1])) j++;
    out.push([i, j]); i = j;
  }
  return out;
}
/** Vogal tônica dentro de um núcleo: a acentuada, a forte ou, se só há fracas, a última. */
function peak(w, [a, b]) {
  for (let i = a; i <= b; i++) if (ACC.includes(w[i])) return i;
  for (let i = a; i <= b; i++) if ("aeo".includes(w[i])) return i;
  return b;
}
const defaultStress = (w, n) => peak(w, n.length === 1 ? n[0] : /[aeiouáéíóúns]$/.test(w) ? n[n.length - 2] : n[n.length - 1]);
/** Posição da vogal tônica. */
export function stressAt(word) {
  const w = word.toLowerCase();
  const k = [...w].findIndex((c) => ACC.includes(c));
  if (k >= 0) return k;
  const n = nuclei(w);
  return n.length ? defaultStress(w, n) : -1;
}
/** Junta pronomes ao verbo e repõe o acento só quando a regra pede: levanta + te = levántate; ve + te = vete. */
export function attach(form, clitic) {
  const at = stressAt(form);
  const w = noAccent(form) + clitic;
  if (defaultStress(w, nuclei(w)) === at) return w;
  return w.slice(0, at) + ACC[PLAIN.indexOf(w[at])] + w.slice(at + 1);
}
export function syllables(word) {
  const w = word.toLowerCase(), n = nuclei(w), cut = [0];
  for (let i = 0; i + 1 < n.length; i++) {
    const a = n[i][1] + 1, b = n[i + 1][0];
    let from = b;
    const c = w.slice(a, b);
    if (c.length === 1) from = a;
    else if (c.length > 1) from = ONSET.test(c.slice(-2)) || /^[qg]u$/.test(c.slice(-2)) ? b - 2 : b - 1;
    cut.push(from);
  }
  return cut.map((c, i) => w.slice(c, cut[i + 1]));
}
function sounds(syl, prev) {
  let o = "";
  for (let i = 0; i < syl.length; i++) {
    const c = syl[i], d = syl[i + 1] || "", soft = "eiéí".includes(d) && d;
    if (c === "c" && d === "h") { o += "tʃ"; i++; }
    else if (c === "l" && d === "l") { o += "ʎ"; i++; }
    else if (c === "r" && d === "r") { o += "r"; i++; }
    else if (c === "q") { o += "k"; i++; }
    else if (c === "g" && d === "u" && "eiéí".includes(syl[i + 2] || "-")) { o += "ɡ"; i++; }
    else if (c === "c") o += soft ? "θ" : "k";
    else if (c === "z") o += "θ";
    else if (c === "g") o += soft ? "x" : "ɡ";
    else if (c === "j") o += "x";
    else if (c === "h") continue;
    else if (c === "v") o += "b";
    else if (c === "ñ") o += "ɲ";
    else if (c === "x") o += "ks";
    else if (c === "y") o += d ? "ʝ" : i ? "i̯" : "i";
    else if (c === "r") o += i === 0 && (!prev || /[nls]$/.test(prev)) ? "r" : "ɾ";
    else if ("iuü".includes(c) && isV(d)) o += c === "i" ? "j" : "w";
    else if ("iu".includes(c) && "aeoáéó".includes(syl[i - 1] || "-") && !/[qg]/.test(syl[i - 2] || "-")) o += c + "̯";
    else o += noAccent(c === "ü" ? "w" : c);
  }
  return o;
}
const WEAK = new Set("el la los las un una de del al a en con que y o me te se le les nos por lo mi su si".split(" "));
export function ipa(text) {
  return "/" + text.toLowerCase().replace(/[^\p{L}\s]/gu, "").split(/\s+/).filter(Boolean).map((w) => {
    const s = syllables(w), at = stressAt(w);
    let pos = 0;
    return s.map((x, i) => { const inside = at >= pos && at < pos + x.length; pos += x.length; return (inside && s.length > 1 && !WEAK.has(w) ? "ˈ" : "") + sounds(x, s[i - 1]); }).join("");
  }).join(" ") + "/";
}
