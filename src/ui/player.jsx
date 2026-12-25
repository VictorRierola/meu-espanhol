import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { topicForSkill } from "../data/topics.js";
import { computeStreak, useApp } from "../logic/progress.js";
import { speak, stopSpeaking } from "../logic/speech.js";
import { checkTyped, clean, shuffle, spoken } from "../logic/text.js";
import { todayKey } from "../logic/dates.js";
import { Volume2, X } from "./icons.jsx";
import { Meter } from "./kit.jsx";
import { to } from "./route.js";
import { SpeakButton, VoiceContext } from "./speak.jsx";

const XP = { choice: 5, listen: 6, type: 8, dictation: 8, order: 8 };

/** Mostra a frase com a lacuna; depois da resposta, preenche no próprio lugar. */
export function GapText({ text, fill, tone }) {
  const parts = text.split("___");
  const words = fill == null ? [] : parts.length > 2 ? (fill.includes(",") ? fill.split(/,\s*/) : fill.split(" ")) : [fill];
  return parts.map((p, i) => (
    <React.Fragment key={i}>{p}{i < parts.length - 1 && <span className={`gap ${fill != null ? "filled " + tone : ""}`}>{fill != null ? words[i] : <span className="vh">lacuna</span>}</span>}</React.Fragment>
  ));
}

export function AccentKeys({ onKey }) {
  return (
    <div className="keys" role="group" aria-label="Letras com acento">
      {["á", "é", "í", "ó", "ú", "ü", "ñ"].map((k) => <button key={k} type="button" lang="es" onMouseDown={(e) => e.preventDefault()} onClick={() => onKey(k)}>{k}</button>)}
    </div>
  );
}

const NAMES = /^(Ana|Madrid|Pedro|Marta)$/;
/** Peças embaralhadas, sem maiúscula inicial nem pontuação que entreguem a ordem. */
function makeTiles(item) {
  const words = item.answer.replace(/[¿?¡!.,;:]/g, "").split(/\s+/).map((w, i) => (i === 0 && !NAMES.test(w) ? w.toLowerCase() : w));
  let out = shuffle(words);
  for (let i = 0; i < 5 && out.join(" ") === words.join(" "); i++) out = shuffle(words);
  return out;
}
function OrderInput({ tiles, picks, setPicks, locked }) {
  return (
    <div lang="es">
      <div className="tiles slot" role="group" aria-label="Sua frase">
        {picks.map((t) => <button key={t} type="button" className="tile" disabled={locked} style={locked ? { visibility: "visible" } : undefined} aria-label={`Tirar ${tiles[t]}`} onClick={() => setPicks(picks.filter((p) => p !== t))}>{tiles[t]}</button>)}
      </div>
      {!locked && <div className="tiles" role="group" aria-label="Palavras disponíveis">
        {tiles.map((w, i) => <button key={i} type="button" className="tile" disabled={picks.includes(i)} onClick={() => setPicks([...picks, i])}>{w}</button>)}
      </div>}
    </div>
  );
}

/** Sessão de exercícios. Só a primeira tentativa conta; o que saiu errado volta no fim. */
export function Player({ items, title, onExit, onFinish, exam = false, summary }) {
  const app = useApp();
  const voice = useContext(VoiceContext);
  const [queue, setQueue] = useState(items);
  const [i, setI] = useState(0);
  const [value, setValue] = useState("");
  const [picks, setPicks] = useState([]);
  const [state, setState] = useState(null); // null | right | accent | wrong
  const [muted, setMuted] = useState(!voice);
  const [log, setLog] = useState([]);
  const [given, setGiven] = useState(null);
  const [finished, setFinished] = useState(false);
  const inputRef = useRef(null);
  const nextRef = useRef(null);
  const askRef = useRef(null);
  const start = useRef({ xp: app.progress.xp, today: app.progress.activity[todayKey()] || 0 });
  const item = queue[i];
  const tiles = useMemo(() => (item?.kind === "order" ? makeTiles(item) : []), [item]);
  const isAudio = item && (item.kind === "listen" || item.kind === "dictation");

  useEffect(() => { window.scrollTo(0, 0); return stopSpeaking; }, []);
  useEffect(() => {
    if (finished || !item) return;
    setValue(""); setPicks([]); setState(null); setGiven(null);
    if (isAudio && !muted) speak(spoken(item.say));
    if (item.kind === "type" || item.kind === "dictation") inputRef.current?.focus();
    else askRef.current?.focus({ preventScroll: true });
  }, [i, finished]);
  useEffect(() => { if (state && !exam) nextRef.current?.focus({ preventScroll: true }); }, [state]);

  function settle(result, given) {
    if (state) return;
    setGiven(given);
    const correct = result === "right" || (result === "accent" && !item.strict);
    setState(correct ? result : result === "accent" ? "accent-no" : "wrong");
    if (!item.retry) {
      app.answer({ key: item.key, skills: item.skills, correct, xp: XP[item.kind] });
      setLog((l) => [...l, { item, correct, given }]);
    }
    if (!correct && (item.retries || 0) < 2) setQueue((q) => [...q, { ...item, retry: true, retries: (item.retries || 0) + 1, options: item.options && shuffle(item.options) }]);
    if (item.say && !muted && (correct || isAudio)) speak(spoken(item.say));
  }
  const choose = (o) => settle(o === item.answer ? "right" : "wrong", o);
  const submit = (e) => {
    e?.preventDefault();
    if (state) return;
    if (item.kind === "order") {
      const said = picks.map((p) => tiles[p]).join(" ");
      return settle(item.accept.some((a) => clean(a) === clean(said)) ? "right" : "wrong", said);
    }
    if (!value.trim()) return inputRef.current?.focus();
    const r = checkTyped(value, item.accept);
    settle(r === "ok" ? "right" : r === "accent" ? "accent" : "wrong", value.trim());
  };
  function next() {
    stopSpeaking();
    if (i + 1 < queue.length) setI(i + 1);
    else { setFinished(true); onFinish?.({ correct: log.filter((l) => l.correct).length, total: log.length, log }); }
  }
  useEffect(() => {
    const on = (e) => {
      if (finished || !item?.options || state || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = Number(e.key);
      if (k >= 1 && k <= item.options.length) choose(item.options[k - 1]);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  });

  if (finished) return <Summary log={log} title={title} start={start.current} onExit={onExit} extra={summary} />;
  if (!item) return null;

  const right = state === "right" || state === "accent";
  const tone = state ? (right ? "right" : "wrong") : "";
  const hideAudio = isAudio && muted;
  const topic = state && !right ? (item.topic ? { id: item.topic } : topicForSkill(item.skills[0])) : null;
  const addKey = (k) => {
    const el = inputRef.current; const a = el.selectionStart ?? value.length; const b = el.selectionEnd ?? a;
    setValue(value.slice(0, a) + k + value.slice(b));
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(a + 1, a + 1); });
  };
  return (
    <main className="stage">
      <div className="stage-top">
        <button type="button" className="say" aria-label="Sair da sessão" onClick={onExit}><X size={22} aria-hidden="true" /></button>
        <div className="flex-1"><Meter value={i} max={queue.length} label={`Exercício ${i + 1} de ${queue.length}`} /></div>
        <span className="soft tabular-nums" aria-hidden="true">{i + 1}/{queue.length}</span>
      </div>

      {item.kind === "intro" ? (
        <div className="stage-body" key={i}>
          <div className="glyph" aria-hidden="true">¡</div>
          <div>
            <p className="soft mb-1">{item.prompt}</p>
            <div className="flex items-center gap-2"><h1 ref={askRef} tabIndex={-1} lang="es" className="ask" style={{ fontWeight: 700 }}>{item.full.es}</h1><SpeakButton text={item.say} size={24} /></div>
            <p className="text-2xl mt-1">{item.full.pt}</p>
            {item.example && <div className="mt-6 pt-4 border-t flex gap-3 justify-between" style={{ borderColor: "var(--line)" }}><div><p lang="es" className="es">{item.example.es}</p><p className="tr">{item.example.pt}</p></div><SpeakButton text={item.example.es} /></div>}
            <button type="button" className="btn mt-7" onClick={next}>Continuar</button>
          </div>
        </div>
      ) : (
        <form className="stage-body" onSubmit={submit} key={i}>
          <div className={`glyph ${tone}`} aria-hidden="true">{right ? "¡" : "¿"}</div>
          <div className="min-w-0">
            <p className="soft mb-1" id="prompt">{item.retry ? "De novo: " : ""}{item.retry ? item.prompt.toLowerCase() : item.prompt}</p>
            {isAudio && !hideAudio ? (
              <div className="flex items-center gap-4 my-2">
                <h1 className="vh">{item.prompt}</h1>
                <button type="button" ref={askRef} className="listen-big" aria-label="Ouvir de novo" onClick={() => speak(spoken(item.say))}><Volume2 size={36} aria-hidden="true" /></button>
                <button type="button" className="link min-h-[2.75rem]" onClick={() => speak(spoken(item.say), { slow: true })}>Mais devagar</button>
              </div>
            ) : (
              <h1 ref={askRef} tabIndex={-1} className="ask" lang={hideAudio ? (item.kind === "listen" ? "es" : "pt-BR") : item.qLang === "es" ? "es" : "pt-BR"}>
                {hideAudio ? (item.kind === "listen" ? item.full.es : item.full.pt) : item.q.includes("___") ? <GapText text={item.q} fill={state ? item.answer : null} tone="right" /> : item.q}
              </h1>
            )}
            {(item.hint || item.note) && <p className="mt-2 text-lg">{item.hint && <b className="mr-2" lang={item.kind === "type" && item.strict ? "es" : undefined}>{item.hint}</b>}{item.note && <span className="soft">{item.note}</span>}</p>}
          </div>
          <div className="full">
            {item.options && (
              <div className={`opts ${item.options.every((o) => o.length < 34) ? "two" : ""}`} role="group" aria-labelledby="prompt">
                {item.options.map((o, k) => {
                  const mine = state && given === o;
                  const cls = state ? (o === item.answer ? "right" : mine ? "wrong" : "") : "";
                  return <button key={o} type="button" className={`opt ${cls}`} disabled={!!state} onClick={() => choose(o)}><kbd aria-hidden="true">{k + 1}</kbd><span lang={item.optLang === "es" ? "es" : undefined}>{o}</span></button>;
                })}
              </div>
            )}
            {(item.kind === "type" || item.kind === "dictation") && (
              <div className="mt-6">
                <label htmlFor="resp" className="vh">Sua resposta em espanhol</label>
                <input id="resp" ref={inputRef} lang="es" className="field" style={{ fontSize: "1.45rem", minHeight: "3.5rem" }} value={value} readOnly={!!state} autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} placeholder="Escreva aqui" aria-describedby="prompt"
                  onChange={(e) => setValue(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && (e.nativeEvent.isComposing || e.keyCode === 229)) e.preventDefault(); }} />
                {!state && <AccentKeys onKey={addKey} />}
              </div>
            )}
            {item.kind === "order" && <OrderInput tiles={tiles} picks={picks} setPicks={setPicks} locked={!!state} />}
            {!state && (
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
                {!item.options && <button type="submit" className="btn" disabled={item.kind === "order" ? !picks.length : !value.trim()}>Verificar</button>}
                {!item.options && <button type="button" className="link min-h-[2.75rem]" onClick={() => settle("wrong", "")}>Não sei</button>}
                {isAudio && !muted && <button type="button" className="link min-h-[2.75rem]" onClick={() => setMuted(true)}>Não posso ouvir agora</button>}
              </div>
            )}
          </div>
        </form>
      )}

      <div className={`verdict ${tone}`} role="status" hidden={!state}>
        {state && <div>
          <div>
            <p className="text-xl font-bold" style={{ color: right ? "var(--ok)" : "var(--no)" }}>
              {state === "right" ? "Certo" : state === "accent" ? "Certo, só faltou o acento" : state === "accent-no" ? "Quase: aqui o acento muda a palavra" : "Ainda não"}
            </p>
            {(!right || state === "accent" || item.kind === "order") && <p className="mt-0.5">Resposta: <b lang="es" className="text-lg">{item.optLang === "pt" ? item.full.es + ", " + item.answer : item.answer}</b></p>}
            {right && item.kind !== "order" && item.full && !item.q?.includes("___") && <p className="mt-0.5"><b lang="es">{item.full.es}</b>{item.full.pt && `, ${item.full.pt}`}</p>}
            {item.full?.pt && item.q?.includes("___") && !item.note && !item.hint && <p className="mt-0.5">{item.full.pt}</p>}
            {item.x && <p className="mt-1 max-w-[60ch]">{item.x}</p>}
            {!item.x && !right && item.example && <p className="mt-1" lang="es">{item.example.es}</p>}
            {topic && <a className="link inline-block mt-1" href={to("aprender", "tema", topic.id)}>Rever a explicação</a>}
          </div>
          <button ref={nextRef} type="button" className="btn" onClick={next}>Continuar</button>
        </div>}
      </div>
    </main>
  );
}

function Summary({ log, title, start, onExit, extra }) {
  const { progress } = useApp();
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); window.scrollTo(0, 0); }, []);
  const ok = log.filter((l) => l.correct).length;
  const wrong = log.filter((l) => !l.correct);
  const pct = log.length ? ok / log.length : 1;
  const today = progress.activity[todayKey()] || 0;
  const goal = progress.settings.goal;
  const streak = computeStreak(progress.activity, progress.streakBonus);
  const hit = start.today < goal && today >= goal;
  return (
    <main className="stage">
      <div className="stage-body" style={{ alignContent: "start", paddingTop: "8vh" }}>
        <div className="glyph right" aria-hidden="true">!</div>
        <div>
          <p className="soft">{title}</p>
          <h1 ref={ref} tabIndex={-1}>{hit ? "Meta de hoje cumprida" : pct === 1 ? "Tudo certo na primeira" : pct >= 0.7 ? "Boa sessão" : "Difícil, e é assim que se aprende"}</h1>
          <p className="text-lg mt-2">{ok} de {log.length} na primeira tentativa, {progress.xp - start.xp} pontos.</p>
        </div>
        <div className="full mt-7 grid gap-6">
          <div>
            <p className="mb-2">{today >= goal ? `Hoje: ${today} respostas. ` : `Hoje: ${today} de ${goal} respostas. `}{streak > 1 ? `${streak} dias seguidos.` : "Volte amanhã para começar uma sequência."}</p>
            <Meter value={today} max={goal} label="Meta de hoje" tone={today >= goal ? "ok" : ""} />
          </div>
          {wrong.length > 0 && (
            <div>
              <h2 className="mb-2">Para olhar de novo</h2>
              <ul className="rows" role="list">
                {wrong.map(({ item, given }, i) => (
                  <li key={i} className="row" style={{ alignItems: "start" }}>
                    <div className="grow">
                      <p lang="es" className="es font-semibold">{item.full?.es || item.answer}</p>
                      {(item.full?.pt || (item.qLang === "pt" && item.q)) && <p className="tr">{item.full?.pt || item.q}</p>}
                      {given && <p className="soft">Você respondeu: {given}</p>}
                      {item.x && <p>{item.x}</p>}
                    </div>
                    <SpeakButton text={item.full?.es || item.answer} />
                  </li>
                ))}
              </ul>
              <p className="soft mt-2">Tudo isso já está na sua revisão de amanhã.</p>
            </div>
          )}
          <div className="flex flex-wrap gap-3">{extra}<button type="button" className={`btn ${extra ? "line" : ""}`} onClick={onExit}>{extra ? "Sair" : "Continuar"}</button></div>
        </div>
      </div>
    </main>
  );
}
