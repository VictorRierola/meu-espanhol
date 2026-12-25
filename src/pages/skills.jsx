import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { LISTENING_BANK } from "../data/listening.js";
import { READING_QUESTIONS } from "../data/reading-questions.js";
import { READINGS } from "../data/readings.js";
import { SCENARIOS, SCENARIO_BY_ID } from "../data/scenarios.js";
import { TIPO_TO_DEFAULT_SKILL } from "../data/skills.js";
import { SPEAKING_BANK } from "../data/speaking.js";
import { WRITING_BANK } from "../data/writing.js";
import { lookup } from "../logic/gloss.js";
import { useApp } from "../logic/progress.js";
import { speak, stopSpeaking } from "../logic/speech.js";
import { shuffle } from "../logic/text.js";
import { Mic, Volume2, X } from "../ui/icons.jsx";
import { Choice, LinkRow, Meter, Page, Tag } from "../ui/kit.jsx";
import { Questions } from "../ui/questions.jsx";
import { to } from "../ui/route.js";
import { SpeakButton, VoiceContext } from "../ui/speak.jsx";
import { NotFound } from "./misc.jsx";
import { DoneTag, LevelList } from "./practice.jsx";

/* ---------- leitura ---------- */
export function ReadingList() {
  const { progress: p } = useApp();
  return <Page title="Leituras" back={to("biblioteca")} lead="Textos curtos com áudio, tradução e perguntas."><LevelList items={READINGS} start={p.settings.level} render={(r) => <LinkRow key={r.id} lang="es" href={to("biblioteca", "leituras", r.id)} title={r.title} sub={<span lang="pt-BR">{r.tipo}. <span lang="es">{r.resumo}</span></span>} right={<DoneTag score={p.done[`rd:${r.id}`]} />} />} /></Page>;
}
/** Parágrafo em que cada palavra pode ser tocada; `proof` marca o trecho que responde à pergunta. */
function Tappable({ text, proofs, active, onWord }) {
  const marks = proofs.map((p) => { const i = text.indexOf(p); return i < 0 ? null : [i, i + p.length]; }).filter(Boolean);
  let at = 0;
  return text.split(/(\p{L}+)/u).map((tok, k) => {
    const from = at; at += tok.length;
    const inside = marks.some(([a, b]) => from >= a && from < b);
    // Num diálogo, cada fala (travessão depois do ponto) começa numa linha nova.
    if (k % 2 === 0) { const m = tok.match(/[.!?…] —(?=[¿¡]|$)/); const turn = m ? m.index + 2 : -1; const next = text[at] || ""; const brk = turn >= 0 && (turn < tok.length - 1 || next !== next.toLowerCase()); return <span key={k} className={inside ? "proof" : ""}>{brk ? <>{tok.slice(0, turn)}<br />{tok.slice(turn)}</> : tok}</span>; }
    return <span key={k} className={`w ${inside ? "proof" : ""} ${active === `${text.length}-${k}` ? "on" : ""}`} onClick={() => onWord(tok, `${text.length}-${k}`)}>{tok}</span>;
  });
}
export function ReadingPage({ id }) {
  const app = useApp();
  const r = READINGS.find((x) => x.id === id);
  const [pt, setPt] = useState(false);
  const [word, setWord] = useState(null);
  const [proofs, setProofs] = useState([]);
  useEffect(() => stopSpeaking, []);
  const questions = useMemo(() => (READING_QUESTIONS[id] || []).map((q) => ({ ...q, skill: q.skill || TIPO_TO_DEFAULT_SKILL[r?.tipo] })), [id]);
  if (!r) return <NotFound />;
  const tap = (w, key) => setWord({ w, key, hits: lookup(w) });
  return (
    <Page title={<span lang="es">{r.title}</span>} name={r.title} back={to("biblioteca", "leituras")} backLabel="Leituras" lead={<span lang="es">{r.resumo}</span>} aside={<Tag>{r.level}</Tag>}>
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <button type="button" className="btn line" aria-pressed={pt} onClick={() => setPt(!pt)}>{pt ? "Esconder tradução" : "Mostrar tradução"}</button>
        <span className="soft">Toque numa palavra para ver o que significa.</span>
      </div>
      <div className="reader" lang="es">
        {r.paragraphs.map((p, i) => (
          <div key={i} className="para flex items-start gap-1">
            <div className="flex-1"><p><Tappable text={p.es} proofs={proofs} active={word?.key} onWord={tap} /></p>{pt && <p lang="pt-BR" className="soft text-base mt-1" style={{ fontFamily: "Gabarito" }}>{p.pt}</p>}</div>
            <SpeakButton text={p.es} />
          </div>
        ))}
      </div>
      {word && (
        <div className="gloss mt-4" role="status">
          <div className="flex-1">{word.hits.length ? word.hits.map((h) => <p key={h.es}><b lang="es">{h.es}</b> {h.pt}{h.form && <span style={{ opacity: .85 }}> ({h.form})</span>}</p>) : <p><b lang="es">{word.w}</b> não está no dicionário do app. Veja a tradução do parágrafo.</p>}</div>
          <SpeakButton text={word.w} /><button type="button" className="say" aria-label="Fechar" onClick={() => setWord(null)}><X size={18} aria-hidden="true" /></button>
        </div>
      )}
      {questions.length > 0 && <section className="mt-10"><h2 className="mb-1">Você entendeu?</h2><p className="soft mb-5">Depois de responder, o trecho que prova a resposta fica marcado no texto.</p>
        <Questions items={questions} onAnswer={(_, __, q) => q.proof && setProofs((l) => [...l, q.proof])} onDone={(s) => app.markDone(`rd:${id}`, s)} done={<a className="link" href={to("biblioteca", "leituras")}>Escolher outra leitura</a>} /></section>}
    </Page>
  );
}

/* ---------- escuta ---------- */
export function ListenList() {
  const { progress: p } = useApp();
  return <Page title="Escuta" back={to("praticar")} lead="Ouça primeiro sem o texto. A transcrição aparece quando você quiser."><LevelList items={LISTENING_BANK} start={p.settings.level} render={(l) => <LinkRow key={l.id} lang="es" href={to("praticar", "escuta", l.id)} title={l.title} sub={<span lang="pt-BR">{l.situacion}</span>} right={<DoneTag score={p.done[`li:${l.id}`]} />} />} /></Page>;
}
export function ListenPage({ id }) {
  const app = useApp();
  const voice = useContext(VoiceContext);
  const l = LISTENING_BANK.find((x) => x.id === id);
  const [plays, setPlays] = useState(0);
  const [show, setShow] = useState(!voice);
  useEffect(() => stopSpeaking, []);
  if (!l) return <NotFound />;
  return (
    <Page title={<span lang="es">{l.title}</span>} name={l.title} back={to("praticar", "escuta")} backLabel="Escuta" aside={<Tag>{l.level}</Tag>}>
      <div className="panel mb-8">
        {voice ? (
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" className="listen-big" aria-label={plays ? "Ouvir de novo" : "Ouvir"} onClick={() => { setPlays(plays + 1); speak(l.audioText); }}><Volume2 size={36} aria-hidden="true" /></button>
            <div><p className="font-semibold">{plays ? `Você ouviu ${plays} ${plays === 1 ? "vez" : "vezes"}` : "Ouça antes de ler as perguntas"}</p>
              <div className="flex gap-4"><button type="button" className="link min-h-[2.75rem]" onClick={() => { setPlays(plays + 1); speak(l.audioText, { slow: true }); }}>Mais devagar</button><button type="button" className="link min-h-[2.75rem]" onClick={stopSpeaking}>Parar</button></div></div>
          </div>
        ) : <p>Este aparelho não tem voz em espanhol, então a atividade vira leitura. <a className="link" href={to("ajustes")}>Como instalar uma voz</a></p>}
        {voice && <button type="button" className="link mt-3 min-h-[2.75rem]" aria-expanded={show} onClick={() => setShow(!show)}>{show ? "Esconder transcrição" : "Mostrar transcrição"}</button>}
        {show && <div className="es mt-2 grid gap-1" lang="es">{l.audioText.split(/\s—\s/).map((s, i) => <p key={i}>{s.replace(/^—\s*/, "")}</p>)}</div>}
      </div>
      <Questions items={l.questions} onDone={(s) => app.markDone(`li:${l.id}`, s)} done={<a className="link" href={to("praticar", "escuta")}>Escolher outro áudio</a>} />
    </Page>
  );
}

/* ---------- conversas ---------- */
export function TalkList() {
  const { progress: p } = useApp();
  return <Page title="Conversas" back={to("praticar")} lead="Situações reais, turno a turno. Só uma resposta funciona bem em cada momento."><LevelList items={SCENARIOS} start={p.settings.level} render={(s) => <LinkRow key={s.id} href={to("praticar", "conversas", s.id)} title={s.title} sub={`${s.place}. ${s.goal}.`} right={<DoneTag score={p.done[`t:${s.id}`]} />} />} /></Page>;
}
export function TalkPage({ id }) {
  const app = useApp();
  const s = SCENARIO_BY_ID[id];
  const opts = useMemo(() => s?.turns.map((t) => shuffle(t.r)) || [], [id]);
  const [turn, setTurn] = useState(0);
  const [tried, setTried] = useState([]);
  const [first, setFirst] = useState(0);
  const [pt, setPt] = useState(false);
  const end = useRef(null);
  useEffect(() => { if (s?.turns[turn]) speak(s.turns[turn].es); if (turn) end.current?.scrollIntoView({ block: "center", behavior: "smooth" }); return stopSpeaking; }, [turn, id]);
  if (!s) return <NotFound />;
  const over = turn >= s.turns.length;
  const pickReply = (o) => {
    const good = o === s.turns[turn].r[0];
    if (!tried.length) { app.answer({ skills: ["interaccion-oral"], correct: good, xp: 8 }); if (good) setFirst(first + 1); }
    if (!good) return setTried([...tried, o]);
    const n = first + (tried.length ? 0 : 1);
    setTried([]); setTurn(turn + 1);
    if (turn + 1 === s.turns.length) app.markDone(`t:${s.id}`, n / s.turns.length);
  };
  const last = tried[tried.length - 1];
  return (
    <Page title={s.title} back={to("praticar", "conversas")} backLabel="Conversas" lead={`${s.place}. ${s.goal}.`} aside={<Tag>{s.level}</Tag>}>
      <div className="flex items-center gap-4 mb-5"><div className="flex-1"><Meter value={turn} max={s.turns.length} label="Avanço da conversa" /></div><button type="button" className="link min-h-[2.75rem]" aria-pressed={pt} onClick={() => setPt(!pt)}>{pt ? "Esconder tradução" : "Mostrar tradução"}</button></div>
      <div className="grid gap-3">
        {s.turns.slice(0, turn + 1).map((t, i) => (
          <React.Fragment key={i}>
            <div className="bubble them flex gap-1 items-start"><div className="flex-1"><p className="soft">{s.who}</p><p lang="es" className="es">{t.es}</p>{(pt || i < turn) && <p className="soft">{t.pt}</p>}</div><SpeakButton text={t.es} /></div>
            {i < turn && <div className="bubble me"><p lang="es" className="es">{t.r[0].es}</p><p style={{ opacity: .9 }}>{t.r[0].why}</p></div>}
          </React.Fragment>
        ))}
      </div>
      <div ref={end} className="mt-6">
        {!over ? (
          <div role="group" aria-label="Sua resposta" className="grid gap-2">
            <h2>O que você responde?</h2>
            {opts[turn].map((o) => <button key={o.es} type="button" disabled={tried.includes(o)} className={`opt ${tried.includes(o) ? "wrong" : ""}`} onClick={() => pickReply(o)}><span><span lang="es">{o.es}</span>{pt && o.pt && <span className="soft block text-base">{o.pt}</span>}</span></button>)}
          </div>
        ) : (
          <div className="note note-plain">
            <h2>Conversa concluída</h2>
            <p>{first} de {s.turns.length} respostas certas de primeira. Agora leia as suas falas em voz alta, como se estivesse lá.</p>
            <div className="flex flex-wrap gap-3 mt-4"><button type="button" className="btn" onClick={() => { setTurn(0); setFirst(0); setTried([]); window.scrollTo(0, 0); }}>Repetir</button><a className="btn line" href={to("praticar", "conversas")}>Outra conversa</a></div>
          </div>
        )}
        <div role="status">{last && <div className="note note-warn mt-3"><p>{last.why}</p></div>}</div>
      </div>
    </Page>
  );
}

/* ---------- escrita e fala ---------- */
const BANK = {
  escrita: { items: WRITING_BANK, title: "Escrita", lead: "Escreva, compare com o modelo e marque os critérios que cumpriu.", key: "wr" },
  fala: { items: SPEAKING_BANK, title: "Fala", lead: "Prepare, fale em voz alta e compare com o modelo.", key: "sp" },
};
export function ProduceList({ kind }) {
  const { progress: p } = useApp();
  const b = BANK[kind];
  return <Page title={b.title} back={to("praticar")} lead={b.lead}><LevelList items={b.items} start={p.settings.level} render={(x) => <LinkRow key={x.id} lang="es" href={to("praticar", kind, x.id)} title={x.task} sub={<span lang="pt-BR">{kind === "escrita" ? `De ${x.minWords} a ${x.maxWords} palavras` : `Cerca de ${x.speakTime} segundos`}</span>} right={<DoneTag score={p.done[`${b.key}:${x.id}`]} />} />} /></Page>;
}
function Recorder() {
  const [state, setState] = useState("idle");
  const [url, setUrl] = useState(null);
  const [secs, setSecs] = useState(0);
  const rec = useRef(null);
  useEffect(() => { if (state !== "on") return; const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t); }, [state]);
  useEffect(() => () => { rec.current?.stream.getTracks().forEach((t) => t.stop()); }, []);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  if (!navigator.mediaDevices || !window.MediaRecorder) return <p className="soft">Este navegador não grava áudio aqui. Fale em voz alta ou use o gravador do celular.</p>;
  async function start() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream); const data = [];
      r.ondataavailable = (e) => data.push(e.data);
      r.onstop = () => { stream.getTracks().forEach((t) => t.stop()); setUrl(URL.createObjectURL(new Blob(data, { type: r.mimeType }))); setState("done"); };
      rec.current = r; r.start(); setSecs(0); setState("on");
    } catch { setState("denied"); }
  }
  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        {state === "on" ? <button type="button" className="btn danger" onClick={() => rec.current.stop()}>Parar ({secs} s)</button> : <button type="button" className="btn" onClick={start}><Mic size={18} aria-hidden="true" />{state === "done" ? "Gravar de novo" : "Gravar"}</button>}
        {url && state === "done" && <audio controls src={url} aria-label="Sua gravação" />}
      </div>
      <p className="soft mt-2" role="status">{state === "denied" ? "O microfone está bloqueado. Libere o acesso no cadeado da barra de endereço e tente de novo." : "A gravação fica só neste aparelho e some quando você sai da página."}</p>
    </div>
  );
}
export function ProducePage({ kind, id }) {
  const app = useApp();
  const b = BANK[kind];
  const x = b.items.find((y) => y.id === id);
  const draftKey = `meu-espanhol-rascunho-${id}`;
  const [text, setText] = useState(() => { try { return localStorage.getItem(draftKey) || ""; } catch { return ""; } });
  const [model, setModel] = useState(false);
  const [checks, setChecks] = useState([]);
  const [saved, setSaved] = useState(false);
  if (!x) return <NotFound />;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const write = (v) => { setText(v); try { localStorage.setItem(draftKey, v); } catch { /* sem espaço: o texto segue na tela */ } };
  const ready = kind === "fala" || words >= x.minWords;
  return (
    <Page title={<span lang="es">{x.task}</span>} name={x.task} back={to("praticar", kind)} backLabel={b.title} aside={<Tag>{x.level}</Tag>}>
      <p lang="es" className="es text-xl max-w-[60ch]">{x.instructions}</p>
      <p className="note note-tip mt-4 max-w-[60ch]" lang="es">{x.tips}</p>
      <div className="mt-6 max-w-[46rem]">
        {kind === "escrita" ? (
          <>
            <label htmlFor="txt" className="font-semibold">Seu texto em espanhol</label>
            <textarea id="txt" lang="es" rows={9} className="field mt-1" style={{ fontSize: "1.25rem" }} value={text} onChange={(e) => write(e.target.value)} aria-describedby="cnt" spellCheck />
            <p id="cnt" className="soft">{words} palavras. A tarefa pede de {x.minWords} a {x.maxWords}. O rascunho fica salvo.</p>
          </>
        ) : <><p className="mb-3">Prepare por {x.prepTime} segundos e fale por cerca de {x.speakTime}.</p><Recorder /></>}
        {!model && <button type="button" className="btn mt-5" disabled={!ready} onClick={() => setModel(true)}>Comparar com o modelo</button>}
        {!ready && <p className="soft mt-2">O modelo abre quando você chegar a {x.minWords} palavras.</p>}
      </div>
      {model && (
        <div className="grid gap-6 mt-8 max-w-[46rem]">
          <div className="panel"><div className="flex justify-between items-start"><h2>Um modelo possível</h2><SpeakButton text={x.modelAnswer} /></div><p lang="es" className="es mt-2 whitespace-pre-line">{x.modelAnswer}</p></div>
          <fieldset><legend className="text-xl font-bold mb-2">O que você cumpriu?</legend>
            {x.rubric.map((c, i) => <label key={i} className="flex gap-3 items-start py-2 cursor-pointer"><input type="checkbox" className="mt-1 w-5 h-5 shrink-0" style={{ accentColor: "var(--cobalt)" }} disabled={saved} checked={checks.includes(i)} onChange={() => setChecks(checks.includes(i) ? checks.filter((k) => k !== i) : [...checks, i])} /><span lang="es">{c}</span></label>)}
          </fieldset>
          <div role="status">{saved ? <p className="note note-plain">Registrado: {checks.length} de {x.rubric.length} critérios. {checks.length < x.rubric.length ? "Refaça amanhã mirando nos que faltaram." : "Suba para uma tarefa mais longa."}</p>
            : <button type="button" className="btn" onClick={() => { const s = checks.length / x.rubric.length; app.answer({ skills: [x.skill], correct: s >= 0.6, xp: 20 }); app.markDone(`${b.key}:${x.id}`, s); setSaved(true); }}>Registrar avaliação</button>}</div>
        </div>
      )}
    </Page>
  );
}
