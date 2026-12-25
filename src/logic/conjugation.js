/* --- VERBOS --- */
// ===== Motor de conjugación española =====
// Cubre: presente (ya existía en v.forms), pretérito indefinido, pretérito
// imperfecto, pretérito perfecto compuesto, pluscuamperfecto, futuro,
// condicional, subjuntivo presente e imperativo (tú, afirmativo/negativo).

export function baseInf(inf) {
  // quita anotaciones tipo "salir de casa", "sentirse (emoción)", "perder (un partido)"
  let s = inf.replace("·", "").replace(/ \(.*\)$/, "").replace(/^salir de casa$/, "salir")
    .replace(/^trabajar en equipo$/, "trabajar").replace(/^reservar \(viaje\)$/, "reservar")
    .replace(/^deber \(dinero\)$/, "deber").replace(/^perder \(un partido\)$/, "perder")
    .replace(/^cumplir \(un plazo\)$/, "cumplir").replace(/^sentirse \(emoción\)$/, "sentirse");
  // quita el "-se" reflexivo final para poder conjugar sobre la raíz real
  // (casarse -> casar, despertarse -> despertar, sentirse -> sentir...)
  if (s.endsWith("se") && /(ar|er|ir|ír)se$/.test(s)) s = s.slice(0, -2);
  return s;
}
export function isReflexiveVerb(v) {
  const raw = v.inf.replace(/ \(.*\)$/, "");
  return /(ar|er|ir|ír)se$/.test(raw);
}

export const IRREGULAR_INDEFINIDO = {
  ser: ["fui","fuiste","fue","fuimos","fuisteis","fueron"],
  ir: ["fui","fuiste","fue","fuimos","fuisteis","fueron"],
  estar: ["estuve","estuviste","estuvo","estuvimos","estuvisteis","estuvieron"],
  tener: ["tuve","tuviste","tuvo","tuvimos","tuvisteis","tuvieron"],
  poder: ["pude","pudiste","pudo","pudimos","pudisteis","pudieron"],
  poner: ["puse","pusiste","puso","pusimos","pusisteis","pusieron"],
  saber: ["supe","supiste","supo","supimos","supisteis","supieron"],
  querer: ["quise","quisiste","quiso","quisimos","quisisteis","quisieron"],
  hacer: ["hice","hiciste","hizo","hicimos","hicisteis","hicieron"],
  venir: ["vine","viniste","vino","vinimos","vinisteis","vinieron"],
  decir: ["dije","dijiste","dijo","dijimos","dijisteis","dijeron"],
  dar: ["di","diste","dio","dimos","disteis","dieron"],
  ver: ["vi","viste","vio","vimos","visteis","vieron"],
  andar: ["anduve","anduviste","anduvo","anduvimos","anduvisteis","anduvieron"],
  conducir: ["conduje","condujiste","condujo","condujimos","condujisteis","condujeron"],
  oír: ["oí","oíste","oyó","oímos","oísteis","oyeron"],
  leer: ["leí","leíste","leyó","leímos","leísteis","leyeron"],
  creer: ["creí","creíste","creyó","creímos","creísteis","creyeron"],
  construir: ["construí","construiste","construyó","construimos","construisteis","construyeron"],
  dormir: ["dormí","dormiste","durmió","dormimos","dormisteis","durmieron"],
  morir: ["morí","moriste","murió","morimos","moristeis","murieron"],
  sentir: ["sentí","sentiste","sintió","sentimos","sentisteis","sintieron"],
  sentirse: ["sentí","sentiste","sintió","sentimos","sentisteis","sintieron"],
  seguir: ["seguí","seguiste","siguió","seguimos","seguisteis","siguieron"],
  elegir: ["elegí","elegiste","eligió","elegimos","elegisteis","eligieron"],
  competir: ["competí","competiste","compitió","competimos","competisteis","compitieron"],
  vestirse: ["vestí","vestiste","vistió","vestimos","vestisteis","vistieron"],
  vestir: ["vestí","vestiste","vistió","vestimos","vestisteis","vistieron"],
  reírse: ["reí","reíste","rio","reímos","reísteis","rieron"],
  reír: ["reí","reíste","rio","reímos","reísteis","rieron"],
  jugar: ["jugué","jugaste","jugó","jugamos","jugasteis","jugaron"],
  llegar: ["llegué","llegaste","llegó","llegamos","llegasteis","llegaron"],
  pagar: ["pagué","pagaste","pagó","pagamos","pagasteis","pagaron"],
  buscar: ["busqué","buscaste","buscó","buscamos","buscasteis","buscaron"],
  aparcar: ["aparqué","aparcaste","aparcó","aparcamos","aparcasteis","aparcaron"],
  explicar: ["expliqué","explicaste","explicó","explicamos","explicasteis","explicaron"],
  cruzar: ["crucé","cruzaste","cruzó","cruzamos","cruzasteis","cruzaron"],
  empezar: ["empecé","empezaste","empezó","empezamos","empezasteis","empezaron"],
  abrazar: ["abracé","abrazaste","abrazó","abrazamos","abrazasteis","abrazaron"],
  delegar: ["delegué","delegaste","delegó","delegamos","delegasteis","delegaron"],
  destacar: ["destaqué","destacaste","destacó","destacamos","destacasteis","destacaron"],
  garantizar: ["garanticé","garantizaste","garantizó","garantizamos","garantizasteis","garantizaron"],
  matizar: ["maticé","matizaste","matizó","matizamos","matizasteis","matizaron"],
  profundizar: ["profundicé","profundizaste","profundizó","profundizamos","profundizasteis","profundizaron"],
  reivindicar: ["reivindiqué","reivindicaste","reivindicó","reivindicamos","reivindicasteis","reivindicaron"],
};

export const IRREGULAR_FUT_STEM = {
  tener: "tendr", poder: "podr", poner: "pondr", saber: "sabr", querer: "querr",
  hacer: "har", venir: "vendr", salir: "saldr", decir: "dir",
  // oír/reír conservan la raíz regular en futuro/condicional, pero SIN la tilde
  // del infinitivo (esa tilde solo existe para marcar el hiato en "oír"/"reír";
  // al añadir la terminación, el acento tónico pasa a la terminación y la
  // tilde de la raíz se pierde: "oiré", no "oíré"; "reiré", no "reíré").
  oír: "oir", reír: "reir",
};

export const IRREGULAR_PARTICIPLE = {
  hacer: "hecho", decir: "dicho", ver: "visto", poner: "puesto", escribir: "escrito",
  abrir: "abierto", romper: "roto", romperse: "roto", volver: "vuelto", morir: "muerto", envolver: "envuelto",
  oír: "oído", reír: "reído", leer: "leído", creer: "creído",
};

export const IRREGULAR_IMPERFECTO = {
  ser: ["era","eras","era","éramos","erais","eran"],
  ir: ["iba","ibas","iba","íbamos","ibais","iban"],
  ver: ["veía","veías","veía","veíamos","veíais","veían"],
};

export const IRREGULAR_SUBJUNTIVO = {
  criar: ["críe","críes","críe","criemos","criéis","críen"],
  reunir: ["reúna","reúnas","reúna","reunamos","reunáis","reúnan"],
  ser: ["sea","seas","sea","seamos","seáis","sean"],
  estar: ["esté","estés","esté","estemos","estéis","estén"],
  ir: ["vaya","vayas","vaya","vayamos","vayáis","vayan"],
  dar: ["dé","des","dé","demos","deis","den"],
  saber: ["sepa","sepas","sepa","sepamos","sepáis","sepan"],
  reír: ["ría","rías","ría","riamos","riáis","rían"],
  reírse: ["ría","rías","ría","riamos","riáis","rían"],
  // verbos con cambio vocálico -ar/-er que en el subjuntivo NO mantienen el
  // diptongo en nosotros/vosotros (vuelven a la raíz plana: pensemos, no "piensemos")
  empezar: ["empiece","empieces","empiece","empecemos","empecéis","empiecen"],
  pensar: ["piense","pienses","piense","pensemos","penséis","piensen"],
  poder: ["pueda","puedas","pueda","podamos","podáis","puedan"],
  querer: ["quiera","quieras","quiera","queramos","queráis","quieran"],
  encontrar: ["encuentre","encuentres","encuentre","encontremos","encontréis","encuentren"],
  volver: ["vuelva","vuelvas","vuelva","volvamos","volváis","vuelvan"],
  cerrar: ["cierre","cierres","cierre","cerremos","cerréis","cierren"],
  recordar: ["recuerde","recuerdes","recuerde","recordemos","recordéis","recuerden"],
  entender: ["entienda","entiendas","entienda","entendamos","entendáis","entiendan"],
  probar: ["pruebe","pruebes","pruebe","probemos","probéis","prueben"],
  envolver: ["envuelva","envuelvas","envuelva","envolvamos","envolváis","envuelvan"],
  atravesar: ["atraviese","atravieses","atraviese","atravesemos","atraveséis","atraviesen"],
  aprobar: ["apruebe","apruebes","apruebe","aprobemos","aprobéis","aprueben"],
  perder: ["pierda","pierdas","pierda","perdamos","perdáis","pierdan"],
  volar: ["vuele","vueles","vuele","volemos","voléis","vuelen"],
  despertar: ["despierte","despiertes","despierte","despertemos","despertéis","despierten"],
  // verbos -ir con cambio e->ie / o->ue: en nosotros/vosotros usan la vocal
  // reducida (sintamos, durmamos...), ni la raíz plana ni el diptongo completo
  sentir: ["sienta","sientas","sienta","sintamos","sintáis","sientan"],
  dormir: ["duerma","duermas","duerma","durmamos","durmáis","duerman"],
  morir: ["muera","mueras","muera","muramos","muráis","mueran"],
  sugerir: ["sugiera","sugieras","sugiera","sugiramos","sugiráis","sugieran"],
  // verbos -car/-gar/-zar: cambio ortográfico c->qu, g->gu, z->c en todas
  // las personas (para mantener el mismo sonido delante de "e")
  llegar: ["llegue","llegues","llegue","lleguemos","lleguéis","lleguen"],
  buscar: ["busque","busques","busque","busquemos","busquéis","busquen"],
  jugar: ["juegue","juegues","juegue","juguemos","juguéis","jueguen"],
  pagar: ["pague","pagues","pague","paguemos","paguéis","paguen"],
  explicar: ["explique","expliques","explique","expliquemos","expliquéis","expliquen"],
  abrazar: ["abrace","abraces","abrace","abracemos","abracéis","abracen"],
  cruzar: ["cruce","cruces","cruce","crucemos","crucéis","crucen"],
  aparcar: ["aparque","aparques","aparque","aparquemos","aparquéis","aparquen"],
  delegar: ["delegue","delegues","delegue","deleguemos","deleguéis","deleguen"],
  destacar: ["destaque","destaques","destaque","destaquemos","destaquéis","destaquen"],
  garantizar: ["garantice","garantices","garantice","garanticemos","garanticéis","garanticen"],
  matizar: ["matice","matices","matice","maticemos","maticéis","maticen"],
  profundizar: ["profundice","profundices","profundice","profundicemos","profundicéis","profundicen"],
  reivindicar: ["reivindique","reivindiques","reivindique","reivindiquemos","reivindiquéis","reivindiquen"],
  // verbos impersonales / con clítico de objeto indirecto ya incluido en la
  // forma "je": van completos, sin pasar por el prepend de pronombre reflexivo
  gustar: ["me guste","te guste","le guste","nos guste","os guste","les guste"],
  doler: ["me duela","te duela","le duela","nos duela","os duela","les duela"],
};

export const IRREGULAR_IMPERATIVO_TU = {
  ser: "sé", ir: "ve", tener: "ten", venir: "ven", poner: "pon",
  salir: "sal", hacer: "haz", decir: "di",
};

// tú imperativo afirmativo de los verbos reflexivos: no basta con quitar "se "
// de v.forms.il y pegar "te" a ciegas (el acento escrito cambia de sitio al
// añadir la sílaba "-te", porque la palabra pasa a ser esdrújula/sobresdrújula).
// Las 17 formas están verificadas una a una. (llamar/levantar se añadieron
// después: sin esta entrada, el fallback automático generaba "llamate" y
// "levantate" sin tilde, una forma incorrecta.)
export const IRREGULAR_IMPERATIVO_TU_REFLEXIVO = {
  casar: "cásate", parecer: "parécete", sentir: "siéntete", reír: "ríete",
  matricular: "matricúlate", hospedar: "hospédate", reunir: "reúnete",
  despertar: "despiértate", vestir: "vístete", duchar: "dúchate",
  lavar: "lávate", peinar: "péinate", afeitar: "aféitate", romper: "rómpete",
  comprometer: "comprométete", llamar: "llámate", levantar: "levántate",
};

// Verbos como gustar: a pessoa que sente vai no pronome (me, te, le…) e o verbo
// concorda com a coisa: me gustó la película, me gustaron las películas.
export const GUSTAR_LIKE = ["gustar", "doler"];
export const isGustarLike = (v) => GUSTAR_LIKE.includes(v.inf);
const DATIVE = ["me ", "te ", "le ", "nos ", "os ", "les "];
const withDative = (forms) => DATIVE.map((p) => p + forms[2].replace(/^le /, ""));

export function verbClass(base) {
  if (base.endsWith("ar")) return "ar";
  if (base.endsWith("ir") || base.endsWith("ír")) return "ir";
  return "er";
}

export function indefinido(v) {
  if (isGustarLike(v)) return withDative(indefinido({ ...v, inf: v.inf + "·" }));
  const base = baseInf(v.inf);
  const reflexivo = isReflexiveVerb(v);
  const pron = ["me ", "te ", "se ", "nos ", "os ", "se "];
  if (IRREGULAR_INDEFINIDO[base]) {
    const forms = IRREGULAR_INDEFINIDO[base];
    return reflexivo ? forms.map((f, i) => pron[i] + f) : forms;
  }
  const root = base.slice(0, -2);
  const cls = verbClass(base);
  const forms = cls === "ar"
    ? [root+"é", root+"aste", root+"ó", root+"amos", root+"asteis", root+"aron"]
    : [root+"í", root+"iste", root+"ió", root+"imos", root+"isteis", root+"ieron"];
  return reflexivo ? forms.map((f, i) => pron[i] + f) : forms;
}

export function imperfecto(v) {
  if (isGustarLike(v)) return withDative(imperfecto({ ...v, inf: v.inf + "·" }));
  const base = baseInf(v.inf);
  const reflexivo = isReflexiveVerb(v);
  const pron = ["me ", "te ", "se ", "nos ", "os ", "se "];
  if (IRREGULAR_IMPERFECTO[base]) {
    const forms = IRREGULAR_IMPERFECTO[base];
    return reflexivo ? forms.map((f, i) => pron[i] + f) : forms;
  }
  const root = base.slice(0, -2);
  const cls = verbClass(base);
  const forms = cls === "ar"
    ? [root+"aba", root+"abas", root+"aba", root+"ábamos", root+"abais", root+"aban"]
    : [root+"ía", root+"ías", root+"ía", root+"íamos", root+"íais", root+"ían"];
  return reflexivo ? forms.map((f, i) => pron[i] + f) : forms;
}

export function futuro(v) {
  if (isGustarLike(v)) return withDative(futuro({ ...v, inf: v.inf + "·" }));
  const base = baseInf(v.inf);
  const stem = IRREGULAR_FUT_STEM[base] || base;
  const forms = [stem+"é", stem+"ás", stem+"á", stem+"emos", stem+"éis", stem+"án"];
  if (!isReflexiveVerb(v)) return forms;
  const pron = ["me ", "te ", "se ", "nos ", "os ", "se "];
  return forms.map((f, i) => pron[i] + f);
}

export function condicional(v) {
  if (isGustarLike(v)) return withDative(condicional({ ...v, inf: v.inf + "·" }));
  const base = baseInf(v.inf);
  const stem = IRREGULAR_FUT_STEM[base] || base;
  const forms = [stem+"ía", stem+"ías", stem+"ía", stem+"íamos", stem+"íais", stem+"ían"];
  if (!isReflexiveVerb(v)) return forms;
  const pron = ["me ", "te ", "se ", "nos ", "os ", "se "];
  return forms.map((f, i) => pron[i] + f);
}

export function participio(v) {
  const base = baseInf(v.inf);
  if (IRREGULAR_PARTICIPLE[base]) return IRREGULAR_PARTICIPLE[base];
  const root = base.slice(0, -2);
  const cls = verbClass(base);
  return cls === "ar" ? root+"ado" : root+"ido";
}

export function perfectoCompuesto(v) {
  if (isGustarLike(v)) return withDative(perfectoCompuesto({ ...v, inf: v.inf + "·" }));
  const p = participio(v);
  const haber = ["he","has","ha","hemos","habéis","han"];
  if (!isReflexiveVerb(v)) return haber.map((h) => `${h} ${p}`);
  const pron = ["me ", "te ", "se ", "nos ", "os ", "se "];
  return haber.map((h, i) => `${pron[i]}${h} ${p}`);
}

export function pluscuamperfecto(v) {
  if (isGustarLike(v)) return withDative(pluscuamperfecto({ ...v, inf: v.inf + "·" }));
  const p = participio(v);
  const haber = ["había","habías","había","habíamos","habíais","habían"];
  if (!isReflexiveVerb(v)) return haber.map((h) => `${h} ${p}`);
  const pron = ["me ", "te ", "se ", "nos ", "os ", "se "];
  return haber.map((h, i) => `${pron[i]}${h} ${p}`);
}

export function subjuntivo(v) {
  if (isGustarLike(v)) return withDative(subjuntivo({ ...v, inf: v.inf + "·" }));
  const base = baseInf(v.inf);
  const reflexivo = isReflexiveVerb(v);
  const pron = ["me ", "te ", "se ", "nos ", "os ", "se "];
  if (IRREGULAR_SUBJUNTIVO[base]) {
    const forms = IRREGULAR_SUBJUNTIVO[base];
    return reflexivo ? forms.map((f, i) => pron[i] + f) : forms;
  }
  // se deriva de la 1ª persona del presente (v.forms.je), que ya recoge
  // todas las irregularidades del presente (tengo->tenga, hago->haga...).
  // Para reflexivos, ese valor ya viene con el pronombre incluido ("me
  // caso"): lo quitamos antes de calcular la raíz y lo volvemos a añadir
  // correctamente para cada persona más abajo (si no, salía "me me case"
  // en vez de "me case / te cases / se case...").
  let yo = v.forms.je;
  if (reflexivo) yo = yo.replace(/^(me|te|se|nos|os)\s+/, "");
  const stem = yo.endsWith("o") ? yo.slice(0, -1) : yo.replace(/s$/, "");
  const cls = verbClass(base);
  const forms = cls === "ar"
    ? [stem+"e", stem+"es", stem+"e", stem+"emos", stem+"éis", stem+"en"]
    : [stem+"a", stem+"as", stem+"a", stem+"amos", stem+"áis", stem+"an"];
  return reflexivo ? forms.map((f, i) => pron[i] + f) : forms;
}

export function imperativoAfirmativo(v) {
  const base = baseInf(v.inf);
  if (isReflexiveVerb(v)) {
    return IRREGULAR_IMPERATIVO_TU_REFLEXIVO[base] || (v.forms.il.replace(/^se\s+/, "") + "te");
  }
  const tu = IRREGULAR_IMPERATIVO_TU[base] || v.forms.il; // regular = 3ª persona del presente
  return tu;
}

export function imperativoNegativo(v) {
  return subjuntivo(v)[1]; // "no " + tú del subjuntivo
}

export const SUBJECT_PRONOUN = { je: "yo", tu: "tú", il: "él / ella / usted", nous: "nosotros", vous: "vosotros", ils: "ellos / ellas" };
export const PRONOUN_KEYS = ["je", "tu", "il", "nous", "vous", "ils"];

export const KEY_TO_IDX = { je: 0, tu: 1, il: 2, nous: 3, vous: 4, ils: 5 };

/** Sem imperativo usual: gustar, doler, costar, poder… */
export const NO_IMPERATIVE = ["gustar", "doler", "costar", "poder", "querer", "necesitar", "deber (dinero)", "carecer", "nacer", "parecerse", "discrepar", "constatar"];
