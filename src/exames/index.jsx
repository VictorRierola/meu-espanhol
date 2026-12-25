// Seção "Exames oficiais": rotas próprias em #/exames, estilos próprios, sem alterar as outras telas.
import React from "react";
import { NotFound } from "../pages/misc.jsx";
import { LinkRow, Rows } from "../ui/kit.jsx";
import { GrammarList, GrammarPage, VerbHome, VerbOne, VerbTheme, VocabHome, VocabTheme } from "./estudo.jsx";
import { CcsePage, ComparePage, DelePage, Home, OthersPage, SielePage, SourcesPage } from "./info.jsx";
import { ex } from "./parts.jsx";
import { ListenPage, ListPage, MockList, MockPage, ReadPage, SpeakPage, WritePage } from "./pratica.jsx";
import { CSS } from "./styles.js";

const one = { leitura: ReadPage, escuta: ListenPage, escrita: WritePage, fala: SpeakPage };
function route([a, b, c]) {
  if (!a) return <Home />;
  if (a === "dele") return <DelePage level={b} />;
  if (a === "siele") return <SielePage />;
  if (a === "comparar") return <ComparePage />;
  if (a === "ccse") return <CcsePage />;
  if (a === "outros") return <OthersPage />;
  if (a === "fontes") return <SourcesPage />;
  if (Object.hasOwn(one, a)) { const One = one[a]; return b ? <One id={b} /> : <ListPage kind={a} />; }
  if (a === "simulado") return b ? <MockPage id={b} /> : <MockList />;
  if (a === "gramatica") return b ? <GrammarPage id={b} /> : <GrammarList />;
  if (a === "vocabulario") return b ? <VocabTheme id={b} /> : <VocabHome />;
  if (a === "verbos") return !b ? <VerbHome /> : b === "tema" ? <VerbTheme id={c} /> : <VerbOne inf={b} />;
  return <NotFound />;
}
export const ExamsArea = ({ parts }) => <><style>{CSS}</style>{route(parts)}</>;

const DOORS = {
  aprender: [[["gramatica"], "Gramática para os exames", "Do A1 ao C2, com exercícios no estilo da prova"], [[], "Exames oficiais de espanhol", "DELE, SIELE e CCSE"]],
  praticar: [[["simulado"], "Simulados de exame", "Leitura e escuta com tempo, do A1 ao C2, e CCSE"], [["escrita"], "Escrita e fala para os exames", "Tarefas com modelo e critérios"]],
  biblioteca: [[["vocabulario"], "Vocabulário para os exames", "Por tema, com definição, combinações e pronúncia"], [["verbos"], "Verbos em todos os tempos", "Do presente ao pluscuamperfecto de subjuntivo"]],
};
/** Destaque na tela Hoje, logo abaixo da lição. */
export const ExamsToday = () => (
  <section className="panel ex-today"><style>{CSS}</style>
    <div><h2>Exames oficiais de espanhol</h2><p className="soft mt-1">Veja como são as provas e treine para a sua. <a className="link" href={ex()}>Abrir a seção</a></p></div>
    <ul role="list">{[["dele", "DELE"], ["siele", "SIELE"], ["ccse", "CCSE"], ["simulado", "Simulados"]].map(([p, t]) => <li key={p}><a href={ex(p)}>{t}</a></li>)}</ul>
  </section>
);
/** Entrada para a seção no fim das telas que já existem. Só acrescenta; não muda o que vem antes. */
export function ExamsDoor({ at }) {
  if (!Object.hasOwn(DOORS, at)) return null;
  return <aside className="ex-door" aria-label="Exames oficiais"><style>{CSS}</style><Rows>{DOORS[at].map(([p, t, s]) => <LinkRow key={t} href={ex(...p)} title={t} sub={s} />)}</Rows></aside>;
}
