// Verbos novos desta seção. Não repetem os da Biblioteca.
// infinitivo | mudança (ie, ue, i, ie-i, í, ú, y ou nada) | português | nível | grupos | exemplo | tradução
const RAW = `
preferir|ie-i|preferir|A2|muda|Prefiero ir andando.|Prefiro ir a pé.
pedir|i|pedir|A2|muda|Pide la cuenta, por favor.|Peça a conta, por favor.
servir|i|servir|A2|muda|Esto no sirve para nada.|Isto não serve para nada.
repetir|i|repetir|A2|muda|¿Puede repetir la pregunta?|Pode repetir a pergunta?
conseguir|i|conseguir|B1|muda|Consiguió el trabajo.|Conseguiu o emprego.
corregir|i|corrigir|B1|muda|El profesor corrige los ejercicios.|O professor corrige os exercícios.
mentir|ie-i|mentir|B1|muda|No me mientas.|Não minta para mim.
divertirse|ie-i|divertir-se|A2|muda,pron|Nos divertimos muchísimo.|Nós nos divertimos muito.
despedirse|i|despedir-se|B1|muda,pron,prep:de|Se fue sin despedirse de nadie.|Foi embora sem se despedir de ninguém.
convertirse|ie-i|tornar-se|B2|muda,pron,prep:en|Se convirtió en una actriz famosa.|Tornou-se uma atriz famosa.
arrepentirse|ie-i|arrepender-se|B1|muda,pron,prep:de|No me arrepiento de nada.|Não me arrependo de nada.
acostarse|ue|deitar-se, ir dormir|A2|muda,pron|Me acuesto a las once.|Vou dormir às onze.
acordarse|ue|lembrar-se|B1|muda,pron,prep:de|¿Te acuerdas de mí?|Você se lembra de mim?
sentarse|ie|sentar-se|A2|muda,pron|Siéntese, por favor.|Sente-se, por favor.
negarse|ie|recusar-se|B2|muda,pron,prep:a|Se negó a firmar.|Recusou-se a assinar.
volverse|ue|virar, tornar-se; voltar-se|B2|muda,pron|Se ha vuelto muy exigente.|Ficou muito exigente.
quejarse||reclamar|B1|pron,prep:de|Los vecinos se quejan del ruido.|Os vizinhos reclamam do barulho.
atreverse||atrever-se, ter coragem|B1|pron,prep:a|No me atrevo a preguntar.|Não tenho coragem de perguntar.
quedarse||ficar|A2|pron|Me quedé en casa.|Fiquei em casa.
irse||ir embora|A2|pron,irr|Me voy, es tarde.|Vou embora, está tarde.
ponerse||pôr (roupa); ficar|A2|pron,irr|Se puso rojo.|Ficou vermelho.
hacerse||tornar-se, fazer-se|B1|pron,irr|Se hizo médica.|Tornou-se médica.
caerse||cair|A2|pron,irr|Me caí en la escalera.|Caí na escada.
enterarse||ficar sabendo|B1|pron,prep:de|Me enteré de la noticia ayer.|Fiquei sabendo da notícia ontem.
enfadarse||ficar bravo|A2|pron,prep:con|Se enfadó conmigo.|Ficou bravo comigo.
preocuparse||preocupar-se|A2|pron,prep:por|No te preocupes por eso.|Não se preocupe com isso.
mudarse||mudar-se de casa|A2|pron,prep:a|Se mudaron a Gijón.|Mudaram-se para Gijón.
equivocarse||enganar-se|B1|pron,prep:de|Me equivoqué de calle.|Errei a rua.
acostumbrarse||acostumar-se|B1|pron,prep:a|Me he acostumbrado al frío.|Eu me acostumei com o frio.
dedicarse||trabalhar com, dedicar-se|A2|pron,prep:a|¿A qué te dedicas?|Com o que você trabalha?
parecer||parecer|A2|irr|Me parece una buena idea.|Acho uma boa ideia.
ofrecer||oferecer|B1|irr|Le ofrecieron un café.|Ofereceram-lhe um café.
agradecer||agradecer|B1|irr|Te agradezco la ayuda.|Agradeço a sua ajuda.
traducir||traduzir|B1|irr|Tradujo la novela en un mes.|Traduziu o romance em um mês.
producir||produzir|B1|irr|La región produce vino.|A região produz vinho.
traer||trazer|A2|irr|Trajeron un postre.|Trouxeram uma sobremesa.
caer||cair|B1|irr|Cayó mucha nieve.|Caiu muita neve.
caber||caber|B2|irr|No cabemos todos en el coche.|Não cabemos todos no carro.
valer||valer, custar|A2|irr|¿Cuánto vale?|Quanto custa?
contar|ue|contar|A2|muda,prep:con|Cuento contigo.|Conto com você.
mostrar|ue|mostrar|A2|muda|Muéstrame la foto.|Mostre-me a foto.
soñar|ue|sonhar|B1|muda,prep:con|Sueño con viajar a Chile.|Sonho em viajar para o Chile.
resolver|ue|resolver|B1|muda|Han resuelto el problema.|Resolveram o problema.
devolver|ue|devolver|A2|muda|Devuélveme el libro.|Devolva-me o livro.
mover|ue|mover, mexer|B1|muda|No muevas la mesa.|Não mexa na mesa.
oler|ue|cheirar|B1|muda,prep:a|Huele a pan recién hecho.|Cheira a pão fresco.
adquirir|ie|adquirir|B2|muda|Adquirió mucha experiencia.|Adquiriu muita experiência.
freír|i|fritar|B1|muda,irr|Fríe el ajo primero.|Frite o alho primeiro.
insistir||insistir|B1|prep:en|Insistió en pagar.|Insistiu em pagar.
depender||depender|A2|prep:de|Depende del tiempo.|Depende do tempo.
consistir||consistir|B1|prep:en|El examen consiste en cuatro pruebas.|O exame consiste em quatro provas.
confiar|í|confiar|B1|prep:en|Confía en tu equipo.|Confia na sua equipe.
enviar|í|enviar|A2|irr|Te envío la dirección.|Envio o endereço.
continuar|ú|continuar|A2|irr|La obra continúa.|A obra continua.
actuar|ú|atuar, agir|B1|irr|Actuó con prudencia.|Agiu com prudência.
huir|y|fugir|B2|irr,prep:de|Huyeron de la guerra.|Fugiram da guerra.
incluir|y|incluir|B1|irr|El precio incluye el desayuno.|O preço inclui o café da manhã.
destruir|y|destruir|B2|irr|El fuego destruyó el bosque.|O fogo destruiu a floresta.
obtener||obter|B2|irr|Obtuvo una beca.|Obteve uma bolsa.
mantener||manter|B1|irr|Mantén la calma.|Mantenha a calma.
proponer||propor|B1|irr|Propuso otra fecha.|Propôs outra data.
suponer||supor|B1|irr|Supongo que vendrá.|Suponho que virá.
intervenir||intervir|C1|irr,prep:en|Intervino en el debate.|Interveio no debate.
deshacer||desfazer|B1|irr|Deshizo la maleta.|Desfez a mala.
satisfacer||satisfazer|C1|irr|La respuesta no me satisfizo.|A resposta não me satisfez.
contradecir||contradizer|C1|irr|Los datos contradicen la teoría.|Os dados contradizem a teoria.
proteger||proteger|B1|irr,prep:de|La crema protege del sol.|O creme protege do sol.
coger||pegar|A2|irr|Coge el paraguas.|Pegue o guarda-chuva.
convencer||convencer|B1|irr,prep:de|Me convenció de que era verdad.|Convenceu-me de que era verdade.
acabar||acabar, terminar|A2|prep:de|Acabo de llegar.|Acabei de chegar.
tratar||tratar; tentar|B1|prep:de|Trata de descansar.|Tente descansar.
soler|ue|costumar|B1|muda,modal|Suelo desayunar en casa.|Costumo tomar café da manhã em casa.
haber||haver, existir|A2|imp,irr|Había mucha gente.|Havia muita gente.
llover|ue|chover|A2|imp,muda|Ha llovido toda la noche.|Choveu a noite toda.
nevar|ie|nevar|A2|imp,muda|En enero nieva en la sierra.|Em janeiro neva na serra.
amanecer||amanhecer|B1|imp|En verano amanece a las siete.|No verão amanhece às sete.`;
export const NEW_VERBS = RAW.trim().split("\n").map((l) => { const [inf, change, pt, level, groups, ex, exPt] = l.split("|"); const g = groups.split(","); return { inf, change, pt, level, groups: g.map((x) => x.split(":")[0]), prep: g.find((x) => x.startsWith("prep:"))?.slice(5) || "", ex, exPt, isNew: true }; });

export const TENSES = [
  { id: "pres", mode: "Indicativo", name: "Presente", use: "O que acontece agora, hábitos, verdades gerais e futuro próximo combinado.", ex: ["Mañana salgo a las ocho.", "Amanhã saio às oito."] },
  { id: "perf", mode: "Indicativo", name: "Pretérito perfecto", use: "Passado ligado ao presente: hoy, esta semana, alguna vez, ya, todavía no.", ex: ["Hoy he dormido mal.", "Hoje dormi mal."] },
  { id: "indef", mode: "Indicativo", name: "Pretérito indefinido", use: "Fatos terminados: ayer, en 2019, la semana pasada.", ex: ["Ayer llegué tarde.", "Ontem cheguei tarde."] },
  { id: "imperf", mode: "Indicativo", name: "Pretérito imperfecto", use: "Cenário, hábito e descrição no passado. Também cortesia: quería un café.", ex: ["De niña vivía en el campo.", "Quando criança, morava no campo."] },
  { id: "plusc", mode: "Indicativo", name: "Pretérito pluscuamperfecto", use: "Algo anterior a outro fato passado.", ex: ["Cuando llegué, ya habían cenado.", "Quando cheguei, já tinham jantado."] },
  { id: "anterior", mode: "Indicativo", name: "Pretérito anterior", use: "Imediatamente antes de outro fato. Só em textos literários e antigos: basta reconhecer.", ex: ["Apenas hubo salido, sonó el teléfono.", "Mal havia saído, tocou o telefone."] },
  { id: "fut", mode: "Indicativo", name: "Futuro simple", use: "Previsões, promessas e suposições sobre o presente.", ex: ["Serán las nueve.", "Devem ser nove horas."] },
  { id: "futp", mode: "Indicativo", name: "Futuro compuesto", use: "O que estará terminado antes de um momento futuro, ou suposição sobre o passado recente.", ex: ["Ya habrá llegado.", "Já deve ter chegado."] },
  { id: "cond", mode: "Condicional", name: "Condicional simple", use: "Hipótese, conselho, cortesia e futuro visto do passado.", ex: ["Yo que tú, no iría.", "Eu, no seu lugar, não iria."] },
  { id: "condc", mode: "Condicional", name: "Condicional compuesto", use: "O que teria acontecido e não aconteceu.", ex: ["Te habría llamado.", "Eu teria ligado para você."] },
  { id: "subj", mode: "Subjuntivo", name: "Presente de subjuntivo", use: "Desejo, dúvida, conselho e futuro depois de cuando.", ex: ["Cuando llegues, avísame.", "Quando chegar, me avise."] },
  { id: "subjperf", mode: "Subjuntivo", name: "Perfecto de subjuntivo", use: "Reação ou dúvida, agora, sobre algo já ocorrido.", ex: ["Me alegro de que hayas venido.", "Fico feliz que você tenha vindo."] },
  { id: "subjimp", mode: "Subjuntivo", name: "Imperfecto de subjuntivo", use: "Depois de um verbo no passado ou no condicional, com si e com como si. As formas em -ra e -se valem o mesmo.", ex: ["Si tuviera tiempo, iría.", "Se eu tivesse tempo, iria."] },
  { id: "subjplusc", mode: "Subjuntivo", name: "Pluscuamperfecto de subjuntivo", use: "Condição impossível sobre o passado, arrependimento e censura.", ex: ["Ojalá lo hubiera sabido.", "Quem dera eu tivesse sabido."] },
  { id: "imp", mode: "Imperativo", name: "Imperativo afirmativo", use: "Ordens, conselhos e instruções. Os pronomes vão colados no fim.", ex: ["Dímelo.", "Diga-me."] },
  { id: "impn", mode: "Imperativo", name: "Imperativo negativo", use: "Proibições. Usa o subjuntivo, com o pronome antes.", ex: ["No me lo digas.", "Não me diga."] },
];

const cl = (text, ...gaps) => ({ t: "cloze", ins: "Elige la opción correcta.", text, gaps: gaps.map(([x, ...o]) => ({ o, x })) });
const fi = (text, ...gaps) => ({ t: "fill", ins: "Completa con la forma adecuada.", text, gaps: gaps.map(([x, ...a]) => ({ a, x })) });
export const VERB_THEMES = [
  { id: "regulares", level: "A1", title: "Verbos regulares", lead: "Três modelos que servem para milhares de verbos.", group: null, list: ["hablar", "comer", "vivir", "trabajar", "beber", "escribir"],
    parts: [{ h: "Terminações do presente", table: [["Pessoa", "-ar", "-er", "-ir"], ["yo", "-o", "-o", "-o"], ["tú", "-as", "-es", "-es"], ["él, ella, usted", "-a", "-e", "-e"], ["nosotros", "-amos", "-emos", "-imos"], ["vosotros", "-áis", "-éis", "-ís"], ["ellos, ustedes", "-an", "-en", "-en"]] }, { h: "Só a ortografia muda", p: "Para manter o som: **buscar → busqué**, **pagar → pagué**, **empezar → empecé**, **coger → cojo**. Não são irregulares: mudam só na escrita." }],
    mistakes: [["Nosotros comimos todos los días aquí", "Nosotros comemos todos los días aquí", "Comimos é passado; no presente, comemos."], ["Yo busqé", "Yo busqué", "Antes de e, o som k se escreve qu."]],
    blocks: [fi("Ayer (buscar, yo) {1} las llaves una hora. Nosotros (vivir) {2} aquí desde enero. ¿Vosotros (beber) {3} café?", ["c → qu.", "busqué"], ["Presente.", "vivimos"], ["Vosotros.", "bebéis"])] },
  { id: "irregulares", level: "A2", title: "Verbos irregulares", lead: "Os que aparecem em qualquer texto.", group: "irr", list: ["ser", "ir", "tener", "hacer", "decir", "poner", "venir", "saber", "poder", "querer"],
    parts: [{ h: "Indefinido forte", p: "Raiz própria e terminações sem acento: **-e, -iste, -o, -imos, -isteis, -ieron**.", table: [["Verbo", "Raiz", "Exemplo"], ["tener, estar, andar", "tuv-, estuv-, anduv-", "tuve, estuvo"], ["poder, poner, saber", "pud-, pus-, sup-", "pude, puso"], ["hacer, querer, venir", "hic-, quis-, vin-", "hice, hizo, vino"], ["decir, traer, -ducir", "dij-, traj-, -duj-", "dijeron, trajeron (sem i)"]] }, { h: "Yo diferente", p: "**conozco, traduzco, salgo, pongo, traigo, caigo, quepo, sé, doy**. Dessa forma sai o presente de subjuntivo: conozca, salga, quepa." }],
    mistakes: [["Dijieron", "Dijeron", "Depois de j, sem i."], ["Andé", "Anduve", "Andar segue estar."], ["Yo conduzo", "Yo conduzco", "-cer e -cir: yo -zco."]],
    blocks: [fi("Ayer (traer, ellos) {1} el pan y yo (hacer) {2} la cena. No (caber, yo) {3} en este pantalón.", ["Raiz traj-.", "trajeron"], ["Raiz hic-.", "hice"], ["Presente.", "quepo"])] },
  { id: "cambio-vocal", level: "A2", title: "Mudança de vogal", lead: "pienso, pero pensamos: o padrão da bota.", group: "muda", list: ["pensar", "volver", "dormir", "sentir", "jugar", "empezar"],
    parts: [{ h: "Os padrões", table: [["Mudança", "Verbos", "Exemplo"], ["e → ie", "pensar, preferir, sentarse", "prefiero, preferimos"], ["o → ue", "contar, volver, dormir", "cuento, contamos"], ["e → i", "pedir, servir, repetir", "pido, pedimos"], ["u → ue", "jugar", "juego, jugamos"]] }, { h: "Os -ir mudam também no passado", p: "Na 3ª pessoa: **pidió, pidieron; durmió, durmieron; sintió, sintieron**. E no gerúndio: **pidiendo, durmiendo**." }, { h: "No subjuntivo", p: "-ar e -er perdem a mudança em nosotros (**pensemos**). Os -ir ficam com i ou u (**sintamos, durmamos**)." }],
    mistakes: [["Nosotros piensamos", "Nosotros pensamos", "Nosotros e vosotros ficam fora."], ["Él pedió", "Él pidió", "3ª pessoa do indefinido: i."], ["Prefero", "Prefiero", "Compare com o português: prefiro."]],
    blocks: [fi("Ella (pedir) {1} sopa y ellos (preferir) {2} pescado: eso fue ayer. Quiero que (dormir, nosotros) {3} bien.", ["Indefinido.", "pidió"], ["Indefinido.", "prefirieron"], ["Subjuntivo.", "durmamos"])] },
  { id: "pronominales", level: "B1", title: "Reflexivos e pronominais", lead: "Quando o se muda o sentido do verbo.", group: "pron", list: ["levantarse", "llamarse", "vestirse"],
    parts: [{ h: "O pronome muda o sentido", table: [["Sem pronome", "Com pronome"], ["ir: ir a um lugar", "irse: ir embora"], ["dormir: dormir", "dormirse: pegar no sono"], ["parecer: parecer", "parecerse a: ser parecido com"], ["quedar: combinar; restar", "quedarse: ficar"], ["acordar: combinar", "acordarse de: lembrar-se"], ["volver: voltar", "volverse: tornar-se"], ["llevar: levar", "llevarse: levar consigo; dar-se"]] }, { h: "Existem só com pronome", p: "**arrepentirse, quejarse, atreverse, suicidarse, jactarse**." }, { h: "Com roupa e corpo, artigo", p: "Me lavo **las** manos. Ponte **el** abrigo. Não se usa mi nem tu." }],
    mistakes: [["Yo quedé en casa", "Me quedé en casa", "Permanecer: quedarse."], ["Lavo mis manos", "Me lavo las manos", "Pronome + artigo."], ["Me recuerdo de ti", "Me acuerdo de ti / Te recuerdo", "Recordar sem pronome nem de."]],
    blocks: [cl("Anoche {1} a las doce, pero no {2} hasta las tres. Por la mañana {3} de casa sin desayunar porque no {4} de la reunión.", ["Ir para a cama.", "me acosté", "acosté", "me acordé"], ["Pegar no sono.", "me dormí", "dormí a", "me quedé"], ["Sair, ir embora.", "me fui", "fui", "me quedé"], ["Lembrar-se.", "me acordaba", "acordaba", "me recordaba"])] },
  { id: "preposicion", level: "B1", title: "Verbos com preposição", lead: "A preposição faz parte do verbo: aprenda os dois juntos.", group: "prep", list: [],
    parts: [{ h: "Por preposição", table: [["Preposição", "Verbos"], ["a", "atreverse, negarse, acostumbrarse, dedicarse, oler, ayudar, empezar"], ["de", "acordarse, arrepentirse, quejarse, enterarse, depender, tratar, enamorarse"], ["en", "confiar, insistir, consistir, convertirse, pensar, fijarse"], ["con", "soñar, contar, casarse, enfadarse"], ["por", "preocuparse, interesarse, optar, esforzarse"]] }, { h: "A preposição fica antes de que", p: "Me alegro **de que** vengas. Insisto **en que** es verdad. Se um verbo não leva preposição, não a invente: Creo **que** sí." }],
    mistakes: [["Sueño en viajar", "Sueño con viajar", "Soñar con."], ["Depende en el tiempo", "Depende del tiempo", "Depender de."], ["Pienso de que es tarde", "Pienso que es tarde", "Dequeísmo: preposição de mais."]],
    blocks: [cl("Me enteré {1} que Luis se casa {2} Eva. Siempre soñó {3} una boda pequeña, pero ella insiste {4} invitar a todos.", ["Enterarse de.", "de", "a", "en"], ["Casarse con.", "con", "a", "de"], ["Soñar con.", "con", "en", "de"], ["Insistir en.", "en", "con", "a"])] },
  { id: "modales", level: "A2", title: "Construções modais", lead: "Poder, deber, tener que, hay que.", group: "modal", list: ["poder", "querer", "saber", "necesitar", "deber"],
    parts: [{ h: "Obrigação e conselho", table: [["Construção", "Sentido", "Exemplo"], ["tener que + inf.", "obrigação de alguém", "Tengo que irme."], ["hay que + inf.", "obrigação geral", "Hay que reciclar."], ["deber + inf.", "dever, conselho", "Debes descansar."], ["deber de + inf.", "suposição", "Debe de estar enfermo."], ["haber de + inf.", "obrigação, registro formal", "Ha de saberse."]] }, { h: "Capacidade", p: "**Saber** nadar é ter aprendido; **poder** nadar hoje é ter condições. Em português, as duas ideias cabem em “saber” e “poder” do mesmo modo." }, { h: "Quería, podría, debería", p: "O imperfecto e o condicional suavizam pedidos e conselhos. Valem pontos na prova oral." }],
    mistakes: [["Tengo de estudiar", "Tengo que estudiar", "Tener que."], ["Hay de hacer", "Hay que hacer", "Hay que."], ["Necesito de ayuda", "Necesito ayuda", "Sem de."]],
    blocks: [cl("Para entrar {1} mostrar el carné. Yo no {2} conducir: nunca aprendí. No contesta; {3} estar durmiendo.", ["Regra geral.", "hay que", "tiene que", "debe de"], ["Habilidade.", "sé", "puedo", "conozco"], ["Suposição.", "debe de", "hay que", "tiene de"])] },
  { id: "impersonales", level: "B1", title: "Verbos impessoais", lead: "Sem sujeito: tempo, existência e se.", group: "imp", list: [],
    parts: [{ h: "Sempre na 3ª pessoa do singular", table: [["Uso", "Exemplo"], ["fenômenos do tempo", "Llueve. Nevó ayer."], ["hacer para clima e tempo", "Hace frío. Hace dos años que no lo veo."], ["haber para existir", "Hubo tres accidentes."], ["ser para horas e avaliações", "Es tarde. Es importante leer."], ["se impessoal", "Aquí se vive bien."]] }, { h: "Haber não concorda", p: "**Había muchas personas**, nunca habían. É o erro mais corrigido, também entre nativos." }],
    mistakes: [["Habían muchas personas", "Había muchas personas", "Existir: só singular."], ["Hacen tres años", "Hace tres años", "Hacer de tempo: singular."], ["Está frío (o tempo)", "Hace frío", "Clima com hacer."]],
    blocks: [cl("El año pasado {1} dos tormentas fuertes. {2} mucho calor y no {3} ni una gota en agosto.", ["Existir, passado.", "hubo", "hubieron", "habían"], ["Clima.", "Hacía", "Estaba", "Hacían"], ["Fato no passado.", "cayó", "cayeron", "caían"])] },
  { id: "de-cambio", level: "B2", title: "Ficar e tornar-se em espanhol", lead: "Ponerse, quedarse, volverse, hacerse, convertirse en, llegar a ser.", group: null, list: ["ponerse", "quedarse", "volverse", "hacerse", "convertirse"],
    parts: [{ h: "Qual escolher", table: [["Verbo", "Tipo de mudança", "Exemplo"], ["ponerse", "passageira: humor, cor, saúde", "Se puso nervioso."], ["quedarse", "resultado, estado que fica", "Se quedó sordo. Se quedó sin trabajo."], ["volverse", "caráter, sem controle", "Se volvió desconfiado."], ["hacerse", "decisão, profissão, ideologia, idade", "Se hizo vegetariana. Se hizo tarde."], ["convertirse en", "transformação grande, + nome", "Se convirtió en un símbolo."], ["llegar a ser", "resultado de um processo longo", "Llegó a ser directora."]] }],
    mistakes: [["Se quedó contento con la noticia, por um momento", "Se puso contento", "Humor passageiro: ponerse."], ["Se puso médico", "Se hizo médico", "Profissão: hacerse."], ["Se convirtió famoso", "Se hizo famoso / Se convirtió en un famoso", "Convertirse en + nome."]],
    blocks: [cl("Al oír la noticia, Marta {1} pálida. Con los años {2} muy reservada. Su pueblo {3} en un destino turístico y ella {4} sin vecinos.", ["Mudança passageira.", "se puso", "se hizo", "se volvió"], ["Caráter.", "se volvió", "se puso", "se quedó"], ["Transformação + en.", "se convirtió", "se hizo", "se puso"], ["Resultado: perda.", "se quedó", "se puso", "se volvió"])] },
];
