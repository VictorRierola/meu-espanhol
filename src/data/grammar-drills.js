// Exercícios de gramática. Um item por linha.
//   choice: o[0] é sempre a resposta certa (o motor embaralha as opções)
//   type:   a[0] é a resposta exibida; as demais também são aceitas
//   order:  a é a frase-alvo; alt são outras ordens naturais
// x explica o porquê, em português. Os ids não mudam: são a chave da revisão espaçada (gd:<id>).
const c = (id, level, skill, q, o, x, i) => ({ id, level, skill, type: "choice", q, o, x, i });
const t = (id, level, skill, q, a, x, i) => ({ id, level, skill, type: "type", q, a: [].concat(a), x, i });
const r = (id, level, skill, a, pt, x, alt = []) => ({ id, level, skill, type: "order", a, pt, x, alt });

export const GRAMMAR_DRILLS = [
  // ser e estar
  c("gd-se-1", "A1", "ser-estar", "Mi hermano ___ cansado hoy.", ["está", "es", "son"], "Cansaço de hoje é um estado, então estar. Igual ao português: ele está cansado."),
  c("gd-se-4", "A1", "ser-estar", "Yo ___ de Brasil.", ["soy", "estoy", "es"], "Origem pede ser: soy de Brasil. Com yo, a forma é soy."),
  t("gd-se-5", "A1", "ser-estar", "El baño ___ al fondo. (ser / estar)", "está", "Onde uma coisa fica pede estar em espanhol, mesmo quando o português diz “o banheiro é no fundo”."),
  c("gd-se-6", "A1", "ser-estar", "¿Dónde ___ la farmacia?", ["está", "es", "hay"], "Para localizar algo definido (la farmacia), use estar. Hay só apresenta algo novo: ¿hay una farmacia por aquí?"),
  t("gd-se-2", "A2", "ser-estar", "Mi tía es médica y hoy ___ muy ocupada en el hospital. (ser / estar)", "está", "Profissão vai com ser (es médica). Estar ocupada hoje é passageiro: está."),
  c("gd-se-3", "A2", "ser-estar", "La sopa ___, no la quiero.", ["está fría", "es fría", "está frío"], "A sopa esfriou: é o estado dela agora, então estar. E sopa é feminino: fría."),
  c("gd-se-7", "A2", "ser-estar", "La reunión ___ en la sala dos.", ["es", "está", "hay"], "Exceção importante: quando um evento acontece em algum lugar, usa-se ser. La reunión es en la sala dos."),
  c("gd-se-8", "B1", "ser-estar", "Nuria ___ muy lista: siempre encuentra una solución.", ["es", "está", "hay"], "Ser listo é ser esperto. Estar listo é estar pronto. O adjetivo muda de sentido com o verbo."),

  // artigos e contrações
  c("gd-ar-1", "A1", "articulos", "___ agua está fría.", ["El", "La", "Lo"], "Agua é feminina (fría), mas usa el no singular porque começa com a tônico: el agua, las aguas."),
  c("gd-ar-2", "A1", "articulos", "Mi padre es ___.", ["profesor", "un profesor", "lo profesor"], "Profissão depois de ser vai sem artigo: es profesor. O artigo volta se houver qualidade: es un profesor excelente."),
  c("gd-ar-3", "A1", "articulos", "Vamos ___ cine esta noche.", ["al", "en el", "a la"], "Ir pede a, e a + el vira al: vamos al cine. Nada de “no cinema”: em espanhol não se diz ir en el."),
  t("gd-ar-4", "A1", "articulos", "Vengo ___ mercado. (de + el)", "del", "De + el vira del. São só duas contrações em espanhol: al e del."),
  c("gd-ar-5", "A2", "articulos", "Pon los libros ___ mesa.", ["en la", "na", "a la"], "En não se junta com o artigo: en la mesa, en el coche. Só al e del se contraem."),
  c("gd-ar-6", "A2", "articulos", "___ importante es empezar.", ["Lo", "El", "O"], "“O importante” vira lo importante. Lo + adjetivo fala de uma ideia; el importante só serviria para um homem."),

  // gênero e número
  c("gd-cc-1", "A1", "concordancia", "Las casas son muy ___.", ["grandes", "grande", "grandas"], "Casas está no plural, então grandes. Adjetivo em -e não muda no feminino."),
  c("gd-cc-2", "A1", "concordancia", "¿Cuál es el plural de la luz?", ["las luces", "las luzes", "los luces"], "Palavra terminada em -z faz plural em -ces: luz, luces; vez, veces."),
  c("gd-cc-3", "A2", "concordancia", "___ viaje fue muy largo.", ["El", "La", "Las"], "Viagem é feminina, mas el viaje é masculino. Vale para as palavras em -aje: el mensaje, el garaje, el paisaje."),
  c("gd-cc-4", "A2", "concordancia", "¿Me pasas ___, por favor?", ["la sal", "el sal", "lo sal"], "O sal, mas la sal. Outras que trocam de gênero: la leche, la miel, la sangre, la nariz."),
  c("gd-cc-5", "B1", "concordancia", "Hay ___ grave en ese argumento.", ["un problema", "una problema", "unos problema"], "Problema é masculino nas duas línguas, apesar do -a: un problema, el sistema, el idioma."),

  // presente
  r("gd-ro-1", "A1", "presente", "Yo trabajo en una oficina grande.", "Eu trabalho num escritório grande.", "Oficina é escritório; oficina mecânica é taller. O adjetivo vem depois do substantivo."),
  t("gd-pt-1", "A1", "presente", "Nosotros ___ español por la noche. (estudiar)", "estudiamos", "Verbos em -ar com nosotros terminam em -amos: estudiamos."),
  c("gd-pt-2", "A1", "presente", "¿A qué hora ___ tú?", ["te levantas", "se levanta", "te levanta"], "Com tú, o pronome é te e o verbo termina em -s: te levantas."),
  t("gd-pt-3", "A1", "presente", "Yo no ___ dónde está mi móvil. (saber)", "sé", "Saber é irregular em yo: yo sé, com acento para não se confundir com o pronome se."),
  t("gd-pt-4", "A1", "presente", "Ellos ___ ir al cine. (querer)", "quieren", "O e da raiz vira ie quando é tônico: quiero, quieres, quiere, quieren, mas queremos."),
  r("gd-pt-5", "A1", "presente", "Tengo veinte años.", "Eu tenho vinte anos.", "Idade se diz com tener, como em português. E o ñ faz diferença: años, nunca anos."),

  // negação
  c("gd-ng-1", "A2", "negacion", "No veo a ___ en la calle.", ["nadie", "alguien", "nada"], "Depois de no, use a palavra negativa: no veo a nadie. É a mesma dupla negação do português: não vejo ninguém."),
  r("gd-ng-2", "A1", "negacion", "No tengo hambre.", "Não estou com fome.", "Fome, sede, frio e sono vão com tener: tengo hambre, tengo sed. Estar con hambre não é natural."),
  c("gd-ng-3", "A2", "negacion", "—No me gusta el café. —A mí ___.", ["tampoco", "también", "también no"], "Para concordar com uma negação, tampoco (também não)."),
  c("gd-ng-4", "A2", "negacion", "___ he estado en Perú.", ["Nunca", "No nunca", "Nada"], "Se a palavra negativa vem antes do verbo, não se usa no: nunca he estado. Ou então: no he estado nunca."),

  // preposições
  r("gd-ro-2", "A2", "preposiciones", "Vamos a salir de vacaciones en agosto.", "Vamos sair de férias em agosto.", "Ir + a + infinitivo: vamos a salir. O a é obrigatório, mesmo que em português seja “vamos sair”.", ["En agosto vamos a salir de vacaciones."]),
  c("gd-pz-1", "A1", "preposiciones", "Voy ___ trabajo en metro.", ["al", "en el", "para el"], "Destino com ir pede a: voy al trabajo. O meio de transporte vai com en: en metro."),
  c("gd-pz-2", "A2", "preposiciones", "Estoy buscando ___ mi hermana.", ["a", "la", "por"], "Quando o objeto direto é uma pessoa, entra a preposição a: busco a mi hermana, veo a Juan."),
  c("gd-pz-3", "A2", "preposiciones", "El lunes empiezo ___ trabajar.", ["a", "de", "—"], "Empezar pede a antes do infinitivo: empiezo a trabajar."),
  c("gd-pz-4", "B1", "preposiciones", "Sueño ___ vivir cerca del mar.", ["con", "en", "de"], "Soñar con, pensar en, depender de, casarse con: vale memorizar o verbo já com a preposição."),

  // por e para
  c("gd-pp-1", "B1", "por-para", "Este regalo es ___ ti.", ["para", "por", "a"], "Quem recebe vai com para: es para ti."),
  c("gd-pp-2", "B1", "por-para", "Caminamos ___ el parque toda la tarde.", ["por", "para", "a"], "Andar dentro ou através de um lugar, sem destino, é por."),
  c("gd-pp-3", "B1", "por-para", "Necesito el informe ___ el viernes.", ["para", "por", "a"], "Prazo final vai com para: para el viernes."),
  c("gd-pp-5", "A2", "por-para", "Estudio español ___ viajar.", ["para", "por", "de"], "Objetivo é para + infinitivo, igual ao português."),
  c("gd-pp-6", "A2", "por-para", "Gracias ___ tu ayuda.", ["por", "para", "de"], "Motivo é por: gracias por, perdón por."),
  c("gd-pp-4", "B2", "por-para", "Fue despedido ___ llegar tarde constantemente.", ["por", "para", "de"], "Causa: por + infinitivo. Com para seria o objetivo da demissão, o que não faz sentido."),

  // pronomes
  t("gd-po-1", "A2", "pronombres-objeto", "—¿Tienes las llaves? —Sí, ___ tengo en el bolso.", "las", "Las llaves é feminino plural, então las. O pronome vem antes do verbo conjugado."),
  c("gd-po-4", "A2", "pronombres-objeto", "—¿Y Marta? —Mañana ___ llamo.", ["la", "lo", "ella"], "Em espanhol não se diz “llamo ella”, como no português falado “ligo pra ela”. O pronome é la: la llamo."),
  c("gd-po-2", "B1", "pronombres-objeto", "Le di el libro a Juan. → ___ di.", ["Se lo", "Le lo", "Lo le"], "Le vira se antes de lo, la, los, las: se lo di. Le lo não existe."),
  t("gd-po-3", "B1", "pronombres-objeto", "Compré las flores para mi madre. → ___ compré. (dois pronomes)", "Se las", "Para minha mãe é le, que vira se; las flores é las: se las compré."),
  r("gd-po-5", "B1", "pronombres-objeto", "Quiero decírtelo ahora.", "Quero te dizer isso agora.", "Com infinitivo, os pronomes podem ir grudados no fim: decírtelo. Também existe te lo quiero decir.", ["Ahora quiero decírtelo."]),

  // gustar
  c("gd-gu-1", "A2", "gustar", "___ los libros de aventura.", ["Me gustan", "Me gusta", "Yo gusto"], "Em espanhol, a coisa agrada à pessoa. Los libros é plural, então gustan; a pessoa aparece em me."),
  t("gd-gu-2", "A2", "gustar", "A mis padres ___ encanta viajar en verano. (pronome)", "les", "A mis padres é eles: les encanta. O pronome é obrigatório mesmo com a pessoa já citada."),
  r("gd-gu-3", "A1", "gustar", "Me gusta mucho bailar.", "Eu gosto muito de dançar.", "Gustar vai sem de: me gusta bailar. “Me gusta de” é influência do português."),
  c("gd-gu-4", "A2", "gustar", "A Carlos ___ la cabeza.", ["le duele", "duele", "se duele"], "Doler funciona como gustar: me duele, te duele, le duele."),

  // comparativos
  c("gd-cp-1", "A2", "comparativos", "Mi hermano juega ___ que yo.", ["mejor", "más bien", "más mejor"], "Bien e bueno têm comparativo próprio: mejor. Não se diz más bueno para habilidade nem más mejor."),
  t("gd-cp-2", "A2", "comparativos", "Este examen es ___ difícil como el anterior.", "tan", "Igualdade com adjetivo: tan + adjetivo + como."),
  c("gd-cp-3", "A2", "comparativos", "Es la ciudad ___ del país.", ["más bonita", "la más bonita", "muy bonita"], "No superlativo, o artigo aparece uma vez só, antes do substantivo: la ciudad más bonita."),
  c("gd-cp-4", "B1", "comparativos", "Gana más ___ mil euros al mes.", ["de", "que", "a"], "Com números, más de: más de mil euros. Que compara duas coisas: gana más que yo."),

  // passados
  t("gd-ii-1", "A2", "indefinido-imperfecto", "Cuando era niño, ___ en Sevilla. (vivir)", "vivía", "Situação que durava no passado pede imperfecto, como “eu morava”."),
  c("gd-ii-2", "B1", "indefinido-imperfecto", "Estaba viendo la tele cuando ___ el teléfono.", ["sonó", "sonaba", "ha sonado"], "O fundo vai no imperfecto (estaba viendo); o que interrompe, no indefinido (sonó)."),
  c("gd-ii-3", "B1", "indefinido-imperfecto", "Ayer ___ todo el día y no salimos.", ["llovió", "llovía", "llueve"], "Ayer todo el día fecha o período: o fato é visto inteiro, então llovió. Em português também: ontem choveu o dia todo."),
  r("gd-ii-4", "A2", "indefinido-imperfecto", "Cuando llegamos a casa, ya eran las diez.", "Quando chegamos em casa, já eram dez horas.", "Llegar pede a: llegar a casa. Horas no passado vão no imperfecto: eran las diez.", ["Ya eran las diez cuando llegamos a casa."]),
  r("gd-ro-6", "A2", "indefinido-imperfecto", "Anoche cenamos en un restaurante nuevo del centro.", "Ontem à noite jantamos em um restaurante novo do centro.", "Anoche é “ontem à noite” em uma palavra e pede indefinido.", ["Cenamos anoche en un restaurante nuevo del centro."]),
  t("gd-ii-5", "A2", "indefinido-imperfecto", "Ayer nosotros ___ al mercado. (ir)", "fuimos", "Ir e ser têm as mesmas formas no indefinido: fui, fuiste, fue, fuimos, fuisteis, fueron."),
  t("gd-pf-1", "A2", "preterito-perfecto", "Esta semana yo ___ mucho. (trabajar, com haber)", "he trabajado", "Esta semana ainda não acabou: na Espanha usa-se haber + particípio. Na América Latina também se ouve trabajé."),
  c("gd-pf-2", "B1", "preterito-perfecto", "¿Qué se diría en Madrid esta misma tarde?", ["Hoy he comido tarde.", "Hoy había comido tarde.", "Hoy tengo comido tarde."], "Na Espanha, fatos de hoje vão no perfecto: he comido. Na América Latina, hoy comí é o normal. Tengo comido não funciona como “tenho comido”."),
  c("gd-pf-3", "A2", "preterito-perfecto", "Todavía no ___ los deberes.", ["he hecho", "he hacido", "ha hecho"], "Hacer tem particípio irregular: hecho. Com yo, he."),
  c("gd-pq-1", "B2", "pluscuamperfecto", "Cuando llegué, la película ya ___.", ["había empezado", "ha empezado", "empezaba"], "Algo que aconteceu antes de outro fato passado: había + particípio, como “tinha começado”."),
  t("gd-pq-2", "B1", "pluscuamperfecto", "Nunca ___ el mar antes de aquel viaje. (yo, ver)", ["había visto", "yo había visto"], "Antes de um ponto no passado: había visto. O particípio de ver é visto."),
  r("gd-pq-3", "B2", "pluscuamperfecto", "Ya se habían ido cuando llamaste.", "Já tinham ido embora quando você ligou.", "O pronome vem antes de haber: se habían ido. Nada se intercala entre haber e o particípio.", ["Cuando llamaste ya se habían ido."]),

  // futuro e condicional
  t("gd-fu-1", "A2", "futuro", "El año que viene yo ___ la carrera. (terminar)", ["terminaré", "voy a terminar"], "Futuro: infinitivo inteiro + é, ás, á, emos, éis, án. Carrera aqui é curso universitário."),
  t("gd-fu-2", "A2", "futuro", "Mañana nosotros ___ que salir temprano. (tener)", ["tendremos", "vamos a tener"], "Tener muda a raiz no futuro: tendr-. O mesmo vale para poner (pondr-), salir (saldr-) e venir (vendr-)."),
  c("gd-fu-3", "B1", "futuro", "Cuando ___ a casa, te llamo.", ["llegue", "llegaré", "llegar"], "O português usa “quando eu chegar”. O espanhol usa o presente do subjuntivo depois de cuando com ideia de futuro: cuando llegue."),
  t("gd-co-1", "B1", "condicional", "En tu lugar, yo ___ con el jefe directamente. (hablar)", "hablaría", "Conselho hipotético pede condicional: infinitivo + ía."),
  c("gd-co-2", "B2", "condicional", "Si ___ más tiempo, viajaría más.", ["tuviera", "tendría", "tenía"], "Depois de si nunca vai condicional. A hipótese usa o imperfeito do subjuntivo: si tuviera… viajaría."),
  c("gd-co-3", "B1", "condicional", "¿___ ayudarme un momento, por favor?", ["Podría", "Puedo", "Pueda"], "O condicional deixa o pedido mais gentil: ¿podría…? é “poderia”."),
  r("gd-ro-4", "B1", "condicional", "Yo en tu lugar no aceptaría esa oferta.", "Eu, no seu lugar, não aceitaria essa oferta.", "Dar conselho: yo en tu lugar + condicional.", ["En tu lugar yo no aceptaría esa oferta."]),

  // imperativo
  t("gd-im-1", "A2", "imperativo", "___ la puerta, por favor. (cerrar, tú)", "Cierra", "O imperativo de tú é igual ao presente de él: él cierra, ¡cierra!"),
  t("gd-im-2", "B1", "imperativo", "No ___ tan alto, hay gente durmiendo. (hablar, tú)", "hables", "Ordem negativa usa o subjuntivo: no hables, no comas, no vengas."),
  c("gd-im-3", "B1", "imperativo", "___ la verdad, por favor.", ["Dime", "Me di", "Dígame me"], "Na ordem afirmativa, o pronome gruda no fim: di + me = dime."),
  t("gd-im-4", "B1", "imperativo", "¡___ ya, es tarde! (levantarse, tú)", "Levántate", "Levanta + te = levántate. A sílaba a mais pede acento."),
  c("gd-im-5", "A2", "imperativo", "Si vas al súper, ___ pan.", ["compra", "compras", "comprar"], "Pedido para tú: compra, sem -s."),

  // gerúndio e perífrases
  c("gd-ge-1", "A2", "gerundio", "Estoy ___ un libro fascinante.", ["leyendo", "leendo", "leído"], "Entre vogais, -iendo vira -yendo: leyendo, oyendo, construyendo."),
  t("gd-ge-2", "A2", "gerundio", "¿Qué estás ___? (hacer)", "haciendo", "Verbos em -er e -ir: -iendo. Estás haciendo é “você está fazendo”."),
  c("gd-ge-3", "B1", "gerundio", "Mis hijos están ___.", ["durmiendo", "dormiendo", "durmendo"], "Verbos em -ir que mudam a raiz trocam o por u no gerúndio: durmiendo, muriendo."),
  c("gd-pe-1", "B1", "perifrasis", "___ llegar, todavía no he deshecho la maleta.", ["Acabo de", "Tengo que", "Vuelvo a"], "Acabar de + infinitivo: algo feito há muito pouco, igual a “acabei de chegar”, mas no presente."),
  c("gd-pe-2", "B2", "perifrasis", "Llevo dos años ___ español.", ["estudiando", "estudiar", "a estudiar"], "Llevar + tempo + gerúndio: “estudo espanhol há dois anos”."),
  c("gd-pe-3", "B1", "perifrasis", "He ___ fumar.", ["dejado de", "parado de", "dejado a"], "Largar um hábito: dejar de + infinitivo."),
  c("gd-pe-4", "B2", "perifrasis", "Después de la lesión, ___ correr.", ["volvió a", "volvió de", "volvió"], "Volver a + infinitivo: fazer de novo. Voltou a correr."),

  // subjuntivo
  t("gd-sp-1", "B1", "subjuntivo-presente", "Espero que tú ___ venir a mi fiesta el sábado. (poder)", "puedas", "Esperar que, com outra pessoa como sujeito, pede subjuntivo: puedas."),
  c("gd-sp-2", "B1", "subjuntivo-presente", "Quiero que ___ conmigo.", ["vengas", "vienes", "vienas"], "Querer que + outra pessoa pede subjuntivo. Sai de yo vengo: venga, vengas."),
  c("gd-sp-3", "B1", "subjuntivo-presente", "No creo que él ___ razón.", ["tenga", "tiene", "tener"], "Creo que vai com indicativo; no creo que, com subjuntivo: tenga."),
  t("gd-sp-4", "B1", "subjuntivo-presente", "Es importante que nosotros ___ a tiempo a la reunión. (llegar)", "lleguemos", "Es importante que pede subjuntivo. O g vira gu para manter o som: lleguemos."),
  r("gd-ro-3", "B1", "subjuntivo-presente", "Espero que todo salga bien en la entrevista.", "Espero que tudo dê certo na entrevista.", "“Dar certo” é salir bien. Espero que pede subjuntivo: salga.", ["Espero que en la entrevista todo salga bien.", "Espero que en la entrevista salga todo bien.", "Espero que salga todo bien en la entrevista."]),
  t("gd-sb-1", "B2", "subjuntivo-pasado", "Mis padres querían que yo ___ medicina. (estudiar)", ["estudiara", "estudiase"], "Querían está no passado, então o subjuntivo também: estudiara ou estudiase."),
  c("gd-sb-2", "B2", "subjuntivo-pasado", "Si ___ la verdad, no habría venido.", ["hubiera sabido", "había sabido", "habría sabido"], "Hipótese que não aconteceu: si + hubiera + particípio… habría + particípio."),
  t("gd-sb-3", "C1", "subjuntivo-pasado", "Ojalá ___ eso antes de firmar el contrato. (nosotros, saber)", ["hubiéramos sabido", "hubiésemos sabido", "lo hubiéramos sabido"], "Lamento sobre algo que já passou: ojalá + hubiéramos + particípio."),
  c("gd-sb-4", "C1", "subjuntivo-pasado", "Habla como si lo ___ todo.", ["supiera", "sabe", "sepa"], "Como si pede sempre subjuntivo no passado: como si supiera."),

  // condicionais
  t("gd-cd-1", "B1", "condicionales", "Si ___ mañana, no iremos a la playa. (llover)", "llueve", "Condição possível: si + presente. O português diz “se chover”; o espanhol, si llueve."),
  c("gd-cd-2", "C1", "condicionales", "De ___, habría actuado de otra manera.", ["haberlo sabido", "lo haber sabido", "saberlo"], "De + infinitivo composto equivale a “se eu tivesse sabido”. O pronome gruda em haber: haberlo."),
  c("gd-cd-3", "B1", "condicionales", "Si ___ tiempo, te ayudo.", ["tengo", "tuviere", "tendré"], "“Se eu tiver tempo” vira si tengo tiempo. O futuro do subjuntivo praticamente não se usa mais em espanhol."),
  c("gd-cd-4", "C1", "condicionales", "Te lo cuento con tal de que no se lo ___ a nadie.", ["digas", "dices", "dirás"], "Con tal de que (desde que) pede subjuntivo sempre."),

  // conectores, relato, passiva
  c("gd-cn-1", "B1", "conectores", "Estudié mucho, ___ aprobé.", ["por eso", "sin embargo", "aunque"], "Passar foi consequência de estudar: por eso. Sin embargo e aunque indicam contraste."),
  c("gd-cn-2", "B2", "conectores", "___ hacía mucho frío, salimos a caminar.", ["Aunque", "Como", "Por eso"], "Aunque é “embora”. Com um fato conhecido, vai com indicativo: aunque hacía frío."),
  c("gd-cn-3", "B1", "conectores", "No es caro, ___ barato.", ["sino", "pero", "mas"], "Quando a segunda parte corrige a primeira, sino: não é isto, é aquilo."),
  c("gd-cn-4", "B2", "conectores", "Llegamos tarde ___ al tráfico.", ["debido", "por causa", "gracias"], "Debido a dá a causa em tom neutro. Gracias a só combina com algo bom."),
  t("gd-ei-1", "B2", "estilo-indirecto", "«Vivo en Madrid.» → Dijo que ___ en Madrid.", "vivía", "Ao contar o que alguém disse, o presente recua para o imperfecto: vivo, vivía."),
  t("gd-ei-2", "B2", "estilo-indirecto", "«¿Dónde vives?» → Me preguntó dónde ___.", "vivía", "Na pergunta indireta somem os ¿?, mas dónde mantém o acento. O verbo recua: vivía."),
  r("gd-ro-5", "B2", "estilo-indirecto", "Me dijo que vendría al día siguiente.", "Ele me disse que viria no dia seguinte.", "Vendré vira vendría, e mañana vira al día siguiente.", ["Me dijo que al día siguiente vendría."]),
  c("gd-ei-3", "B2", "estilo-indirecto", "«¡Espérame!» → Me pidió que lo ___.", ["esperara", "espere", "esperaba"], "Ordem contada no passado: pidió que + imperfeito do subjuntivo."),
  t("gd-vp-1", "B1", "voz-pasiva", "Se ___ pisos en esta zona. (vender, presente)", "venden", "O verbo concorda com o que é vendido: se vende un piso, se venden pisos."),
  c("gd-vp-2", "B2", "voz-pasiva", "El puente fue construido ___ los romanos.", ["por", "de", "para"], "Na passiva, quem faz a ação vem com por."),
  c("gd-vp-3", "B1", "voz-pasiva", "En este restaurante ___ muy bien.", ["se come", "se comen", "come"], "Se impessoal, sem sujeito: se come bien, como “aqui se come bem”."),

  // relativos, demonstrativos, adjetivos
  c("gd-pr-1", "B1", "pronombres-relativos", "Ese es el libro ___ te hablé ayer.", ["del que", "que", "de lo que"], "Hablar pede de, e a preposição acompanha o relativo: del que te hablé."),
  c("gd-pr-2", "B1", "pronombres-relativos", "La chica ___ vive arriba es médica.", ["que", "quien", "cual"], "Sem vírgula e sem preposição, só que: la chica que vive arriba."),
  c("gd-pr-3", "B2", "pronombres-relativos", "Es un autor ___ libros se venden en todo el mundo.", ["cuyos", "que sus", "de quien"], "Cuyo concorda com o que se possui: cuyos libros, cuya obra."),
  c("gd-dp-1", "A2", "demostrativos-posesivos", "___ libro que tengo en la mano es muy bueno.", ["Este", "Aquel", "Esto"], "Perto de quem fala: este. Esto é neutro e nunca acompanha substantivo."),
  c("gd-dp-2", "A2", "demostrativos-posesivos", "¿Ves ___ montañas, allá a lo lejos?", ["aquellas", "estas", "aquellos"], "Longe de nós dois: aquel, aquella, aquellos, aquellas."),
  c("gd-dp-3", "A1", "demostrativos-posesivos", "___ casa es pequeña.", ["Mi", "La mi", "Mía"], "Antes do possessivo não vai artigo: mi casa, nunca la mi casa."),
  c("gd-dp-4", "A1", "demostrativos-posesivos", "¿Qué es ___?", ["esto", "este", "esta"], "Quando não sabemos o nome da coisa, usamos o neutro esto."),
  c("gd-aj-1", "A2", "adjetivos", "Es un ___ amigo.", ["buen", "bueno", "bien"], "Bueno perde o -o antes de substantivo masculino singular: buen amigo. O mesmo com malo, primero e tercero."),
  c("gd-aj-2", "B1", "adjetivos", "Madrid es una ___ ciudad.", ["gran", "grande", "gran de"], "Grande vira gran antes do substantivo e costuma significar “importante, excelente”."),
  c("gd-aj-3", "A2", "adjetivos", "Hace ___ calor.", ["mucho", "muy", "mucha"], "Muy vai com adjetivo e advérbio; mucho, com substantivo. Calor é masculino: mucho calor."),
  c("gd-aj-4", "A2", "adjetivos", "Tu hermana es ___ simpática.", ["muy", "mucho", "mucha"], "Antes de adjetivo, muy: muy simpática."),

  // números, perguntas, ortografia, registro
  c("gd-nc-1", "A1", "numeros-cantidades", "Tengo ___ hermanos.", ["dos", "dois", "doses"], "Dos serve para masculino e feminino: dos hermanos, dos hermanas. Não existe “duas”."),
  c("gd-nc-2", "A1", "numeros-cantidades", "Son ___ euros. (31)", ["treinta y un", "treinta un", "treinta y uno"], "De 31 a 99, y entre dezena e unidade. Uno vira un antes do substantivo."),
  c("gd-nc-3", "A2", "numeros-cantidades", "Cuesta ___ euros. (500)", ["quinientos", "cincocientos", "quinientas"], "500 é irregular: quinientos. Com euros, masculino. Também mudam 700 (setecientos) e 900 (novecientos)."),
  c("gd-nc-4", "A2", "numeros-cantidades", "Hay ___ gente en la plaza.", ["mucha", "muchas", "muy"], "Gente é feminino singular: mucha gente. O verbo também: la gente dice."),
  c("gd-in-1", "A2", "interrogativos", "¿___ es tu nombre?", ["Cuál", "Qué", "Quién"], "Para escolher um dado entre os possíveis, cuál + ser: ¿cuál es tu nombre?, ¿cuál es tu correo?"),
  c("gd-in-2", "A1", "interrogativos", "¿___ años tienes?", ["Cuántos", "Cuánto", "Qué"], "Cuánto concorda com o substantivo: cuántos años, cuántas horas."),
  c("gd-in-3", "A2", "interrogativos", "¿___ no viniste ayer?", ["Por qué", "Porque", "Porqué"], "Pergunta: por qué, separado e com acento. Resposta: porque, junto."),
  c("gd-or-1", "A2", "ortografia", "¿Qué pregunta está bien escrita?", ["¿Qué hora es?", "¿Que hora es?", "Qué hora es?"], "A pergunta abre com ¿, e qué leva acento quando pergunta."),
  c("gd-or-2", "A2", "ortografia", "—¿Quieres ___? —___, gracias.", ["té / Sí", "te / Si", "té / Si"], "O acento separa palavras iguais: té (chá) e te (pronome); sí (sim) e si (se)."),
  c("gd-or-3", "B1", "ortografia", "¿Qué palabra lleva tilde?", ["difícil", "facilidad", "examen"], "Paroxítona que termina em consoante diferente de n ou s leva acento: difícil. Examen termina em n, então não leva."),
  c("gd-rg-1", "B2", "registro", "¿Qué frase va en un correo formal a un cliente?", ["Le agradecería que me enviara el informe.", "Oye, mándame el informe hoy mismo.", "A ver si me mandas ya el informe."], "Usted, condicional e agradecería que + subjuntivo marcam o tom formal."),
  c("gd-rg-2", "B1", "registro", "Hablas con una señora mayor que no conoces:", ["¿Me puede decir la hora?", "¿Me puedes decir la hora?", "¿Me podéis decir la hora?"], "Usted pede o verbo na 3ª pessoa: puede. É parecido com “a senhora pode”."),
  c("gd-rg-3", "C1", "registro", "Elige el cierre de una carta formal.", ["Quedo a la espera de su respuesta.", "Ya me dices algo, ¿vale?", "Espero que me contestes pronto."], "Quedo a la espera de su respuesta é fórmula fixa: usted, frase completa, nada de coloquial."),
];
export const ORDER_DRILLS = GRAMMAR_DRILLS.filter((d) => d.type === "order");
