import React, { useMemo, useState } from "react";
import { useApp } from "../logic/progress.js";
import { shuffle } from "../logic/text.js";

/** Perguntas sobre um texto ou áudio, com correção imediata. onDone recebe a proporção de acertos. */
export function Questions({ items, onAnswer, onDone, done }) {
  const app = useApp();
  const opts = useMemo(() => items.map((q) => shuffle(q.o)), [items]);
  const [ans, setAns] = useState({});
  function choose(i, o) {
    if (ans[i]) return;
    const next = { ...ans, [i]: o };
    setAns(next);
    const q = items[i];
    app.answer({ skills: [q.skill], correct: o === q.o[0], xp: 6 });
    onAnswer?.(i, o === q.o[0], q);
    if (Object.keys(next).length === items.length) onDone?.(items.filter((x, k) => next[k] === x.o[0]).length / items.length);
  }
  const all = Object.keys(ans).length === items.length;
  const ok = items.filter((q, i) => ans[i] === q.o[0]).length;
  return (
    <div className="grid gap-8">
      {items.map((q, i) => (
        <fieldset key={i}>
          <legend className="text-xl font-semibold mb-3" lang="es">{q.q}</legend>
          <div className="grid gap-2">
            {opts[i].map((o) => <button key={o} type="button" disabled={!!ans[i]} className={`opt ${ans[i] ? (o === q.o[0] ? "right" : ans[i] === o ? "wrong" : "") : ""}`} onClick={() => choose(i, o)}><span lang="es">{o}</span></button>)}
          </div>
          <div role="status">{ans[i] && <p className="mt-2"><b style={{ color: ans[i] === q.o[0] ? "var(--ok)" : "var(--no)" }}>{ans[i] === q.o[0] ? "Certo." : "Ainda não."}</b> {q.x || (q.proof ? <>A resposta está em: <i lang="es">{q.proof}</i></> : null)}</p>}</div>
        </fieldset>
      ))}
      <div role="status">{all && <div className="note note-plain"><p className="font-bold">{ok} de {items.length} certas</p>{done}</div>}</div>
    </div>
  );
}
