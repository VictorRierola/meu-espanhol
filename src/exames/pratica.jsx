// Leitura, escuta, escrita, fala e simulados.
import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useApp } from "../logic/progress.js";
import { speak, stopSpeaking } from "../logic/speech.js";
import { sample } from "../logic/text.js";
import { NotFound } from "../pages/misc.jsx";
import { DoneTag } from "../pages/practice.jsx";
import { Volume2 } from "../ui/icons.jsx";
import { Choice, LinkRow, Page, Rows, Section, Tag } from "../ui/kit.jsx";
import { to } from "../ui/route.js";
import { SpeakButton, VoiceContext } from "../ui/speak.jsx";
import { Activity, Blocks, grade } from "./activity.jsx";
import { SCENES } from "./cenas.jsx";
import { CCSE_Q } from "./data/ccse.js";
import { ESCRITA } from "./data/escrita.js";
import { ESCUTA } from "./data/escuta.js";
import { CCSE, DELE_CRITERIA } from "./data/info.js";
import { LEITURA } from "./data/leitura.js";
import { ORAL } from "./data/oral.js";
import { Strategies } from "./info.jsx";
import { Acc, Bars, Errors, ex, LEVELS, mmss, Own, Pairs, Rich, Timer, useCountdown } from "./parts.jsx";

const DIFF = ["", "Mais fácil do nível", "No nível", "Mais difícil do nível"];
const Meta = ({ a }) => <p className="soft mb-5">{a.kind}. {a.exams.join(" e ")}. {a.diff ? `${DIFF[a.diff]}, cerca de ${a.min} min.` : ""}</p>;
export function LevelPick({ items, render }) {
  const { progress: p } = useApp();
  const levels = LEVELS.filter((l) => items.some((x) => x.level === l));
  const [level, setLevel] = useState(levels.includes(p.settings.level) ? p.settings.level : levels[0]);
  return <><Choice label="Nível" value={level} onChange={setLevel} options={levels.map((l) => [l, l])} /><div className="mt-5"><Rows>{items.filter((x) => x.level === level).map(render)}</Rows></div></>;
}
const LISTS = {
  leitura: [LEITURA, "Leitura para os exames", "Leia as perguntas primeiro. O vocabulário de apoio fica fechado até você precisar.", "leitura"],
  escuta: [ESCUTA, "Escuta para os exames", "Nas provas, cada áudio toca duas vezes. Tente fazer o mesmo aqui.", "escuta"],
  escrita: [ESCRITA, "Escrita para os exames", "Escreva, compare com o modelo e avalie-se pelos critérios da prova.", "escrita"],
  fala: [ORAL, "Fala para os exames", "Prepare-se, fale com o cronômetro e só depois leia o modelo.", "fala"],
};
export function ListPage({ kind }) {
  const { progress: p } = useApp();
  const [items, title, lead, strat] = LISTS[kind];
  return (
    <Page title={title} back={ex()} backLabel="Exames" lead={lead}>
      <LevelPick items={items} render={(a) => <LinkRow key={a.id} href={ex(kind, a.id)} title={a.title} lang="es" sub={<span lang="pt-BR">{a.kind}. {a.exams.join(" e ")}</span>} right={<DoneTag score={p.done[`ex:${a.id}`]} />} />} />
      <Own /><Section title="Estratégia"><Strategies only={[strat]} /></Section>
    </Page>
  );
}
const NextLink = ({ kind, items, a }) => { const n = items[items.indexOf(a) + 1]; return n ? <a className="link" href={ex(kind, n.id)}>Próximo: <span lang="es">{n.title}</span></a> : <a className="link" href={ex(kind)}>Ver todos</a>; };
const After = ({ a }) => (
  <Section title="Para levar deste texto"><div className="grid gap-4 max-w-[46rem]"><div className="note note-plain"><p className="note-h">Gramática</p><p><Rich>{a.grammar}</Rich></p></div><div className="note note-warn"><p className="note-h">Erro comum</p><p><Rich>{a.trap}</Rich></p></div></div></Section>
);
export const Body = ({ a }) => <div className="reader panel" lang="es">{a.body.map((t, i) => <p key={i}>{t.split(/\{(\d)\}/).map((s, k) => (k % 2 ? <b key={k} style={{ color: "var(--cobalt)" }}>[Hueco {s}]</b> : <Rich key={k}>{s}</Rich>))}</p>)}</div>;
export function ReadPage({ id }) {
  const a = LEITURA.find((x) => x.id === id);
  if (!a) return <NotFound />;
  return (
    <Page title={<span lang="es">{a.title}</span>} name={a.title} back={ex("leitura")} backLabel="Leitura" aside={<Tag>{a.level}</Tag>}>
      <Meta a={a} /><Body a={a} />
      <div className="mt-4"><Acc title="Vocabulário de apoio"><Pairs list={a.vocab} /></Acc></div>
      <Section title="Perguntas"><Activity key={id} id={id} blocks={a.blocks} after={<After a={a} />} next={<NextLink kind="leitura" items={LEITURA} a={a} />} /></Section>
      <Own />
    </Page>
  );
}
export function Player({ a, max }) {
  const voice = useContext(VoiceContext);
  const [plays, setPlays] = useState(0);
  useEffect(() => stopSpeaking, []);
  const play = (slow) => { setPlays(plays + 1); speak(a.audio, { slow }); };
  const Script = () => <div className="es grid gap-1" lang="es">{a.audio.split(/\s—\s/).map((s, i) => <p key={i}>{s.replace(/^—\s*/, "")}</p>)}</div>;
  if (!voice) return <div className="panel"><p className="mb-3">Este aparelho não tem voz em espanhol, então a atividade vira leitura. <a className="link" href={to("ajustes")}>Como instalar uma voz</a></p><Script /></div>;
  return (
    <div className="panel">
      <div className="flex flex-wrap items-center gap-4">
        <button type="button" className="listen-big" disabled={max && plays >= max} style={max && plays >= max ? { opacity: .4 } : undefined} aria-label={`${plays ? "Ouvir de novo" : "Ouvir"}: ${a.title}`} onClick={() => play(false)}><Volume2 size={36} aria-hidden="true" /></button>
        <div><p className="font-semibold">{plays ? `Você ouviu ${plays} ${plays === 1 ? "vez" : "vezes"}${max && plays >= max ? ", como na prova" : ""}` : "Leia as perguntas e depois ouça"}</p><p className="soft">{a.setting}</p>
          <div className="flex gap-4">{!max && <button type="button" className="link min-h-[2.75rem]" onClick={() => play(true)}>Mais devagar</button>}<button type="button" className="link min-h-[2.75rem]" onClick={stopSpeaking}>Parar</button></div></div>
      </div>
      {!max && <Acc title="Transcrição"><Script /></Acc>}
    </div>
  );
}
export function ListenPage({ id }) {
  const a = ESCUTA.find((x) => x.id === id);
  if (!a) return <NotFound />;
  return (
    <Page title={<span lang="es">{a.title}</span>} name={a.title} back={ex("escuta")} backLabel="Escuta" aside={<Tag>{a.level}</Tag>}>
      <Meta a={a} /><Player key={id} a={a} />
      <div className="mt-4"><Acc title="Vocabulário de apoio"><Pairs list={a.vocab} /></Acc></div>
      <Section title="Perguntas"><Activity key={id} id={id} blocks={a.blocks} after={<After a={a} />} next={<NextLink kind="escuta" items={ESCUTA} a={a} />} /></Section>
      <Own />
    </Page>
  );
}

const KEY = "meu-espanhol-exames-rascunhos";
const drafts = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const RATE = [[0, "Ainda não"], [1, "Em parte"], [2, "Sim"]];
/** Autoavaliação: cada item vale 0, 1 ou 2. */
function SelfCheck({ id, rows }) {
  const app = useApp();
  const [v, setV] = useState({});
  const [saved, setSaved] = useState(null);
  const full = rows.every((_, i) => v[i] !== undefined);
  return (
    <div>
      {rows.map(([t, d, es], i) => (
        <fieldset key={t} className="ex-block" style={{ marginBottom: "1.2rem" }}><legend lang={es ? "es" : undefined} style={{ marginBottom: ".3rem" }}>{t}</legend>{d && <p className="soft mb-2 max-w-[60ch]">{d}</p>}
          <div className="ex-rate">{RATE.map(([n, l]) => <label key={n}><input type="radio" name={`r${i}`} checked={v[i] === n} onChange={() => { setV({ ...v, [i]: n }); setSaved(null); }} />{l}</label>)}</div></fieldset>))}
      <button type="button" className="btn" disabled={!full} onClick={() => { const s = rows.reduce((t, _, i) => t + v[i], 0) / (rows.length * 2); app.markDone(`ex:${id}`, s); app.answer({ correct: true }); setSaved(s); }}>Guardar avaliação</button>
      <p role="status" className="mt-3">{saved !== null && `Avaliação guardada: ${Math.round(saved * 100)}%. ${saved < 0.7 ? "Reescreva ou repita a parte em que marcou “ainda não”." : "Bom trabalho. Compare de novo daqui a uma semana."}`}</p>
    </div>
  );
}
const Points = ({ list }) => <ul className="grid gap-1 my-4" lang="es">{list.map((x) => <li key={x} className="li">{x}</li>)}</ul>;
export function WritePage({ id }) {
  const a = ESCRITA.find((x) => x.id === id);
  const [text, setText] = useState(() => drafts()[id] || "");
  const [fail, setFail] = useState(false);
  if (!a) return <NotFound />;
  const n = (text.match(/[\p{L}\d]+(?:[-'’][\p{L}\d]+)*/gu) || []).length, [min, max] = a.words;
  const change = (t) => { setText(t); try { localStorage.setItem(KEY, JSON.stringify({ ...drafts(), [id]: t })); setFail(false); } catch { setFail(true); } };
  return (
    <Page title={<span lang="es">{a.title}</span>} name={a.title} back={ex("escrita")} backLabel="Escrita" aside={<Tag>{a.level}</Tag>}>
      <Meta a={a} />
      <div className="panel"><p className="es" lang="es">{a.es}</p>{a.data && <div className="mt-4"><Bars data={a.data} /></div>}<Points list={a.points} /><p>Escreva de {min} a {max} palavras em até {a.min} minutos.</p></div>
      <div className="mt-6 mb-3"><Timer seconds={a.min * 60} label="Começar a contar" /></div>
      <label htmlFor="texto" className="ex-q block">O seu texto</label>
      <textarea id="texto" className="field ex-area" lang="es" spellCheck={false} value={text} onChange={(e) => change(e.target.value)} aria-describedby="conta" />
      <p id="conta" className="mt-2">{n} {n === 1 ? "palavra" : "palavras"}{n > 0 && (n < min ? `, faltam ${min - n}` : n > max ? `, ${n - max} a mais` : ", dentro da faixa")}. {fail ? "O navegador não deixou guardar o rascunho: copie o texto antes de sair." : "O rascunho fica guardado."}</p>
      <Section title="Ajuda"><Acc title="Expressões úteis"><Pairs list={a.useful} /></Acc><Acc title="Modelo de resposta" ><div className="reader" lang="es">{a.model.map((t) => <p key={t}>{t}</p>)}</div><h3 className="th">Por que funciona</h3><ul className="grid gap-2">{a.notes.map((t) => <li key={t} className="li"><Rich>{t}</Rich></li>)}</ul></Acc><Acc title="Erros comuns"><Errors list={a.errors} /></Acc></Section>
      <Section title="Avalie o seu texto"><p className="soft mb-4 max-w-[60ch]">O app não corrige textos livres. Releia o seu com estes critérios, próximos dos que os avaliadores do DELE usam.</p><SelfCheck key={id} id={id} rows={DELE_CRITERIA.escrita} /></Section>
      <Own />
    </Page>
  );
}
export function SpeakPage({ id }) {
  const a = ORAL.find((x) => x.id === id);
  if (!a) return <NotFound />;
  const Scene = SCENES[a.scene];
  return (
    <Page title={<span lang="es">{a.title}</span>} name={a.title} back={ex("fala")} backLabel="Fala" aside={<Tag>{a.level}</Tag>}>
      <Meta a={a} />
      <div className="panel">{Scene && <div className="mb-4"><Scene /></div>}<p className="es" lang="es">{a.es}</p>{a.data && <div className="mt-4"><Bars data={a.data} /></div>}<Points list={a.points} />{a.link && <a className="link" href={to(...a.link)}>Abrir o texto</a>}</div>
      <div key={id} className="grid gap-5 mt-6"><div><p className="ex-q">1. Prepare-se e anote ideias</p><Timer seconds={a.prep} label="Começar o preparo" /></div><div><p className="ex-q">2. Fale em voz alta</p><Timer seconds={a.talk} label="Começar a falar" /></div></div>
      <p className="soft mt-3 max-w-[60ch]">Grave com o gravador do seu celular para se ouvir depois. O app não grava a sua voz.</p>
      {a.dialog && <Section title="A outra pessoa diz"><p className="soft mb-3">Ouça uma fala, responda e passe para a próxima.</p><ol className="grid gap-2">{a.dialog.map((t) => <li key={t} className="bubble them flex items-center gap-2"><span lang="es" className="flex-1">{t}</span><SpeakButton text={t} /></li>)}</ol></Section>}
      <Section title="Perguntas que podem vir depois"><ul className="grid gap-1">{a.follow.map((t) => <li key={t} className="flex items-center gap-2"><SpeakButton text={t} /><span lang="es">{t}</span></li>)}</ul></Section>
      <Section title="Ajuda"><Acc title="Expressões úteis"><Pairs list={a.useful} /></Acc><Acc title="Modelo de resposta"><div className="flex items-start gap-2"><p className="reader flex-1" lang="es">{a.model}</p><SpeakButton text={a.model} /></div></Acc><Acc title="Erros comuns"><Errors list={a.errors} /></Acc></Section>
      <Section title="Avalie a sua fala"><SelfCheck key={id} id={id} rows={DELE_CRITERIA.oral} /></Section>
      <Own />
    </Page>
  );
}

/* ---------- simulados ---------- */
const testOf = (level) => ({ read: LEITURA.filter((x) => x.level === level), listen: ESCUTA.filter((x) => x.level === level) });
const minutes = (l) => l.reduce((n, x) => n + x.min, 0);
export function MockList() {
  const { progress: p } = useApp();
  return (
    <Page title="Simulados com tempo" back={ex()} backLabel="Exames" lead="Um relógio, uma entrega e as respostas só no fim.">
      <Rows>{LEVELS.map((l) => { const t = testOf(l); return <LinkRow key={l} href={ex("simulado", l)} title={`Simulado ${l}`} sub={`${t.read.length} textos e ${t.listen.length} áudios em ${minutes([...t.read, ...t.listen])} minutos`} right={<DoneTag score={p.done[`ex:sim-${l}`]} />} />; })}
        <LinkRow href={ex("simulado", "ccse")} title="Simulado CCSE" sub="25 perguntas sorteadas em 45 minutos" right={<DoneTag score={p.done["ex:sim-ccse"]} />} /></Rows>
      <p className="ex-src max-w-[60ch]">Os simulados por nível são mais curtos do que a prova real e usam os mesmos textos e áudios da seção de treino. Se quiser surpresa, faça o simulado antes.</p>
    </Page>
  );
}
export function MockPage({ id }) {
  const ccse = id === "ccse";
  const parts = useMemo(() => {
    if (ccse) return CCSE.dist.map((n, i) => ({ key: `t${i}`, title: `Tarefa ${i + 1}`, group: `Tarefa ${i + 1}: ${CCSE.tasks[i][2].toLowerCase()}`, blocks: sample(CCSE_Q.filter((q) => q.t === i + 1), n).map((q) => ({ ...q, t: q.o ? "mc" : "tf" })) }));
    if (!LEVELS.includes(id)) return null;
    const t = testOf(id);
    return [...t.read.map((a) => ({ key: a.id, a, group: "Leitura", title: a.title, blocks: a.blocks })), ...t.listen.map((a) => ({ key: a.id, a, audio: true, group: "Escuta", title: a.title, blocks: a.blocks }))];
  }, [id]);
  return parts ? <Mock key={id} id={id} ccse={ccse} parts={parts} /> : <NotFound />;
}
function Mock({ id, ccse, parts }) {
  const app = useApp();
  const total = ccse ? 45 : minutes(parts.map((x) => x.a));
  const [stage, setStage] = useState("start");
  const [ans, setAns] = useState({});
  const [left] = useCountdown(total * 60, stage === "run");
  const top = useRef(null);
  const res = parts.map((x) => ({ ...x, r: grade(x.blocks, ans, `${x.key}-`) }));
  const all = res.flatMap((x) => x.r), good = all.filter(Boolean).length, done = stage === "done";
  const answered = parts.reduce((n, x) => n + Object.keys(ans).filter((k) => k.startsWith(`${x.key}-`) && ans[k] !== "").length, 0);
  const finish = () => { stopSpeaking(); setStage("done"); all.forEach((correct) => app.answer({ correct })); app.markDone(`ex:sim-${id}`, good / all.length); setTimeout(() => { window.scrollTo(0, 0); top.current?.focus(); }, 0); };
  const title = ccse ? "Simulado CCSE" : `Simulado ${id}`;
  if (stage === "start") return (
    <Page title={title} back={ex("simulado")} backLabel="Simulados" lead={`${all.length} respostas em ${total} minutos.`}>
      <ul className="grid gap-2 mb-6">{["O relógio começa quando você tocar em Começar.", ccse ? "As perguntas são sorteadas a cada vez, na mesma proporção da prova." : "Cada áudio toca no máximo duas vezes.", "O que ficar em branco conta como erro.", "Se sair desta tela, as respostas se perdem."].map((t) => <li key={t} className="li">{t}</li>)}</ul>
      <button type="button" className="btn" onClick={() => { setStage("run"); window.scrollTo(0, 0); }}>Começar</button><Own />
    </Page>
  );
  const groups = [...new Set(res.map((x) => x.group))].map((g) => { const r = res.filter((x) => x.group === g).flatMap((x) => x.r); return [g, r.filter(Boolean).length, r.length]; });
  const pass = ccse ? good >= 15 : groups.every(([, g, t]) => g / t >= 0.6);
  return (
    <Page title={title} back={ex("simulado")} backLabel={done ? "Simulados" : "Sair do simulado"}>
      {done ? (
        <div ref={top} tabIndex={-1} className="panel mb-8"><p className="text-2xl font-bold">Você acertou {good} de {all.length}</p>
          <p className="my-2 max-w-[60ch]">{ccse ? (pass ? "Passou do mínimo de 15 acertos." : `Faltaram ${15 - good} para o mínimo de 15.`) : pass ? "Você ficou acima de 60% nas duas habilidades. É um bom sinal para este nível." : "Para chegar com folga à prova, busque pelo menos 60% em cada habilidade."}</p>
          <dl className="ex-dl my-4">{groups.map(([g, a, t]) => <React.Fragment key={g}><dt style={{ color: "var(--ink)" }}>{g}</dt><dd>{a} de {t}</dd></React.Fragment>)}</dl>
          <p className="soft max-w-[60ch]">Este resultado orienta o estudo. Não equivale à nota oficial{ccse ? "" : ", que também inclui escrita e fala"}.</p>
          {!ccse && <p className="mt-3 flex flex-wrap gap-5"><a className="link" href={ex("escrita")}>Treinar escrita</a><a className="link" href={ex("fala")}>Treinar fala</a></p>}</div>
      ) : (
        <div className="ex-bar"><span className="ex-clock" role="timer" aria-label="Tempo restante">{mmss(left)}</span><span>{answered} de {all.length} respondidas</span><button type="button" className="btn" onClick={finish}>Entregar</button><span role="status" className="w-full" style={{ display: left ? "none" : undefined }}>{!left && "O tempo acabou. Na prova, você pararia aqui. Entregue para ver o resultado."}</span></div>
      )}
      {parts.map((x) => (
        <Section key={x.key} title={x.a ? <span lang="es">{x.title}</span> : x.title} more={x.a && <Tag>{x.group}</Tag>}>
          {x.a && (x.audio ? (done ? <div className="panel"><p className="es" lang="es">{x.a.audio}</p></div> : <Player a={x.a} max={2} />) : <Body a={x.a} />)}
          <div className="mt-6"><Blocks blocks={x.blocks} pre={`${x.key}-`} ans={ans} shown={done} set={(k, v) => setAns((s) => ({ ...s, [k]: v }))} /></div>
        </Section>
      ))}
      {!done && <button type="button" className="btn" onClick={finish}>Entregar</button>}
    </Page>
  );
}
