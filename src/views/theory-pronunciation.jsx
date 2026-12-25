import React from "react";
import { Accordion, RefRow } from "../ui/theory.jsx";

/** Pronúncia: cada bloco tem palavras curtas para ouvir e repetir. */
export function PronunciaBlock() {
  return (
    <Accordion topic="pronunciacion">
      <p className="mb-4">
        O espanhol se lê quase como se escreve, e só tem cinco sons de vogal, sempre abertos e curtos:
        a, e, i, o, u. Não existem vogais nasais como “ão”, e o <i lang="es">e</i> e o{" "}
        <i lang="es">o</i> finais não viram i e u: <i lang="es">leche</i> termina em e, <i lang="es">vino</i>, em o.
      </p>

      <h2 className="th">T e D não chiam</h2>
      <div className="space-y-2 mb-4">
        <RefRow es="ti, di" uso="t e d secos, sem “tchi” nem “dji”" ej="tía, tiempo, día, diente" trad="tia, tempo, dia, dente" />
      </div>

      <h2 className="th">R simples e RR</h2>
      <div className="space-y-2 mb-4">
        <RefRow es="r entre vogais" uso="um toque só, como em “caro”" ej="pero, cara, hora" trad="mas, rosto, hora" />
        <RefRow es="rr, ou r no começo da palavra" uso="a língua vibra várias vezes no céu da boca" ej="perro, carro, rosa, rico" trad="cachorro, carro, rosa, rico" />
      </div>
      <div className="note note-warn mb-4">
        <h3 className="note-h">Cuidado: não use o seu “rr”</h3>
        <p>
          O “rr” de “carro” na maior parte do Brasil sai da garganta. Em espanhol, esse som é o da jota:
          se você disser <i lang="es">carro</i> assim, vão ouvir <i lang="es">cajo</i>. Treine o rr com a
          ponta da língua, como quem imita um motor.
        </p>
      </div>

      <h2 className="th">J, e G antes de e, i</h2>
      <p className="mb-2">
        É aquele som de garganta que você já faz: parecido com o “rr” de “carro” ou o r de “rato” em boa
        parte do Brasil. Na Espanha é mais áspero; no Caribe e na Colômbia, suave como um h aspirado.
      </p>
      <div className="space-y-2 mb-4">
        <RefRow es="j, sempre" ej="jamón, trabajo, jugar" trad="presunto, trabalho, jogar" />
        <RefRow es="g antes de e, i" ej="gente, gigante, página" trad="gente, gigante, página" />
        <RefRow es="gue, gui" uso="g de gato; o u não soa" ej="guerra, guitarra" trad="guerra, violão" />
      </div>

      <h2 className="th">Z, e C antes de e, i</h2>
      <div className="space-y-2 mb-4">
        <RefRow es="na América Latina, nas Canárias e em parte da Andaluzia" uso="soa como s" ej="cinco, zapato, gracias" trad="cinco, sapato, obrigado" />
        <RefRow es="na maior parte da Espanha" uso="língua entre os dentes, como o th do inglês think" ej="cena, plaza, hacer" trad="jantar, praça, fazer" />
        <RefRow es="s entre vogais" uso="sempre s, nunca z" ej="casa, rosa, música" trad="casa, rosa, música" />
      </div>
      <div className="note note-plain mb-4">
        <h3 className="note-h">Qual dos dois usar?</h3>
        <p>Os dois são corretos. Pronunciar tudo com s é o que faz a maioria dos falantes. Só não use o som de z de “zebra”: ele não existe em espanhol.</p>
      </div>

      <h2 className="th">LL e Y</h2>
      <div className="space-y-2 mb-4">
        <RefRow es="quase todos pronunciam igual" uso="perto do i de “maio” ou do y do inglês yes" ej="llamar, calle, yo, playa" trad="chamar, rua, eu, praia" />
      </div>
      <p className="mb-4">Na Argentina e no Uruguai, ll e y soam como o ch de “chave”: <i lang="es">yo</i> vira algo como “cho”.</p>

      <h2 className="th">B e V são a mesma letra para o ouvido</h2>
      <div className="space-y-2 mb-4">
        <RefRow es="b, v" uso="sempre um b, mais suave entre vogais" ej="vino, beber, vivir, uva" trad="vinho, beber, viver, uva" />
      </div>

      <h2 className="th">H, Ñ e CH</h2>
      <div className="space-y-2 mb-4">
        <RefRow es="h" uso="nunca soa" ej="hola, hacer, ahora" trad="oi, fazer, agora" />
        <RefRow es="ñ" uso="o nosso nh" ej="niño, español, mañana" trad="menino, espanhol, amanhã" />
        <RefRow es="ch" uso="sempre “tch”" ej="mucho, noche, coche" trad="muito, noite, carro" />
      </div>
      <div className="note note-warn mb-4">
        <h3 className="note-h">Cuidado: año e ano</h3>
        <p><i lang="es">Tengo veinte años</i> é a sua idade. Sem o til do ñ, a frase fala de outra parte do corpo.</p>
      </div>

      <h2 className="th">A sílaba forte muda o sentido</h2>
      <div className="space-y-2 mb-4">
        <RefRow es="hablo, habló" ej="hablo, habló" trad="eu falo, ele falou" />
        <RefRow es="práctico, practico, practicó" ej="práctico, practico, practicó" trad="prático, eu pratico, ele praticou" />
      </div>

      <h2 className="th">A melodia das perguntas</h2>
      <div className="space-y-2">
        <RefRow es="resposta sim ou não" uso="a voz sobe no fim" ej="¿Vienes mañana?" trad="Você vem amanhã?" />
        <RefRow es="com qué, cómo, dónde…" uso="a voz costuma descer no fim" ej="¿Cómo estás?" trad="Como você está?" />
      </div>
    </Accordion>
  );
}
