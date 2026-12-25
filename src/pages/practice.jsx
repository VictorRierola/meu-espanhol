import React, { useContext, useMemo, useState } from "react";
import { CLOZE_TEXTS } from "../data/cloze.js";
import { SKILL_BY_ID, TEMA_TO_SKILL } from "../data/skills.js";
import { topicForSkill } from "../data/topics.js";
import { UNIT_BY_ID } from "../data/units.js";
import { VERBS } from "../data/verbs.js";
import { DRILLS, buildSession, reviewCount } from "../logic/engine.js";
import { currentUnit, masteryLevel, useApp, weakSkills } from "../logic/progress.js";
import { TENSES, TENSE_BY_ID } from "../logic/tenses.js";
import { shuffle } from "../logic/text.js";
import { Choice, Empty, LinkRow, Page, Rows, Section, Tag } from "../ui/kit.jsx";
import { Player } from "../ui/player.jsx";
import { go, to } from "../ui/route.js";
import { VoiceContext } from "../ui/speak.jsx";
import { InteractiveClock } from "../views/clock.jsx";
import { NotFound } from "./misc.jsx";

const GROUPS = [["Ser, artigos e concordância", ["ser-estar", "articulos", "concordancia", "demostrativos-posesivos", "adjetivos", "comparativos", "numeros-cantidades"]], ["Verbos", ["presente", "preterito-perfecto", "indefinido-imperfecto", "pluscuamperfecto", "futuro", "condicional", "imperativo", "gerundio", "perifrasis", "subjuntivo-presente", "subjuntivo-pasado"]], ["Montar a frase", ["negacion", "interrogativos", "preposiciones", "por-para", "pronombres-objeto", "gustar", "pronombres-relativos", "conectores", "condicionales", "estilo-indirecto", "voz-pasiva", "registro", "ortografia"]], ["Palavras", ["falsos-amigos", "sinonimos", "antonimos", "colocaciones", "expresiones-idiomaticas", "derivacion", "lexico-tematico", "registro-lexico", "lexico-academico"]]];

export function PracticePage() {
  const { progress: p } = useApp();
  const voice = useContext(VoiceContext);
  const due = useMemo(() => reviewCount(p), [p.srs]);
  const weak = weakSkills(p);
  return (
    <Page title="Praticar" lead="A lição do dia já mistura tudo. Aqui você escolhe o que treinar.">
      <div className="flex flex-wrap gap-3">
        <a className="btn" href={to("praticar", "sessao", "daily")}>Lição do dia</a>
        {due > 0 && <a className="btn line" href={to("praticar", "sessao", "review")}>Revisar {due} {due === 1 ? "item" : "itens"}</a>}
        {weak.length > 0 && <a className="btn line" href={to("praticar", "sessao", "weak")}>Treinar pontos fracos</a>}
      </div>
      <Section title="Atividades">
        <Rows>
          <LinkRow href={to("praticar", "conjugacao")} title="Conjugação" sub={`${VERBS.length} verbos em ${TENSES.length} tempos, sempre dentro de uma frase`} />
          <LinkRow href={to("praticar", "conversas")} title="Conversas" sub="Escolha a resposta que funciona e veja por que as outras não" />
          <LinkRow href={to("praticar", "sessao", "order")} title="Montar frases" sub="Coloque as palavras na ordem certa" />
          <LinkRow href={to("praticar", "lacunas")} title="Textos com lacunas" sub="Gramática em contexto, do A1 ao C2" />
          {voice && <LinkRow href={to("praticar", "sessao", "dictation")} title="Ditado" sub="Escute e escreva" />}
          <LinkRow href={to("praticar", "escuta")} title="Escuta" sub="Diálogos, avisos e entrevistas com perguntas" />
          <LinkRow href={to("biblioteca", "leituras")} title="Leitura" sub="Toque numa palavra para ver a tradução" />
          <LinkRow href={to("praticar", "escrita")} title="Escrita" sub="Com modelo e critérios para se avaliar" />
          <LinkRow href={to("praticar", "fala")} title="Fala" sub="Grave, ouça e compare com um modelo" />
          <LinkRow href={to("praticar", "relogio")} title="Relógio" sub="As horas em espanhol" />
          <LinkRow href={to("praticar", "prova")} title="Prova simulada" sub="15 minutos, sem correção até o fim" />
        </Rows>
      </Section>
      {GROUPS.map(([title, ids]) => (
        <Section key={title} title={title}>
          <Rows>{ids.filter((id) => SKILL_BY_ID[id] && DRILLS.some((d) => d.skill === id)).map((id) => {
            const m = p.skillMastery[id]; const st = masteryLevel(m);
            return <LinkRow key={id} href={to("praticar", "sessao", "skill", id)} title={SKILL_BY_ID[id].label} sub={m?.total ? `${m.correct} de ${m.total} certas` : topicForSkill(id)?.hint} right={st === "firme" ? <Tag tone="ok">Firme</Tag> : st === "fraco" ? <Tag tone="sun">Reforçar</Tag> : null} />;
          })}</Rows>
        </Section>
      ))}
    </Page>
  );
}

/** #/praticar/sessao/<tipo>/<parâmetros> */
export function SessionPage({ parts }) {
  const app = useApp();
  const voice = useContext(VoiceContext);
  const [type, a, b] = parts;
  const [round, setRound] = useState(0);
  const unit = type === "unit" ? UNIT_BY_ID[a] : currentUnit(app.progress);
  const items = useMemo(() => {
    if (type === "unit" && !unit) return [];
    if (type === "tense" && !TENSE_BY_ID[a]) return [];
    if (type === "tense" && b && !VERBS.some((v) => v.inf === b)) return [];
    return buildSession(app.progress, { type, unit, skill: a, cat: a, tense: a, verb: b }, { audio: voice });
  }, [parts.join("/"), round, voice]);
  const title = { daily: "Lição do dia", review: "Revisão", weak: "Pontos fracos", dictation: "Ditado", order: "Montar frases", cat: a, unit: unit?.title, skill: SKILL_BY_ID[a]?.label, tense: TENSE_BY_ID[a]?.label }[type];
  const exit = () => { if (type === "unit") go("aprender", "unidade", a); else if (type === "daily") go("hoje"); else if (type === "cat") go("biblioteca", "vocabulario", a); else if (type === "tense" && b) go("biblioteca", "verbos", b); else if (type === "tense") go("praticar", "conjugacao"); else go("praticar"); };
  if (!title) return <div className="main"><NotFound /></div>;
  if (!items.length) return (
    <main className="main"><Page title={title}><Empty title={type === "review" ? "Nada para revisar agora" : type === "weak" ? "Nenhum ponto fraco por enquanto" : "Ainda não há exercícios aqui"} action={<a className="btn" href={to("praticar", "sessao", "daily")}>Fazer a lição do dia</a>}>
      {type === "review" ? "O que você estuda volta no dia certo, pouco antes de esquecer." : "Eles aparecem quando um tema tem menos de 60% de acerto."}
    </Empty></Page></main>
  );
  return <Player key={round + parts.join("/")} items={items} title={title} onExit={exit}
    onFinish={(r) => app.finishSession({ ...r, unit: type === "unit" ? a : null })}
    summary={<button type="button" className="btn" onClick={() => setRound(round + 1)}>Fazer outra</button>} />;
}

export function ConjugationPage({ tense: initial }) {
  const { progress: p } = useApp();
  const level = p.settings.level || "A1";
  const [tense, setTense] = useState(TENSE_BY_ID[initial] ? initial : "present");
  const t = TENSE_BY_ID[tense];
  const m = p.skillMastery[t.skill];
  return (
    <Page title="Conjugação" back={to("praticar")} lead="Complete frases de verdade com a forma certa do verbo.">
      <Choice label="Tempo verbal" value={tense} onChange={setTense} options={TENSES.map((x) => [x.id, x.label])} />
      <div className="panel mt-5">
        <h2>{t.label}</h2>
        <p className="soft mb-4">{m?.total ? `${m.correct} de ${m.total} certas até agora` : "Você ainda não treinou este tempo"}. Os verbos vão até o nível {level}.</p>
        <div className="flex flex-wrap gap-3"><a className="btn" href={to("praticar", "sessao", "tense", tense)}>Treinar 12 frases</a><a className="btn line" href={to("aprender", "tema", t.topic)}>Ver a explicação</a></div>
      </div>
      <p className="mt-5">Quer treinar um verbo só? <a className="link" href={to("biblioteca", "verbos")}>Escolha na lista de verbos</a>.</p>
    </Page>
  );
}

export function LevelList({ items, render, start }) {
  const [level, setLevel] = useState(start);
  const levels = ["A1", "A2", "B1", "B2", "C1", "C2"].filter((l) => items.some((x) => x.level === l));
  const shown = levels.includes(level) ? level : levels[0];
  return <><Choice label="Nível" value={shown} onChange={setLevel} options={levels.map((l) => [l, l])} /><div className="mt-5"><Rows>{items.filter((x) => x.level === shown).map(render)}</Rows></div></>;
}
export const DoneTag = ({ score }) => (score ? <Tag tone={score >= 0.7 ? "ok" : "sun"}>{Math.round(score * 100)}%</Tag> : null);

export function ClozeList() {
  const { progress: p } = useApp();
  return <Page title="Textos com lacunas" back={to("praticar")}><LevelList items={CLOZE_TEXTS} start={p.settings.level} render={(c) => <LinkRow key={c.id} lang="es" href={to("praticar", "lacunas", c.id)} title={c.title} sub={SKILL_BY_ID[TEMA_TO_SKILL[c.tema]]?.label} right={<DoneTag score={p.done[`c:${c.id}`]} />} />} /></Page>;
}
export function ClozePage({ id }) {
  const app = useApp();
  const c = CLOZE_TEXTS.find((x) => x.id === id);
  const opts = useMemo(() => c?.gaps.map((g) => shuffle(g.options)) || [], [id]);
  const [ans, setAns] = useState({});
  const [checked, setChecked] = useState(false);
  if (!c) return <NotFound />;
  const skill = TEMA_TO_SKILL[c.tema];
  const ok = c.gaps.filter((g, i) => ans[i] === g.options[0]).length;
  const check = () => {
    setChecked(true);
    c.gaps.forEach((g, i) => app.answer({ skills: [skill], correct: ans[i] === g.options[0] }));
    app.markDone(`c:${c.id}`, ok / c.gaps.length);
  };
  const topic = topicForSkill(skill);
  return (
    <Page title={<span lang="es">{c.title}</span>} name={c.title} back={to("praticar", "lacunas")} lead={`Escolha a forma que completa cada lacuna. Tema: ${SKILL_BY_ID[skill]?.label.toLowerCase()}.`} aside={<Tag>{c.level}</Tag>}>
      <div className="reader panel" lang="es" style={checked ? undefined : { lineHeight: 2.3 }}>
        {c.text.split(/\{(\d+)\}/).map((part, k) => {
          if (k % 2 === 0) return <span key={k}>{part}</span>;
          const i = +part; const g = c.gaps[i]; const good = ans[i] === g.options[0];
          if (checked) return <span key={k}>{!good && <s style={{ color: "var(--no)" }}>{ans[i]}</s>} <b style={{ color: "var(--ok)" }}>{g.options[0]}</b></span>;
          return <select key={k} aria-label={`Lacuna ${i + 1}`} value={ans[i] || ""} onChange={(e) => setAns({ ...ans, [i]: e.target.value })} className="field" style={{ display: "inline-block", width: "auto", maxWidth: "100%", minHeight: "2.4rem", padding: ".1rem .4rem", fontFamily: "var(--es)", fontSize: "1.2rem", borderColor: ans[i] ? "var(--cobalt)" : undefined }}><option value="" disabled>{`(${i + 1})`}</option>{opts[i].map((o) => <option key={o}>{o}</option>)}</select>;
        })}
      </div>
      <div role="status">{checked && (
        <div className="mt-6">
          <h2 className="mb-2">{ok} de {c.gaps.length} certas</h2>
          <ol className="grid gap-2">{c.gaps.map((g, i) => <li key={i} className={`note ${ans[i] === g.options[0] ? "note-plain" : "note-warn"}`}><b lang="es">{g.options[0]}</b>: {g.explanation}</li>)}</ol>
        </div>
      )}</div>
      <div className="mt-6 flex flex-wrap gap-3">
        {!checked ? <button type="button" className="btn" disabled={Object.keys(ans).length < c.gaps.length} onClick={check}>Verificar</button>
          : <><button type="button" className="btn" onClick={() => { setAns({}); setChecked(false); window.scrollTo(0, 0); }}>Tentar de novo</button>{topic && <a className="btn line" href={to("aprender", "tema", topic.id)}>Rever: {topic.title.toLowerCase()}</a>}</>}
      </div>
    </Page>
  );
}
export function ClockPage() {
  const app = useApp();
  return <Page title="Relógio" back={to("praticar")} lead="Arraste os ponteiros ou use os botões. A frase muda na hora."><InteractiveClock registerAnswer={(ok) => app.answer({ skills: ["numeros-cantidades"], correct: ok })} /></Page>;
}
