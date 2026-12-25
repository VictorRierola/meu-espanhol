import React from "react";
import { SpeakButton } from "../ui/speak.jsx";
import { Accordion, RefRow } from "../ui/theory.jsx";

export function FalseFriendCard({ pt, es, ptSig, esSig, cuidado, ejEs, trad }) {
  return (
    <div className="ff">
      <div className="flex items-baseline gap-2 flex-wrap">
        <span lang="es" className="text-xl font-bold">{es}</span>
        <span>quer dizer <b>{esSig}</b></span>
      </div>
      <p className="soft">Não é “{pt}”{ptSig ? ` (${ptSig})` : ""}. {cuidado}</p>
      <div className="flex items-start justify-between gap-2 mt-1">
        <div><p lang="es" className="es">{ejEs}</p><p className="tr">{trad}</p></div>
        <SpeakButton text={ejEs} size={16} />
      </div>
    </div>
  );
}

const f = (es, esSig, pt, cuidado, ejEs, trad) => ({ es, esSig, pt, cuidado, ejEs, trad });
export const PT_ES_FALSE_FRIENDS = [
  f("embarazada", "grávida", "embaraçada", "Com vergonha é avergonzada.", "Está embarazada de seis meses.", "Ela está grávida de seis meses."),
  f("exquisito", "delicioso", "esquisito", "Esquisito é raro.", "Este restaurante tiene una comida exquisita.", "Esse restaurante tem uma comida deliciosa."),
  f("rojo", "vermelho", "roxo", "Roxo é morado.", "El semáforo está en rojo.", "O semáforo está vermelho."),
  f("largo", "comprido", "largo", "Largo é ancho.", "Tiene el pelo muy largo.", "Ela tem o cabelo bem comprido."),
  f("taza", "xícara", "taça", "Taça de vinho é copa.", "Me tomé una taza de café.", "Eu tomei uma xícara de café."),
  f("vaso", "copo", "vaso", "Vaso com flores cortadas é florero ou jarrón; vaso de planta, maceta.", "Bebí un vaso de agua.", "Eu bebi um copo de água."),
  f("copa", "taça", "copa", "A copa da casa não tem nome próprio; Copa do Mundo é el Mundial.", "Nos tomamos una copa de vino.", "Tomamos uma taça de vinho."),
  f("apellido", "sobrenome", "apelido", "Apelido é apodo ou mote.", "¿Cuál es tu apellido?", "Qual é o seu sobrenome?"),
  f("oficina", "escritório", "oficina", "Oficina mecânica é taller.", "Trabajo en una oficina en el centro.", "Eu trabalho em um escritório no centro."),
  f("escritorio", "escrivaninha", "escritório", "No computador, também é a área de trabalho.", "Deja las llaves en mi escritorio.", "Deixe as chaves na minha mesa."),
  f("borracha", "bêbada", "borracha", "Para apagar, goma de borrar.", "Estaba borracha en la fiesta.", "Ela estava bêbada na festa."),
  f("cena", "jantar", "cena", "Cena de filme é escena.", "La cena está lista.", "O jantar está pronto."),
  f("rato", "um tempinho", "rato", "O animal é ratón, ou rata, se for grande.", "Espera un rato, ya vuelvo.", "Espera um pouquinho, já volto."),
  f("presunto", "suposto", "presunto", "Presunto de comer é jamón.", "Detuvieron al presunto ladrón.", "Prenderam o suposto ladrão."),
  f("pegar", "colar, ou bater", "pegar", "Pegar algo é coger na Espanha e agarrar ou tomar na América Latina.", "Pega la foto en el álbum.", "Cole a foto no álbum."),
  f("coger", "pegar", "colher", "Na Espanha é uma palavra comum. No México, na Argentina e em outros países tem sentido sexual: lá, use tomar ou agarrar.", "Voy a coger el autobús.", "Vou pegar o ônibus."),
  f("polvo", "pó", "polvo", "O animal é pulpo.", "Los muebles están llenos de polvo.", "Os móveis estão cheios de pó."),
  f("sitio", "lugar", "sítio", "Sítio é finca ou casa de campo.", "Este es un sitio muy tranquilo.", "Este é um lugar bem tranquilo."),
  f("contestar", "responder", "contestar", "Contestar uma ideia é cuestionar ou rebatir.", "No pude contestar la pregunta.", "Eu não consegui responder à pergunta."),
  f("todavía", "ainda", "todavia", "Todavia é sin embargo.", "Todavía no he terminado.", "Ainda não terminei."),
  f("salada", "salgada", "salada", "O prato é ensalada.", "Esta sopa está muy salada.", "Essa sopa está bem salgada."),
  f("billón", "trilhão", "bilhão", "Bilhão é mil millones.", "Un billón tiene doce ceros.", "Um trilhão tem doze zeros."),
  f("escoba", "vassoura", "escova", "Escova é cepillo.", "Pásame la escoba, por favor.", "Me passa a vassoura, por favor."),
  f("acordarse", "lembrar-se", "acordar", "Acordar é despertarse.", "No me acuerdo de su nombre.", "Não me lembro do nome dele."),
  f("brincar", "pular", "brincar", "Brincar é jugar.", "El niño brinca en la cama.", "O menino pula na cama."),
  f("cachorro", "filhote", "cachorro", "Cachorro é perro.", "La leona cuida de sus cachorros.", "A leoa cuida dos filhotes."),
  f("tirar", "jogar fora, ou puxar", "tirar", "Tirar algo de um lugar é sacar; tirar a roupa, quitarse.", "Tira la basura, por favor.", "Jogue o lixo fora, por favor."),
  f("zurdo", "canhoto", "surdo", "Surdo é sordo.", "Mi hermana es zurda.", "Minha irmã é canhota."),
  f("vago", "preguiçoso", "vago", "Um lugar vago é um asiento libre.", "No seas vago y levántate.", "Não seja preguiçoso e levante."),
  f("sobrenombre", "apelido", "sobrenome", "É o contrário do que parece: sobrenome é apellido.", "Su sobrenombre es El Flaco.", "O apelido dele é El Flaco."),
  f("aula", "sala de aula", "aula", "A aula que você assiste é la clase.", "El aula tiene treinta sillas.", "A sala de aula tem trinta cadeiras."),
  f("propina", "gorjeta", "propina", "Dinheiro de corrupção é soborno.", "Dejamos propina en el restaurante.", "Deixamos gorjeta no restaurante."),
];

const INTERFERENCES = [
  ["La farmacia es allí", "La farmacia está allí", "Lugar se diz com estar."],
  ["Estoy con hambre", "Tengo hambre", "Fome, sede, sono, medo e pressa vão com tener."],
  ["Yo gusto de perros", "Me gustan los perros", "O verbo concorda com a coisa, e não leva de."],
  ["Voy en el cine", "Voy al cine", "Ir pede a, e a + el vira al."],
  ["Vamos salir", "Vamos a salir", "Ir + a + infinitivo: o a é obrigatório."],
  ["Veo Juan", "Veo a Juan", "Pessoa como objeto direto leva a."],
  ["El importante es…", "Lo importante es…", "Com ideias, o artigo é lo."],
  ["La mi casa", "Mi casa", "Antes do possessivo não vai artigo."],
  ["Muy trabajo", "Mucho trabajo", "Muy com adjetivo, mucho com substantivo."],
  ["Si tuviere tiempo", "Si tengo tiempo", "O futuro do subjuntivo não se usa mais."],
  ["Cuando llegaré", "Cuando llegue", "Cuando com futuro pede subjuntivo."],
  ["Le lo di", "Se lo di", "Le vira se antes de lo, la, los, las."],
  ["No hablas tan alto", "No hables tan alto", "Ordem negativa usa o subjuntivo."],
  ["Tengo comido mucho", "He comido mucho", "O auxiliar é haber, e o sentido é “comi”."],
  ["Me gusta de bailar", "Me gusta bailar", "Gustar não leva preposição."],
  ["Hay diez años que vivo aquí", "Vivo aquí desde hace diez años", "“Há” de tempo é hace."],
];

export function FalseFriendsBlock() {
  return (
    <Accordion topic="falsos-amigos">
      <p className="text-sm mb-4 soft">
        Palavras que parecem iguais nas duas línguas, mas têm significados diferentes — a proximidade
        entre português e espanhol torna esse o erro mais comum e mais difícil de perceber sozinho.
      </p>
      <div className="ff-list">
        {PT_ES_FALSE_FRIENDS.map((f) => <FalseFriendCard key={f.es} {...f} />)}
      </div>
    </Accordion>
  );
}

export function PerifrasisBlock() {
  return (
    <Accordion topic="perifrasis">
      <p className="text-sm mb-3 soft">
        São combinações fixas de um verbo conjugado + infinitivo/gerúndio/particípio que funcionam
        como uma unidade de sentido. Aparecem o tempo todo na fala cotidiana — vale muito mais a pena
        decorá-las como blocos do que tentar traduzir palavra por palavra.
      </p>
      <div className="space-y-2">
        <RefRow es="ir a + infinitivo" uso="vou fazer (futuro próximo)" ej="Voy a llamarte esta noche." trad="Vou te ligar hoje à noite." />
        <RefRow es="acabar de + infinitivo" uso="acabei de fazer" ej="Acabo de llegar a casa." trad="Acabei de chegar em casa." />
        <RefRow es="estar + gerundio" uso="estar fazendo (ação em curso)" ej="Estoy cocinando ahora mismo." trad="Estou cozinhando agora mesmo." />
        <RefRow es="seguir / continuar + gerundio" uso="continuar fazendo" ej="Sigue trabajando en el mismo lugar." trad="Ele continua trabalhando no mesmo lugar." />
        <RefRow es="volver a + infinitivo" uso="fazer de novo" ej="Volvió a llegar tarde." trad="Ele chegou atrasado de novo." />
        <RefRow es="dejar de + infinitivo" uso="parar de fazer" ej="Dejé de fumar hace un año." trad="Parei de fumar há um ano." />
        <RefRow es="tener que + infinitivo" uso="ter que fazer (obrigação)" ej="Tengo que estudiar hoy." trad="Tenho que estudar hoje." />
        <RefRow es="hay que + infinitivo" uso="é preciso (obrigação impessoal)" ej="Hay que llegar temprano." trad="É preciso chegar cedo." />
        <RefRow es="deber + infinitivo" uso="dever fazer" ej="Debes descansar más." trad="Você deve descansar mais." />
        <RefRow es="poder + infinitivo" uso="poder fazer" ej="¿Puedo abrir la ventana?" trad="Posso abrir a janela?" />
        <RefRow es="soler + infinitivo" uso="costumar fazer" ej="Suelo levantarme temprano." trad="Eu costumo acordar cedo." />
        <RefRow es="llevar + gerundio (+ tempo)" uso="estar fazendo há X tempo" ej="Llevo dos años estudiando español." trad="Estou estudando espanhol há dois anos." />
        <RefRow es="empezar a + infinitivo" uso="começar a fazer" ej="Empezó a llover de repente." trad="Começou a chover de repente." />
      </div>
      <div className="note note-tip mt-3">
        <h3 className="note-h">Para quem fala português</h3>
        <p className="text-sm soft">
          Repare em <b>llevar + gerundio</b>: onde o português diz "estou estudando espanhol há dois
          anos", o espanhol não usa "desde hace" com esse verbo — usa "llevar" no presente + gerúndio +
          o tempo direto, sem preposição antes do tempo: <i lang="es">llevo dos años estudiando</i>, nunca
          "llevo desde hace dos años".
        </p>
      </div>
    </Accordion>
  );
}

export function GustarBlock() {
  return (
    <Accordion topic="gustar">
      <p className="text-sm mb-3 soft">
        Esses verbos funcionam ao contrário do que um falante de português espera: quem gosta não é o
        sujeito gramatical — o sujeito é a coisa que causa o sentimento. É como "agradar" em português:
        "isso me agrada" (não "eu agrado isso").
      </p>
      <div className="note note-plain mb-4">
        <h3 className="note-h">Estrutura</h3>
        <p className="text-sm mb-2 soft">
          (a mí / a ti / a él...) + <b>me / te / le / nos / os / les</b> + gustar + <b>o quê</b> (sujeito real)
        </p>
        <div className="text-sm space-y-1">
          <div><i lang="es">Me gusta el chocolate.</i> <span className="soft">(Eu gosto de chocolate — literalmente "o chocolate me agrada")</span></div>
          <div><i lang="es">Me gustan los perros.</i> <span className="soft">(Eu gosto de cachorros — no plural porque "perros" é o sujeito)</span></div>
          <div><i lang="es">A mi hermano le gusta correr.</i> <span className="soft">(Meu irmão gosta de correr)</span></div>
        </div>
      </div>
      <div className="space-y-2">
        <RefRow es="encantar" uso="adorar (gostar muito)" ej="Me encanta esta canción." trad="Eu adoro essa música." />
        <RefRow es="interesar" uso="interessar" ej="Le interesa mucho la historia." trad="Ele se interessa muito por história." />
        <RefRow es="molestar" uso="incomodar" ej="Me molesta el ruido." trad="O barulho me incomoda." />
        <RefRow es="preocupar" uso="preocupar" ej="Nos preocupa su salud." trad="A saúde dele nos preocupa." />
        <RefRow es="importar" uso="importar (fazer diferença)" ej="No me importa la hora." trad="Não me importa o horário." />
        <RefRow es="faltar" uso="faltar" ej="Me faltan diez euros." trad="Faltam dez euros para mim." />
        <RefRow es="quedar" uso="restar, sobrar / ficar (roupa)" ej="Me quedan dos días de vacaciones." trad="Me restam dois dias de férias." />
        <RefRow es="parecer" uso="parecer, achar" ej="Me parece una buena idea." trad="Me parece uma boa ideia." />
        <RefRow es="doler" uso="doer" ej="Me duele la cabeza." trad="Minha cabeça está doendo." />
      </div>
      <div className="note note-warn mt-3">
        <h3 className="note-h">Cuidado</h3>
        <p className="text-sm soft">
          O erro mais comum de brasileiros é conjugar "gustar" concordando com a pessoa, como se fosse
          o verbo "gostar" do português: dizer "yo gusto el chocolate" está errado. O verbo concorda com
          a <b>coisa gostada</b>, não com quem gosta — por isso "me gusta" (singular) mas "me gustan"
          (plural, quando a coisa está no plural).
        </p>
      </div>
    </Accordion>
  );
}

export function ReferenceView() {
  return (
    <div className="space-y-3">
      <Accordion topic="ser-estar">
        <p className="text-sm mb-3 soft">
          A regra "ser é permanente, estar é temporário" é útil no começo, mas não explica tudo — e às
          vezes engana. O jeito mais confiável de escolher é pensar <b>para que serve</b> cada frase.
        </p>
        <h2 className="th">Use SER para...</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="Identidade / profissão" ej="Soy Ana. Soy profesora." trad="Sou a Ana. Sou professora." />
          <RefRow es="Nacionalidade / origem" ej="Es brasileño, es de São Paulo." trad="Ele é brasileiro, é de São Paulo." />
          <RefRow es="Características que definem algo/alguém" ej="Mi hermana es alta y muy simpática." trad="Minha irmã é alta e bem simpática." />
          <RefRow es="Classificação / o que algo é" ej="Esto es una mesa de madera." trad="Isso é uma mesa de madeira." />
          <RefRow es="Material" ej="La silla es de plástico." trad="A cadeira é de plástico." />
          <RefRow es="Posse" ej="Este libro es mío." trad="Esse livro é meu." />
          <RefRow es="Hora e data" ej="Son las tres. Hoy es lunes." trad="São três horas. Hoje é segunda." />
          <RefRow es="Onde acontece um evento (não onde está localizado um objeto)" ej="La boda es en ese hotel." trad="O casamento é (vai acontecer) naquele hotel." />
          <RefRow es="Relações pessoais" ej="Somos amigos desde el colegio." trad="Somos amigos desde o colégio." />
          <RefRow es="Quantidade e preço total" ej="Son quince euros en total." trad="São quinze euros no total." />
          <RefRow es="Voz passiva com ser + particípio" ej="La casa fue construida en 1950." trad="A casa foi construída em 1950." />
        </div>
        <h2 className="th">Use ESTAR para...</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="Localização de pessoas, objetos e lugares" ej="El supermercado está cerca de casa." trad="O supermercado fica perto de casa." />
          <RefRow es="Estados e condições (mesmo que durem anos)" ej="Mi abuelo está muy sano para su edad." trad="Meu avô está muito saudável para a idade dele." />
          <RefRow es="Ações em andamento: estar + gerúndio" ej="Estoy estudiando español." trad="Estou estudando espanhol." />
          <RefRow es="Resultado de uma ação: estar + particípio" ej="La puerta está cerrada." trad="A porta está fechada." />
          <RefRow es="Humor, sensações do momento" ej="Hoy estoy muy cansado." trad="Hoje estou bem cansado." />
          <RefRow es="Estar de + substantivo (situação temporária)" ej="Estoy de vacaciones esta semana." trad="Estou de férias essa semana." />
          <RefRow es="Estar a punto de + infinitivo" ej="Estamos a punto de salir." trad="Estamos prestes a sair." />
        </div>
        <div className="note note-warn mb-4">
          <h3 className="note-h">Cuidado: o mesmo adjetivo muda de sentido</h3>
          <p className="text-sm mb-2 soft">
            Vários adjetivos mudam de significado conforme o verbo. O português faz isso às vezes
            (“é bom”, “está bom”), mas em espanhol os pares são mais e bem diferentes:
          </p>
          <div className="grid sm:grid-cols-2 gap-2 text-sm">
            <div><i lang="es">Es aburrido.</i> <span className="soft">(Ele é chato, sem graça, como pessoa)</span></div>
            <div><i lang="es">Está aburrido.</i> <span className="soft">(Ele está entediado agora)</span></div>
            <div><i lang="es">Es listo.</i> <span className="soft">(Ele é esperto)</span></div>
            <div><i lang="es">Está listo.</i> <span className="soft">(Ele está pronto)</span></div>
            <div><i lang="es">Es rico.</i> <span className="soft">(Ele é rico, tem dinheiro)</span></div>
            <div><i lang="es">Está rico.</i> <span className="soft">(Está gostoso — de comida)</span></div>
            <div><i lang="es">Es malo.</i> <span className="soft">(Ele é mau, de caráter ruim)</span></div>
            <div><i lang="es">Está malo.</i> <span className="soft">(Ele está doente, passando mal)</span></div>
          </div>
        </div>
        <div className="note note-tip">
          <h3 className="note-h">Para quem fala português</h3>
          <p className="text-sm soft">
            O português usa "ser" onde o espanhol às vezes pede "estar" — o caso mais comum é a
            <b> localização</b>: em português dizemos "a farmácia é ali" em registro informal, mas em
            espanhol <b>só</b> se usa estar para localização: <i lang="es">La farmacia está allí</i> (nunca
            "es allí"). O outro erro comum é o contrário: usar estar para profissão ou identidade —
            <i lang="es"> soy médico</i>, nunca "estoy médico".
          </p>
        </div>
      </Accordion>

      <Accordion topic="haber-tener">
        <p className="text-sm mb-3 soft">
          Os dois podem parecer parecidos com o "ter" do português, mas têm funções bem diferentes:
          <b> haber</b> serve para dizer que algo <b>existe</b>, e <b>tener</b> serve para dizer que
          alguém <b>possui</b> algo.
        </p>
        <h2 className="th">HABER: existência (forma impessoal "hay")</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="hay (presente)" uso="tem, há (existe)" ej="Hay un problema con el pedido." trad="Tem um problema com o pedido." />
          <RefRow es="había (imperfecto)" uso="tinha, havia" ej="Había mucha gente en la fiesta." trad="Tinha muita gente na festa." />
          <RefRow es="hubo (indefinido)" uso="teve, houve (um evento pontual)" ej="Hubo un accidente ayer." trad="Teve/houve um acidente ontem." />
          <RefRow es="habrá (futuro)" uso="vai ter, haverá" ej="Habrá una reunión mañana." trad="Vai ter uma reunião amanhã." />
        </div>
        <div className="note note-warn mb-4">
          <h3 className="note-h">Cuidado: "hay" nunca muda</h3>
          <p className="text-sm soft">
            “Hay” é invariável no presente: <i lang="es">hay un libro</i>, <i lang="es">hay tres libros</i>. No passado e no
            futuro também fica no singular: <i lang="es">había tres libros</i>, <i lang="es">hubo dos accidentes</i>. É como
            o nosso “tem três livros” ou “há três livros”.
          </p>
        </div>
        <h2 className="th">TENER: posse, idade e expressões</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="Posse" ej="Tengo un coche nuevo." trad="Tenho um carro novo." />
          <RefRow es="Idade" ej="Tengo veintiocho años." trad="Tenho vinte e oito anos." />
          <RefRow es="Sensações físicas: tener + substantivo" ej="Tengo hambre y tengo sed." trad="Estou com fome e com sede." />
          <RefRow es="Obrigação: tener que + infinitivo" ej="Tengo que terminar esto hoy." trad="Tenho que terminar isso hoje." />
          <RefRow es="Medo, sono, pressa, razão (sensações e estados com tener)" ej="Tengo miedo, tengo sueño y tengo prisa." trad="Estou com medo, com sono e com pressa." />
          <RefRow es="Tener + particípio (posse com resultado)" ej="Ya tengo hechas las maletas." trad="Já tenho as malas prontas." />
        </div>
        <div className="note note-tip">
          <h3 className="note-h">Para quem fala português</h3>
          <p className="text-sm soft">
            Sensações como fome, sede, sono, frio, calor, medo e pressa usam <b>tener</b> em espanhol
            ("tengo hambre"), não "estar" como em português ("estou com fome"). Traduzir literalmente
            como "estoy hambre" ou "estoy con hambre" é um erro clássico. O correto é sempre
            <i lang="es"> tener + substantivo</i>.
          </p>
        </div>
      </Accordion>

      <Accordion topic="por-para">
        <p className="text-sm mb-3 soft">
          O português tem só "por" e "para" também, mas os usos não coincidem exatamente com o
          espanhol — por isso essa dupla exige atenção mesmo sendo línguas tão próximas.
        </p>
        <h2 className="th">Use PARA para...</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="Finalidade / objetivo" ej="Estudio para aprender, no para el examen." trad="Estudo para aprender, não para a prova." />
          <RefRow es="Destinatário" ej="Este regalo es para ti." trad="Esse presente é para você." />
          <RefRow es="Prazo / data limite" ej="Necesito el informe para el viernes." trad="Preciso do relatório até sexta." />
          <RefRow es="Direção / destino" ej="Salimos para Madrid mañana." trad="Saímos para Madri amanhã." />
          <RefRow es="Opinião pessoal" ej="Para mí, esta es la mejor opción." trad="Para mim, essa é a melhor opção." />
          <RefRow es="Comparação implícita/contraste" ej="Para ser principiante, habla muy bien." trad="Para ser iniciante, ele fala muito bem." />
          <RefRow es="Capacidade / uso de algo" ej="Este vaso es para agua, no para vino." trad="Esse copo é para água, não para vinho." />
        </div>
        <h2 className="th">Use POR para...</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="Causa / motivo" ej="Llegué tarde por el tráfico." trad="Cheguei atrasado por causa do trânsito." />
          <RefRow es="Meio / através de" ej="Te lo mando por correo electrónico." trad="Te mando por e-mail." />
          <RefRow es="Troca / preço" ej="Compré el libro por diez euros." trad="Comprei o livro por dez euros." />
          <RefRow es="Duração aproximada" ej="Viví en Chile por dos años." trad="Morei no Chile por dois anos." />
          <RefRow es="Movimento através de um lugar" ej="Caminamos por el parque." trad="Caminhamos pelo parque." />
          <RefRow es="Agente da passiva" ej="La novela fue escrita por Cervantes." trad="O romance foi escrito por Cervantes." />
          <RefRow es="Em busca de / a favor de" ej="Fue por pan a la panadería." trad="Ele foi buscar pão na padaria." />
          <RefRow es="Frequência" ej="Voy al gimnasio tres veces por semana." trad="Vou à academia três vezes por semana." />
          <RefRow es="Expressões fixas com por" uso="por favor, por fin, por supuesto, por ejemplo" ej="Por fin llegaste." trad="Finalmente você chegou." />
        </div>
        <div className="note note-plain mb-3">
          <h3 className="note-h">Truque rápido</h3>
          <p className="text-sm soft">
            <b>PARA</b> aponta para a frente — objetivo, destino, prazo, para quem. <b>POR</b> olha para
            trás ou para o meio — causa, troca, através de. Se a pergunta é "para quê?" ou "para quem?",
            use para. Se a pergunta é "por quê?" ou "através de quê?", use por.
          </p>
        </div>
        <div className="note note-warn">
          <h3 className="note-h">Cuidado: a mesma frase muda de sentido</h3>
          <p className="text-sm mb-2 soft">
            Compare estas duas frases quase idênticas:
          </p>
          <div className="space-y-1 text-sm">
            <div><i lang="es">Trabajo para mi padre.</i> <span className="soft">(Meu chefe é meu pai — trabalho destinado a ele)</span></div>
            <div><i lang="es">Trabajo por mi padre.</i> <span className="soft">(Trabalho no lugar dele, ou por causa dele — ele não é meu chefe)</span></div>
          </div>
        </div>
      </Accordion>

      <Accordion topic="preposiciones">
        <h2 className="th">Lugar</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="en" uso="em" ej="Vivo en Madrid." trad="Moro em Madri." />
          <RefRow es="a" uso="a, para (movimento/direção)" ej="Voy a la playa." trad="Vou à praia." />
          <RefRow es="cerca de / lejos de" uso="perto de / longe de" ej="El banco está cerca de aquí." trad="O banco fica perto daqui." />
          <RefRow es="delante de / detrás de" uso="na frente de / atrás de" ej="El coche está delante de la casa." trad="O carro está na frente da casa." />
          <RefRow es="encima de / debajo de" uso="em cima de / embaixo de" ej="El gato está encima de la mesa." trad="O gato está em cima da mesa." />
          <RefRow es="al lado de / junto a" uso="ao lado de" ej="Siéntate a mi lado." trad="Sente-se ao meu lado." />
          <RefRow es="entre" uso="entre" ej="El banco está entre la farmacia y la tienda." trad="O banco fica entre a farmácia e a loja." />
          <RefRow es="alrededor de" uso="ao redor de" ej="Hay árboles alrededor de la plaza." trad="Tem árvores ao redor da praça." />
        </div>
        <h2 className="th">Tempo</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="a (+ hora)" ej="Nos vemos a las cinco." trad="A gente se vê às cinco." />
          <RefRow es="en (+ mês, ano, estação)" ej="Nací en abril de 1995." trad="Nasci em abril de 1995." />
          <RefRow es="de...a / desde...hasta" uso="de...até" ej="Trabajo de nueve a cinco." trad="Trabalho das nove às cinco." />
          <RefRow es="desde hace" uso="há (tempo decorrido, continua)" ej="Vivo aquí desde hace diez años." trad="Moro aqui há dez anos." />
          <RefRow es="durante" uso="durante" ej="Estudié mucho durante el fin de semana." trad="Estudei muito durante o fim de semana." />
          <RefRow es="dentro de" uso="dentro de (tempo futuro)" ej="Llegaré dentro de una hora." trad="Vou chegar dentro de uma hora." />
          <RefRow es="a principios de / a finales de" uso="no início de / no fim de" ej="Nos vamos a finales de mes." trad="A gente vai embora no fim do mês." />
        </div>
        <div className="note note-warn">
          <h3 className="note-h">Cuidado</h3>
          <p className="text-sm soft">
            Não traduza “há” por “hay” quando ele fala de tempo. “Moro aqui há dez anos” é
            <i lang="es"> vivo aquí desde hace diez años</i>; “cheguei há dez minutos” é <i lang="es">llegué hace diez
            minutos</i>. E o trajeto vai com <b>a</b>, não com “en”: <i lang="es">voy a casa, llego a Madrid</i>.
          </p>
        </div>
      </Accordion>

      <Accordion topic="conectores">
        <h2 className="th">Adição</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="además" uso="além disso" ej="Es inteligente, además es muy trabajador." trad="Ele é inteligente, além disso é bem trabalhador." />
          <RefRow es="también" uso="também" ej="Yo también quiero ir." trad="Eu também quero ir." />
          <RefRow es="incluso" uso="até mesmo" ej="Incluso los niños lo entendieron." trad="Até mesmo as crianças entenderam." />
        </div>
        <h2 className="th">Contraste</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="pero" uso="mas" ej="Quiero ir, pero no tengo tiempo." trad="Quero ir, mas não tenho tempo." />
          <RefRow es="sin embargo" uso="no entanto, porém" ej="Estudió mucho; sin embargo, suspendió." trad="Ele estudou muito; no entanto, foi reprovado." />
          <RefRow es="aunque" uso="embora, mesmo que" ej="Aunque llueva, saldremos." trad="Mesmo que chova, vamos sair." />
          <RefRow es="en cambio" uso="por outro lado" ej="A mí me gusta el café; a ella, en cambio, el té." trad="Eu gosto de café; ela, por outro lado, de chá." />
        </div>
        <h2 className="th">Causa e consequência</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="porque" uso="porque" ej="No fui porque estaba enfermo." trad="Não fui porque estava doente." />
          <RefRow es="ya que / puesto que" uso="já que, visto que" ej="Ya que estás aquí, ayúdame." trad="Já que você está aqui, me ajude." />
          <RefRow es="por eso / por lo tanto" uso="por isso, portanto" ej="No estudié, por eso suspendí." trad="Não estudei, por isso fui reprovado." />
          <RefRow es="así que" uso="então, de modo que" ej="Llovía mucho, así que nos quedamos en casa." trad="Chovia muito, então ficamos em casa." />
        </div>
        <h2 className="th">Condição e finalidade</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="si" uso="se" ej="Si tienes tiempo, llámame." trad="Se você tiver tempo, me ligue." />
          <RefRow es="a menos que" uso="a menos que" ej="Iremos, a menos que llueva." trad="A gente vai, a menos que chova." />
          <RefRow es="para que" uso="para que" ej="Te lo explico para que entiendas." trad="Te explico para que você entenda." />
        </div>
        <h2 className="th">Ordem e reformulação</h2>
        <div className="space-y-2">
          <RefRow es="primero / después / finalmente" uso="primeiro / depois / finalmente" ej="Primero estudio, después ceno." trad="Primeiro estudo, depois janto." />
          <RefRow es="es decir / o sea" uso="ou seja" ej="Llego mañana, es decir, el jueves." trad="Chego amanhã, ou seja, na quinta." />
          <RefRow es="por ejemplo" uso="por exemplo" ej="Me gustan las frutas, por ejemplo la manzana." trad="Gosto de frutas, por exemplo a maçã." />
          <RefRow es="a pesar de" uso="apesar de" ej="A pesar de la lluvia, salimos a pasear." trad="Apesar da chuva, saímos para passear." />
          <RefRow es="mientras" uso="enquanto" ej="Mientras tú cocinas, yo limpio." trad="Enquanto você cozinha, eu limpo." />
        </div>
      </Accordion>

      <Accordion topic="pronombres-relativos">
        <div className="space-y-2 mb-4">
          <RefRow es="que" uso="que, pessoas e coisas, o mais usado" ej="El libro que compré es muy bueno." trad="O livro que comprei é muito bom." />
          <RefRow es="quien / quienes" uso="quem, só para pessoas: depois de preposição ou entre vírgulas" ej="La persona con quien hablé fue muy amable." trad="A pessoa com quem falei foi muito gentil." />
          <RefRow es="donde" uso="onde" ej="Esta es la casa donde nací." trad="Essa é a casa onde eu nasci." />
          <RefRow es="cuyo / cuya / cuyos / cuyas" uso="cujo, concorda com o que vem depois, não com o dono" ej="Es un escritor cuyos libros son muy famosos." trad="É um escritor cujos livros são muito famosos." />
          <RefRow es="lo que" uso="o que (ideia geral, não uma coisa específica)" ej="No entiendo lo que dices." trad="Não entendo o que você está dizendo." />
          <RefRow es="el cual / la cual / los cuales" uso="que, mais formal, usado após preposição" ej="La empresa para la cual trabajo es grande." trad="A empresa para a qual eu trabalho é grande." />
          <RefRow es="preposição + el, la, los, las + que" uso="o artigo quase sempre aparece" ej="La silla en la que te sientas es antigua." trad="A cadeira em que você senta é antiga." />
        </div>
        <div className="note note-warn">
          <h3 className="note-h">Cuidado</h3>
          <p className="text-sm soft">
            "Que" nunca leva acento como relativo (diferente de "qué" interrogativo). E "cuyo" concorda
            em gênero e número com a coisa possuída, não com o possuidor — <i lang="es">la mujer cuyo hijo estudia
            aquí</i> (o filho é masculino, por isso "cuyo", mesmo que "mujer" seja feminino).
          </p>
        </div>
      </Accordion>

      <Accordion topic="preguntas">
        <p className="text-sm mb-3 soft">
          O espanhol usa sempre dois sinais de interrogação — um no início (invertido) e outro no
          final — o que ajuda bastante na leitura, já que você sabe desde o começo da frase que está
          diante de uma pergunta.
        </p>
        <div className="space-y-2 mb-4">
          <RefRow es="¿qué?" uso="o quê?" ej="¿Qué quieres comer?" trad="O que você quer comer?" />
          <RefRow es="¿cuál / cuáles?" uso="qual / quais? (escolha entre opções)" ej="¿Cuál prefieres, el rojo o el azul?" trad="Qual você prefere, o vermelho ou o azul?" />
          <RefRow es="¿quién / quiénes?" uso="quem?" ej="¿Quién es esa persona?" trad="Quem é essa pessoa?" />
          <RefRow es="¿dónde?" uso="onde?" ej="¿Dónde vives?" trad="Onde você mora?" />
          <RefRow es="¿cuándo?" uso="quando?" ej="¿Cuándo llegaste?" trad="Quando você chegou?" />
          <RefRow es="¿cómo?" uso="como?" ej="¿Cómo te llamas?" trad="Qual é o seu nome?" />
          <RefRow es="¿cuánto/a/os/as?" uso="quanto/a/os/as?" ej="¿Cuánto cuesta esto?" trad="Quanto custa isso?" />
          <RefRow es="¿por qué?" uso="por quê?" ej="¿Por qué llegaste tarde?" trad="Por que você chegou atrasado?" />
          <RefRow es="¿para qué?" uso="para quê? (finalidade)" ej="¿Para qué sirve esto?" trad="Para que serve isso?" />
          <RefRow es="pergunta indireta" uso="sem os sinais de interrogação, mas mantém o acento" ej="No sé qué quieres." trad="Não sei o que você quer." />
        </div>
        <div className="note note-tip">
          <h3 className="note-h">Para quem fala português</h3>
          <p className="text-sm soft">
            "¿Qué?" e "¿cuál?" costumam confundir: use <b>qué</b> antes de um substantivo ou para pedir
            uma definição (<i lang="es">¿Qué libro quieres?</i>), e <b>cuál</b> quando há um conjunto de opções
            implícito (<i lang="es">¿Cuál de estos libros quieres?</i>). Em português, "qual" serve para os dois
            casos, por isso é fácil usar "cuál" demais em espanhol.
          </p>
        </div>
      </Accordion>
      <FalseFriendsBlock />
      <PerifrasisBlock />
      <GustarBlock />
      <Accordion topic="interferencias">
        <p className="mb-4 soft">Os erros mais típicos de quem fala português, para consultar rápido.</p>
        <table className="err">
          <thead><tr><th>Evite</th><th>Diga</th><th>Por quê</th></tr></thead>
          <tbody>
            {INTERFERENCES.map(([bad, good, why]) => (
              <tr key={good}><td lang="es"><s>{bad}</s></td><td lang="es"><b>{good}</b></td><td>{why}</td></tr>
            ))}
          </tbody>
        </table>
      </Accordion>
    </div>
  );
}
