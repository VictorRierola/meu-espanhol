import React, { useEffect, useRef, useState } from "react";
import { Tag } from "../ui/kit.jsx";
import { to } from "../ui/route.js";
import { SOURCE } from "./data/info.js";

export const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
export const ex = (...p) => to("exames", ...p);
/** **negrito** em texto simples. */
export const Rich = ({ children }) => String(children).split(/\*\*/).map((s, i) => (i % 2 ? <b key={i}>{s}</b> : s));
export const Src = ({ ids }) => (
  <p className="ex-src">{ids.length > 1 ? "Fontes: " : "Fonte: "}{ids.map((id, i) => <React.Fragment key={id}>{i > 0 && "; "}<a href={SOURCE[id].url} target="_blank" rel="noopener noreferrer">{SOURCE[id].org}, {SOURCE[id].title}</a></React.Fragment>)}</p>
);
export const Own = () => <p className="ex-src">Exercícios criados para este app, no estilo da prova. Não são perguntas oficiais.</p>;
/** Tabela com cabeçalho; stack = vira lista em telas estreitas. */
export function Table({ head, rows, stack, label, es }) {
  return (
    <div className={stack ? "" : "ex-scroll"} {...(stack ? {} : { tabIndex: 0, role: "region", "aria-label": label })}>
      <table className={`ex-table ${stack ? "ex-stack" : ""}`}>
        {head && <thead><tr>{head.map((h, i) => <th key={i} scope="col">{h || <span className="vh">Item</span>}</th>)}</tr></thead>}
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row" lang={es ? "es" : undefined}>{typeof c === "string" ? <Rich>{c}</Rich> : c}</th> : <td key={j} data-l={stack && head?.[j]}>{typeof c === "string" ? <Rich>{c}</Rich> : c}</td>))}</tr>)}</tbody>
      </table>
    </div>
  );
}
/** Bloco que abre e fecha, sem fechar os vizinhos. */
export const Acc = ({ title, tag, open, children, lang, name }) => (
  <details className="ex-acc" open={open} data-name={name}><summary><span lang={lang}>{title}</span>{tag && <Tag>{tag}</Tag>}</summary><div>{children}</div></details>
);
export const Errors = ({ list }) => (
  <table className="err"><thead><tr><th scope="col">Evite</th><th scope="col">Prefira</th><th scope="col">Por quê</th></tr></thead>
    <tbody>{list.map(([a, b, c]) => <tr key={a}><td><s lang="es">{a}</s></td><td><b lang="es">{b}</b></td><td>{c}</td></tr>)}</tbody></table>
);
export const Pairs = ({ list }) => <dl className="ex-dl">{list.map(([a, b]) => <React.Fragment key={a}><dt lang="es" style={{ color: "var(--ink)" }}>{a}</dt><dd className="soft">{b}</dd></React.Fragment>)}</dl>;
export const Bars = ({ data }) => (
  <div className="ex-data" role="list" aria-label="Dados da pesquisa">{data.map(([l, n]) => <div key={l} role="listitem"><span lang="es">{l}</span><i style={{ width: `${(n / Math.max(...data.map((d) => d[1]))) * 100}%` }} aria-hidden="true" /><span>{n} %</span></div>)}</div>
);
export const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
/** Conta para trás enquanto on; usa o relógio real, para não atrasar em segundo plano. */
export function useCountdown(total, on) {
  const [left, setLeft] = useState(total);
  const end = useRef(0);
  useEffect(() => {
    if (!on) return;
    end.current = Date.now() + left * 1000;
    const t = setInterval(() => { const n = Math.max(0, Math.round((end.current - Date.now()) / 1000)); setLeft(n); if (!n) clearInterval(t); }, 500);
    return () => clearInterval(t);
  }, [on]);
  return [left, setLeft];
}
export function Timer({ seconds, label }) {
  const [on, setOn] = useState(false);
  const [left, setLeft] = useCountdown(seconds, on);
  return (
    <div className="flex flex-wrap items-center gap-4">
      <span className="ex-clock" role="timer" aria-label={label}>{mmss(left)}</span>
      <button type="button" className="btn line" onClick={() => { if (!left) { setOn(false); setLeft(seconds); } else setOn(!on); }}>{!left ? "Recomeçar" : on ? "Pausar" : left < seconds ? "Continuar" : label}</button>
      <span role="status">{!left && "O tempo acabou."}</span>
    </div>
  );
}
