import React, { useMemo } from "react";
import { VOCAB } from "../data/vocab.js";
import { dayKey, daysAgo, todayKey } from "../logic/dates.js";
import { AccountNudge } from "./account.jsx";
import { ExamsToday } from "../exames/index.jsx";
import { RouteToday } from "../ruta/paginas.jsx";
import { newWords, reviewCount } from "../logic/engine.js";
import { computeStreak, currentUnit, unitProgress, useApp, weakSkills } from "../logic/progress.js";
import { LinkRow, Meter, Page, Rows, STUDENT, Section, Tag } from "../ui/kit.jsx";
import { to } from "../ui/route.js";
import { SpeakButton } from "../ui/speak.jsx";
import { StepRows } from "./unit.jsx";

const IDIOMS = VOCAB.filter((v) => v.cat === "Expressões idiomáticas" && v.ex);
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export function TodayPage() {
  const { progress: p } = useApp();
  const unit = currentUnit(p);
  const up = unitProgress(p, unit);
  const due = useMemo(() => reviewCount(p), [p.srs]);
  const done = p.activity[todayKey()] || 0;
  const goal = p.settings.goal;
  const streak = computeStreak(p.activity, p.streakBonus);
  const weak = weakSkills(p).slice(0, 3);
  const news = Math.min(newWords(p, p.settings.level || "A1", 3).length, due > 6 ? 2 : 3);
  const idiom = IDIOMS[Math.floor(daysAgo(0) / 86400000) % IDIOMS.length];
  const first = p.exercises.total === 0;
  const met = done >= goal;
  return (
    <><p className="brand-top">Meu Espanhol <span>para {STUDENT}</span></p>
    <Page title={first ? "Comece por aqui" : met ? "Meta de hoje cumprida" : "Hoje"}>
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <section className="today">
          <span className="mark" aria-hidden="true">{met ? "¡" : "¿"}</span>
          <h2 className="text-3xl mb-2">{first ? "Sua primeira lição" : met ? "Mais uma rodada?" : "Lição de hoje"}</h2>
          <p className="text-lg mb-6">{due > 0 ? `${plural(Math.min(due, 7), "revisão que venceu", "revisões que venceram")}, ${plural(news, "palavra nova", "palavras novas")} e gramática do seu nível.` : `${plural(news, "palavra nova", "palavras novas")}, gramática e verbos do seu nível.`} Leva uns cinco minutos.</p>
          <a className="btn sun" href={to("praticar", "sessao", "daily")}>{first ? "Começar" : met ? "Continuar estudando" : "Começar a lição"}</a>
          {due > 7 && <p className="mt-4">Há {due} itens para revisar. <a className="underline font-semibold" href={to("praticar", "sessao", "review")}>Só revisar</a></p>}
        </section>
        <section className="panel flex flex-col justify-between gap-5">
          <div>
            <h2 className="mb-1">Meta do dia</h2>
            <p className="mb-2">{done} de {goal} respostas</p>
            <Meter value={done} max={goal} label="Meta do dia" tone={met ? "ok" : ""} />
          </div>
          <div>
            <h2 className="mb-2">{streak > 0 ? `${plural(streak, "dia seguido", "dias seguidos")}` : "Sua semana"}</h2>
            <ul className="week" role="list">
              {[6, 5, 4, 3, 2, 1, 0].map((n) => {
                const d = daysAgo(n); const on = !!p.activity[dayKey(d)];
                return <li key={n} className={`${on ? "on" : ""} ${n === 0 ? "now" : ""}`}><b>{d.getDate()}</b><span aria-hidden="true">{["dom", "seg", "ter", "qua", "qui", "sex", "sáb"][d.getDay()]}</span><span className="vh">{on ? "estudou" : "sem estudo"}</span></li>;
              })}
            </ul>
          </div>
        </section>
      </div>
      <RouteToday />
      <AccountNudge />
      <ExamsToday />

      <Section title={unit.title} more={<a className="link" href={to("aprender")}>Ver o caminho</a>}>
        <p className="soft -mt-2 mb-3">Unidade atual, nível {unit.level}: {unit.goal.toLowerCase()}. {up.n} de {up.total} etapas.</p>
        <StepRows unit={unit} />
      </Section>

      <div className="grid gap-x-8 lg:grid-cols-2">
        {weak.length > 0 && (
          <Section title="Vale reforçar">
            <Rows>{weak.map((s) => <LinkRow key={s.id} href={to("praticar", "sessao", "skill", s.id)} title={s.label} sub={`${s.m.correct} de ${s.m.total} certas`} right={<Tag tone="sun">Treinar</Tag>} />)}</Rows>
          </Section>
        )}
        <Section title="Expressão do dia">
          <div className="panel">
            <div className="flex items-start justify-between gap-2"><p lang="es" className="text-2xl font-semibold">{idiom.fr}</p><SpeakButton text={idiom.fr} /></div>
            <p className="soft mb-3">{idiom.es}</p>
            <p lang="es" className="es">{idiom.ex}</p><p className="tr">{idiom.exEs}</p>
          </div>
        </Section>
      </div>
    </Page></>
  );
}
