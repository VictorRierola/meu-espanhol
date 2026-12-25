/** Etapa C2 do caminho. Tudo é original e entra no fim dos bancos que já existem. */

/** Leitura aproximada, com a mesma grafia do resto do vocabulário. */
const SOUND = [["ch", "ch"], ["qu", "k"], ["ll", "ly"], ["rr", "r"], ["ñ", "ni"], ["güe", "gue"], ["güi", "gui"], ["gue", "ge"], ["gui", "gi"], ["gé", "he"], ["gí", "hi"], ["ge", "he"], ["gi", "hi"], ["cé", "ze"], ["cí", "zi"], ["ce", "ze"], ["ci", "zi"], ["c", "k"], ["v", "b"], ["j", "h"], ["h", ""], ["á", "a"], ["é", "e"], ["í", "i"], ["ó", "o"], ["ú", "u"]];
function ph(text) {
  const s = text.toLowerCase().replace(/[¿?¡!.,;:«»]/g, "");
  let out = "";
  for (let i = 0; i < s.length;) { const [from, sound] = SOUND.find(([x]) => s.startsWith(x, i)) || [s[i], s[i]]; out += sound; i += from.length; }
  return out.replace(/\by\b/g, "i").replace(/uy\b/g, "ui");
}
const w = (fr, es, cat, ex, exEs, ...more) => ({ fr, ph: ph(fr), es, cat, ex, exEs, exPh: ph(ex), level: "C2", examples: more.map(([a, b]) => ({ fr: a, ph: ph(a), es: b })) });

const OP = "Opinião e argumentação", ID = "Expressões idiomáticas", RE = "Relações e sentimentos", PE = "Personalidade", AD = "Adjetivos";
export const C2_VOCAB = [
  w("soslayar", "contornar, evitar (um assunto)", OP, "El informe soslaya la cuestión principal.", "O relatório contorna a questão principal.", ["No conviene soslayar las críticas.", "Não convém ignorar as críticas."], ["Soslayó la pregunta con una sonrisa.", "Ele se esquivou da pergunta com um sorriso."]),
  w("esgrimir", "alegar, invocar (argumentos)", OP, "Esgrimieron razones de seguridad para cerrar el parque.", "Alegaram razões de segurança para fechar o parque.", ["Esgrime siempre el mismo argumento.", "Ele sempre invoca o mesmo argumento."], ["La defensa esgrimió un defecto de forma.", "A defesa alegou um vício de forma."]),
  w("dirimir", "resolver, decidir (uma disputa)", OP, "Un juez tendrá que dirimir el conflicto.", "Um juiz terá de resolver o conflito.", ["Dirimieron sus diferencias en privado.", "Eles resolveram as diferenças em particular."], ["Falta dirimir quién paga los daños.", "Falta decidir quem paga os danos."]),
  w("colegir", "deduzir, inferir", OP, "De sus palabras se colige que no piensa dimitir.", "Das palavras dele se deduz que não pretende renunciar.", ["Es fácil colegir sus intenciones.", "É fácil deduzir as intenções dele."], ["Del silencio no se puede colegir nada.", "Do silêncio não se pode inferir nada."]),
  w("la falacia", "a falácia", OP, "Su razonamiento parte de una falacia.", "O raciocínio dele parte de uma falácia.", ["Desmontó la falacia en dos frases.", "Ela desmontou a falácia em duas frases."], ["Esa comparación es una falacia.", "Essa comparação é uma falácia."]),
  w("la disyuntiva", "o dilema (entre duas opções)", OP, "Me puso ante una disyuntiva: aceptar o marcharme.", "Me pôs diante de um dilema: aceitar ou ir embora.", ["No es una disyuntiva real: caben más salidas.", "Não é um dilema real: há outras saídas."], ["Se debatía en la disyuntiva de hablar o callar.", "Ele se debatia no dilema de falar ou calar."]),
  w("el hincapié", "a ênfase (hacer hincapié en)", OP, "La ponente hizo hincapié en la falta de datos.", "A palestrante enfatizou a falta de dados.", ["Quiero hacer hincapié en este punto.", "Quero dar ênfase a este ponto."], ["El curso hace hincapié en la pronunciación.", "O curso dá ênfase à pronúncia."]),
  w("en aras de", "em prol de", OP, "Renunciaron a una parte en aras de un acuerdo.", "Abriram mão de uma parte em prol de um acordo.", ["Se simplificó el texto en aras de la claridad.", "O texto foi simplificado em prol da clareza."], ["En aras de la brevedad, omito los detalles.", "Em nome da brevidade, omito os detalhes."]),
  w("a tenor de", "a julgar por, conforme", OP, "A tenor de los resultados, el plan ha funcionado.", "A julgar pelos resultados, o plano funcionou.", ["A tenor de lo dispuesto en la ley, el plazo ha vencido.", "Conforme o disposto na lei, o prazo venceu."], ["Nadie lo diría a tenor de su reacción.", "Ninguém diria, a julgar pela reação dele."]),
  w("so pretexto de", "sob o pretexto de", OP, "So pretexto de ahorrar, cerraron la biblioteca.", "Sob o pretexto de economizar, fecharam a biblioteca.", ["Lo despidieron so pretexto de una reestructuración.", "Demitiram-no sob o pretexto de uma reestruturação."], ["Se marchó so pretexto de una llamada urgente.", "Ela foi embora sob o pretexto de uma ligação urgente."]),
  w("dar pábulo a", "alimentar (rumores, críticas)", ID, "Su silencio dio pábulo a los rumores.", "O silêncio dela alimentou os boatos.", ["No demos pábulo a las habladurías.", "Não alimentemos as fofocas."], ["La foto dio pábulo a toda clase de teorías.", "A foto alimentou todo tipo de teoria."]),
  w("curarse en salud", "prevenir-se, precaver-se", ID, "Me curé en salud y guardé todos los recibos.", "Eu me preveni e guardei todos os recibos.", ["Más vale curarse en salud y pedirlo por escrito.", "É melhor se precaver e pedir por escrito."], ["Lo advirtió antes para curarse en salud.", "Ele avisou antes para se resguardar."]),
  w("hacer de tripas corazón", "fazer das tripas coração", ID, "Hizo de tripas corazón y pidió perdón.", "Ela fez das tripas coração e pediu perdão.", ["Tuve que hacer de tripas corazón para no llorar.", "Tive de fazer das tripas coração para não chorar."], ["Hicimos de tripas corazón y seguimos adelante.", "Fizemos das tripas coração e seguimos em frente."]),
  w("poner en solfa", "ridicularizar, pôr em dúvida", ID, "La novela pone en solfa a la alta sociedad.", "O romance ridiculariza a alta sociedade.", ["Puso en solfa todo el proyecto.", "Ele pôs em dúvida o projeto inteiro."], ["Le encanta poner en solfa las modas.", "Ela adora ridicularizar as modas."]),
  w("a la chita callando", "de fininho, na surdina", ID, "Se fue a la chita callando, sin despedirse.", "Foi embora de fininho, sem se despedir.", ["A la chita callando, ha montado tres negocios.", "Na surdina, ela abriu três negócios."], ["Subieron los precios a la chita callando.", "Aumentaram os preços na surdina."]),
  w("la desazón", "a inquietação, o mal-estar", RE, "La noticia le dejó una honda desazón.", "A notícia lhe deixou uma profunda inquietação.", ["Sentía una desazón que no sabía explicar.", "Ele sentia uma inquietação que não sabia explicar."], ["Disimuló su desazón con una broma.", "Ela disfarçou o mal-estar com uma piada."]),
  w("el resquemor", "o ressentimento", RE, "Aún queda cierto resquemor entre los hermanos.", "Ainda resta certo ressentimento entre os irmãos.", ["Habló sin resquemor de su despido.", "Falou sem ressentimento da demissão."], ["Aquel comentario despertó viejos resquemores.", "Aquele comentário despertou velhos ressentimentos."]),
  w("la añoranza", "a saudade", RE, "Escribe con añoranza sobre su infancia.", "Escreve com saudade sobre a infância.", ["La añoranza del mar no lo abandonó nunca.", "A saudade do mar nunca o abandonou."], ["Siente añoranza de su barrio.", "Ela sente saudade do bairro."]),
  w("taciturno/a", "taciturno/a, calado/a e triste", PE, "Desde el accidente está taciturno.", "Desde o acidente ele anda taciturno.", ["Era una mujer taciturna, pero muy atenta.", "Era uma mulher calada, mas muito atenciosa."], ["Volvió taciturno del viaje.", "Voltou calado da viagem."]),
  w("locuaz", "falante, tagarela", PE, "Con dos copas se vuelve locuaz.", "Com duas taças ele fica falante.", ["No es muy locuaz por las mañanas.", "Ela não é muito de falar de manhã."], ["El testigo se mostró locuaz.", "A testemunha se mostrou falante."]),
  w("pusilánime", "covarde, sem coragem", PE, "Lo acusaron de pusilánime por no protestar.", "Acusaram-no de covarde por não protestar.", ["Fue una respuesta pusilánime.", "Foi uma resposta covarde."], ["No seas pusilánime y di lo que piensas.", "Não seja covarde e diga o que pensa."]),
  w("somero/a", "superficial, breve", AD, "Hizo un análisis somero del problema.", "Fez uma análise superficial do problema.", ["Basta con una lectura somera.", "Basta uma leitura rápida."], ["Dio una explicación somera y se sentó.", "Deu uma explicação breve e se sentou."]),
  w("fehaciente", "comprovado, irrefutável", AD, "No hay pruebas fehacientes de su culpabilidad.", "Não há provas irrefutáveis da culpa dele.", ["Exigen un documento fehaciente.", "Exigem um documento que faça prova."], ["Quedó demostrado de forma fehaciente.", "Ficou comprovado de forma irrefutável."]),
  w("baladí", "banal, sem importância", AD, "No es una cuestión baladí.", "Não é uma questão banal.", ["Discutieron por un motivo baladí.", "Discutiram por um motivo bobo."], ["La elección del título no es baladí.", "A escolha do título não é um detalhe."]),
];

const c = (id, skill, q, o, x) => ({ id: "gd3-" + id, level: "C2", skill, type: "choice", q, o, x });
const t = (id, skill, q, a, x) => ({ id: "gd3-" + id, level: "C2", skill, type: "type", q, a, x });
const o = (id, skill, a, pt, x, alt = []) => ({ id: "gd3-" + id, level: "C2", skill, type: "order", a, pt, x, alt });
export const C2_DRILLS = [
  c("sp1", "subjuntivo-pasado", "Diga lo que ___, no cambiaré de opinión.", ["diga", "dice", "dirá"], "Subjuntivo repetido: diga lo que diga, “diga o que disser”."),
  c("sp2", "subjuntivo-pasado", "No porque ___ más alto tendrás más razón.", ["grites", "gritas", "gritarás"], "No porque nega a causa e pede subjuntivo."),
  c("sp3", "subjuntivo-pasado", "Quien ___ esa carta conocía bien a la familia.", ["escribiera", "escriba", "escribiría"], "Quem quer que tenha escrito: autor desconhecido no passado, subjuntivo imperfecto."),
  t("sp4", "subjuntivo-pasado", "Por mucho que ___, no lo habríamos convencido. (nosotros, insistir, pasado)", ["hubiéramos insistido", "hubiésemos insistido"], "Hipótese já encerrada: por mucho que + hubiéramos ou hubiésemos + particípio."),
  c("cd1", "condicionales", "___ por tu ayuda, no habría terminado a tiempo.", ["De no haber sido", "Si no sería", "A no ser"], "De no haber sido por equivale a si no hubiera sido por."),
  c("cd2", "condicionales", "Te lo presto, siempre y cuando me lo ___ el lunes.", ["devuelvas", "devuelves", "devolverás"], "Siempre y cuando é condição: pede subjuntivo."),
  c("cd3", "condicionales", "Como no ___ ahora mismo, perdemos el tren.", ["salgamos", "salimos", "saldremos"], "Como + subjuntivo no começo da frase é uma condição em tom de ameaça ou aviso."),
  c("cn1", "conectores", "Es un actor mediocre; ___, llena todos los teatros.", ["ahora bien", "por ende", "es más"], "Ahora bien introduz uma ressalva. Por ende conclui, es más reforça."),
  c("cn2", "conectores", "No aportó pruebas; ___, su denuncia fue archivada.", ["por ende", "no obstante", "ahora bien"], "Por ende é “portanto”, em registro formal."),
  o("cn3", "conectores", "Si bien es cierto que ha mejorado, queda mucho por hacer.", "Se bem que seja verdade que melhorou, falta muito por fazer.", "Si bien leva indicativo: concede um fato e depois o limita."),
  c("rg1", "registro", "En una sentencia: El acusado ___ declarar.", ["se negó a", "pasó de", "no quiso ni"], "Pasar de é coloquial. Num texto jurídico: negarse a."),
  c("rg2", "registro", "Elige la frase irónica.", ["¡Vaya, qué puntual! Solo llegas una hora tarde.", "Llegas una hora tarde y me molesta.", "Perdona, el tren llegó una hora tarde."], "A ironia diz o contrário do que os fatos mostram: puntual, mas uma hora atrasado."),
  c("pr1", "pronombres-relativos", "Es una autora ___ obra se ha leído poco.", ["cuya", "que su", "de la que su"], "Posse em oração relativa: cuyo, que concorda com a coisa possuída, obra."),
  c("pr2", "pronombres-relativos", "Se produjo un corte de luz, ___ obligó a suspender el acto.", ["lo cual", "el cual", "cual"], "Quando retoma a frase inteira: lo cual ou lo que."),
  c("vp1", "voz-pasiva", "A los testigos ___ por separado.", ["se les interrogó", "se interrogaron", "fueron interrogado"], "Com a pessoa como objeto, impessoal com se: verbo no singular e a + pessoa."),
  c("ei1", "estilo-indirecto", "«No lo sé», dijo. → Dijo que no lo ___.", ["sabía", "sabría", "supo"], "Presente em estilo direto passa a imperfecto quando dijo está no passado."),
  c("la1", "lexico-academico", "Los datos ___ la hipótesis inicial.", ["corroboran", "esgrimen", "soslayan"], "Corroborar é confirmar com provas. Esgrimir é alegar e soslayar, evitar."),
  c("la2", "lexico-academico", "El artículo ___ de base empírica.", ["adolece de falta", "carece de falta", "prescinde falta"], "Adolecer de é ter um defeito: adolece de falta de base. Carecer já significa “não ter”."),
  c("ex1", "expresiones-idiomaticas", "Guardó copia de todo, por ___.", ["curarse en salud", "dar pábulo", "poner en solfa"], "Curarse en salud é prevenir-se antes que o problema apareça."),
  c("ex2", "expresiones-idiomaticas", "Su silencio ___ los rumores.", ["dio pábulo a", "puso en solfa a", "hizo hincapié a"], "Dar pábulo a algo é alimentá-lo."),
  c("rl1", "registro-lexico", "Versión culta de “no tiene importancia”:", ["es baladí", "paso del tema", "da igual, tío"], "Baladí é culto. As outras duas são coloquiais."),
  c("si1", "sinonimos", "Sinónimo de somero", ["superficial", "profundo", "oscuro"], "Um análisis somero fica na superfície."),
];

export const C2_CLOZE = [
  { id: "cloze35", title: "Carta al director", level: "C2", tema: "Argumentação culta", text: "Leí con asombro el artículo {0} autor afirma que la lectura ha muerto. {1} es cierto que se venden menos novelas, no lo es menos que nunca se había leído tanto en pantalla. De {2} consultado las cifras, el articulista habría matizado su juicio. Digan lo que {3} los agoreros, leer sigue siendo una costumbre viva. Quizá {4} preguntarse qué leemos, y no cuánto.", gaps: [
    { options: ["cuyo", "que su", "del cual"], explanation: "Posse em oração relativa: cuyo autor." },
    { options: ["Si bien", "Aunque que", "A pesar"], explanation: "Si bien + indicativo: concede um fato antes de rebatê-lo." },
    { options: ["haber", "haya", "había"], explanation: "De + infinitivo composto equivale a si hubiera consultado." },
    { options: ["digan", "dicen", "dirán"], explanation: "Subjuntivo repetido: digan lo que digan." },
    { options: ["convendría", "convenía que", "convino"], explanation: "Quizá + condicional atenua o conselho." }] },
  { id: "cloze36", title: "Reseña de una novela", level: "C2", tema: "Crítica literária", text: "La autora no pretende que el lector {0} al protagonista, sino que lo entienda. Lejos {1} caer en el sentimentalismo, narra la ruina de la familia con una frialdad que estremece. Hay páginas en las {2} el silencio pesa más que las palabras. {3} reprochársele, eso sí, un final apresurado. Con todo, pocas novelas recientes {4} dejado en mí una huella tan honda.", gaps: [
    { options: ["perdone", "perdona", "perdonará"], explanation: "Pretender que + subjuntivo: intenção sobre outra pessoa." },
    { options: ["de", "a", "por"], explanation: "Locução fixa: lejos de + infinitivo." },
    { options: ["que", "cuales", "cuyas"], explanation: "Páginas en las que: artigo + que depois de preposição." },
    { options: ["Cabe", "Hay", "Debe que"], explanation: "Cabe + infinitivo significa “é possível, é legítimo”: cabe reprochársele." },
    { options: ["han", "hayan", "habían"], explanation: "Fato constatado que chega até o presente: han dejado." }] },
];

const q = (text, options, proof, skill, x) => ({ q: text, o: options, proof, skill, x });
export const C2_READINGS = [
  { id: "elogio-de-la-duda", title: "Elogio de la duda", tipo: "Artigo", duracion: "longa", level: "C2", resumo: "Un ensayo breve sobre por qué dudar en público se castiga y por qué convendría hacerlo más.", paragraphs: [
    { es: "Vivimos rodeados de gente que lo tiene todo claro. Basta encender la radio a cualquier hora para oír a alguien que, sin titubear, explica las causas de una guerra, el precio de la vivienda y el fracaso de un entrenador. La seguridad vende; la duda, en cambio, se disculpa, como quien llega tarde.", pt: "Vivemos cercados de gente que tem certeza de tudo. Basta ligar o rádio a qualquer hora para ouvir alguém que, sem titubear, explica as causas de uma guerra, o preço da moradia e o fracasso de um treinador. A segurança vende; a dúvida, por sua vez, pede desculpas, como quem chega atrasado." },
    { es: "Y, sin embargo, quien duda no es necesariamente quien menos sabe. A menudo ocurre lo contrario: ha visto tantas excepciones que ya no se fía de la regla. El médico que dice «no estoy seguro, vamos a repetir la prueba» no nos está fallando; nos está cuidando.", pt: "E, no entanto, quem duvida não é necessariamente quem menos sabe. Muitas vezes acontece o contrário: viu tantas exceções que já não confia na regra. O médico que diz “não tenho certeza, vamos repetir o exame” não está nos decepcionando; está cuidando de nós." },
    { es: "No se trata de hacer de la indecisión una virtud. Hay dudas que paralizan y dudas que son pura coartada: el político que «estudia el asunto» durante cuatro años no duda, se esconde. La duda fértil es la que obliga a hacer una pregunta más, no la que sirve para no contestar ninguna.", pt: "Não se trata de fazer da indecisão uma virtude. Há dúvidas que paralisam e dúvidas que são puro álibi: o político que “estuda o assunto” durante quatro anos não duvida, se esconde. A dúvida fértil é a que obriga a fazer mais uma pergunta, não a que serve para não responder a nenhuma." },
    { es: "Tal vez convendría que en los debates, junto al reloj que mide los minutos, hubiera otro que contara las veces que alguien dice «no lo sé». Sospecho que nadie lo pondría en marcha. Pero también puede que me equivoque.", pt: "Talvez conviesse que nos debates, junto ao relógio que mede os minutos, houvesse outro que contasse as vezes que alguém diz “não sei”. Suspeito que ninguém o poria para funcionar. Mas também pode ser que eu esteja enganado." }] },
  { id: "la-casa-de-los-relojes", title: "La casa de los relojes", tipo: "Conto", duracion: "longa", level: "C2", resumo: "Un relato breve: una nieta vacía la casa de su abuelo relojero y descubre por qué ningún reloj marcaba la misma hora.", paragraphs: [
    { es: "En casa de mi abuelo ningún reloj marcaba la misma hora. Los había en el pasillo, en la cocina, hasta en el cuarto de baño, y cada uno iba por su cuenta, como invitados que no se hubieran presentado. Mi madre achacaba el desorden a la edad; yo, a la pereza. Ninguna de las dos se molestó en preguntar.", pt: "Na casa do meu avô nenhum relógio marcava a mesma hora. Havia relógios no corredor, na cozinha, até no banheiro, e cada um andava por conta própria, como convidados que não tivessem sido apresentados. Minha mãe atribuía a desordem à idade; eu, à preguiça. Nenhuma das duas se deu ao trabalho de perguntar." },
    { es: "Cuando murió, me tocó vaciar el piso. Fui descolgando los relojes uno a uno, y detrás de cada cual encontré un papelito pegado con esmero. En el del pasillo ponía «Buenos Aires, Tomás». En el de la cocina, «Oslo, Irene». En el del baño, con letra temblorosa, «Melbourne, la niña».", pt: "Quando ele morreu, coube a mim esvaziar o apartamento. Fui tirando os relógios um por um, e atrás de cada um encontrei um papelzinho colado com capricho. No do corredor estava escrito “Buenos Aires, Tomás”. No da cozinha, “Oslo, Irene”. No do banheiro, com letra trêmula, “Melbourne, a menina”." },
    { es: "La niña era yo. Había pasado allí un curso entero, a los veinte años, y me quejaba de que en casa nadie me llamaba nunca. Él jamás me dijo que llamar le parecía una intromisión. Solo recordé, de pronto, que las pocas veces que sonaba el teléfono eran siempre las nueve en punto de la mañana. Las nueve mías, no las suyas.", pt: "A menina era eu. Tinha passado lá um ano letivo inteiro, aos vinte anos, e reclamava que em casa ninguém nunca me ligava. Ele jamais me disse que ligar lhe parecia uma intromissão. Só me lembrei, de repente, de que nas poucas vezes em que o telefone tocava eram sempre nove em ponto da manhã. As minhas nove, não as dele." },
    { es: "Me llevé el del baño. Hace años que volví, así que atrasa o adelanta, según se mire, una barbaridad. Mis hijos creen que está estropeado. Algún día, si preguntan, les enseñaré el papel.", pt: "Levei o do banheiro. Faz anos que voltei, então ele atrasa ou adianta, dependendo de como se olhe, uma barbaridade. Meus filhos acham que está quebrado. Um dia, se perguntarem, mostrarei a eles o papel." }] },
];
export const C2_READING_QUESTIONS = {
  "elogio-de-la-duda": [
    q("¿Qué reprocha el autor a quienes opinan en la radio?", ["Que hablan de todo con una seguridad infundada", "Que llegan tarde a los debates", "Que se disculpan demasiado"], "lo tiene todo claro", "intencion-autor", "A enumeração de assuntos tão diferentes, explicados “sin titubear”, é uma crítica irônica."),
    q("¿Por qué menciona al médico?", ["Para mostrar que dudar puede ser una forma de cuidado", "Para criticar los errores médicos", "Para demostrar que la medicina no es fiable"], "nos está cuidando", "inferencia", "O exemplo defende a dúvida de quem sabe: repetir o exame protege o paciente."),
    q("¿Qué distingue a la duda fértil?", ["Que lleva a seguir preguntando", "Que evita tomar decisiones", "Que dura muchos años"], "obliga a hacer una pregunta más", "informacion-especifica", "O texto a opõe à dúvida que serve de desculpa para não responder."),
    q("¿Qué efecto tiene la última frase?", ["El autor aplica a sí mismo lo que defiende", "El autor retira todo lo que ha dicho", "El autor anuncia otro artículo"], "puede que me equivoque", "intencion-autor", "Terminar duvidando é coerente com um elogio da dúvida.")],
  "la-casa-de-los-relojes": [
    q("¿Por qué cada reloj marcaba una hora distinta?", ["Seguían la hora de la ciudad de cada ser querido", "El abuelo ya no sabía arreglarlos", "Estaban todos estropeados"], "Buenos Aires, Tomás", "inferencia", "Os papéis ligam cada relógio a uma cidade e a uma pessoa."),
    q("¿A qué atribuía la madre el desorden?", ["A la edad del abuelo", "A la pereza", "A una avería"], "achacaba el desorden a la edad", "informacion-especifica", "Achacar algo a é atribuir a. A preguiça era a explicação da neta."),
    q("¿Qué revela el detalle de las nueve en punto?", ["Que el abuelo calculaba la hora de ella para llamar", "Que el teléfono solo funcionaba por la mañana", "Que la narradora madrugaba mucho"], "Las nueve mías, no las suyas", "inferencia", "Ele esperava que fosse uma boa hora em Melbourne, mesmo que para ele fosse noite."),
    q("¿Por qué no cambia la hora del reloj que se llevó?", ["Porque conserva el gesto del abuelo", "Porque no sabe hacerlo", "Porque quiere volver a Melbourne"], "les enseñaré el papel", "intencion-autor", "O relógio “errado” guarda a prova de afeto; por isso mostrará o papel aos filhos.")],
};

const a = (text, options, skill, x) => ({ q: text, skill, o: options, x });
export const C2_LISTENING = [
  { id: "li-17", level: "C2", title: "Entrevista a una traductora", situacion: "Entrevista", audioText: "Se suele decir que una buena traducción es la que no se nota. ¿Está de acuerdo? — Solo a medias. Si por invisible entendemos que el texto fluya, por supuesto. Ahora bien, a veces se usa esa palabra para que tampoco se nos vea a nosotros, ni en la portada ni en la factura. — ¿Qué es lo que más se le resiste? — El humor, sin duda. Un chiste explicado es un chiste muerto. Hay días en que me paso la mañana con una sola línea, y al final la tiro y escribo otra que haga reír en el mismo sitio. — ¿Y eso no es traicionar al autor? — Traicionarlo sería que el lector no se riera.", questions: [
    a("¿Qué insinúa la traductora sobre la palabra «invisible»?", ["Que sirve de excusa para no reconocer su trabajo", "Que describe bien todas las traducciones", "Que ella prefiere firmar con otro nombre"], "inferencia", "Ela diz: 'que tampoco se nos vea a nosotros, ni en la portada ni en la factura'. Fala de crédito e de pagamento."),
    a("¿Qué hace cuando un chiste no funciona?", ["Escribe otro que produzca el mismo efecto", "Lo explica en una nota", "Lo deja en el idioma original"], "informacion-especifica-audio", "Diz-se: 'la tiro y escribo otra que haga reír en el mismo sitio'."),
    a("¿Qué sería para ella traicionar al autor?", ["Que el lector no se riera", "Cambiar las palabras exactas", "Tardar demasiado"], "informacion-especifica-audio", "É a última frase: 'Traicionarlo sería que el lector no se riera'.")], difficulty: 5, estimatedTime: 120 },
  { id: "li-18", level: "C2", title: "Una reunión de vecinos", situacion: "Diálogo", audioText: "Bueno, pues ya estamos todos. O casi, porque el del ático, como siempre, brilla por su ausencia. — Al grano, Remedios, que algunos madrugamos. — A eso iba. El presupuesto del ascensor asciende a once mil euros. — ¡Once mil! ¿Qué le van a poner, asientos de cuero? — Yo, viviendo en el bajo, comprenderán que me cueste entusiasmarme. — Mujer, que nadie te pide entusiasmo, te pedimos la firma. — Firmaré, qué remedio. Pero que conste en acta que a mí el ascensor me lleva, como mucho, al enfado.", questions: [
    a("¿Qué se dice del vecino del ático?", ["Que no ha venido, y no es la primera vez", "Que ha pagado ya su parte", "Que está arreglando la luz"], "inferencia", "'Brillar por su ausencia' é faltar de modo notório; 'como siempre' indica que se repete."),
    a("¿Con qué tono se pregunta por los asientos de cuero?", ["Irónico: el precio le parece excesivo", "Ilusionado: quiere un ascensor de lujo", "Neutro: pide un detalle técnico"], "inferencia", "Ninguém espera poltronas de couro num elevador: é uma queixa irônica do preço."),
    a("¿Qué decide la vecina del bajo?", ["Firmar, aunque de mala gana", "Negarse a pagar", "Mudarse a otro piso"], "informacion-especifica-audio", "Diz-se: 'Firmaré, qué remedio'. Qué remedio mostra resignação.")], difficulty: 5, estimatedTime: 120 },
];

const r = (es, pt, why) => ({ es, pt, why });
const turn = (es, pt, ...opts) => ({ es, pt, r: opts });
export const C2_SCENARIOS = [
  { id: "desacuerdo", level: "C2", title: "Discordar da chefe", who: "Elvira", place: "Reunião de diretoria", goal: "Conteste uma decisão sem romper pontes", turns: [
    turn("He decidido adelantar el lanzamiento a marzo. Supongo que no hay objeciones.", "Decidi antecipar o lançamento para março. Suponho que não haja objeções.",
      r("Si me lo permite, querría plantear una reserva.", "Se me permite, gostaria de levantar uma ressalva.", "Querría + plantear una reserva: firme e cortês."),
      r("Sí, hay: es una mala idea.", "Há, sim: é uma má ideia.", "Gramática correta, mas corta o diálogo antes do argumento."),
      r("Si me permite, quería poner una reserva.", "", "Poner una reserva não se usa: a objeção se plantea.")),
    turn("Adelante, pero sea breve.", "Vá em frente, mas seja breve.",
      r("De adelantarse la fecha, no daría tiempo a probar el producto.", "Se a data fosse antecipada, não haveria tempo de testar o produto.", "De + infinitivo equivale a si se adelantara."),
      r("Si se adelantaría la fecha, no daría tiempo.", "", "Depois de si nunca vai condicional: si se adelantara."),
      r("Si se adelanta la fecha, no hay de tiempo.", "", "“Não dá tempo” é no da tiempo.")),
    turn("La competencia no va a esperarnos.", "A concorrência não vai nos esperar.",
      r("No digo que no corra prisa; digo que un fallo nos saldría más caro.", "Não digo que não seja urgente; digo que uma falha nos sairia mais cara.", "No digo que + subjuntivo: nega ter dito, sem negar o fato."),
      r("No digo que no corre prisa, pero hay fallos.", "", "No digo que pede subjuntivo: corra."),
      r("Eso es una tontería.", "Isso é uma bobagem.", "Compreensível, mas ofende e não argumenta.")),
    turn("¿Y qué propone, si puede saberse?", "E o que propõe, se é que se pode saber?",
      r("Que se lance en marzo una versión reducida, siempre y cuando supere las pruebas.", "Que se lance em março uma versão reduzida, desde que passe nos testes.", "Propor que + subjuntivo, e siempre y cuando + subjuntivo."),
      r("Que se lanza en marzo una versión reducida.", "", "Depois de proponer que vai subjuntivo: se lance."),
      r("Lanzar en marzo una versión pequeñita y ya está.", "Lançar em março uma versãozinha e pronto.", "Correto, mas pequeñita y ya está é coloquial demais para uma diretoria.")),
    turn("Me parece razonable. Póngalo por escrito.", "Parece-me razoável. Coloque isso por escrito.",
      r("Lo tendrá en su mesa a primera hora.", "Estará na sua mesa logo cedo.", "A primera hora: no começo da manhã."),
      r("Lo tendrá en su mesa a la primera hora.", "", "A locução não leva artigo: a primera hora."),
      r("Lo tendrás en tu mesa a primera hora.", "", "Ela tratou você por usted a conversa toda: mantenha usted."))] },
];

export const C2_UNITS = [
  { id: "c2-1", level: "C2", title: "Discordar com elegância", goal: "Matizar, conceder e rebater em registro culto", topics: ["oraciones-subordinadas", "opinar-concordar", "subjuntivo-imperfecto"], skills: ["condicionales", "conectores", "lexico-academico"], cats: ["Opinião e argumentação"], tense: "subjuntivo", verbs: ["discrepar", "matizar", "aludir", "prescindir"], reading: "elogio-de-la-duda", listen: "li-17", cloze: "cloze35", talk: "desacuerdo" },
  { id: "c2-2", level: "C2", title: "O que não se diz", goal: "Captar ironia, subentendidos e estilo literário", topics: ["registro-tu-usted", "voz-pasiva-impersonales", "pronombres-relativos"], skills: ["subjuntivo-pasado", "expresiones-idiomaticas", "registro"], cats: ["Expressões idiomáticas", "Relações e sentimentos"], tense: "pluscuamperfecto", verbs: ["suscitar", "carecer", "propiciar"], reading: "la-casa-de-los-relojes", listen: "li-18", cloze: "cloze36", talk: null },
];
