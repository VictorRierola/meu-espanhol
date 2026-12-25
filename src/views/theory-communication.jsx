import React from "react";
import { Accordion, RefRow } from "../ui/theory.jsx";

export function CommunicationView() {
  return (
    <div className="space-y-3">
      <Accordion topic="saludar-presentarse">
        <div className="space-y-2">
          <RefRow es="¡Hola! / Buenos días / Buenas tardes / Buenas noches" uso="saudações básicas" ej="¡Hola! ¿Qué tal?" trad="Oi! Tudo bem?" />
          <RefRow es="Me llamo... / Soy..." uso="apresentar-se" ej="Hola, me llamo Laura, encantada." trad="Oi, meu nome é Laura, prazer." />
          <RefRow es="Mucho gusto / Encantado/a" uso="ao ser apresentado" ej="Encantado de conocerte." trad="Prazer em te conhecer." />
          <RefRow es="Adiós / Hasta luego / Hasta pronto / Nos vemos" uso="despedidas" ej="Bueno, me voy. ¡Hasta luego!" trad="Bom, eu vou indo. Até logo!" />
          <RefRow es="¿Cómo estás? / ¿Qué tal? (informal), ¿Cómo está usted? (formal)" ej="¿Cómo está usted, señor Pérez?" trad="Como o senhor está, senhor Pérez?" />
        </div>
      </Accordion>

      <Accordion topic="pedir-ofrecer">
        <div className="space-y-2">
          <RefRow es="¿Puedes / Podrías + infinitivo?" uso="pedir algo (podrías é mais educado)" ej="¿Podrías ayudarme un momento?" trad="Você poderia me ajudar um instante?" />
          <RefRow es="Quisiera / Me gustaría" uso="pedir com cortesia" ej="Quisiera un café, por favor." trad="Eu gostaria de um café, por favor." />
          <RefRow es="¿Quieres / Te apetece + infinitivo?" uso="oferecer / convidar" ej="¿Te apetece tomar algo?" trad="Você tem vontade de tomar alguma coisa?" />
          <RefRow es="Claro / Por supuesto / Vale / De acuerdo" uso="aceitar" ej="—¿Vamos al cine? —¡Claro, vamos!" trad="— Vamos ao cinema? — Claro, vamos!" />
          <RefRow es="Lo siento, pero no puedo / Prefiero que no" uso="recusar educadamente" ej="Lo siento, pero no puedo ir." trad="Sinto muito, mas não posso ir." />
        </div>
      </Accordion>

      <Accordion topic="opinar-concordar">
        <div className="space-y-2">
          <RefRow es="Creo que / Pienso que / En mi opinión" uso="dar uma opinião" ej="Creo que es una buena idea." trad="Acho que é uma boa ideia." />
          <RefRow es="Estoy de acuerdo / Tienes razón" uso="concordar" ej="Estoy totalmente de acuerdo contigo." trad="Concordo totalmente com você." />
          <RefRow es="No estoy de acuerdo / No creo que + subjuntivo" uso="discordar" ej="No creo que sea buena idea." trad="Não acho que seja uma boa ideia." />
          <RefRow es="Depende / Puede ser" uso="opinião neutra/hesitante" ej="Depende de la situación." trad="Depende da situação." />
        </div>
      </Accordion>

      <Accordion topic="certeza-duda">
        <div className="space-y-2">
          <RefRow es="Estoy seguro/a de que + indicativo" uso="certeza" ej="Estoy seguro de que va a venir." trad="Tenho certeza de que ele vai vir." />
          <RefRow es="No estoy seguro/a de que + subjuntivo" uso="dúvida" ej="No estoy segura de que tenga razón." trad="Não tenho certeza de que ele tenha razão." />
          <RefRow es="Quizás / Tal vez + subjuntivo ou indicativo" uso="possibilidade" ej="Quizás llueva mañana." trad="Talvez chova amanhã." />
          <RefRow es="A lo mejor + indicativo" uso="possibilidade, na fala" ej="A lo mejor viene más tarde." trad="Talvez ele venha mais tarde." />
          <RefRow es="Tener que / Hay que / Deber" uso="obrigação" ej="Hay que reservar con antelación." trad="É preciso reservar com antecedência." />
          <RefRow es="Ojalá + subjuntivo" uso="desejo forte" ej="Ojalá apruebe el examen." trad="Tomara que eu passe na prova." />
        </div>
      </Accordion>

      <Accordion topic="disculparse-agradecer">
        <div className="space-y-2">
          <RefRow es="Perdón / Disculpa(e) / Lo siento" uso="desculpar-se" ej="Perdón por el retraso." trad="Desculpa o atraso." />
          <RefRow es="Gracias / Muchas gracias / Te lo agradezco" uso="agradecer" ej="Muchas gracias por tu ayuda." trad="Muito obrigado pela sua ajuda." />
          <RefRow es="De nada / No hay de qué" uso="responder a um agradecimento" ej="—Gracias. —De nada." trad="— Obrigado. — De nada." />
          <RefRow es="Quiero quejarme de... / Esto no es aceptable" uso="reclamar (registro mais formal)" ej="Quiero quejarme del servicio." trad="Eu quero reclamar do atendimento." />
        </div>
      </Accordion>

      <Accordion topic="registro-tu-usted">
        <p className="text-sm mb-3 soft">
          A escolha entre formas de tratamento muda o verbo inteiro, então é importante decidir o
          registro certo antes de falar.
        </p>
        <div className="space-y-2 mb-4">
          <RefRow es="tú" uso="informal, com amigos, família e colegas, na Espanha e em boa parte da América" ej="¿Tú qué opinas?" trad="Você o que acha?" />
          <RefRow es="usted" uso="formal, com desconhecidos, superiores, contextos profissionais" ej="¿Usted qué opina?" trad="O(a) senhor(a) o que acha?" />
          <RefRow es="vos" uso="informal na Argentina, no Uruguai, no Paraguai e em parte da América Central; o verbo muda" ej="¿Vos qué querés tomar?" trad="Você, o que quer tomar?" />
          <RefRow es="ustedes" uso="vocês, formal ou informal, em toda a América; na Espanha, só formal" ej="¿Ustedes van a la fiesta?" trad="Vocês vão à festa?" />
          <RefRow es="vosotros/as" uso="vocês informal, só na Espanha, na América usa-se 'ustedes' para tudo" ej="¿Vosotros venís a la fiesta?" trad="Vocês vêm à festa?" />
        </div>
        <div className="note note-tip">
          <h3 className="note-h">Para quem fala português</h3>
          <p className="text-sm soft">
            O português brasileiro usa "você" para quase tudo, formal e informal. Em espanhol essa
            distinção é bem mais viva — usar "tú" com um desconhecido mais velho ou em uma entrevista de
            emprego pode soar deselegante. Na dúvida, comece com "usted" e espere a outra pessoa sinalizar
            que pode tratá-la com "tú".
          </p>
        </div>
      </Accordion>
    </div>
  );
}
