/* --- PRONUNCIACIÓN (reconocimiento de voz) --- */

/* ============================================================
   RELOJ INTERACTIVO
   (Nueva herramienta añadida como capa adicional — no sustituye
   el vocabulario de "La hora" ni ningún otro contenido existente)
   ============================================================ */

export const ES_HOUR_WORDS = ["", "una", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce"];
export const ES_UNITS = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
export const ES_TEENS = ["diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve"];
export const ES_TENS = { 2: "veinte", 3: "treinta", 4: "cuarenta", 5: "cincuenta" };

// Transcripción fonética de una palabra suelta, con las mismas reglas que
// se usan en todo el resto de la app (Vocabulario, Verbos...): "v" suena
// como "b", "ll" como "ly", "ñ" como "ni", "qu"/"c" delante de a/o/u como
// "k", y "c" delante de e/i (con o sin tilde) como "z" — nunca como "s".
export function esPhonWord(w) {
  if (w === "y") return "i"; // "y" de conjunción suena como "i"
  const s = w.toLowerCase();
  const ACCENTS = { á: "a", é: "e", í: "i", ó: "o", ú: "u" };
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i], next = s[i + 1];
    if (c === "q" && next === "u") { out += "k"; i++; continue; }
    if (c === "c") { out += (next === "e" || next === "é" || next === "i" || next === "í") ? "z" : "k"; continue; }
    if (c === "v") { out += "b"; continue; }
    if (c === "ñ") { out += "ni"; continue; }
    if (c === "l" && next === "l") { out += "ly"; i++; continue; }
    out += ACCENTS[c] || c;
  }
  return out;
}
export function esPhon(phrase) {
  return phrase.split(" ").map(esPhonWord).join(" ");
}

export function esMinuteWords(n) {
  if (n < 10) return ES_UNITS[n];
  if (n < 20) return ES_TEENS[n - 10];
  const t = Math.floor(n / 10), u = n % 10;
  if (u === 0) return ES_TENS[t];
  if (t === 2) return `veinti${ES_UNITS[u]}`;
  return `${ES_TENS[t]} y ${ES_UNITS[u]}`;
}

export function esPeriodLabel(hour24) {
  return hour24 < 12
    ? { es: "de la mañana", pt: "da manhã" }
    : hour24 < 20
    ? { es: "de la tarde", pt: "da tarde" }
    : { es: "de la noche", pt: "da noite" };
}

// Genera la frase de la hora en español (gramática real: "es la una" en
// singular solo para la 1 en punto; "son las..." en plural para el resto;
// minutos hasta 30 con "y", y de 31 a 59 con "menos" contando desde la
// hora siguiente, tal como se enseña tradicionalmente en español).
export function timePhrase(hour24, minute) {
  if (minute === 0 && hour24 % 12 === 0) {
    const isMidnight = hour24 === 0;
    const word = isMidnight ? "medianoche" : "mediodía";
    const wordPt = isMidnight ? "meia-noite" : "meio-dia";
    return { fr: `Es ${word}.`, ph: esPhon(`es ${word}.`), es: `É ${wordPt}.` };
  }

  if (minute > 30) {
    let nextH24 = hour24 + 1;
    if (nextH24 === 24) nextH24 = 0;
    const remaining = 60 - minute;
    const minWord = remaining === 15 ? "cuarto" : esMinuteWords(remaining);
    const minWordPt = remaining === 15 ? "um quarto" : `${remaining} minutos`;

    if (nextH24 % 12 === 0) {
      const isMidnight = nextH24 === 0;
      const word = isMidnight ? "medianoche" : "mediodía";
      const wordPt = isMidnight ? "meia-noite" : "meio-dia";
      return {
        fr: `Es ${word} menos ${minWord}.`,
        ph: esPhon(`es ${word} menos ${minWord}.`),
        es: `É ${wordPt} menos ${minWordPt}.`,
      };
    }
    let nextH12 = nextH24 % 12;
    if (nextH12 === 0) nextH12 = 12;
    const period = esPeriodLabel(nextH24);
    const verb = nextH12 === 1 ? "Es la" : "Son las";
    return {
      fr: `${verb} ${ES_HOUR_WORDS[nextH12]} menos ${minWord} ${period.es}.`,
      ph: esPhon(`${verb} ${ES_HOUR_WORDS[nextH12]} menos ${minWord} ${period.es}.`),
      es: `${nextH12 === 1 ? "É uma hora" : `São ${nextH12} horas`} menos ${minWordPt} ${period.pt}.`,
    };
  }

  let h12 = hour24 % 12;
  if (h12 === 0) h12 = 12;
  const period = esPeriodLabel(hour24);
  const verb = h12 === 1 ? "Es la" : "Son las";

  let minPart = "", minPartPt = "";
  if (minute === 15) { minPart = " y cuarto"; minPartPt = " e um quarto"; }
  else if (minute === 30) { minPart = " y media"; minPartPt = " e meia"; }
  else if (minute > 0) {
    minPart = ` y ${esMinuteWords(minute)}`;
    minPartPt = ` e ${minute} minutos`;
  }

  return {
    fr: `${verb} ${ES_HOUR_WORDS[h12]}${minPart} ${period.es}.`,
    ph: esPhon(`${verb} ${ES_HOUR_WORDS[h12]}${minPart} ${period.es}.`),
    es: `${h12 === 1 ? "É uma hora" : `São ${h12} horas`}${minPartPt} ${period.pt}.`,
  };
}
