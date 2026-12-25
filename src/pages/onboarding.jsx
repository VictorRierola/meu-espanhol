import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useAccount } from "../cloud/account.js";
import { buildPlacement } from "../logic/engine.js";
import { useApp } from "../logic/progress.js";
import { speak, stopSpeaking } from "../logic/speech.js";
import { Meter, STUDENT } from "../ui/kit.jsx";
import { GapText } from "../ui/player.jsx";
import { go, to } from "../ui/route.js";
import { Volume2 } from "../ui/icons.jsx";
import { VoiceContext } from "../ui/speak.jsx";

const START = [["A1", "Estou começando", "Nunca estudei ou sei só o “hola”"], ["A2", "Me viro no básico", "Entendo frases simples, falo pouco"], ["B1", "Converso, com erros", "Conto o que fiz e o que quero"], ["B2", "Falo bem, quero refinar", "Discuto temas e leio notícias"]];

export function Placement({ onResult, onCancel }) {
  const voice = useContext(VoiceContext);
  const blocks = useMemo(() => buildPlacement(voice), []);
  const total = blocks.reduce((n, x) => n + x.items.length, 0), before = (k) => blocks.slice(0, k).reduce((n, x) => n + x.items.length, 0);
  const [b, setB] = useState(0); const [i, setI] = useState(0); const [ok, setOk] = useState(0);
  const head = useRef(null);
  useEffect(() => { head.current?.focus({ preventScroll: true }); return stopSpeaking; }, [b, i]);
  const q = blocks[b].items[i];
  function answer(o) {
    const n = ok + (o === q.answer ? 1 : 0);
    if (i + 1 < blocks[b].items.length) { setOk(n); return setI(i + 1); }
    // Menos de 60% num nível: é por ele que se começa.
    if (n / blocks[b].items.length < 0.6 || b + 1 === blocks.length) return onResult(blocks[b].level);
    setOk(0); setI(0); setB(b + 1);
  }
  return (
    <main className="stage"><div className="stage-top"><div className="flex-1"><Meter value={before(b) + i} max={total} label="Nivelamento" /></div><button type="button" className="link min-h-[2.75rem]" onClick={onCancel}>Escolher sozinho</button></div>
      <div className="stage-body"><div className="glyph" aria-hidden="true">¿</div><div><p className="soft">{q.prompt}. Não chute: “Não sei” também ajuda.</p><h1 ref={head} tabIndex={-1} className="ask" lang={q.qLang === "es" ? "es" : "pt-BR"}>{q.q.includes("___") ? <GapText text={q.q} /> : q.q}</h1></div>
        {q.text && <p className="full panel es text-xl mt-8" lang="es">{q.text}</p>}{q.heard && (voice ? <p className="full flex items-center gap-4 mt-8"><button type="button" className="listen-big" aria-label="Ouvir a frase" onClick={() => speak(q.heard)}><Volume2 size={36} aria-hidden="true" /></button><span>Ouça quantas vezes quiser.</span></p> : <p className="full panel es text-xl mt-8" lang="es">{q.heard}</p>)}
        <div className="full opts">{q.options.map((o) => <button key={o} type="button" className="opt" onClick={() => answer(o)}><span lang="es">{o}</span></button>)}<button type="button" className="opt soft" onClick={() => answer(null)}>Não sei</button></div></div></main>
  );
}
export function PlacementPage() { const { setSettings } = useApp(); return <Placement onCancel={() => go("ajustes")} onResult={(level) => { setSettings({ level }); go("ajustes"); }} />; }

export function Onboarding() {
  const { progress: p, setSettings } = useApp();
  const account = useAccount();
  const returning = p.exercises.total > 0 || p.learnedVocab.length > 0;
  const [step, setStep] = useState(0);
  const [test, setTest] = useState(false);
  const [found, setFound] = useState(null);
  const [level, setLevel] = useState(null);
  const [goal, setGoal] = useState(20);
  const head = useRef(null);
  useEffect(() => { head.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); }, [step, test]);
  if (test) return <Placement onCancel={() => setTest(false)} onResult={(l) => { setFound(l); setLevel(l); setTest(false); setStep(1); }} />;
  const finish = (variant) => { setSettings({ level, goal, variant, onboarded: true }); go(...(returning ? ["hoje"] : ["aprender", "unidade", { A1: "a1-1", A2: "a2-1", B1: "b1-1", B2: "b2-1", C1: "c1-1", C2: "c2-1" }[level]])); };
  const Opt = (key, title, sub, on) => <button key={key} type="button" className="opt" onClick={on}><span><b className="block">{title}</b>{sub && <span className="soft text-base">{sub}</span>}</span></button>;
  return (
    <main className="stage"><div className="stage-body">
      <div className="glyph" aria-hidden="true">{step === 0 ? "¡" : "¿"}</div>
      <div>{step === 0 && <><p className="text-lg mb-1">Meu Espanhol para {STUDENT}{returning ? ". Seu progresso está guardado." : ""}</p><h1 ref={head} tabIndex={-1}>Quanto espanhol você já sabe?</h1></>}
        {step === 1 && <><p className="text-lg mb-1">{found ? `Seu nível: ${found}. Dá para mudar depois.` : `Vamos começar no ${level}.`}</p><h1 ref={head} tabIndex={-1}>Quanto quer estudar por dia?</h1></>}
        {step === 2 && <><p className="text-lg mb-1">Última pergunta</p><h1 ref={head} tabIndex={-1}>Qual espanhol interessa mais?</h1></>}</div>
      <div className="full opts">
        {step === 0 && <>{START.map(([l, t, s]) => Opt(l, t, s, () => { setLevel(l); setStep(1); }))}{Opt("t", "Não sei dizer", "Teste de gramática, vocabulário, leitura e escuta. Para quando achar o seu nível", () => setTest(true))}{account.enabled && !account.user && <p className="mt-2">Já tem conta? <a className="link inline-block py-2" href={to("conta", "entrar")}>Entrar</a></p>}</>}
        {step === 1 && [[10, "10 respostas", "Uns 3 minutos"], [20, "20 respostas", "Uns 7 minutos, o ritmo que costuma durar"], [40, "40 respostas", "Uns 15 minutos"]].map(([g, t, s]) => Opt(g, t, s, () => { setGoal(g); setStep(2); }))}
        {step === 2 && <>{Opt("es", "Espanha", "Com vosotros e voz da Espanha", () => finish("es"))}{Opt("lat", "América Latina", "Ustedes para todos e voz latino-americana", () => finish("lat"))}</>}
        {step > 0 && <button type="button" className="link justify-self-start min-h-[2.75rem]" onClick={() => setStep(step - 1)}>Voltar</button>}
      </div>
    </div></main>
  );
}
