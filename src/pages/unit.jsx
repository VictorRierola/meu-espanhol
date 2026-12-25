import React from "react";
import { CLOZE_TEXTS } from "../data/cloze.js";
import { LISTENING_BANK } from "../data/listening.js";
import { READINGS } from "../data/readings.js";
import { SCENARIO_BY_ID } from "../data/scenarios.js";
import { TOPIC_BY_ID } from "../data/topics.js";
import { UNITS, UNIT_BY_ID } from "../data/units.js";
import { unitProgress, useApp } from "../logic/progress.js";
import { TENSE_BY_ID } from "../logic/tenses.js";
import { Dot, LinkRow, Page, Rows, Section, Tag } from "../ui/kit.jsx";
import { to } from "../ui/route.js";
import { NotFound } from "./misc.jsx";

function stepInfo(u, id, best) {
  switch (id) {
    case "theory": return { href: to("aprender", "tema", u.topics[0], u.id), title: "Entender", sub: u.topics.map((t) => TOPIC_BY_ID[t].title).join(", ") };
    case "practice": return { href: to("praticar", "sessao", "unit", u.id), title: "Praticar", sub: best ? `Melhor resultado: ${Math.round(best * 100)}%. A etapa fecha com 70%.` : `Cerca de 15 exercícios com ${u.cats.slice(0, 2).join(" e ").toLowerCase()}` };
    case "cloze": return { href: to("praticar", "lacunas", u.cloze), title: "Completar um texto", sub: CLOZE_TEXTS.find((c) => c.id === u.cloze).title, es: true };
    case "reading": return { href: to("biblioteca", "leituras", u.reading), title: "Ler", sub: READINGS.find((r) => r.id === u.reading).title, es: true };
    case "listen": return { href: to("praticar", "escuta", u.listen), title: "Escutar", sub: LISTENING_BANK.find((l) => l.id === u.listen).title, es: true };
    default: return { href: to("praticar", "conversas", u.talk), title: "Conversar", sub: SCENARIO_BY_ID[u.talk].title };
  }
}
export function StepRows({ unit }) {
  const { progress } = useApp();
  const { steps, best } = unitProgress(progress, unit);
  const next = steps.findIndex((s) => !s.done);
  return (
    <Rows>{steps.map((s, i) => {
      const x = stepInfo(unit, s.id, best);
      return <LinkRow key={s.id} href={x.href} title={x.title} sub={x.es ? <span lang="es">{x.sub}</span> : x.sub} left={<Dot on={s.done} half={i === next}><span style={{ color: i === next ? "var(--cobalt)" : "var(--soft)" }}>{i + 1}</span></Dot>} right={s.done ? <span className="vh">concluída</span> : i === next ? <Tag tone="sun">Próxima</Tag> : null} />;
    })}</Rows>
  );
}
export function UnitPage({ id }) {
  const { progress } = useApp();
  const u = UNIT_BY_ID[id];
  if (!u) return <NotFound />;
  const p = unitProgress(progress, u);
  const nextU = UNITS[UNITS.indexOf(u) + 1];
  return (
    <Page title={u.title} back={to("aprender")} backLabel="Caminho" lead={`${u.goal}.`} aside={<Tag tone={p.complete ? "ok" : ""}>{p.complete ? "Concluída" : `Nível ${u.level}`}</Tag>}>
      <StepRows unit={u} />
      <Section title="O que você vai usar">
        <Rows>
          {u.topics.slice(1).map((t) => <LinkRow key={t} href={to("aprender", "tema", t, u.id)} title={TOPIC_BY_ID[t].title} sub={TOPIC_BY_ID[t].hint} />)}
          {u.cats.map((c) => <LinkRow key={c} href={to("biblioteca", "vocabulario", c)} title={c} sub="Vocabulário" />)}
          <LinkRow href={to("praticar", "conjugacao", u.tense)} title={`Conjugar: ${TENSE_BY_ID[u.tense].label.toLowerCase()}`} sub={<span lang="es">{u.verbs.join(", ")}</span>} />
          {u.clock && <LinkRow href={to("praticar", "relogio")} title="Relógio" sub="Ajuste os ponteiros e ouça a hora" />}
        </Rows>
      </Section>
      {p.complete && nextU && <div className="mt-8"><a className="btn" href={to("aprender", "unidade", nextU.id)}>Próxima unidade: {nextU.title}</a></div>}
    </Page>
  );
}
