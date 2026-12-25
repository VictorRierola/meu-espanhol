import React, { useState } from "react";
import { TOPIC_BY_ID, TOPIC_GROUPS, TOPICS } from "../data/topics.js";
import { LEVELS, LEVEL_NAME, UNITS, UNIT_BY_ID } from "../data/units.js";
import { DRILLS } from "../logic/engine.js";
import { currentUnit, masteryLevel, unitProgress, useApp } from "../logic/progress.js";
import { Dot, LinkRow, Meter, Page, Rows, Section, Sub, Tag } from "../ui/kit.jsx";
import { go, to } from "../ui/route.js";
import { TopicContext } from "../ui/theory.jsx";
import { CommunicationView } from "../views/theory-communication.jsx";
import { GrammarView } from "../views/theory-grammar.jsx";
import { PronunciaBlock } from "../views/theory-pronunciation.jsx";
import { ReferenceView } from "../views/theory-reference.jsx";
import { TensesView } from "../views/theory-tenses.jsx";
import { LessonVideos } from "../views/video-card.jsx";
import { NotFound } from "./misc.jsx";

export const LearnTabs = ({ at }) => (
  <Sub label="Aprender">
    {[["caminho", "Caminho", to("aprender")], ["rota", "Mi ruta", to("aprender", "rota")], ["teoria", "Toda a teoria", to("aprender", "teoria")], ["videos", "Vídeos", to("biblioteca", "videos")]].map(([id, label, href]) => <a key={id} href={href} aria-current={at === id ? "page" : undefined}>{label}</a>)}
  </Sub>
);

export function PathPage() {
  const { progress } = useApp();
  const cur = currentUnit(progress);
  const [open, setOpen] = useState(() => new Set([cur.level]));
  const flip = (l) => setOpen((s) => { const n = new Set(s); n.has(l) ? n.delete(l) : n.add(l); return n; });
  return (
    <Page title="Aprender" lead="Cada unidade começa pela explicação e termina numa situação real. Você pode abrir qualquer uma.">
      <LearnTabs at="caminho" />
      {LEVELS.map((l) => {
        const us = UNITS.filter((u) => u.level === l);
        const n = us.filter((u) => unitProgress(progress, u).complete).length;
        const isOpen = open.has(l);
        return (
          <section key={l} className="mb-4">
            <h2><button type="button" className="row !px-0" aria-expanded={isOpen} onClick={() => flip(l)}>
              <span className="text-3xl font-extrabold w-14 shrink-0" style={{ color: "var(--cobalt)" }}>{l}</span>
              <span className="grow">{LEVEL_NAME[l]}<span className="soft block text-base font-normal">{n} de {us.length} unidades</span></span>
              <span className="link text-base">{isOpen ? "Fechar" : "Abrir"}</span>
            </button></h2>
            {isOpen && <Rows>{us.map((u) => {
              const p = unitProgress(progress, u);
              return <LinkRow key={u.id} href={to("aprender", "unidade", u.id)} title={u.title} sub={u.goal} left={<Dot on={p.complete} half={p.n > 0} />} right={u.id === cur.id ? <Tag tone="sun">Você está aqui</Tag> : p.n > 0 && !p.complete ? <Tag>{p.n}/{p.total}</Tag> : p.complete ? <span className="vh">concluída</span> : null} />;
            })}</Rows>}
          </section>
        );
      })}
    </Page>
  );
}

const STATE = { novo: null, fraco: ["Reforçar", "sun"], andamento: ["Em andamento", ""], firme: ["Firme", "ok"] };
export function TheoryPage() {
  const { progress } = useApp();
  return (
    <Page title="Toda a teoria" lead="Explicações pensadas para quem fala português, com o que muda e o que engana.">
      <LearnTabs at="teoria" />
      {TOPIC_GROUPS.map((g) => (
        <Section key={g.id} title={g.title} className="mb-8">
          <Rows>{TOPICS.filter((t) => t.group === g.id).map((t) => {
            const st = t.skill && STATE[masteryLevel(progress.skillMastery[t.skill])];
            return <LinkRow key={t.id} href={to("aprender", "tema", t.id)} title={t.title} sub={t.hint} left={<Tag>{t.level}</Tag>} right={st && <span className="hidden sm:inline"><Tag tone={st[1]}>{st[0]}</Tag></span>} />;
          })}</Rows>
        </Section>
      ))}
    </Page>
  );
}

const VIEWS = { pron: PronunciaBlock, gram: GrammarView, ref: ReferenceView, tense: TensesView, comm: CommunicationView };
/** Só a explicação de um tema, para mostrar dentro de outra tela. */
export const TopicView = ({ id }) => { const View = VIEWS[TOPIC_BY_ID[id].view]; return <TopicContext.Provider value={id}><View /></TopicContext.Provider>; };
export function TopicPage({ id, unitId }) {
  const app = useApp();
  const t = TOPIC_BY_ID[id];
  if (!t) return <NotFound />;
  const View = VIEWS[t.view];
  const u = UNIT_BY_ID[unitId];
  const at = u ? u.topics.indexOf(id) : -1;
  const nextTopic = u && u.topics[at + 1];
  const group = TOPICS.filter((x) => x.group === t.group);
  const after = group[group.indexOf(t) + 1];
  const drills = t.skill && DRILLS.some((d) => d.skill === t.skill);
  return (
    <Page title={t.title} back={u ? to("aprender", "unidade", u.id) : to("aprender", "teoria")} backLabel={u ? u.title : "Toda a teoria"} aside={<Tag>{t.level}</Tag>}>
      <article className="theory"><TopicContext.Provider value={id}><View /></TopicContext.Provider></article>
      <div className="mt-8 flex flex-wrap gap-3 items-center">
        {u && nextTopic && <a className="btn" href={to("aprender", "tema", nextTopic, u.id)}>Seguir para {TOPIC_BY_ID[nextTopic].title.toLowerCase()}</a>}
        {u && !nextTopic && <button type="button" className="btn" onClick={() => { app.unitTheory(u.id); go("praticar", "sessao", "unit", u.id); }}>Entendi, quero praticar</button>}
        {drills && <a className={`btn ${u ? "line" : ""}`} href={to("praticar", "sessao", "skill", t.skill)}>Praticar só este tema</a>}
        {!u && after && <a className="link py-3" href={to("aprender", "tema", after.id)}>Próximo: {after.title}</a>}
      </div>
      <LessonVideos topic={id} />
    </Page>
  );
}
