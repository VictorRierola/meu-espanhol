/** Índice de toda a teoria. `skill` liga o tema aos exercícios; `view` diz que arquivo o desenha. */
const t = (id, group, title, level, skill, hint, view) => ({ id, group, title, level, skill, hint, view });
export const TOPICS = [
  t("pronunciacion", "pronuncia", "Pronúncia", "A1", "ortografia", "vogais, rr, jota, z, ll", "pron"),
  t("ortografia-acentuacion", "pronuncia", "Ortografia e acentos", "A2", "ortografia", "agudas, llanas, esdrújulas", "gram"),

  t("sustantivos-genero-numero", "gramatica", "Gênero e plural", "A1", "concordancia", "el viaje, la leche, los lápices", "gram"),
  t("articulos", "gramatica", "Artigos e o “lo” neutro", "A1", "articulos", "el, la, lo, al, del", "gram"),
  t("ser-estar", "gramatica", "Ser e estar", "A1", "ser-estar", "es alto, está cansado", "ref"),
  t("haber-tener", "gramatica", "Hay e tener", "A1", "ser-estar", "hay un problema, tengo hambre", "ref"),
  t("pronombres-personales", "gramatica", "Pronomes", "A1", "pronombres-objeto", "lo, le, se lo doy", "gram"),
  t("demostrativos-posesivos", "gramatica", "Demonstrativos e possessivos", "A1", "demostrativos-posesivos", "este, ese, mi, mío", "gram"),
  t("gustar", "gramatica", "Gustar e parecidos", "A1", "gustar", "me gusta, me duele", "ref"),
  t("negacion", "gramatica", "Negação", "A1", "negacion", "no veo a nadie", "gram"),
  t("preposiciones", "gramatica", "Preposições", "A1", "preposiciones", "a, en, de, desde hace", "ref"),
  t("preguntas", "gramatica", "Perguntas", "A1", "interrogativos", "qué, cuál, cuánto", "ref"),
  t("adjetivos", "gramatica", "Adjetivos e comparações", "A2", "adjetivos", "buen, gran, tan… como", "gram"),
  t("perifrasis", "gramatica", "Perífrases verbais", "A2", "perifrasis", "voy a, acabo de, suelo", "ref"),
  t("por-para", "gramatica", "Por e para", "B1", "por-para", "causa ou destino", "ref"),
  t("conectores", "gramatica", "Conectores", "B1", "conectores", "sin embargo, así que", "ref"),
  t("pronombres-relativos", "gramatica", "Pronomes relativos", "B1", "pronombres-relativos", "que, quien, cuyo", "ref"),
  t("oraciones-subordinadas", "gramatica", "Orações com si, aunque, para que", "B1", "condicionales", "si tengo, si tuviera", "gram"),
  t("voz-pasiva-impersonales", "gramatica", "Passiva e impessoal com se", "B2", "voz-pasiva", "se venden pisos", "gram"),
  t("estilo-indirecto", "gramatica", "Discurso indireto", "B2", "estilo-indirecto", "dijo que vendría", "gram"),
  t("diminutivos-aumentativos", "gramatica", "Diminutivos e aumentativos", "B1", "derivacion", "casita, cochecito", "gram"),
  t("falsos-amigos", "gramatica", "Falsos amigos", "A1", "falsos-amigos", "vaso, rato, exquisito", "ref"),
  t("interferencias", "gramatica", "Erros típicos de brasileiros", "A2", "falsos-amigos", "16 correções rápidas", "ref"),

  t("bussola", "tempos", "Bússola dos tempos", "A2", null, "qual usar em cada situação", "tense"),
  t("presente-indicativo", "tempos", "Presente", "A1", "presente", "como, vivo, tengo", "tense"),
  t("preterito-perfecto-compuesto", "tempos", "Pretérito perfecto", "A2", "preterito-perfecto", "he comido", "tense"),
  t("preterito-indefinido", "tempos", "Pretérito indefinido", "A2", "indefinido-imperfecto", "comí, fui, hice", "tense"),
  t("preterito-imperfecto", "tempos", "Pretérito imperfecto", "A2", "indefinido-imperfecto", "comía, era, iba", "tense"),
  t("indefinido-vs-imperfecto", "tempos", "Indefinido ou imperfecto?", "A2", "indefinido-imperfecto", "o fato e o cenário", "tense"),
  t("pluscuamperfecto", "tempos", "Pluscuamperfecto", "B1", "pluscuamperfecto", "había comido", "tense"),
  t("futuro", "tempos", "Futuro", "A2", "futuro", "comeré, tendré", "tense"),
  t("condicional", "tempos", "Condicional", "B1", "condicional", "comería, tendría", "tense"),
  t("imperativo", "tempos", "Imperativo", "A2", "imperativo", "come, no comas", "tense"),
  t("subjuntivo-presente", "tempos", "Subjuntivo presente", "B1", "subjuntivo-presente", "quiero que vengas", "tense"),
  t("subjuntivo-imperfecto", "tempos", "Subjuntivo imperfecto", "B2", "subjuntivo-pasado", "si tuviera", "tense"),
  t("subjuntivo-futuro", "tempos", "“Quando eu tiver” em espanhol", "B2", "condicionales", "cuando tenga, si tengo", "tense"),

  t("saludar-presentarse", "comunicacao", "Cumprimentar e se apresentar", "A1", null, "hola, encantado", "comm"),
  t("pedir-ofrecer", "comunicacao", "Pedir, oferecer e recusar", "A1", null, "¿podrías…?, ¿te apetece…?", "comm"),
  t("disculparse-agradecer", "comunicacao", "Desculpar-se, agradecer, reclamar", "A1", null, "lo siento, de nada", "comm"),
  t("registro-tu-usted", "comunicacao", "Tú, usted, vos e vosotros", "A2", "registro", "quando usar cada um", "comm"),
  t("opinar-concordar", "comunicacao", "Dar opinião e discordar", "B1", null, "creo que, no creo que", "comm"),
  t("certeza-duda", "comunicacao", "Certeza, dúvida e desejo", "B1", "subjuntivo-presente", "quizás, ojalá", "comm"),
];
export const TOPIC_GROUPS = [
  { id: "gramatica", title: "Gramática" }, { id: "tempos", title: "Tempos verbais" },
  { id: "comunicacao", title: "Comunicação" }, { id: "pronuncia", title: "Pronúncia e escrita" },
];
export const TOPIC_BY_ID = Object.fromEntries(TOPICS.map((x) => [x.id, x]));
const SKILL_TOPIC = {};
TOPICS.forEach((x) => { if (x.skill && !SKILL_TOPIC[x.skill]) SKILL_TOPIC[x.skill] = x.id; });
Object.assign(SKILL_TOPIC, { ortografia: "ortografia-acentuacion", comparativos: "adjetivos", gerundio: "perifrasis", "indefinido-imperfecto": "indefinido-vs-imperfecto" });
/** Tema de teoria que explica uma habilidade, ou undefined. */
export const topicForSkill = (skill) => TOPIC_BY_ID[SKILL_TOPIC[skill]];
