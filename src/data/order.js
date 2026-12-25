// Categorías de vocabulario "de toda la vida" — personas, lugares, objetos
// y situaciones cotidianas — ordenadas de más básicas a más avanzadas.
export const CATEGORY_ORDER_THEMATIC = [
  "As horas", "Comida", "Clima", "Animais", "Números", "Dias e meses",
  "Saudações e expressões", "Cores", "Roupas", "Cozinha", "Móveis", "Casa",
  "Corpo", "Família", "Conversa cotidiana", "Cidade", "Emoções",
  "Compras", "Esportes e lazer", "Restaurante", "Transporte", "Profissões",
  "Geografia", "Estudos", "Natureza", "Tecnologia", "Viagens",
  "Emergências e segurança", "Saúde", "Banco e finanças",
  "Festas e celebrações", "Escritório e trabalho",
];
// Categorías de gramática y matices — adjetivos, adverbios, conectores,
// cantidades, opinión... — también ordenadas de más básicas a más avanzadas.
export const CATEGORY_ORDER_GRAMMAR = [
  "Adjetivos", "Personalidade", "Advérbios e conectores", "Quantidades",
  "Opinião e argumentação", "Expressões idiomáticas",
  "Relações e sentimentos",
];
export const CATEGORY_ORDER = [...CATEGORY_ORDER_THEMATIC, ...CATEGORY_ORDER_GRAMMAR];
export const NUMBER_ORDER = [
  "cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez",
  "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve",
  "veinte", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa",
  "cien", "doscientos", "mil", "un millón",
  "primero/a", "segundo/a", "tercero/a", "cuarto/a", "quinto/a", "sexto/a", "séptimo/a", "octavo/a", "noveno/a", "décimo/a",
  "el doble", "la mitad", "un cuarto", "un tercio", "un par de",
];
export const numberRank = (fr) => { const i = NUMBER_ORDER.indexOf(fr); return i === -1 ? 999 : i; };
export const ADJ_ORDER = [
  "sí", "no", "bien", "mal",
  "bueno", "malo", "grande", "pequeño", "nuevo", "viejo",
  "fácil", "difícil", "rápido", "lento", "caro", "barato",
  "bonito", "feo", "caliente", "frío", "limpio", "sucio",
  "alto", "bajo", "fuerte", "débil", "gordo", "delgado", "joven",
  "largo", "corto", "ancho", "estrecho", "pesado", "ligero", "duro", "blando",
  "lleno", "vacío", "abierto", "cerrado", "seco",
  "rico", "pobre", "seguro", "peligroso", "interesante", "aburrido",
  "importante", "posible", "imposible", "mismo", "diferente",
  "cansado", "libre", "ocupado", "suave",
];
export const adjRank = (fr) => { const i = ADJ_ORDER.indexOf(fr); return i === -1 ? 999 : i; };
export const VERB_ORDER = {
  A1: ["ser", "estar", "tener", "hacer", "ir", "hablar", "comer", "vivir", "beber", "querer", "poder", "saber", "ver", "dar", "gustar", "trabajar", "estudiar", "comprar", "necesitar", "usar", "costar", "pagar", "leer", "escribir", "abrir", "aprender", "creer", "preguntar", "llamar", "mirar", "escuchar", "jugar", "dejar", "esperar", "terminar", "correr", "ayudar", "mandar", "buscar", "salir", "salir de casa", "llegar", "entrar", "viajar", "visitar", "caminar", "pasear", "dormir", "despertarse", "vestirse", "ducharse", "lavarse"],
  A2: ["empezar", "volver", "venir", "poner", "decir", "oír", "seguir", "llevar", "cerrar", "andar", "pensar", "sentir", "sentirse (emoción)", "recordar", "olvidar", "entender", "explicar", "conocer", "encontrar", "perder (un partido)", "aprobar", "recibir", "invitar", "responder", "reunirse", "casarse", "crecer", "cuidar", "abrazar", "besar", "nacer", "reírse", "cambiar", "enseñar", "trabajar en equipo", "elegir", "probar", "regalar", "conducir", "cruzar", "girar", "aparcar", "reservar", "reservar (viaje)", "volar", "gastar", "ahorrar", "prestar", "deber (dinero)", "firmar", "avisar", "peinarse", "afeitarse", "romperse", "doler", "curar"],
  B1: ["morir", "criar", "parecerse", "construir", "dirigir", "contratar", "renunciar", "solicitar", "matricularse", "competir", "atravesar", "emigrar", "socorrer", "asegurar", "hospedarse", "programar", "diseñar", "colaborar", "gestionar", "delegar", "cumplir (un plazo)", "envolver"],
  B2: ["plantear", "abordar", "sugerir", "exigir", "destacar", "lograr", "superar", "enfrentar", "involucrar", "fomentar", "garantizar", "comprometerse"],
  C1: ["aludir", "matizar", "constatar", "suscitar", "carecer", "prescindir", "propiciar", "profundizar", "discrepar", "reivindicar"],
};
export const verbRank = (inf, level) => { const arr = VERB_ORDER[level] || []; const i = arr.indexOf(inf); return i === -1 ? 999 : i; };

export const catRank = (c) => { const i = CATEGORY_ORDER.indexOf(c); return i === -1 ? 999 : i; };
