import React from "react";
import { Card } from "../ui/kit.jsx";
import { SpeakButton } from "../ui/speak.jsx";
import { Accordion, RefRow, TenseCompassRow } from "../ui/theory.jsx";
import { useVariant } from "../ui/speak.jsx";

/* ============================================================
   APP PRINCIPAL
   ============================================================ */

export function TenseTable({ rows }) {
  const latam = useVariant() === "lat";
  const labels = ["yo", "tú", "él, ella, usted", "nosotros", "vosotros", "ellos, ustedes"];
  return (
    <table className="conj">
      <tbody>
        {labels.map((label, i) => (latam && i === 4 ? null : (
          <tr key={label}>
            <th scope="row" lang="es">{label}</th>
            <td lang="es">{rows[i]}</td>
            <td className="w-9"><SpeakButton text={rows[i]} size={15} /></td>
          </tr>
        )))}
      </tbody>
    </table>
  );
}

export function VerbTableCard({ title, sub, rows }) {
  return (
    <Card>
      <div className="font-semibold mb-0.5">{title}</div>
      {sub && <div className="text-xs mb-2 soft">{sub}</div>}
      <TenseTable rows={rows} />
    </Card>
  );
}

export function TensesView() {
  return (
    <div className="space-y-3">
      <Accordion topic="bussola">
        <p className="mb-3 soft">
          Um resumo para saber qual tempo usar em cada situação. Na dúvida entre dois, volte aqui.
        </p>
        <TenseCompassRow tiempo="Presente" para="Agora mesmo, verdades gerais, rotinas" ejemplo="Como." claves="ahora, todos los días, siempre" />
        <TenseCompassRow tiempo="Pret. Perfecto" para="Passado recente, dentro do 'hoje' de quem fala" ejemplo="He comido." claves="hoy, esta semana, todavía no, ya" />
        <TenseCompassRow tiempo="Pret. Indefinido" para="Um fato pontual e encerrado no passado" ejemplo="Comí." claves="ayer, una vez, el año pasado" />
        <TenseCompassRow tiempo="Pret. Imperfecto" para="Descrição ou hábito no passado (o 'cenário')" ejemplo="Comía." claves="antes, siempre, cuando era niño" />
        <TenseCompassRow tiempo="Pluscuamperfecto" para="Algo que já tinha acontecido antes de outro momento passado" ejemplo="Había comido." claves="ya, cuando + outro passado" />
        <TenseCompassRow tiempo="Futuro" para="O futuro em geral, previsões, promessas" ejemplo="Comeré." claves="mañana, el año que viene, algún día" />
        <TenseCompassRow tiempo="Condicional" para="Hipótese, cortesia, conselho" ejemplo="Comería." claves="si + imperfecto de subjuntivo..., yo en tu lugar" />
        <TenseCompassRow tiempo="Subjuntivo" para="Desejo, dúvida, emoção, obrigação (com 'que')" ejemplo="...que yo coma." claves="quiero que, espero que, no creo que" />
      </Accordion>

      <Accordion topic="presente-indicativo">
        <p className="text-sm mb-2 soft">
          O presente do espanhol funciona de forma bem parecida ao presente do português: serve para o
          que acontece agora mesmo, verdades gerais, rotinas, e também (com <b>desde hace</b>) para algo
          que começou no passado e continua até hoje.
        </p>
        <div className="space-y-1.5 text-sm mb-3">
          <div className="li">Algo que acontece agora: <i lang="es">Como una manzana.</i> (Estou comendo uma maçã)</div>
          <div className="li">Verdades gerais: <i lang="es">El agua hierve a cien grados.</i> (A água ferve a cem graus)</div>
          <div className="li">Rotinas e hábitos atuais: <i lang="es">Me levanto a las siete todos los días.</i> (Eu me levanto às sete todos os dias)</div>
          <div className="li">Com <b>desde hace</b>, algo que começou antes e continua agora — igual ao português com "há": <i lang="es">Vivo aquí desde hace tres años.</i> (Moro aqui há três anos, e ainda moro)</div>
          <div className="li">Instruções e receitas: <i lang="es">Primero cortas la cebolla y luego la fríes.</i> (Primeiro você corta a cebola e depois a frita)</div>
          <div className="li">Fatos históricos narrados no presente, para dar vivacidade: <i lang="es">En 1492 Colón llega a América.</i> (Em 1492 Colombo chega à América)</div>
          <div className="li">Futuro próximo combinado com marcador de tempo: <i lang="es">El tren sale en diez minutos.</i> (O trem sai em dez minutos)</div>
        </div>
        <div className="mb-4 soft">Aparece com: <span lang="es">ahora, hoy, todos los días, a menudo, en general, siempre, desde hace</span></div>
        <div className="grid md:grid-cols-3 gap-3">
          <VerbTableCard title="hablar (-ar)" sub="falar" rows={["hablo", "hablas", "habla", "hablamos", "habláis", "hablan"]} />
          <VerbTableCard title="comer (-er)" sub="comer" rows={["como", "comes", "come", "comemos", "coméis", "comen"]} />
          <VerbTableCard title="vivir (-ir)" sub="viver" rows={["vivo", "vives", "vive", "vivimos", "vivís", "viven"]} />
        </div>
        <div className="note note-tip mt-3">
          <h3 className="note-h">Atenção, brasileiro</h3>
          <p className="text-sm soft">
            Muitos verbos mudam a vogal da raiz na maioria das pessoas (menos "nosotros" e "vosotros"):
            <i lang="es"> querer → quiero, quieres, quiere...</i>; <i lang="es">poder → puedo, puedes, puede...</i>; <i lang="es">pedir → pido, pides, pide...</i>.
            Não existe isso da mesma forma no português — vale a pena decorar esses verbos um a um.
          </p>
        </div>
      </Accordion>

      <Accordion topic="preterito-perfecto-compuesto">
        <div className="note note-plain mb-4">
          <h3 className="note-h">Depende do país</h3>
          <p>
            Dizer <i lang="es">hoy he comido tarde</i> é o normal na Espanha. No México, na Argentina e em quase
            toda a América Latina se diz <i lang="es">hoy comí tarde</i>, como em português. As duas formas são
            corretas: escolha a do lugar que mais interessa a você.
          </p>
        </div>
        <p className="text-sm mb-2 soft">
          Se forma com o presente de <b>haber</b> + particípio (<i lang="es">hablado, comido, vivido</i>) e se usa
          para fatos passados que o falante sente como ligados ao presente — geralmente dentro de uma
          unidade de tempo que ainda não terminou (hoje, esta semana, este año).
        </p>
        <div className="space-y-1.5 text-sm mb-3">
          <div className="li">Um fato recente, dentro do "hoje": <i lang="es">Hoy he comido en un restaurante nuevo.</i> (Hoje eu almocei em um restaurante novo)</div>
          <div className="li">Experiência de vida, sem dizer quando: <i lang="es">He estado en México dos veces.</i> (Já estive no México duas vezes)</div>
          <div className="li">Uma ação que ainda pode se repetir dentro do período: <i lang="es">Esta semana he trabajado mucho.</i> (Esta semana eu trabalhei muito)</div>
          <div className="li">Com "todavía no" / "ya": <i lang="es">Todavía no he terminado el informe.</i> (Ainda não terminei o relatório) / <i lang="es">Ya he comido.</i> (Já comi)</div>
          <div className="li">Perguntas sobre experiência de vida: <i lang="es">¿Has estado alguna vez en Japón?</i> (Você já esteve alguma vez no Japão?)</div>
          <div className="li">Notícia recente, mesmo sem marcador de tempo: <i lang="es">El gobierno ha anunciado nuevas medidas.</i> (O governo anunciou novas medidas)</div>
          <div className="li">Consequência visível de algo recente: <i lang="es">He perdido las llaves, no las encuentro.</i> (Perdi as chaves, não as encontro)</div>
        </div>
        <div className="mb-4 soft">Aparece com: <span lang="es">hoy, esta mañana, esta semana, este mes, este año, todavía no, ya, alguna vez, nunca</span></div>
        <div className="note note-warn mb-4">
          <h3 className="note-h">Cuidado: a maior armadilha para brasileiros</h3>
          <p className="text-sm soft">
            O pretérito perfeito composto do <b>português</b> ("tenho comido") indica uma ação
            <b> repetida e contínua até agora</b> ("tenho comido muito ultimamente" = tenho comido
            repetidamente). Já o pretérito perfecto <b>compuesto do espanhol</b> ("he comido") é usado
            para um fato passado <b>único</b> dentro de um período recente, mesmo que só tenha
            acontecido uma vez. "Hoy he comido pasta" não significa "tenho comido pasta repetidamente" —
            significa simplesmente "hoje eu comi macarrão" (uma vez). É o mesmo tempo verbal com um uso
            bem diferente — não traduza pensando no seu equivalente português.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          <VerbTableCard title="haber + hablado" sub="ter falado" rows={["he hablado", "has hablado", "ha hablado", "hemos hablado", "habéis hablado", "han hablado"]} />
          <VerbTableCard title="haber + vivido" sub="ter vivido" rows={["he vivido", "has vivido", "ha vivido", "hemos vivido", "habéis vivido", "han vivido"]} />
        </div>
      </Accordion>

      <Accordion topic="preterito-indefinido">
        <p className="text-sm mb-2 soft">
          É o passado mais usado para <b>contar uma história</b>: um fato pontual, com começo e fim
          claros, visto como totalmente encerrado — se te perguntam "quando?", você consegue apontar
          no calendário.
        </p>
        <div className="space-y-1.5 text-sm mb-3">
          <div className="li">Um fato pontual e encerrado: <i lang="es">Vi esa película ayer.</i> (Vi esse filme ontem)</div>
          <div className="li">Várias ações em sequência, a espinha dorsal de uma história: <i lang="es">Me levanté, desayuné y salí de casa.</i> (Levantei, tomei café da manhã e saí de casa)</div>
          <div className="li">Algo que aconteceu um número determinado de vezes: <i lang="es">Fui a París tres veces.</i> (Fui a Paris três vezes)</div>
          <div className="li">Um período de tempo já fechado, mesmo que longo: <i lang="es">Viví en Roma durante cinco años.</i> (e não moro mais lá)</div>
          <div className="li">O início ou o fim de uma ação, vistos como pontuais: <i lang="es">La reunión empezó a las nueve en punto.</i> (A reunião começou às nove em ponto)</div>
          <div className="li">Fatos históricos com data marcada: <i lang="es">La Segunda Guerra Mundial terminó en 1945.</i> (A Segunda Guerra Mundial terminou em 1945)</div>
          <div className="li">Reação a algo que acabou de acontecer, contada depois: <i lang="es">Cuando lo supe, me alegré mucho.</i> (Quando eu soube, fiquei muito feliz)</div>
        </div>
        <div className="mb-4 soft">Aparece com: <span lang="es">ayer, anteayer, la semana pasada, el año pasado, un día, de repente, hace + tiempo, en 2020...</span></div>
        <div className="note note-warn mb-4">
          <h3 className="note-h">Cuidado: este é o falso amigo mais importante da gramática</h3>
          <p className="text-sm soft">
            O pretérito indefinido do espanhol (<i lang="es">hablé, comí, viví</i>) é o equivalente do
            <b> pretérito perfeito simples do português</b> ("falei, comi, vivi") — não do pretérito
            perfecto composto espanhol! É o erro número um de brasileiros: ao ouvir "perfecto", pensamos
            automaticamente em "he hablado", mas na maioria das vezes que você contaria algo em
            português com "falei", "comi", "fui" — em espanhol vai precisar do indefinido
            ("hablé, comí, fui"), não do composto.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-3">
          <VerbTableCard title="hablar" sub="falar (indefinido)" rows={["hablé", "hablaste", "habló", "hablamos", "hablasteis", "hablaron"]} />
          <VerbTableCard title="comer" sub="comer (indefinido)" rows={["comí", "comiste", "comió", "comimos", "comisteis", "comieron"]} />
          <VerbTableCard title="vivir" sub="viver (indefinido)" rows={["viví", "viviste", "vivió", "vivimos", "vivisteis", "vivieron"]} />
        </div>
        <h2 className="th">Irregulares muito frequentes</h2>
        <div className="grid md:grid-cols-3 gap-3">
          <VerbTableCard title="ser / ir" sub="mesma forma para os dois!" rows={["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"]} />
          <VerbTableCard title="tener" sub="ter" rows={["tuve", "tuviste", "tuvo", "tuvimos", "tuvisteis", "tuvieron"]} />
          <VerbTableCard title="estar" sub="estar" rows={["estuve", "estuviste", "estuvo", "estuvimos", "estuvisteis", "estuvieron"]} />
          <VerbTableCard title="hacer" sub="fazer" rows={["hice", "hiciste", "hizo", "hicimos", "hicisteis", "hicieron"]} />
          <VerbTableCard title="poder" sub="poder" rows={["pude", "pudiste", "pudo", "pudimos", "pudisteis", "pudieron"]} />
          <VerbTableCard title="decir" sub="dizer" rows={["dije", "dijiste", "dijo", "dijimos", "dijisteis", "dijeron"]} />
        </div>
      </Accordion>

      <Accordion topic="preterito-imperfecto">
        <p className="text-sm mb-2 soft">
          Se o indefinido conta os fatos que aconteceram, o imperfecto é o <b>cenário</b>: como as
          coisas eram, o que acontecia habitualmente, ou uma ação já em andamento quando outra aconteceu.
        </p>
        <div className="space-y-1.5 text-sm mb-3">
          <div className="li">Descrições no passado (pessoas, lugares, o tempo que fazia): <i lang="es">Hacía sol, el cielo estaba azul.</i> (Fazia sol, o céu estava azul)</div>
          <div className="li">Hábitos e rotinas passadas ("costumava", "quando eu era criança..."): <i lang="es">Cuando era niño, jugaba en el jardín todos los días.</i> (Quando eu era criança, brincava no jardim todos os dias)</div>
          <div className="li">Uma ação em andamento, interrompida por outra (a interrupção vai no indefinido): <i lang="es">Dormía cuando sonó el teléfono.</i> (Eu estava dormindo quando o telefone tocou)</div>
          <div className="li">Estados de espírito prolongados no passado: <i lang="es">Estaba muy contento ese día.</i> (Eu estava muito contente naquele dia)</div>
          <div className="li">Pedidos educados no passado, mais suave: <i lang="es">Quería pedirte un favor.</i> (Eu queria te pedir um favor)</div>
          <div className="li">Idade em um momento do passado: <i lang="es">Cuando tenía diez años, vivía en Chile.</i> (Quando eu tinha dez anos, morava no Chile)</div>
          <div className="li">Duas ações simultâneas, ambas em andamento: <i lang="es">Mientras yo cocinaba, él ponía la mesa.</i> (Enquanto eu cozinhava, ele punha a mesa)</div>
        </div>
        <div className="mb-4 soft">Aparece com: <span lang="es">antes, siempre, todos los días (no passado), cuando era niño/a, mientras, normalmente</span></div>
        <div className="grid md:grid-cols-3 gap-3 mb-4">
          <VerbTableCard title="hablar" sub="falar (imperfecto)" rows={["hablaba", "hablabas", "hablaba", "hablábamos", "hablabais", "hablaban"]} />
          <VerbTableCard title="comer" sub="comer (imperfecto)" rows={["comía", "comías", "comía", "comíamos", "comíais", "comían"]} />
          <VerbTableCard title="vivir" sub="viver (imperfecto)" rows={["vivía", "vivías", "vivía", "vivíamos", "vivíais", "vivían"]} />
        </div>
        <h2 className="th">Só três verbos são irregulares</h2>
        <div className="grid md:grid-cols-3 gap-3">
          <VerbTableCard title="ser" sub="ser" rows={["era", "eras", "era", "éramos", "erais", "eran"]} />
          <VerbTableCard title="ir" sub="ir" rows={["iba", "ibas", "iba", "íbamos", "ibais", "iban"]} />
          <VerbTableCard title="ver" sub="ver" rows={["veía", "veías", "veía", "veíamos", "veíais", "veían"]} />
        </div>
      </Accordion>

      <Accordion topic="indefinido-vs-imperfecto">
        <p className="mb-3 soft">
          Aqui o português ajuda: <i lang="es">comí</i> é “comi” e <i lang="es">comía</i> é “comia”, e a escolha entre os
          dois costuma ser a mesma nas duas línguas. Se você diria “eu ia”, use <i lang="es">iba</i>; se diria
          “eu fui”, use <i lang="es">fui</i>. O cuidado maior é outro: não trocar o indefinido pelo perfecto
          (<i lang="es">he comido</i>), que não equivale a “tenho comido”.
        </p>
        <div className="grid sm:grid-cols-2 gap-3 mb-3">
          <div className="note note-warn">
            <h3 className="note-h">Use INDEFINIDO quando...</h3>
            <ul className="text-sm space-y-1 soft">
              <li>for um fato único e concluído: <i lang="es">Ayer fui al cine.</i> (Ontem fui ao cinema)</li>
              <li>houver um número de vezes: <i lang="es">Fui tres veces a Madrid.</i> (Fui três vezes a Madri)</li>
              <li>for a ação principal da história (o que "empurra" a narrativa)</li>
            </ul>
          </div>
          <div className="note note-tip">
            <h3 className="note-h">Use IMPERFECTO quando...</h3>
            <ul className="text-sm space-y-1 soft">
              <li>for uma descrição (pessoas, lugares, clima, hora)</li>
              <li>for um hábito repetido sem número definido: <i lang="es">Iba al cine todos los sábados.</i> (Eu ia ao cinema todos os sábados)</li>
              <li>for o "fundo" da cena, o que já estava acontecendo</li>
            </ul>
          </div>
        </div>
        <div className="note note-plain mb-3">
          <h3 className="note-h">Os dois juntos na mesma frase</h3>
          <p className="text-sm italic mb-1">Cuando llegué a casa, mi madre cocinaba.</p>
          <p className="text-xs mb-2 soft">Quando cheguei em casa, minha mãe estava cozinhando.</p>
          <p className="text-sm soft">
            "Llegué" é o fato pontual que interrompe a cena (indefinido); "cocinaba" é a ação já em
            andamento, o cenário (imperfecto). Essa combinação é extremamente comum e vale a pena
            praticar até ficar automática.
          </p>
        </div>
        <h2 className="th">Mais exemplos comparados</h2>
        <div className="space-y-2">
          <div className="text-sm"><i lang="es">Ayer hacía frío.</i> <span className="soft">(Ontem estava frio — descrição do dia) × <i lang="es">De repente hizo mucho frío.</i> (De repente fez muito frio — mudança pontual)</span></div>
          <div className="text-sm"><i lang="es">Cuando era joven, viajaba mucho.</i> <span className="soft">(Quando eu era jovem, viajava muito — hábito) × <i lang="es">El año pasado viajé a Perú.</i> (No ano passado viajei ao Peru — uma vez)</span></div>
          <div className="text-sm"><i lang="es">Mientras estudiaba, sonó el timbre.</i> <span className="soft">(Enquanto eu estudava, a campainha tocou)</span></div>
        </div>
      </Accordion>

      <Accordion topic="pluscuamperfecto">
        <p className="text-sm mb-2 soft">
          Se forma com o imperfecto de <b>haber</b> + particípio. Serve para um fato que já tinha
          acontecido antes de outro momento no passado — igual ao "tinha falado" do português.
        </p>
        <div className="space-y-1.5 text-sm mb-3">
          <div className="li">Algo anterior a outro fato passado: <i lang="es">Cuando llegué, ya habían salido.</i> (Quando cheguei, eles já tinham saído)</div>
          <div className="li">Experiência anterior a um ponto do passado: <i lang="es">Nunca había viajado en avión antes de ese día.</i> (Eu nunca tinha viajado de avião antes daquele dia)</div>
          <div className="li">Justificativa de um resultado presente contada no passado: <i lang="es">Estaba cansada porque no había dormido bien.</i> (Ela estava cansada porque não tinha dormido bem)</div>
          <div className="li">Em relatos, o fato "mais antigo" de uma sequência: <i lang="es">Cuando empezó la película, ya habíamos cenado.</i> (Quando o filme começou, já tínhamos jantado)</div>
        </div>
        <div className="mb-4 soft">Aparece com: <span lang="es">ya, todavía no, nunca antes, cuando + outro passado</span></div>
        <div className="grid md:grid-cols-2 gap-3">
          <VerbTableCard title="haber + hablado" sub="tinha falado" rows={["había hablado", "habías hablado", "había hablado", "habíamos hablado", "habíais hablado", "habían hablado"]} />
          <VerbTableCard title="haber + vivido" sub="tinha vivido" rows={["había vivido", "habías vivido", "había vivido", "habíamos vivido", "habíais vivido", "habían vivido"]} />
        </div>
      </Accordion>

      <Accordion topic="futuro">
        <p className="text-sm mb-2 soft">
          O espanhol tem duas formas de futuro, assim como o português falado: uma perifrástica
          (<b>ir a</b> + infinitivo), muito mais usada na fala cotidiana, e uma simples, mais comum na
          escrita, em previsões e promessas.
        </p>
        <div className="space-y-1.5 text-sm mb-3">
          <div className="li">Futuro perifrástico (fala cotidiana): <i lang="es">Voy a llamar a mi madre.</i> (Vou ligar para minha mãe)</div>
          <div className="li">Futuro simples (previsões, promessas, formal): <i lang="es">Llamaré a mi madre mañana.</i> (Vou ligar/ligarei para minha mãe amanhã)</div>
          <div className="li">Também expressa probabilidade no presente: <i lang="es">Serán las tres.</i> (Devem ser umas três horas)</div>
          <div className="li">Promessas: <i lang="es">Te prometo que vendré a verte pronto.</i> (Prometo que virei te ver logo)</div>
          <div className="li">Planos combinados com "cuando" + subjuntivo: <i lang="es">Cuando llegue, te llamaré.</i> (Quando eu chegar, vou te ligar)</div>
          <div className="li">Suposição sobre o passado recente, no futuro composto: <i lang="es">Habrá llegado ya a casa.</i> (Ele já deve ter chegado em casa)</div>
        </div>
        <div className="mb-4 soft">Aparece com: <span lang="es">mañana, la próxima semana, el año que viene, algún día, dentro de poco</span></div>
        <div className="note note-tip mb-4">
          <h3 className="note-h">Dica</h3>
          <p className="text-sm soft">
            O futuro simples se forma com o <b>infinitivo inteiro</b> + terminações -é, -ás, -á, -emos,
            -éis, -án — a mesma terminação para -ar, -er e -ir. Alguns verbos frequentes mudam a raiz:
            <i lang="es"> tener → tendré, poder → podré, hacer → haré, decir → diré, querer → querré, salir → saldré</i>.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          <VerbTableCard title="hablar, futuro" sub="vou falar / falarei" rows={["hablaré", "hablarás", "hablará", "hablaremos", "hablaréis", "hablarán"]} />
          <VerbTableCard title="tener, futuro (irregular)" sub="terei" rows={["tendré", "tendrás", "tendrá", "tendremos", "tendréis", "tendrán"]} />
        </div>
      </Accordion>

      <Accordion topic="condicional">
        <p className="text-sm mb-2 soft">
          Expressa algo que não é um fato garantido: um pedido educado, um conselho, uma hipótese ou
          uma informação não confirmada.
        </p>
        <div className="space-y-1.5 text-sm mb-3">
          <div className="li">Pedidos educados: muito mais gentil que o presente: <i lang="es">Querría un café, por favor.</i> (Eu gostaria de um café)</div>
          <div className="li">Conselhos: <i lang="es">Yo en tu lugar, hablaría con ella.</i> (Eu no seu lugar, falaria com ela)</div>
          <div className="li">Hipóteses com SI + imperfecto de subjuntivo: <i lang="es">Si tuviera dinero, viajaría.</i> (Se eu tivesse dinheiro, viajaria)</div>
          <div className="li">Informação não confirmada: <i lang="es">El presidente estaría enfermo.</i> (O presidente estaria doente — sem confirmação)</div>
          <div className="li">Desejo pouco realista: <i lang="es">Me encantaría vivir en la playa.</i> (Eu adoraria morar na praia)</div>
          <div className="li">Futuro do passado (algo visto como futuro dentro de uma narrativa passada): <i lang="es">Dijo que vendría al día siguiente.</i> (Ele disse que viria no dia seguinte)</div>
        </div>
        <div className="mb-4 soft">Aparece com: <span lang="es">si + imperfecto de subjuntivo, yo en tu lugar, en ese caso, según dicen</span></div>
        <p className="text-sm mb-3 soft">
          Usa a mesma raiz do futuro (incluindo as irregularidades) + as terminações do imperfecto:
          -ía, -ías, -ía, -íamos, -íais, -ían.
        </p>
        <div className="grid md:grid-cols-2 gap-3">
          <VerbTableCard title="hablar, condicional" sub="falaria" rows={["hablaría", "hablarías", "hablaría", "hablaríamos", "hablaríais", "hablarían"]} />
          <VerbTableCard title="querer, condicional (muy usado)" sub="gostaria" rows={["querría", "querrías", "querría", "querríamos", "querríais", "querrían"]} />
        </div>
      </Accordion>

      <Accordion topic="subjuntivo-presente">
        <p className="text-sm mb-2 soft">
          Não descreve um fato objetivo, mas a atitude de quem fala diante da ação: o que deseja, o que
          duvida, o que sente, ou o que considera necessário. Quase sempre aparece depois de "que".
        </p>
        <div className="space-y-1.5 text-sm mb-3">
          <div className="li">Desejo/vontade: <i lang="es">querer que, esperar que</i>: <i lang="es">Quiero que vengas.</i> (Quero que você venha)</div>
          <div className="li">Dúvida/negação da certeza: <i lang="es">dudar que, no creer que</i>: <i lang="es">No creo que venga.</i> (Não acho que ele venha)</div>
          <div className="li">Emoção: <i lang="es">alegrarse de que, me sorprende que</i>: <i lang="es">Me alegro de que estés aquí.</i> (Fico feliz que você esteja aqui)</div>
          <div className="li">Necessidade/obrigação impessoal: <i lang="es">es necesario que, hace falta que</i>: <i lang="es">Es necesario que estudies.</i> (É necessário que você estude)</div>
          <div className="li">Certas conjunções: <i lang="es">para que, antes de que, aunque</i> (com valor hipotético)</div>
          <div className="li">Valoração/opinião impessoal: <i lang="es">es importante que, es raro que</i>: <i lang="es">Es importante que llegues a tiempo.</i> (É importante que você chegue na hora)</div>
          <div className="li">Desejos expressos sozinhos, sem verbo principal: <i lang="es">¡Que tengas un buen día!</i> (Que você tenha um bom dia!)</div>
          <div className="li">Depois de "cuando" quando fala de futuro (não de hábito): <i lang="es">Cuando tenga tiempo, te ayudaré.</i> (Quando eu tiver tempo, vou te ajudar)</div>
        </div>
        <div className="note note-tip mb-4">
          <h3 className="note-h">Truque prático</h3>
          <p className="text-sm soft">
            Se a frase tem <b>dois sujeitos diferentes</b> ligados por "que" e expressa desejo, dúvida
            ou emoção, quase certamente precisa do subjuntivo. Se o sujeito for o <b>mesmo</b> nas duas
            partes, usa-se o infinitivo: <i lang="es">Quiero salir</i> (eu quero, eu saio — mesmo sujeito,
            infinitivo) versus <i lang="es">Quiero que salgas</i> (eu quero, mas quem sai é você — sujeitos
            diferentes, subjuntivo).
          </p>
        </div>
        <p className="text-sm mb-3 soft">
          Se forma com a raiz da primeira pessoa do presente do indicativo (sem o -o) + as terminações
          opostas: verbos -ar levam -e, verbos -er/-ir levam -a.
        </p>
        <div className="grid md:grid-cols-2 gap-3">
          <VerbTableCard title="hablar, subjuntivo" sub="que eu fale" rows={["hable", "hables", "hable", "hablemos", "habléis", "hablen"]} />
          <VerbTableCard title="comer, subjuntivo" sub="que eu coma" rows={["coma", "comas", "coma", "comamos", "comáis", "coman"]} />
        </div>
      </Accordion>

      <Accordion topic="imperativo">
        <p className="text-sm mb-2 soft">
          Usado para dar uma ordem direta, uma instrução passo a passo, um conselho, ou para proibir
          algo — sempre sem dizer o sujeito.
        </p>
        <div className="space-y-1.5 text-sm mb-3">
          <div className="li">Receitas e instruções: <i lang="es">Añade la sal. Gira a la izquierda.</i> (Adicione o sal. Vire à esquerda)</div>
          <div className="li">Conselhos: <i lang="es">Descansa, tienes cara de cansado.</i> (Descanse, você está com cara de cansado)</div>
          <div className="li">Pedidos diretos entre amigos: <i lang="es">Pásame la sal, por favor.</i> (Me passa o sal, por favor)</div>
          <div className="li">Incentivo/torcida: <i lang="es">¡Vamos, tú puedes!</i> (Vamos, você consegue!)</div>
          <div className="li">Instruções de segurança e avisos: <i lang="es">Ten cuidado con el escalón.</i> (Tome cuidado com o degrau)</div>
          <div className="li">Imperativo com pronome grudado (afirmativo): <i lang="es">¡Dímelo ya!</i> (Me diz isso logo!)</div>
        </div>
        <div className="note note-warn mb-4">
          <h3 className="note-h">Cuidado: afirmativo e negativo são diferentes</h3>
          <p className="text-sm soft">
            O imperativo <b>afirmativo</b> tem forma própria (<i lang="es">habla, come, vive</i>), mas o
            imperativo <b>negativo</b> usa as formas do <b>presente de subjuntivo</b>: <i lang="es">¡Habla!</i>
            (fale!) mas <i lang="es">¡No hables!</i> (não fale!) — nunca "no hablas". No português falado se ouve “fala!” e “não fala!” com a mesma forma. Em espanhol, a negativa muda sempre.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-2 text-sm mb-3">
          <div><b>Hablar (tú):</b> ¡Habla! · ¡No hables!</div>
          <div><b>Comer (tú):</b> ¡Come! · ¡No comas!</div>
          <div><b>Vivir (tú):</b> ¡Vive! · ¡No vivas!</div>
        </div>
        <p className="text-sm soft">
          Ser, ir, tener, venir, poner, salir, hacer e decir têm imperativo afirmativo irregular
          com "tú": <b>sé, ve, ten, ven, pon, sal, haz, di</b>.
        </p>
      </Accordion>
      <Accordion topic="subjuntivo-imperfecto">
        <p className="text-sm mb-2 soft">
          É o subjuntivo do passado — usado nas mesmas situações que o presente de subjuntivo
          (desejo, dúvida, emoção), mas quando a oração principal está no passado ou no condicional.
          Tem duas formas totalmente intercambiáveis: -ra e -se.
        </p>
        <div className="space-y-1.5 text-sm mb-3">
          <div className="li">Depois de um verbo principal no passado: <i lang="es">Quería que vinieras.</i> (Eu queria que você viesse)</div>
          <div className="li">Nas frases hipotéticas com "si" (a mais usada): <i lang="es">Si tuviera dinero, viajaría.</i> (Se eu tivesse dinheiro, viajaria)</div>
          <div className="li">Depois de "como si" (como se): <i lang="es">Habla como si lo supiera todo.</i> (Ele fala como se soubesse tudo)</div>
          <div className="li">Pedido muito educado com "quisiera": <i lang="es">Quisiera hacerte una pregunta.</i> (Eu gostaria de te fazer uma pergunta)</div>
        </div>
        <div className="mb-4 soft">Aparece com: <span lang="es">si + imperfecto de subjuntivo, como si, ojalá + imperfecto (desejo difícil), quisiera</span></div>
        <p className="text-sm mb-3 soft">
          Se forma a partir da 3ª pessoa do plural do pretérito indefinido, tirando o "-ron" e
          acrescentando as terminações -ra ou -se (as duas são igualmente corretas e usadas):
        </p>
        <div className="grid md:grid-cols-2 gap-3">
          <VerbTableCard title="hablar, hablaron → habla-" sub="forma -ra" rows={["hablara", "hablaras", "hablara", "habláramos", "hablarais", "hablaran"]} />
          <VerbTableCard title="hablar, hablaron → habla-" sub="forma -se (alternativa)" rows={["hablase", "hablases", "hablase", "hablásemos", "hablaseis", "hablasen"]} />
        </div>
        <div className="note note-tip mt-3">
          <h3 className="note-h">Dica</h3>
          <p className="text-sm soft">
            Como se forma a partir do indefinido, os verbos irregulares nesse tempo (fui, tuve, hice,
            dije...) mantêm a irregularidade aqui: <i lang="es">ser/ir → fueron → fuera</i>; <i lang="es">tener → tuvieron
            → tuviera</i>; <i lang="es">decir → dijeron → dijera</i>. Na prática, a forma -ra é bem mais comum
            na fala do dia a dia do que a -se.
          </p>
        </div>
      </Accordion>

      <Accordion topic="subjuntivo-futuro">
        <p className="mb-3">
          “Quando eu <b>tiver</b>”, “se você <b>quiser</b>”: o português usa o futuro do subjuntivo o
          tempo todo. Em espanhol ele (<i lang="es">tuviere, quisiere</i>) saiu da fala e só aparece em leis e
          contratos. O que importa é saber o que colocar no lugar.
        </p>
        <div className="space-y-2 mb-4">
          <RefRow es="cuando + presente de subjuntivo" uso="quando eu tiver" ej="Cuando tenga tiempo, te llamo." trad="Quando eu tiver tempo, te ligo." />
          <RefRow es="si + presente de indicativo" uso="se eu tiver" ej="Si tengo tiempo, te llamo." trad="Se eu tiver tempo, te ligo." />
          <RefRow es="lo que, donde, quien + subjuntivo" uso="o que você quiser" ej="Haz lo que quieras." trad="Faça o que você quiser." />
          <RefRow es="expressões fixas de hoje" ej="Pase lo que pase, estaré contigo." trad="Aconteça o que acontecer, estarei com você." />
        </div>
        <div className="note note-warn">
          <h3 className="note-h">Cuidado com o “si”</h3>
          <p>
            Depois de <i lang="es">si</i> com sentido de futuro nunca vai subjuntivo presente nem futuro:
            <i lang="es"> si llueve mañana</i>, e não “si llueva” nem “si lloverá”.
          </p>
        </div>
      </Accordion>
    </div>
  );
}
