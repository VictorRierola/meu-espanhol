import React from "react";
import { SpeakButton } from "../ui/speak.jsx";
import { Accordion, RefRow } from "../ui/theory.jsx";

const GENDER_SWAPS = [
  ["el viaje", "a viagem"], ["el mensaje", "a mensagem"], ["el paisaje", "a paisagem"], ["el garaje", "a garagem"],
  ["la leche", "o leite"], ["la sal", "o sal"], ["la miel", "o mel"], ["la sangre", "o sangue"],
  ["la nariz", "o nariz"], ["la señal", "o sinal"], ["la costumbre", "o costume"], ["la sonrisa", "o sorriso"],
  ["el color", "a cor"], ["el dolor", "a dor"], ["el puente", "a ponte"], ["el árbol", "a árvore"],
  ["el origen", "a origem"], ["el equipo", "a equipe"], ["la computadora", "o computador"], ["la protesta", "o protesto"],
];

const STRESS_SWAPS = [
  ["aca-DE-mia", "academia", "academia"], ["ce-RE-bro", "cerebro", "cérebro"], ["po-li-CÍ-a", "policía", "polícia"],
  ["HÉ-ro-e", "héroe", "herói"], ["te-LÉ-fo-no", "teléfono", "telefone"], ["a-LER-gia", "alergia", "alergia"],
  ["de-mo-CRA-cia", "democracia", "democracia"], ["NI-vel", "nivel", "nível"], ["LÍ-mi-te", "límite", "limite"],
  ["o-XÍ-ge-no", "oxígeno", "oxigênio"], ["mi-CRÓ-fo-no", "micrófono", "microfone"], ["pan-TA-no", "pantano", "pântano"],
];

export function GrammarView() {
  return (
    <div className="space-y-3">
      <Accordion topic="sustantivos-genero-numero">
        <p className="text-sm mb-3 soft">
          Assim como em português, todo substantivo em espanhol tem gênero (masculino ou feminino).
          Na maioria das vezes o gênero coincide com o português, mas existem exceções importantes.
        </p>
        <h2 className="th">Regras gerais</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="-o → masculino" ej="el libro, el chico, el teléfono" trad="o livro, o menino, o telefone" />
          <RefRow es="-a → feminino" ej="la casa, la chica, la mesa" trad="a casa, a menina, a mesa" />
          <RefRow es="-ción, -sión, -dad, -tad → feminino" ej="la nación, la decisión, la ciudad, la libertad" trad="a nação, a decisão, a cidade, a liberdade" />
          <RefRow es="-ma (de origem grega) → geralmente masculino" ej="el problema, el idioma, el programa" trad="o problema, o idioma, o programa" />
          <RefRow es="-triz, -esa, -ina → feminino (profissões e títulos)" ej="la actriz, la princesa, la heroína" trad="a atriz, a princesa, a heroína" />
          <RefRow es="-e → pode ser masculino ou feminino" uso="depende da pessoa" ej="El estudiante llega tarde. / La estudiante llega tarde." trad="O aluno chega atrasado. / A aluna chega atrasada." />
          <RefRow es="-ista → pode ser masculino ou feminino" uso="depende da pessoa" ej="El periodista escribió el artículo. / La periodista escribió el artículo." trad="O jornalista escreveu o artigo. / A jornalista escreveu o artigo." />
        </div>
        <p className="text-sm mb-3 soft">
          Mais exemplos do dia a dia para fixar o padrão: <i lang="es">el sol, la luna, el pan, la sal, el coche,
          la calle, el trabajo, la noche, el día, la mano</i> — repare que "el día" e "la mano" fogem
          da regra -o/-a e precisam ser decorados como exceções.
        </p>
        <div className="note note-warn mb-4">
          <h3 className="note-h">Cuidado: palavras que mudam de gênero entre PT e ES</h3>
          <div className="grid sm:grid-cols-2 gap-2 text-sm">
            {GENDER_SWAPS.map(([es, pt]) => (
              <div key={es}><b lang="es">{es}</b> <span className="soft">{pt}</span></div>
            ))}
          </div>
        </div>
        <h2 className="th">Plural</h2>
        <div className="space-y-2">
          <RefRow es="Termina em vogal → +s" ej="casa → casas, libro → libros" trad="casa → casas, livro → livros" />
          <RefRow es="Termina em consoante → +es" ej="ciudad → ciudades, profesor → profesores" trad="cidade → cidades, professor → professores" />
          <RefRow es="Termina em -z → muda para -ces" ej="lápiz → lápices, vez → veces" trad="lápis → lápis, vez → vezes" />
          <RefRow es="Termina em -í/-ú tônico → +es (mais comum na fala culta)" ej="rubí → rubíes, tabú → tabúes" trad="rubi → rubis, tabu → tabus" />
          <RefRow es="Palavra já termina em -s e não muda de sílaba tônica → invariável" ej="el lunes → los lunes, la crisis → las crisis" trad="a segunda-feira → as segundas-feiras, a crise → as crises" />
        </div>
        <div className="note note-tip mt-3">
          <h3 className="note-h">Mais exemplos combinados</h3>
          <div className="grid sm:grid-cols-2 gap-1.5 text-sm">
            <div><i lang="es">el examen → los exámenes</i> <span className="soft">(a prova → as provas)</span></div>
            <div><i lang="es">el joven → los jóvenes</i> <span className="soft">(o jovem → os jovens)</span></div>
            <div><i lang="es">la canción → las canciones</i> <span className="soft">(a canção → as canções)</span></div>
            <div><i lang="es">el país → los países</i> <span className="soft">(o país → os países)</span></div>
          </div>
        </div>
      </Accordion>

      <Accordion topic="articulos">
        <div className="space-y-2 mb-4">
          <RefRow es="el" uso="artigo definido masculino singular" ej="El coche está en la calle." trad="O carro está na rua." />
          <RefRow es="la" uso="artigo definido feminino singular" ej="La casa es muy grande." trad="A casa é bem grande." />
          <RefRow es="los" uso="artigo definido masculino plural" ej="Los coches están en la calle." trad="Os carros estão na rua." />
          <RefRow es="las" uso="artigo definido feminino plural" ej="Las casas son muy grandes." trad="As casas são bem grandes." />
          <RefRow es="un" uso="artigo indefinido masculino singular" ej="Compré un libro." trad="Comprei um livro." />
          <RefRow es="una" uso="artigo indefinido feminino singular" ej="Compré una flor." trad="Comprei uma flor." />
          <RefRow es="unos" uso="artigo indefinido masculino plural" ej="Compré unos libros." trad="Comprei uns livros." />
          <RefRow es="unas" uso="artigo indefinido feminino plural" ej="Compré unas flores." trad="Comprei umas flores." />
          <RefRow es="al = a + el" uso="contração obrigatória" ej="Voy al banco." trad="Vou ao banco." />
          <RefRow es="del = de + el" uso="contração obrigatória" ej="Vengo del trabajo." trad="Venho do trabalho." />
          <RefRow es="Sem artigo antes do possessivo" uso="o português aceita os dois" ej="Mi casa está cerca." trad="A minha casa fica perto." />
          <RefRow es="Só existem duas contrações" uso="al e del; o resto fica separado" ej="Está en la mesa, en el cajón." trad="Está na mesa, na gaveta." />
          <RefRow es="Sem artigo com profissões após ser" uso="igual ao português" ej="Es profesor. Es médica." trad="Ele é professor. Ela é médica." />
          <RefRow es="Sem artigo em expressões fixas" uso="tener + substantivo" ej="Tengo hambre, tengo sueño." trad="Estou com fome, estou com sono." />
          <RefRow es="Artigo obrigatório antes de dias da semana com sentido habitual" ej="Los lunes voy al gimnasio." trad="Nas segundas eu vou à academia." />
        </div>
        <div className="note note-tip mb-4">
          <h3 className="note-h">O artigo neutro "lo"</h3>
          <p className="text-sm mb-2 soft">
            “O importante é tentar” vira <i lang="es">lo importante es intentarlo</i>. O português usa “o” para tudo;
            o espanhol separa: <b>el</b> acompanha um substantivo masculino, e <b>lo</b> transforma um
            adjetivo em ideia. <i lang="es">El importante es…</i> está errado.
          </p>
          <div className="text-sm space-y-1">
            <div><i lang="es">Lo importante es intentarlo.</i> <span className="soft">(O importante é tentar)</span></div>
            <div><i lang="es">No sabes lo difícil que fue.</i> <span className="soft">(Você não sabe o quanto foi difícil)</span></div>
          </div>
        </div>
        <div className="note note-warn">
          <h3 className="note-h">Cuidado: feminino que leva "el"</h3>
          <p className="text-sm soft">
            Substantivos femininos que começam com "a" ou "ha" tônico usam <b>el</b> no singular, por
            motivos de pronúncia — mas continuam femininos (por isso o adjetivo concorda no feminino):
            <i lang="es"> el agua fría</i> (a água fria), <i lang="es">el hacha nueva</i> (o machado novo — "hacha" é
            feminino). No plural volta ao normal: <i lang="es">las aguas frías</i>.
          </p>
        </div>
      </Accordion>

      <Accordion topic="adjetivos">
        <p className="text-sm mb-3 soft">
          O adjetivo concorda em gênero e número com o substantivo, igual ao português. A diferença
          está em quando ele vem antes ou depois, e em algumas formas que "encurtam" antes de um
          substantivo masculino singular.
        </p>
        <div className="space-y-2 mb-4">
          <RefRow es="Geralmente depois do substantivo" ej="una casa grande, un libro interesante" trad="uma casa grande, um livro interessante" />
          <RefRow es="Antes = valor subjetivo/enfático" ej="una gran mujer (admiração) × una mujer grande (tamanho)" trad="uma grande mulher × uma mulher grande" />
        </div>
        <h2 className="th">Apócope: a forma encurtada antes de substantivo masculino singular</h2>
        <div className="space-y-2 mb-3">
          <RefRow es="bueno → buen" uso="antes de substantivo masculino singular" ej="Hoy hace buen día." trad="Hoje faz um bom dia." />
          <RefRow es="malo → mal" uso="antes de substantivo masculino singular" ej="Es un mal ejemplo para los niños." trad="É um mau exemplo para as crianças." />
          <RefRow es="grande → gran" uso="antes de substantivo, masculino e feminino" ej="Fue un gran hombre. / Fue una gran mujer." trad="Foi um grande homem. / Foi uma grande mulher." />
          <RefRow es="primero → primer" uso="antes de substantivo masculino singular" ej="Hoy es mi primer día de trabajo." trad="Hoje é meu primeiro dia de trabalho." />
          <RefRow es="tercero → tercer" uso="antes de substantivo masculino singular" ej="Vivo en el tercer piso." trad="Moro no terceiro andar." />
          <RefRow es="alguno → algún" uso="antes de substantivo masculino singular" ej="¿Tienes algún problema?" trad="Você tem algum problema?" />
          <RefRow es="ninguno → ningún" uso="antes de substantivo masculino singular" ej="No tengo ningún problema." trad="Não tenho nenhum problema." />
        </div>
        <h2 className="th">Comparativos e superlativos</h2>
        <div className="space-y-2">
          <RefRow es="más...que" uso="mais...que" ej="Ella es más alta que yo." trad="Ela é mais alta que eu." />
          <RefRow es="menos...que" uso="menos...que" ej="Él es menos hablador que su hermano." trad="Ele é menos falante que o irmão." />
          <RefRow es="tan...como" uso="tão...quanto" ej="Es tan inteligente como su hermano." trad="Ele é tão inteligente quanto o irmão." />
          <RefRow es="mejor" uso="melhor (irregular, não se diz 'más bueno')" ej="Esta opción es mejor que la otra." trad="Essa opção é melhor que a outra." />
          <RefRow es="peor" uso="pior (irregular, não se diz 'más malo')" ej="Este plan es peor que el anterior." trad="Esse plano é pior que o anterior." />
          <RefRow es="mayor" uso="maior / mais velho (irregular)" ej="Mi hermano es mayor que yo." trad="Meu irmão é mais velho que eu." />
          <RefRow es="menor" uso="menor / mais novo (irregular)" ej="Mi hermana es menor que yo." trad="Minha irmã é mais nova que eu." />
          <RefRow es="el más... de" uso="superlativo masculino" ej="Es el más caro de la tienda." trad="É o mais caro da loja." />
          <RefRow es="la más... de" uso="superlativo feminino" ej="Es la más cara de la tienda." trad="É a mais cara da loja." />
          <RefRow es="superlativo absoluto -ísimo" uso="muitíssimo, super (masculino)" ej="Este pastel está buenísimo." trad="Esse bolo está uma delícia." />
          <RefRow es="superlativo absoluto -ísima" uso="muitíssimo, super (feminino)" ej="Esta paella está riquísima." trad="Essa paella está gostosíssima." />
        </div>
        <div className="note note-warn mt-3">
          <h3 className="note-h">Muy ou mucho?</h3>
          <p>
            Os dois são “muito”. <b>Muy</b> vai antes de adjetivo e advérbio: <i lang="es">muy caro, muy bien</i>.
            <b> Mucho</b> vai com substantivo (e concorda) ou com verbo: <i lang="es">mucha gente, trabajo mucho</i>.
            Antes de <i lang="es">mejor, peor, mayor, menor, más</i>, também <b>mucho</b>: <i lang="es">mucho mejor</i>.
          </p>
        </div>
        <div className="note note-plain mt-3">
          <h3 className="note-h">Mais exemplos de posição e sentido</h3>
          <div className="space-y-1 text-sm">
            <div><i lang="es">un amigo viejo</i> <span className="soft">(um amigo de idade avançada) × <i lang="es">un viejo amigo</i> (um amigo de longa data)</span></div>
            <div><i lang="es">una casa nueva</i> <span className="soft">(recém-construída) × <i lang="es">una nueva casa</i> (outra casa, diferente da anterior)</span></div>
            <div><i lang="es">gran</i> <span className="soft">não muda antes de feminino: <i lang="es">una gran mujer</i> (não "una grande mujer" nesse sentido admirativo)</span></div>
          </div>
        </div>
      </Accordion>

      <Accordion topic="demostrativos-posesivos">
        <h2 className="th">Demonstrativos: três distâncias, não duas</h2>
        <p className="text-sm mb-3 soft">
          O português tem "este/esse/aquele", mas no dia a dia "esse" e "este" praticamente se
          misturam. O espanhol mantém as três distâncias de forma bem mais ativa.
        </p>
        <div className="space-y-2 mb-4">
          <RefRow es="este" uso="perto de quem fala, masculino singular" ej="Este libro es mío." trad="Este livro é meu (aqui perto de mim)." />
          <RefRow es="esta" uso="perto de quem fala, feminino singular" ej="Esta casa es muy bonita." trad="Esta casa é bem bonita (aqui perto de mim)." />
          <RefRow es="estos" uso="perto de quem fala, masculino plural" ej="Estos zapatos son nuevos." trad="Estes sapatos são novos (aqui perto de mim)." />
          <RefRow es="estas" uso="perto de quem fala, feminino plural" ej="Estas flores huelen muy bien." trad="Estas flores cheiram muito bem (aqui perto de mim)." />
          <RefRow es="ese" uso="perto de quem ouve, masculino singular" ej="Ese libro que tienes es interesante." trad="Esse livro que você tem é interessante." />
          <RefRow es="esa" uso="perto de quem ouve, feminino singular" ej="Esa camisa te queda muy bien." trad="Essa camisa fica muito bem em você." />
          <RefRow es="esos" uso="perto de quem ouve, masculino plural" ej="Esos zapatos son tuyos, ¿no?" trad="Esses sapatos são seus, não são?" />
          <RefRow es="esas" uso="perto de quem ouve, feminino plural" ej="Esas ideas son muy buenas." trad="Essas ideias são muito boas." />
          <RefRow es="aquel" uso="longe dos dois, masculino singular" ej="Aquel edificio es el ayuntamiento." trad="Aquele prédio ali é a prefeitura." />
          <RefRow es="aquella" uso="longe dos dois, feminino singular" ej="Aquella montaña se ve desde aquí." trad="Aquela montanha se vê daqui." />
          <RefRow es="aquellos" uso="longe dos dois, masculino plural" ej="Aquellos años fueron muy felices." trad="Aqueles anos foram muito felizes." />
          <RefRow es="aquellas" uso="longe dos dois, feminino plural" ej="Aquellas playas eran preciosas." trad="Aquelas praias eram lindas." />
          <RefRow es="esto" uso="neutro, uma ideia, não um substantivo específico" ej="Esto no me parece justo." trad="Isso não me parece justo." />
          <RefRow es="eso" uso="neutro, uma ideia, não um substantivo específico" ej="Eso ya lo sabía yo." trad="Isso eu já sabia." />
          <RefRow es="aquello" uso="neutro, uma ideia distante no tempo" ej="Aquello fue hace mucho tiempo." trad="Aquilo foi há muito tempo." />
          <RefRow es="uso temporal de demonstrativos" ej="Esta semana / esa época / aquellos años" trad="Esta semana / aquela época / aqueles anos" />
        </div>
        <h2 className="th">Possessivos átonos (antes do substantivo)</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="mi" uso="meu, minha, 1ª pessoa singular" ej="Mi hermano vive en Madrid." trad="Meu irmão mora em Madri." />
          <RefRow es="mis" uso="meus, minhas, 1ª pessoa singular" ej="Mis hermanos viven en Madrid." trad="Meus irmãos moram em Madri." />
          <RefRow es="tu" uso="seu, sua (de você, informal), singular" ej="Tu casa es muy bonita." trad="Sua casa é muito bonita." />
          <RefRow es="tus" uso="seus, suas (de você, informal), plural" ej="Tus ideas son muy buenas." trad="Suas ideias são muito boas." />
          <RefRow es="su" uso="seu, sua, dele, dela, 3ª pessoa" ej="Su coche es nuevo." trad="O carro dele é novo." />
          <RefRow es="sus" uso="seus, suas, deles, delas, 3ª pessoa" ej="Sus amigos son simpáticos." trad="Os amigos dele são simpáticos." />
          <RefRow es="nuestro" uso="nosso, 1ª pessoa plural, masculino singular" ej="Nuestro perro es muy juguetón." trad="Nosso cachorro é muito brincalhão." />
          <RefRow es="nuestra" uso="nossa, 1ª pessoa plural, feminino singular" ej="Esta es nuestra casa." trad="Essa é a nossa casa." />
          <RefRow es="nuestros" uso="nossos, 1ª pessoa plural, masculino plural" ej="Estos son nuestros libros." trad="Estes são os nossos livros." />
          <RefRow es="nuestras" uso="nossas, 1ª pessoa plural, feminino plural" ej="Nuestras opiniones son parecidas." trad="Nossas opiniões são parecidas." />
          <RefRow es="vuestro" uso="de vocês, só na Espanha, masculino singular" ej="¿Dónde está vuestro coche?" trad="Onde está o carro de vocês?" />
          <RefRow es="vuestra" uso="de vocês, só na Espanha, feminino singular" ej="¿Esta es vuestra maleta?" trad="Essa é a mala de vocês?" />
          <RefRow es="vuestros" uso="de vocês, só na Espanha, masculino plural" ej="¿Estos son vuestros pasaportes?" trad="Estes são os passaportes de vocês?" />
          <RefRow es="vuestras" uso="de vocês, só na Espanha, feminino plural" ej="Vuestras ideas nos gustan mucho." trad="As ideias de vocês nos agradam muito." />
        </div>
        <h2 className="th">Possessivos tônicos (forma usada sozinha, sem substantivo)</h2>
        <div className="space-y-2">
          <RefRow es="el mío" uso="o meu" ej="Tu coche es rojo, el mío es azul." trad="Seu carro é vermelho, o meu é azul." />
          <RefRow es="la mía" uso="a minha" ej="Esta mochila no es tuya, es la mía." trad="Essa mochila não é sua, é a minha." />
          <RefRow es="los míos" uso="os meus" ej="Estos libros no son tuyos, son los míos." trad="Estes livros não são seus, são os meus." />
          <RefRow es="las mías" uso="as minhas" ej="Esas llaves no son tuyas, son las mías." trad="Essas chaves não são suas, são as minhas." />
          <RefRow es="possessivo com partes do corpo" uso="geralmente usa-se artigo, não possessivo" ej="Me duele la cabeza." trad="Minha cabeça dói (literalmente 'dói-me a cabeça')." />
        </div>
        <div className="note note-warn mt-3">
          <h3 className="note-h">Cuidado: "su" é ambíguo</h3>
          <p className="text-sm soft">
            "Su/sus" serve para ele, ela, você, eles, elas e vocês ao mesmo tempo — o espanhol não
            distingue como o português faz com "dele/dela". Quando pode haver confusão, usa-se
            "de él / de ella / de ellos": <i lang="es">el coche de ella</i> (o carro dela), para deixar claro.
          </p>
        </div>
      </Accordion>
      <Accordion topic="pronombres-personales">
        <h2 className="th">Sujeito (quase sempre omitido)</h2>
        <p className="text-sm mb-3 soft">
          Como o verbo já indica a pessoa, o pronome sujeito só aparece para dar ênfase ou evitar
          ambiguidade — usar sempre "yo hablo" soa estranho, o natural é só "hablo".
        </p>
        <div className="space-y-2 mb-4">
          <RefRow es="yo" uso="eu" ej="Yo estudio español todos los días." trad="Eu estudo espanhol todos os dias." />
          <RefRow es="tú" uso="você (informal, Espanha e boa parte da América Latina)" ej="Tú hablas muy bien español." trad="Você fala espanhol muito bem." />
          <RefRow es="vos" uso="você (informal, Argentina, Uruguai, América Central; verbo muda: hablás, no hablas)" ej="Vos hablás muy bien español." trad="Você fala espanhol muito bem." />
          <RefRow es="él" uso="ele" ej="Él vive en Buenos Aires." trad="Ele mora em Buenos Aires." />
          <RefRow es="ella" uso="ela" ej="Ella trabaja en un hospital." trad="Ela trabalha num hospital." />
          <RefRow es="usted" uso="você (formal, singular)" ej="¿Usted es el señor Pérez?" trad="O senhor é o senhor Pérez?" />
          <RefRow es="nosotros" uso="nós (grupo masculino ou misto)" ej="Nosotros vamos a la playa." trad="Nós vamos à praia." />
          <RefRow es="nosotras" uso="nós (grupo só de mulheres)" ej="Nosotras somos hermanas." trad="Nós somos irmãs." />
          <RefRow es="vosotros" uso="vocês (informal, só na Espanha, grupo masculino ou misto)" ej="Vosotros sois muy simpáticos." trad="Vocês são muito simpáticos." />
          <RefRow es="vosotras" uso="vocês (informal, só na Espanha, grupo só de mulheres)" ej="Vosotras sois muy simpáticas." trad="Vocês são muito simpáticas." />
          <RefRow es="ellos" uso="eles" ej="Ellos viven en Madrid." trad="Eles moram em Madri." />
          <RefRow es="ellas" uso="elas" ej="Ellas estudian medicina." trad="Elas estudam medicina." />
          <RefRow es="ustedes" uso="vocês (formal na Espanha; forma normal de “vocês” em toda a América Latina)" ej="Ustedes son bienvenidos." trad="Vocês são bem-vindos." />
        </div>
        <h2 className="th">Objeto direto: lo, la, los, las</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="lo" uso="o / ele (masculino singular)" ej="¿Viste el coche? Sí, ya lo vi." trad="Você viu o carro? Sim, já vi." />
          <RefRow es="la" uso="a / ela (feminino singular)" ej="¿Viste la película? Sí, ya la vi." trad="Você viu o filme? Sim, já vi." />
          <RefRow es="los" uso="os / eles (masculino plural)" ej="¿Compraste los billetes? Sí, los compré." trad="Você comprou as passagens? Sim, comprei." />
          <RefRow es="las" uso="as / elas (feminino plural)" ej="¿Tienes las llaves? Sí, las tengo." trad="Você tem as chaves? Sim, tenho." />
          <RefRow es="lo (neutro, retoma uma ideia inteira)" ej="¿Sabías que se casó? — Sí, ya lo sabía." trad="Você sabia que ele se casou? — Sim, eu já sabia (disso)." />
          <RefRow es="Pessoa como objeto leva a" uso="o português não usa preposição aqui" ej="Conozco a tu hermana." trad="Conheço a sua irmã." />
        </div>
        <h2 className="th">Objeto indireto: le, les</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="le" uso="para ele / para ela / para você" ej="Le di el regalo a mi madre." trad="Dei o presente para minha mãe." />
          <RefRow es="les" uso="para eles / para elas / para vocês" ej="Les expliqué la situación a mis padres." trad="Expliquei a situação para meus pais." />
          <RefRow es="Muito usado com verbos tipo gustar" ej="Le encanta viajar." trad="Ele adora viajar." />
          <RefRow es="Repetição enfática, comum na fala" ej="A ella le gusta mucho el cine." trad="Ela adora cinema." />
        </div>
        <div className="note note-warn mb-4">
          <h3 className="note-h">Cuidado: le/les viram "se" antes de lo/la/los/las</h3>
          <p className="text-sm soft">
            Quando objeto direto e indireto aparecem juntos, "le/les" nunca fica do lado de "lo/la/los/las"
            — vira "se": <i lang="es">Le di el libro a Juan</i> → <i lang="es">Se lo di.</i> (Dei o livro para o Juan → Dei
            para ele.) Nunca "le lo di".
          </p>
        </div>
        <h2 className="th">Reflexivos</h2>
        <div className="space-y-2">
          <RefRow es="me" uso="me (1ª pessoa singular)" ej="Me levanto a las siete." trad="Eu me levanto às sete." />
          <RefRow es="te" uso="te (2ª pessoa singular, tú/vos)" ej="¿A qué hora te acuestas?" trad="A que horas você se deita?" />
          <RefRow es="se" uso="se (él/ella/usted/ellos/ellas/ustedes)" ej="Ella se maquilla todas las mañanas." trad="Ela se maquia todas as manhãs." />
          <RefRow es="nos" uso="nos (1ª pessoa plural)" ej="Nos duchamos antes de salir." trad="A gente toma banho antes de sair." />
          <RefRow es="os" uso="vos (2ª pessoa plural, só na Espanha, vosotros/as)" ej="¿Os laváis las manos?" trad="Vocês lavam as mãos?" />
          <RefRow es="Verbos que mudam de sentido ao virar reflexivos" ej="Voy vs. Me voy" trad="Eu vou (a algum lugar) vs. Eu vou embora" />
          <RefRow es="Reflexivo recíproco (um ao outro)" ej="Nos queremos mucho." trad="Nós nos amamos muito (um ao outro)." />
        </div>
        <div className="note note-tip mt-3">
          <h3 className="note-h">Posição do pronome</h3>
          <p className="text-sm soft">
            O pronome vem antes do verbo conjugado (<i lang="es">lo quiero</i>), mas <b>gruda depois</b> do
            infinitivo, gerúndio e imperativo afirmativo: <i lang="es">quiero verlo</i>, <i lang="es">estoy viéndolo</i>,
            <i lang="es"> ¡mírala!</i>. Com perífrases, as duas posições são aceitas: <i lang="es">lo voy a hacer</i> ou
            <i lang="es"> voy a hacerlo</i>.
          </p>
        </div>
      </Accordion>

      <Accordion topic="negacion">
        <div className="space-y-2 mb-4">
          <RefRow es="no" uso="não (antes do verbo)" ej="No quiero salir hoy." trad="Não quero sair hoje." />
          <RefRow es="nunca" uso="nunca" ej="Nunca he estado en Asia." trad="Nunca estive na Ásia." />
          <RefRow es="jamás" uso="nunca (mais enfático que nunca)" ej="Jamás volveré a confiar en él." trad="Eu nunca mais vou confiar nele." />
          <RefRow es="nada" uso="nada" ej="No tengo nada que decir." trad="Não tenho nada a dizer." />
          <RefRow es="nadie" uso="ninguém" ej="No vino nadie a la fiesta." trad="Ninguém veio à festa." />
          <RefRow es="ningún" uso="nenhum (antes de substantivo masculino singular)" ej="No tengo ningún problema." trad="Não tenho nenhum problema." />
          <RefRow es="ninguna" uso="nenhuma" ej="No tengo ninguna duda." trad="Não tenho nenhuma dúvida." />
          <RefRow es="tampoco" uso="também não" ej="Yo tampoco quiero ir." trad="Eu também não quero ir." />
          <RefRow es="ni...ni" uso="nem...nem" ej="No como ni carne ni pescado." trad="Não como nem carne nem peixe." />
        </div>
        <div className="note note-warn">
          <h3 className="note-h">Cuidado: onde vai o “no”</h3>
          <p className="text-sm soft">
            Funciona como em português: <i lang="es">no veo a nadie</i> é “não vejo ninguém”, <i lang="es">no quiero nada</i> é
            “não quero nada”. Quando a palavra negativa vem antes do verbo, o “no” desaparece:
            <i lang="es"> nadie vino</i>, <i lang="es">nunca salgo</i>.
          </p>
        </div>
      </Accordion>

      <Accordion topic="ortografia-acentuacion">
        <p className="text-sm mb-3 soft">
          A acentuação do espanhol segue regras fixas e bem mais previsíveis que o português — vale a
          pena aprender a regra geral em vez de decorar palavra por palavra.
        </p>
        <div className="space-y-2 mb-4">
          <RefRow es="Agudas (força na última sílaba)" uso="levam acento se terminam em -n, -s ou vogal" ej="camión, francés, sofá" trad="caminhão, francês, sofá" />
          <RefRow es="Llanas/graves (força na penúltima)" uso="levam acento se NÃO terminam em -n, -s ou vogal" ej="árbol, fácil, lápiz" trad="árvore, fácil, lápis" />
          <RefRow es="Esdrújulas (força na antepenúltima)" uso="sempre levam acento" ej="médico, rápido, teléfono" trad="médico, rápido, telefone" />
        </div>
        <div className="note note-tip mb-4">
          <h3 className="note-h">Tilde diacrítica: mesma palavra, funções diferentes</h3>
          <div className="grid sm:grid-cols-2 gap-1.5 text-sm">
            <div><b>él</b> (ele) × <b>el</b> (o, artigo)</div>
            <div><b>tú</b> (você) × <b>tu</b> (seu/sua)</div>
            <div><b>sí</b> (sim) × <b>si</b> (se)</div>
            <div><b>más</b> (mais) × <b>mas</b> (mas, porém — raro)</div>
            <div><b>sé</b> (eu sei / sê) × <b>se</b> (pronome)</div>
            <div><b>té</b> (chá) × <b>te</b> (pronome)</div>
            <div><b>qué/cuál/dónde</b> (em perguntas) × <b>que/cual/donde</b> (sem pergunta)</div>
          </div>
        </div>
        <h2 className="th">Palavras com a força em outro lugar</h2>
        <p className="soft mb-2">Escrevem-se quase igual, mas a sílaba forte muda. Ouça e repita.</p>
        <div className="grid sm:grid-cols-2 gap-x-6 mb-4">
          {STRESS_SWAPS.map(([say, es, pt]) => (
            <div key={es} className="flex items-center justify-between border-b" style={{ borderColor: "var(--line)" }}>
              <span><b lang="es">{es}</b> <span className="soft">{say}, em português {pt}</span></span>
              <SpeakButton text={es} size={16} />
            </div>
          ))}
        </div>
        <div className="note note-warn">
          <h3 className="note-h">Cuidado: pontuação dupla</h3>
          <p className="text-sm soft">
            Perguntas e exclamações levam o sinal invertido no início: <i lang="es">¿Cómo estás?</i> e
            <i lang="es"> ¡Qué sorpresa!</i> — sem esse sinal inicial, o texto em espanhol soa incompleto.
          </p>
        </div>
      </Accordion>
      <Accordion topic="oraciones-subordinadas">
        <h2 className="th">Causais: o motivo</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="porque" uso="porque (o mais neutro, resposta a “por qué”)" ej="No fui a la fiesta porque estaba cansado." trad="Não fui à festa porque estava cansado." />
          <RefRow es="ya que" uso="já que, visto que (motivo já conhecido pelo ouvinte)" ej="Ya que estás aquí, ayúdame con esto." trad="Já que você está aqui, me ajuda com isso." />
          <RefRow es="como (só no início da frase)" ej="Como llovía, nos quedamos en casa." trad="Como chovia, a gente ficou em casa." />
        </div>
        <h2 className="th">Consecutivas: o resultado</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="tan...que" uso="tão...que (+ adjetivo ou advérbio)" ej="Estaba tan cansado que se durmió en el sofá." trad="Ele estava tão cansado que dormiu no sofá." />
          <RefRow es="tanto...que" uso="tanto...que (+ verbo)" ej="Comió tanto que le dolía el estómago." trad="Ele comeu tanto que ficou com dor de estômago." />
        </div>
        <h2 className="th">Finais: o objetivo (sempre com subjuntivo se o sujeito muda)</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="para que + subjuntivo" ej="Te lo explico para que lo entiendas." trad="Te explico isso para que você entenda." />
        </div>
        <h2 className="th">Condicionais: três tipos principais</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="Real: si + presente, presente/futuro/imperativo" ej="Si llueve, no salimos." trad="Se chover, a gente não sai." />
          <RefRow es="Hipotética: si + imperfecto de subjuntivo, condicional" ej="Si tuviera tiempo, viajaría más." trad="Se eu tivesse tempo, viajaria mais." />
          <RefRow es="Irreal do passado: si + pluscuamperfecto de subjuntivo, condicional composto" ej="Si hubiera estudiado, habría aprobado." trad="Se eu tivesse estudado, teria passado." />
        </div>
        <h2 className="th">Concessivas: a objeção que não impede</h2>
        <div className="space-y-2">
          <RefRow es="aunque + indicativo" uso="embora, mesmo que (fato real, confirmado)" ej="Aunque llueve, salimos." trad="Embora esteja chovendo (de fato), a gente sai." />
          <RefRow es="aunque + subjuntivo" uso="mesmo que (hipótese, coisa não confirmada)" ej="Aunque llueva, saldremos." trad="Mesmo que chova (talvez), a gente vai sair." />
        </div>
      </Accordion>

      <Accordion topic="voz-pasiva-impersonales">
        <h2 className="th">Passiva com ser (mais formal, usada sobretudo por escrito)</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="ser + particípio (+ por + agente)" ej="El puente fue construido por los romanos." trad="A ponte foi construída pelos romanos." />
        </div>
        <h2 className="th">Passiva reflexiva com "se" (muito mais comum na fala)</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="se + verbo na 3ª pessoa" ej="Se venden pisos en esta zona." trad="Vendem-se apartamentos nessa região." />
          <RefRow es="se + verbo no singular (uma só coisa)" ej="Se necesita experiencia previa." trad="Exige-se experiência prévia." />
        </div>
        <h2 className="th">Impessoal com "se" (sem sujeito definido, tipo "a gente"/"as pessoas")</h2>
        <div className="space-y-2">
          <RefRow es="se + verbo na 3ª pessoa do singular" ej="En España se cena tarde." trad="Na Espanha as pessoas jantam tarde." />
          <RefRow es="3ª pessoa do plural sem sujeito claro" ej="Dicen que va a llover." trad="Dizem que vai chover." />
        </div>
        <div className="note note-tip mt-3">
          <h3 className="note-h">Para quem fala português</h3>
          <p className="text-sm soft">
            O espanhol falado prefere muito mais a passiva com "se" do que a passiva com "ser" — usar
            "es construido" o tempo todo soa artificial. Onde em português muitas vezes se usa a voz
            ativa ("vendem apartamentos"), o espanhol tende a usar "se venden pisos".
          </p>
        </div>
      </Accordion>
      <Accordion topic="estilo-indirecto">
        <p className="text-sm mb-3 soft">
          Quando você repete o que outra pessoa disse (sem usar as palavras exatas entre aspas), o
          tempo verbal original geralmente precisa "recuar" um passo — exatamente como acontece em
          português.
        </p>
        <div className="note note-plain mb-4">
          <h3 className="note-h">Tabela de mudança de tempos</h3>
          <div className="space-y-2 text-sm">
            <div><b>Presente</b> → <b>Imperfecto</b>: <i lang="es">"Vivo en Madrid"</i> → <i lang="es">Dijo que vivía en Madrid.</i></div>
            <div><b>Pretérito Indefinido</b> → <b>Pluscuamperfecto</b>: <i lang="es">"Llegué tarde"</i> → <i lang="es">Dijo que había llegado tarde.</i></div>
            <div><b>Futuro</b> → <b>Condicional</b>: <i lang="es">"Vendré mañana"</i> → <i lang="es">Dijo que vendría al día siguiente.</i></div>
            <div><b>Presente de Subjuntivo</b> → <b>Imperfecto de Subjuntivo</b>: <i lang="es">"Quiero que vengas"</i> → <i lang="es">Dijo que quería que viniera.</i></div>
            <div><b>Imperativo</b> → <b>Subjuntivo</b>: <i lang="es">"¡Ven aquí!"</i> → <i lang="es">Me dijo que viniera aquí.</i></div>
          </div>
        </div>
        <h2 className="th">Outras mudanças necessárias</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="hoy → ese día / aquel día" ej="'Llego hoy' → Dijo que llegaba ese día." trad="Ele disse que chegava naquele dia." />
          <RefRow es="mañana → al día siguiente" ej="'Voy mañana' → Dijo que iba al día siguiente." trad="Ele disse que ia no dia seguinte." />
          <RefRow es="ayer → el día anterior" ej="'Llegué ayer' → Dijo que había llegado el día anterior." trad="Ele disse que tinha chegado no dia anterior." />
          <RefRow es="aquí → allí" ej="'Estoy aquí' → Dijo que estaba allí." trad="Ele disse que estava lá." />
          <RefRow es="este → ese" ej="'Este libro es mío' → Dijo que ese libro era suyo." trad="Ele disse que aquele livro era dele." />
          <RefRow es="esta → esa" ej="'Esta camisa es nueva' → Dijo que esa camisa era nueva." trad="Ele disse que aquela camisa era nova." />
          <RefRow es="aquel/aquella (já distante) → permanece aquel/aquella" ej="'Aquel día fue especial' → Dijo que aquel día había sido especial." trad="Ele disse que aquele dia tinha sido especial." />
        </div>
        <div className="note note-tip mb-4">
          <h3 className="note-h">Verbos comuns para introduzir</h3>
          <p className="text-sm soft">
            <i lang="es">decir que</i> (dizer que), <i lang="es">preguntar si / qué / dónde...</i> (perguntar se/o que/onde),
            <i lang="es"> responder que</i> (responder que), <i lang="es">explicar que</i> (explicar que), <i lang="es">contar
            que</i> (contar que), <i lang="es">afirmar que</i> (afirmar que).
          </p>
        </div>
        <div className="note note-warn">
          <h3 className="note-h">Cuidado com as perguntas indiretas</h3>
          <p className="text-sm mb-2 soft">
            Ao transformar uma pergunta em discurso indireto, os sinais de interrogação desaparecem,
            mas a palavra interrogativa mantém o acento:
          </p>
          <div className="text-sm">
            <div><i lang="es">"¿Dónde vives?"</i> → <i lang="es">Me preguntó dónde vivía.</i> (Ele me perguntou onde eu morava)</div>
            <div><i lang="es">"¿Vienes?"</i> (sem palavra interrogativa) → <i lang="es">Me preguntó si venía.</i> (Ele me perguntou se eu vinha)</div>
          </div>
        </div>
      </Accordion>
      <Accordion topic="diminutivos-aumentativos">
        <p className="text-sm mb-3 soft">
          Assim como em português, o espanhol usa sufixos para diminuir, aumentar ou dar um tom
          afetivo às palavras. É um recurso usado o tempo todo na fala cotidiana, não só com
          crianças.
        </p>
        <h2 className="th">Diminutivo -ito/-ita (o mais comum)</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="casa → casita" uso="casinha" ej="Vivimos en una casita muy acogedora." trad="A gente mora numa casinha bem aconchegante." />
          <RefRow es="momento → momentito" uso="um instantinho" ej="Espera un momentito, ya voy." trad="Espera um instantinho, já vou." />
          <RefRow es="perro → perrito" uso="cachorrinho" ej="Tiene un perrito muy juguetón." trad="Ele tem um cachorrinho bem brincalhão." />
          <RefRow es="ahora → ahorita (muito usado na América Latina)" uso="agorinha, já já" ej="Ahorita te llamo." trad="Já já eu te ligo." />
        </div>
        <div className="note note-tip mb-4">
          <h3 className="note-h">Regra de formação</h3>
          <p className="text-sm soft">
            Palavras terminadas em -a/-o trocam a vogal final por -ito/-ita: <i lang="es">gato → gatito</i>.
            Palavras terminadas em -e, -n ou -r geralmente usam -cito/-cita: <i lang="es">coche → cochecito</i>,
            <i lang="es"> mujer → mujercita</i>, <i lang="es">joven → jovencito</i>. Não é uma regra 100% fixa — alguns
            casos variam por região.
          </p>
        </div>
        <h2 className="th">Outros diminutivos regionais</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="-illo (mais usado na Espanha)" uso="chico → chiquillo" ej="Ese chiquillo no para quieto." trad="Esse garotinho não para quieto." />
          <RefRow es="-illa (mais usado na Espanha)" uso="ventana → ventanilla" ej="Compré los billetes en la ventanilla." trad="Comprei as passagens no guichê." />
          <RefRow es="-ico (Colômbia, Costa Rica, Cuba)" uso="depois de t: momento → momentico" ej="Espera un momentico, ya vuelvo." trad="Espera um instantinho, já volto." />
          <RefRow es="-ica (Colômbia, Costa Rica, Cuba)" uso="depois de t: gata → gatica" ej="Tiene una gatica blanca." trad="Ela tem uma gatinha branca." />
        </div>
        <h2 className="th">Aumentativo -ón/-ona, -azo/-aza</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="casa → casona" uso="casarão" ej="Viven en una casona antigua." trad="Eles moram num casarão antigo." />
          <RefRow es="perro → perrazo" uso="cachorrão" ej="Tiene un perrazo enorme." trad="Ele tem um cachorrão enorme." />
          <RefRow es="golpe → golpazo" uso="pancadão" ej="Se dio un golpazo con la puerta." trad="Ele deu uma pancada feia na porta." />
          <RefRow es="-ón também indica uma característica exagerada" ej="cabeza → cabezón, comer → comilón" trad="cabeça → cabeçudo, comer → comilão" />
        </div>
        <h2 className="th">Superlativo -ísimo/-ísima</h2>
        <div className="space-y-2 mb-4">
          <RefRow es="grande → grandísimo" uso="enorme, gigantesco" ej="Es una casa grandísima." trad="É uma casa enorme." />
          <RefRow es="rico → riquísimo" uso="muitíssimo gostoso" ej="Esta paella está riquísima." trad="Essa paella está uma delícia." />
          <RefRow es="fácil → facilísimo" uso="facílimo" ej="El examen fue facilísimo." trad="A prova foi facílima." />
        </div>
        <div className="note note-warn">
          <h3 className="note-h">Cuidado</h3>
          <p className="text-sm soft">
            "Ahorita" não significa "daqui a pouco" em todos os países — na Espanha e em alguns
            países é quase sinônimo de "agora mesmo", enquanto em outros (como o México) pode
            significar "daqui a pouquinho". Preste atenção no contexto.
          </p>
        </div>
      </Accordion>
    </div>
  );
}
