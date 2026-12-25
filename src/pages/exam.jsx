import React, { useEffect, useMemo, useRef, useState } from "react";
import { READING_QUESTIONS } from "../data/reading-questions.js";
import { READINGS } from "../data/readings.js";
import { SKILL_BY_ID } from "../data/skills.js";
import { buildExam } from "../logic/engine.js";
import { useApp } from "../logic/progress.js";
import { pick, shuffle } from "../logic/text.js";
import { Choice, Meter, Modal, Page, Rows, Section, Tag } from "../ui/kit.jsx";
import { GapText } from "../ui/player.jsx";
import { to } from "../ui/route.js";

const TIME = 900;
const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
function make(level, variant) {
  const r = pick(READINGS.filter((x) => x.level === level && READING_QUESTIONS[x.id]));
  const reading = r ? READING_QUESTIONS[r.id].map((q, i) => ({ uid: `r${i}`, reading: r, skills: [q.skill || "informacion-especifica"], prompt: "Leia o texto e responda", q: q.q, qLang: "es", options: shuffle(q.o), answer: q.o[0], optLang: "es", x: q.x || (q.proof ? `No texto: “${q.proof}”.` : null) })) : [];
  return [...buildExam(level, variant), ...reading];
}
export function ExamPage() {
  const app = useApp();
  const { progress: p } = app;
  const [level, setLevel] = useState(p.settings.level || "A1");
  const [exam, setExam] = useState(null);
  const [ans, setAns] = useState({});
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(TIME);
  const [over, setOver] = useState(false);
  const [ask, setAsk] = useState(false);
  const endsAt = useRef(0);
  const head = useRef(null);
  const missing = exam ? exam.filter((q) => !(q.uid in ans)).length : 0;
  function finish() {
    if (over) return;
    setOver(true); setAsk(false); window.scrollTo(0, 0);
    const bySkill = {};
    exam.forEach((q) => {
      const ok = ans[q.uid] === q.answer;
      if (q.uid in ans) app.answer({ key: q.key, skills: q.skills, correct: ok });
      const b = (bySkill[q.skills[0]] ??= { correct: 0, total: 0 }); b.total++; if (ok) b.correct++;
    });
    app.examResult({ level, correct: exam.filter((q) => ans[q.uid] === q.answer).length, total: exam.length, bySkill });
  }
  const finishRef = useRef(finish); finishRef.current = finish;
  useEffect(() => {
    if (!exam || over) return;
    const t = setInterval(() => { const s = Math.max(0, Math.round((endsAt.current - Date.now()) / 1000)); setLeft(s); if (!s) finishRef.current(); }, 500);
    return () => clearInterval(t);
  }, [exam, over]);
  useEffect(() => { if (exam) head.current?.focus({ preventScroll: true }); }, [i, over]);
  const begin = () => { endsAt.current = Date.now() + TIME * 1000; setLeft(TIME); setAns({}); setI(0); setOver(false); setExam(make(level, p.settings.variant)); };

  if (!exam) return (
    <main className="main"><Page title="Prova simulada" back={to("praticar")} lead="Gramática, vocabulário e leitura, sem dicas nem correção até o fim. Serve para medir, não para aprender.">
      <Choice label="Nível" value={level} onChange={setLevel} options={["A1", "A2", "B1", "B2", "C1", "C2"].map((l) => [l, l])} />
      <button type="button" className="btn mt-6" onClick={begin}>Começar a prova</button>
      <Section title="Antes de uma prova oficial">
        <ul className="grid gap-2 max-w-[65ch]">
          <li className="li">O DELE e o SIELE avaliam leitura, escuta, escrita e fala. Alterne as quatro, não só a sua favorita.</li>
          <li className="li">Nas leituras, responda antes de abrir a tradução. Na prova ela não existe.</li>
          <li className="li">Leia a explicação também quando acertar: o que ajuda na prova é a regra, não a frase.</li>
          <li className="li">Faça uma prova simulada por semana. Só suba de nível quando passar de 80%.</li>
        </ul>
      </Section>
    </Page></main>
  );
  if (over) {
    const ok = exam.filter((q) => ans[q.uid] === q.answer).length; const pct = Math.round((ok / exam.length) * 100);
    const weak = [...new Set(exam.filter((q) => ans[q.uid] !== q.answer).map((q) => q.skills[0]))];
    return (
      <main className="main"><Page title={`${ok} de ${exam.length}, ${pct}%`} name="Resultado da prova" back={to("praticar")} lead={pct >= 80 ? `O nível ${level} está firme. Pode encarar o seguinte.` : pct >= 60 ? `Você passaria no ${level}, com folga pequena.` : `O ${level} ainda precisa de prática. Comece pelos temas abaixo.`}>
        {weak.length > 0 && <p className="mb-4">Temas com erro: {weak.map((s) => SKILL_BY_ID[s]?.label.toLowerCase()).filter(Boolean).join(", ")}.</p>}
        <div className="flex flex-wrap gap-3 mb-6"><a className="btn" href={to("praticar", "sessao", "weak")}>Treinar pontos fracos</a><button type="button" className="btn line" onClick={() => setExam(null)}>Fazer outra prova</button></div>
        <Rows>{exam.map((q) => { const good = ans[q.uid] === q.answer; return <div key={q.uid} className="row" style={{ alignItems: "start" }}><Tag tone={good ? "ok" : "no"}>{good ? "Certa" : "Errada"}</Tag><div className="grow"><p lang={q.qLang === "es" ? "es" : undefined}>{q.q.includes("___") ? <GapText text={q.q} fill={q.answer} tone="right" /> : q.q}</p>{!q.q.includes("___") && <p><b lang={q.optLang === "es" ? "es" : undefined}>{q.answer}</b></p>}{!good && <p className="soft">{ans[q.uid] ? `Você marcou: ${ans[q.uid]}` : "Sem resposta"}</p>}{q.x && <p>{q.x}</p>}</div></div>; })}</Rows>
      </Page></main>
    );
  }
  const q = exam[i];
  return (
    <main className="stage">
      <div className="stage-top"><b className={left < 60 ? "" : "soft"} style={left < 60 ? { color: "var(--no)" } : undefined}><span className="vh">Tempo restante </span><span className="tabular-nums">{clock(left)}</span></b><div className="flex-1"><Meter value={exam.length - missing} max={exam.length} label="Respondidas" /></div><button type="button" className="btn line" onClick={() => setAsk(true)}>Entregar</button></div>
      <div className="stage-body">
        <div className="glyph" aria-hidden="true">¿</div>
        <div><p className="soft">Questão {i + 1} de {exam.length}. {q.prompt}</p>
          {q.reading && <div lang="es" className="reader panel my-4 max-h-[40vh] overflow-y-auto" tabIndex={0} aria-label="Texto" style={{ fontSize: "1.15rem" }}>{q.reading.paragraphs.map((x, k) => <p key={k}>{x.es}</p>)}</div>}
          <h1 ref={head} tabIndex={-1} className="ask" lang={q.qLang === "es" ? "es" : "pt-BR"}>{q.q.includes("___") ? <GapText text={q.q} /> : q.q}</h1>{q.note && <p className="soft mt-1">{q.note}</p>}{q.hint && <p lang="es"><b>{q.hint}</b></p>}</div>
        <div className="full"><div className="opts" role="group" aria-label="Alternativas">{q.options.map((o) => <button key={o} type="button" aria-pressed={ans[q.uid] === o} className={`opt ${ans[q.uid] === o ? "sel" : ""}`} onClick={() => setAns({ ...ans, [q.uid]: o })}><span lang={q.optLang === "es" ? "es" : undefined}>{o}</span></button>)}</div>
          <div className="flex justify-between gap-3 mt-7"><button type="button" className="btn line" disabled={!i} onClick={() => setI(i - 1)}>Anterior</button>{i + 1 < exam.length ? <button type="button" className="btn" onClick={() => setI(i + 1)}>Próxima</button> : <button type="button" className="btn" onClick={() => setAsk(true)}>Entregar</button>}</div></div>
      </div>
      <Modal open={ask} onClose={() => setAsk(false)} title="Entregar a prova?"><p>{missing ? `Faltam ${missing} ${missing === 1 ? "questão" : "questões"} sem resposta.` : "Todas as questões estão respondidas."}</p><div className="flex flex-wrap gap-3 mt-5"><button type="button" className="btn" onClick={finish}>Entregar</button><button type="button" className="btn line" onClick={() => setAsk(false)}>Voltar à prova</button></div></Modal>
    </main>
  );
}
