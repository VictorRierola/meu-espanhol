// Informação sobre os exames. Tudo o que é regra, prazo, preço ou pontuação vem das fontes listadas em SOURCES.
// Conferido em CHECKED. Ao atualizar um dado, atualize também a data e a fonte.
export const CHECKED = "24 de dezembro de 2026";

export const SOURCES = [
  { id: "cal", org: "Instituto Cervantes", title: "Calendário DELE e CCSE 2027", url: "https://examenes.cervantes.es/es/ccse/inscribirse", use: "Datas, prazos e níveis de cada convocatória" },
  { id: "seul", org: "Instituto Cervantes de Seul", title: "Informação geral do DELE", url: "https://seul.cervantes.es/es/examenes_espanol/diplomas_dele/informacion_general_dele.htm", use: "Duração das provas, pontuação mínima e modelos de exame em PDF" },
  { id: "berlin", org: "Instituto Cervantes de Berlim", title: "Níveis e formatos do DELE", url: "https://berlin.cervantes.es/es/diplomas_espanol_dele/formato_niveles_examen_dele.htm", use: "Descrição das tarefas de cada prova" },
  { id: "siele", org: "SIELE", title: "O exame SIELE", url: "https://siele.org/examen", use: "Provas, modalidades, validade e prazo de resultados" },
  { id: "guia-siele", org: "Instituto Cervantes de Seul", title: "Guia do exame SIELE (PDF)", url: "https://seul.cervantes.es/imagenes/File/guia_de_examen_SIELE.pdf", use: "Tarefas do SIELE e faixas de pontos por nível" },
  { id: "ny", org: "Instituto Cervantes de Nova York", title: "SIELE e DELE lado a lado", url: "https://nyork.cervantes.es/es/clases_de_espanol/estudiantes_espanol/info_siele_espanol.htm", use: "Diferenças entre os dois certificados" },
  { id: "ccse-esp", org: "Instituto Cervantes, no site da UIMP", title: "Especificações da prova CCSE (PDF de 2017)", url: "https://www.uimp.es/images/extranjeros/especificaciones_prueba_ccse_2017.pdf", use: "As cinco tarefas, 25 perguntas e o mínimo de 15 acertos" },
  { id: "ccse-bru", org: "Instituto Cervantes de Bruxelas", title: "Informação do exame CCSE", url: "https://bruselas.cervantes.es/es/examenes_espanol/CCSE/ccse.htm", use: "Preço e quem pode se inscrever" },
  { id: "boe-jus", org: "Boletín Oficial del Estado", title: "Orden JUS/1625/2016", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2016-9314", use: "Exigência de DELE e CCSE, isenções, dispensa e validade do CCSE" },
  { id: "boe-cc", org: "Boletín Oficial del Estado", title: "Código Civil, artigo 22", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763", use: "Tempo de residência para pedir a nacionalidade" },
  { id: "celu", org: "Consórcio ELSE", title: "Níveis do CELU", url: "https://www.celu.edu.ar/es/content/niveles", use: "O certificado argentino" },
];
export const SOURCE = Object.fromEntries(SOURCES.map((s) => [s.id, s]));

/* ---------- DELE ---------- */
export const DELE = [
  { level: "A1", sum: "Situações imediatas: apresentar-se, pedir algo, entender avisos simples.", who: "Quem está começando e quer um primeiro diploma ou uma meta para os primeiros meses.",
    parts: [["Compreensão de leitura", "45 min", "4 tarefas: mensagens e e-mails com múltipla escolha; ligar textos e frases; ligar anúncios e pessoas; tirar dados de cartazes e anúncios."], ["Expressão escrita", "25 min", "2 tarefas: preencher um formulário e escrever um texto muito curto, como um cartão ou um e-mail."], ["Compreensão auditiva", "25 min", "4 tarefas: conversas com imagens, mensagens curtas e dados concretos."], ["Expressão oral", "10 min + 10 de preparo", "Apresentar-se, falar de um tema simples e conversar com o entrevistador."]],
    focus: ["Dados pessoais, família, casa, horários e preços", "Presente dos verbos mais usados, ser e estar, hay", "Números, horas e datas ditos em voz alta"] },
  { level: "A2", sum: "Tarefas do dia a dia: compras, trabalho, lugares, experiências simples.", who: "É o nível mínimo pedido para a nacionalidade espanhola por residência, para quem não é isento.",
    parts: [["Compreensão de leitura", "60 min", "Textos curtos com regras e avisos, cartas pessoais, folhetos, agendas culturais e biografias. Múltipla escolha com 3 opções e relacionar."], ["Expressão escrita", "45 min", "Mensagens e cartas pessoais e uma composição curta a partir de dados."], ["Compreensão auditiva", "40 min", "Anúncios, notícias de rádio, recados e conversas de compra ou de restaurante."], ["Expressão oral", "12 min + 12 de preparo", "Exposição de um tema, descrição de imagem e conversa em uma situação cotidiana."]],
    focus: ["Contar o que aconteceu: pretérito perfecto e indefinido", "Pronomes de objeto e comparativos", "Escrever o que o enunciado pede, ponto por ponto"] },
  { level: "B1", sum: "Independência em viagens, trabalho e estudos em situações conhecidas.", who: "Quem estuda ou trabalha com contato frequente com o espanhol.",
    parts: [["Compreensão de leitura", "70 min", "5 tarefas: relacionar anúncios e pessoas, texto informativo, três textos e perguntas, completar um texto com frases e escolher a forma gramatical."], ["Expressão escrita", "60 min", "2 tarefas: responder a uma mensagem (100 a 120 palavras) e um texto com opinião ou experiência (130 a 150 palavras)."], ["Compreensão auditiva", "40 min", "5 tarefas: mensagens curtas, um monólogo longo, seis notícias, relatos e uma conversa."], ["Expressão oral", "15 min + 15 de preparo", "Apresentação, conversa sobre ela, descrição de foto e simulação de uma situação."]],
    focus: ["Contraste entre indefinido e imperfecto", "Subjuntivo para desejos, conselhos e cuando + futuro", "Conectores que organizam o texto"] },
  { level: "B2", sum: "Conversa fluente com nativos e textos claros que defendem uma opinião.", who: "Nível muito pedido por universidades e empregos. Confirme sempre com a instituição.",
    parts: [["Compreensão de leitura", "70 min", "4 tarefas com textos de 400 a 450 palavras: múltipla escolha, relacionar quatro opiniões, reconstruir um texto e escolher estruturas gramaticais."], ["Expressão escrita", "80 min", "2 tarefas de 150 a 180 palavras: carta a partir de um áudio e texto de opinião a partir de um gráfico ou artigo."], ["Compreensão auditiva", "40 min", "5 tarefas: conversas, uma entrevista, relatos curtos e um monólogo longo."], ["Expressão oral", "20 min + 20 de preparo", "Avaliar propostas, descrever uma situação a partir de foto e conversar sobre um estímulo."]],
    focus: ["Subjuntivo em orações concessivas, relativas e de finalidade", "Comparar vantagens e desvantagens", "Tomar notas enquanto escuta"] },
  { level: "C1", sum: "Textos longos e exigentes, sentidos implícitos e discurso flexível.", who: "Trabalho qualificado, pós-graduação e quem usa o espanhol como língua profissional.",
    parts: [["Leitura e uso da língua", "90 min", "Textos profissionais e acadêmicos, reconstrução de texto e escolha de vocabulário e estruturas."], ["Expressão, mediação e interação escritas", "80 min", "2 tarefas: um texto a partir de um áudio e um texto formal, como resenha, relatório ou carta."], ["Escuta e uso da língua", "50 min", "Palestras, conversas, entrevistas e debates."], ["Expressão, mediação e interação orais", "20 min + 20 de preparo", "Resumir e avaliar um texto longo, debater e negociar até chegar a um acordo."]],
    focus: ["Marcadores do discurso e nominalização", "Expressões idiomáticas e registro formal", "Resumir sem copiar"] },
  { level: "C2", sum: "Domínio amplo, com precisão de nuances em qualquer situação.", who: "Tradução, ensino, pesquisa ou a vontade de provar o nível máximo.",
    parts: [["Uso da língua, leitura e escuta", "105 min", "As três habilidades em uma única prova."], ["Expressão, mediação e interação escritas", "150 min", "Escrever a partir de várias fontes, reformular e adaptar o registro."], ["Expressão e interação orais", "20 min + 30 de preparo", "Exposição a partir de materiais, debate e conversa."]],
    focus: ["Variedades do espanhol e registros", "Ironia, eufemismo e sentidos implícitos", "Integrar várias fontes em um só texto"] },
];
export const deleScoring = (level) => (level === "C2"
  ? "São três provas, com 100 pontos no total. Para sair Apto é preciso alcançar pelo menos 20 pontos em cada uma."
  : "São 100 pontos em dois grupos de 50. O grupo 1 reúne leitura e escrita; o grupo 2, escuta e fala. Para sair Apto é preciso alcançar pelo menos 30 pontos em cada grupo. Ir muito bem em um grupo não compensa o outro.");

export const DELE_DATES = [
  ["5 de março", "20 de janeiro", "A2"], ["2 de abril", "10 de fevereiro", "A1, A2, B1, B2, C1"],
  ["21 de maio (escolar)", "7 de abril", "A1, A2/B1, B2/C1"], ["22 de maio", "7 de abril", "A1 a C2"],
  ["9 de julho", "12 de maio", "A2, B1, B2, C1"], ["10 de setembro", "14 de julho", "A2"],
  ["15 de outubro", "1 de setembro", "A2, B1, B2"], ["12 de novembro (escolar)", "29 de setembro", "Escolares"], ["13 de novembro", "29 de setembro", "A1 a C2"],
];
export const DELE_STEPS = [
  "Escolha o nível. O DELE testa um nível só, então faça antes um simulado e confira se passa com folga.",
  "Procure um centro de exame credenciado no portal do Instituto Cervantes e confirme se ele oferece o seu nível naquela data.",
  "Confira o preço com o centro. Ele muda de país para país e de nível para nível.",
  "Inscreva-se antes do prazo e guarde o comprovante. O nome tem de ser igual ao do documento que você vai levar.",
  "No dia, leve o mesmo documento da inscrição. A prova oral pode ser em outro dia ou horário.",
];
export const DELE_CRITERIA = {
  escrita: [["Adequação", "Cumprir tudo o que o enunciado pede, no formato, na extensão e no tom certos."], ["Coerência", "Ideias em ordem, parágrafos e conectores que ligam uma frase à outra."], ["Correção", "Gramática, ortografia e pontuação sem erros que atrapalhem."], ["Alcance", "Variedade de vocabulário e de estruturas para o nível."]],
  oral: [["Coerência", "Discurso organizado, que responde ao que foi perguntado."], ["Fluência", "Ritmo natural, com pausas que não cansam quem ouve, e pronúncia compreensível."], ["Correção", "Controle da gramática do nível. Corrigir-se conta a favor."], ["Alcance", "Palavras e estruturas suficientes para não ficar repetindo as mesmas."]],
};
export const MISTAKES = [
  ["Escolher o nível pelo desejo, não pelo resultado", "Como só há Apto ou No apto, um nível alto demais termina sem diploma."],
  ["Não cumprir um dos pontos do enunciado", "Na escrita, risque cada ponto à medida que responde. Um ponto esquecido custa mais do que um erro de gramática."],
  ["Passar muito do número de palavras", "Texto longo demais costuma ter mais erros e menos foco. Fique dentro da faixa."],
  ["Escolher a opção que repete a palavra do texto", "A opção errada costuma copiar palavras; a certa diz a mesma ideia com outras."],
  ["Decorar um discurso para a prova oral", "O entrevistador muda o rumo. Treine ideias e conectores, não frases inteiras."],
  ["Confiar no parecido com o português", "Falsos amigos como exquisito, embarazada, apellido e largo aparecem com frequência em qualquer texto."],
];

/* ---------- SIELE ---------- */
export const SIELE = {
  parts: [
    ["Compreensão de leitura", "60 min", "5 tarefas, 38 perguntas", "Vai de textos de 40 a 80 palavras (A1) até um texto de 375 a 425 palavras com 12 lacunas (C1)."],
    ["Compreensão auditiva", "55 min", "6 tarefas, 38 perguntas", "Cada áudio toca duas vezes. Quando acaba, a tarefa fecha e não dá para voltar."],
    ["Expressão escrita", "50 min", "2 tarefas", "Responder a uma mensagem (100 a 150 palavras) e escrever um artigo ou uma carta ao jornal (250 a 300 palavras)."],
    ["Expressão oral", "15 a 20 min", "5 tarefas", "Você grava as respostas no computador. Não há entrevistador."],
  ],
  modes: [["Global", "As quatro provas", "0 a 1000 pontos, com Certificado"], ["S1", "Leitura e escuta", "0 a 500"], ["S2", "Leitura e escrita", "0 a 500"], ["S3", "Escuta e fala", "0 a 500"], ["S4", "Fala", "0 a 250"], ["S5", "Escrita e fala", "0 a 500"]],
  // [nível, leitura, escuta, escrita, fala]
  bands: [["A1", 33, 33, 34, 40], ["A2", 66, 66, 69, 76], ["B1", 118, 112, 104, 125], ["B2", 178, 164, 167, 176], ["C1", 217, 211, 215, 215]],
  steps: ["Crie a sua conta em siele.org e escolha a modalidade.", "Procure um centro e marque dia e hora. Não há convocatória fixa.", "Confira o preço ao marcar: ele depende do país e da modalidade.", "Chegue 15 minutos antes, com o documento usado na inscrição.", "O resultado sai na sua conta em até três semanas."],
  tips: ["Treine digitar em espanhol, com ñ, acentos, ¿ e ¡, porque a prova é no computador.", "Na leitura, as tarefas só avançam. Reserve mais tempo para as duas últimas.", "Na escuta, use os segundos iniciais para ler as perguntas.", "Na fala, comece logo: o tempo de gravação corre mesmo em silêncio.", "O exame mistura pelo menos três variedades do espanhol. Ouça falantes de vários países."],
};
export const VERSUS = [
  ["O que é", "Diploma de um nível: A1, A2, B1, B2, C1 ou C2", "Certificado com pontos, do A1 ao C1"],
  ["Resultado", "Apto ou No apto", "0 a 1000 pontos, com o nível de cada habilidade"],
  ["Validade", "Não vence", "Cinco anos"],
  ["Quem emite", "Instituto Cervantes, em nome do Ministério da Educação da Espanha", "Instituto Cervantes, UNAM, Universidade de Salamanca e Universidade de Buenos Aires"],
  ["Formato", "Em papel, com entrevistador na prova oral", "No computador, com gravação da voz"],
  ["Quando", "Datas fixas ao longo do ano", "Com hora marcada no centro"],
  ["Prazo do resultado", "Cerca de dois meses", "Até três semanas"],
  ["Só uma habilidade", "Não", "Sim, em cinco modalidades"],
  ["Nacionalidade espanhola", "Sim, a partir do A2", "A norma cita o DELE. Não conte com o SIELE para isso."],
];

/* ---------- CCSE ---------- */
export const CCSE = {
  tasks: [["1", "10 perguntas com três opções", "Governo, leis, instituições, direitos e deveres"], ["2", "3 de verdadeiro ou falso", "Direitos e deveres tirados da Constituição"], ["3", "2 perguntas com três opções, às vezes com mapa", "Geografia e organização do território"], ["4", "3 perguntas com três opções", "Cultura, tradições e história"], ["5", "7 perguntas com três opções", "Vida cotidiana, trâmites e sociedade"]],
  dist: [10, 3, 2, 3, 7],
  dates: [["28 de janeiro", "7 de janeiro"], ["25 de fevereiro", "4 de fevereiro"], ["18 de março", "25 de fevereiro"], ["29 de abril", "8 de abril"], ["27 de maio", "6 de maio"], ["24 de junho", "3 de junho"], ["29 de julho", "8 de julho"], ["30 de setembro", "9 de setembro"], ["28 de outubro", "7 de outubro"], ["25 de novembro", "4 de novembro"]],
  exempt: "Argentina, Bolívia, Chile, Colômbia, Costa Rica, Cuba, Equador, El Salvador, Guatemala, Guiné Equatorial, Honduras, México, Nicarágua, Panamá, Paraguai, Peru, Porto Rico, República Dominicana, Uruguai e Venezuela",
  tips: ["Estude pelo manual oficial de 2027, que é gratuito e traz as perguntas de onde sai a prova. Mudam todo ano, então não use manual antigo.", "O aplicativo oficial CCSE Nacionalidad Española também é gratuito.", "São 45 minutos para 25 perguntas curtas. Quem estudou o manual termina com folga.", "A prova é toda em espanhol. Aprenda as palavras das instituições: Cortes, ayuntamiento, comunidad autónoma, padrón."],
};
export const NATIONALITY = [
  ["Tempo de residência", "A regra geral é de dez anos de residência legal. Para quem é de origem de um país ibero-americano, o que inclui o Brasil, são dois anos. Também são dois para Andorra, Filipinas, Guiné Equatorial, Portugal e sefarditas.", "boe-cc"],
  ["Um ano, em alguns casos", "Entre outros: quem nasceu na Espanha, quem está casado há um ano com espanhol ou espanhola, e quem tem pai, mãe, avô ou avó que foi originalmente espanhol.", "boe-cc"],
  ["DELE A2 ou superior", "É exigido de maiores de 18 anos. Quem tem só a nacionalidade brasileira não está isento, porque a isenção é para países de língua espanhola.", "boe-jus"],
  ["CCSE", "É exigido de maiores de 18 anos, inclusive de quem está isento do DELE.", "boe-jus"],
  ["Dispensa", "Pode pedir dispensa quem não sabe ler nem escrever, quem tem dificuldades de aprendizagem ou quem estudou na Espanha e concluiu a ESO.", "boe-jus"],
];

/* ---------- outros certificados ---------- */
export const OTHERS = [
  { name: "CELU", place: "Argentina", text: "Certificado de Español Lengua y Uso, do consórcio de universidades argentinas ELSE, reconhecido pelos ministérios argentinos da Educação e das Relações Exteriores. Avalia tarefas integradas de leitura, escuta, escrita e fala.", facts: [["Níveis", "Básico (desde fevereiro de 2026), Intermediário e Avançado"], ["Validade", "Não vence"], ["Para quem", "Quem vai estudar ou trabalhar na Argentina"]], src: "celu", url: "https://www.celu.edu.ar" },
  { name: "Certificados das Escuelas Oficiales de Idiomas", place: "Espanha", text: "Escolas públicas de idiomas das comunidades autônomas. Os certificados oficiais de A2, B1 e B2 de espanhol para estrangeiros também servem para comprovar a língua no pedido de nacionalidade.", facts: [["Níveis", "Variam por escola"], ["Inscrição", "Na escola ou na comunidade autônoma"], ["Para quem", "Quem já mora na Espanha"]], src: "boe-jus" },
  { name: "DELE escolar", place: "Internacional", text: "O mesmo diploma, com temas e situações para quem tem de 11 a 17 anos. Há A1, A2/B1 e B2/C1: nos dois últimos, uma prova só dá um dos dois níveis, conforme o resultado.", facts: [["Validade", "Não vence"], ["Datas de 2027", "21 de maio e 12 de novembro"], ["Para quem", "De 11 a 17 anos"]], src: "berlin" },
];
export const PICK = [
  ["Quero a nacionalidade espanhola", "DELE A2 ou superior e CCSE", ["exames", "ccse"]],
  ["Preciso de um certificado em poucas semanas", "SIELE, com hora marcada e resultado em até três semanas", ["exames", "siele"]],
  ["Quero um diploma que não vence", "DELE, no nível que você já domina", ["exames", "dele"]],
  ["Uma universidade ou empresa pediu", "Pergunte qual certificado e qual nível aceitam antes de pagar", ["exames", "comparar"]],
  ["Vou estudar na Argentina", "CELU, SIELE ou DELE: confirme com a universidade", ["exames", "outros"]],
];
