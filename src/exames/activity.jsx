import React, { useMemo, useRef, useState } from "react";
import { useApp } from "../logic/progress.js";
import { checkTyped, shuffle } from "../logic/text.js";
import { ChevronDown, RotateCcw } from "../ui/icons.jsx";
import { Rich } from "./parts.jsx";

/** Itens corrigíveis de um bloco: [chave, está certo?(resposta), resposta certa, explicação]. */
export function itemsOf(b) {
  if (b.t === "mc") return [{ ok: (a) => a === b.o[0], right: b.o[0], x: b.x }];
  if (b.t === "tf") return [{ ok: (a) => a === b.a, right: b.a ? "Verdadero" : "Falso", x: b.x }];
  if (b.t === "match") return b.pairs.map(([, r], i) => ({ ok: (a) => a === r, right: r, x: b.x[i] }));
  if (b.t === "cloze") return b.gaps.map((g) => ({ ok: (a) => a === g.o[0], right: g.o[0], x: g.x }));
  if (b.t === "fill") return b.gaps.map((g) => ({ typed: g.a, ok: (a) => checkTyped(a || "", g.a) !== "no", right: g.a[0], x: g.x }));
  if (b.t === "order") return [{ ok: (a) => !!a && a.join("|") === b.items.join("|"), right: "", x: b.x }];
  return [{ typed: b.a, ok: (a) => (b.strict ? checkTyped(a || "", b.a) === "ok" : checkTyped(a || "", b.a) !== "no"), right: b.a[0], x: b.x }];
}
export const grade = (blocks, ans, pre = "") => blocks.flatMap((b, bi) => itemsOf(b).map((it, i) => it.ok(ans[`${pre}${bi}.${i}`])));

const Why = ({ items, get, single }) => (
  <div className="ex-why">{items.map((it, i) => {
    const a = get(i), ok = it.ok(a), accent = ok && it.typed && checkTyped(a, it.typed) === "accent";
    return <p key={i}>{!single && `${i + 1}. `}<b className={ok ? "ok" : "no"}>{ok ? "Certo." : a === undefined || a === "" ? "Sem resposta." : "Errado."}</b>{(!ok || accent) && it.right && <> {accent ? "Cuidado com o acento" : "Resposta"}: <b lang="es">{it.right.replace(/\.$/, "")}</b>.</>} <Rich>{it.x}</Rich></p>;
  })}</div>
);
const mark = (shown, ok) => (shown ? (ok ? "right" : "wrong") : "");

function Block({ b, id, n, ans, set, shown }) {
  const items = itemsOf(b), get = (i) => ans[`${id}.${i}`], put = (i, v) => set(`${id}.${i}`, v);
  const mix = useMemo(() => {
    if (b.t === "mc") return shuffle(b.o);
    if (b.t === "cloze") return b.gaps.map((g) => shuffle(g.o));
    if (b.t === "match") return shuffle([...new Set([...b.pairs.map((p) => p[1]), ...(b.extra || [])])]);
    if (b.t === "order") { let s = shuffle(b.items); if (s.join() === b.items.join()) s = [...s.slice(1), s[0]]; return s; }
    return null;
  }, [b]);
  const why = shown && <Why items={items} get={get} single={items.length === 1} />;
  if (b.t === "mc" || b.t === "tf") {
    const opts = b.t === "mc" ? mix.map((o) => [o, o]) : [[true, "Verdadero"], [false, "Falso"]];
    return (
      <fieldset className="ex-block"><legend lang="es">{n}. {b.q}</legend>
        <div className={`ex-opts ${b.t === "tf" ? "ex-tf" : ""}`}>{opts.map(([v, text]) => (
          <label key={text} className={`opt ${shown && items[0].ok(v) ? "right" : shown && get(0) === v ? "wrong" : get(0) === v ? "sel" : ""}`}>
            <input type="radio" name={id} checked={get(0) === v} disabled={shown} onChange={() => put(0, v)} /><span lang="es">{text}</span>
          </label>))}</div>{why}
      </fieldset>
    );
  }
  if (b.t === "short") return (
    <div className="ex-block"><label className="ex-q block" lang="es" htmlFor={`f${id}`}>{n}. {b.q}</label>
      <input id={`f${id}`} className={`field ex-in ${mark(shown, items[0].ok(get(0)))}`} style={{ maxWidth: "26rem" }} lang="es" autoComplete="off" autoCapitalize="none" spellCheck={false} value={get(0) || ""} disabled={shown} onChange={(e) => put(0, e.target.value)} />{why}</div>
  );
  const head = <legend lang="es">{n}. {b.ins}</legend>;
  if (b.t === "match") return (
    <fieldset className="ex-block">{head}
      {b.pairs.map(([left], i) => (
        <div key={i} className="ex-match"><label lang="es" htmlFor={`f${id}-${i}`}>{/^Hueco/.test(left) ? left : `${i + 1}. ${left}`}</label>
          <select id={`f${id}-${i}`} lang="es" className={`ex-in ${mark(shown, items[i].ok(get(i)))}`} disabled={shown} value={get(i) || ""} onChange={(e) => put(i, e.target.value)}><option value="">Escolha</option>{mix.map((o) => <option key={o}>{o}</option>)}</select></div>))}{why}
    </fieldset>
  );
  if (b.t === "order") {
    const list = get(0) || mix;
    const move = (i, d) => { const l = [...list]; [l[i], l[i + d]] = [l[i + d], l[i]]; put(0, l); };
    return (
      <fieldset className="ex-block">{head}
        <ol className="ex-order" role="list">{list.map((s, i) => (
          <li key={s} className={mark(shown, b.items[i] === s)}><p lang="es">{shown && !items[0].ok(get(0)) && <b>{b.items.indexOf(s) + 1}. </b>}{s}</p>
            {!shown && [[-1, "Subir", !i], [1, "Descer", i === list.length - 1]].map(([d, t, off]) => <button key={d} type="button" className="say" disabled={off} aria-label={`${t}: ${s.slice(0, 40)}`} onClick={() => move(i, d)}><ChevronDown size={20} style={d < 0 ? { transform: "rotate(180deg)" } : {}} aria-hidden="true" /></button>)}</li>))}</ol>
        {shown && !items[0].ok(get(0)) && <p className="mt-2">Os números mostram a ordem certa.</p>}{why}
      </fieldset>
    );
  }
  // cloze e fill: campos dentro do texto
  return (
    <fieldset className="ex-block">{head}
      <p className="ex-text" lang="es">{b.text.split(/\{(\d+)\}/).map((s, k) => {
        if (k % 2 === 0) return <React.Fragment key={k}>{s}</React.Fragment>;
        const i = +s - 1, p = { "aria-label": `Lacuna ${s}`, disabled: shown, value: get(i) || "", onChange: (e) => put(i, e.target.value), className: `ex-in ${mark(shown, items[i].ok(get(i)))}` };
        return b.t === "cloze"
          ? <select key={k} {...p}><option value="">({s})</option>{mix[i].map((o) => <option key={o} value={o}>{o === "Ø" ? "(nada)" : o}</option>)}</select>
          : <input key={k} {...p} placeholder={`(${s})`} size={Math.max(8, items[i].right.length + 2)} autoComplete="off" autoCapitalize="none" spellCheck={false} />;
      })}</p>{why}
    </fieldset>
  );
}
export const Blocks = ({ blocks, ans, set, shown, pre = "" }) => blocks.map((b, i) => <Block key={pre + i} b={b} id={`${pre}${i}`} n={i + 1} ans={ans} set={set} shown={shown} />);

/** Exercício completo: responder, corrigir, tentar de novo. Em branco conta como erro. */
export function Activity({ blocks, id, after, next, skills, onResult }) {
  const app = useApp();
  const [ans, setAns] = useState({});
  const [shown, setShown] = useState(false);
  const [round, setRound] = useState(0);
  const counted = useRef(false), box = useRef(null);
  const res = grade(blocks, ans), good = res.filter(Boolean).length;
  const check = () => {
    setShown(true);
    if (!counted.current) { counted.current = true; res.forEach((correct) => app.answer({ correct, skills })); }
    onResult?.(good / res.length);
    if (id) app.markDone(`ex:${id}`, good / res.length);
    setTimeout(() => box.current?.focus({ preventScroll: false }), 0);
  };
  return (
    <>
      <div key={round}><Blocks blocks={blocks} ans={ans} shown={shown} set={(k, v) => setAns((a) => ({ ...a, [k]: v }))} /></div>
      {!shown ? <button type="button" className="btn" onClick={check}>Corrigir</button> : (
        <div ref={box} tabIndex={-1} className="panel ex-end">
          <p className="text-xl font-bold">Você acertou {good} de {res.length}</p>
          <p className="soft mb-4">{good === res.length ? "Tudo certo. Passe para o próximo quando quiser." : "As explicações estão embaixo de cada pergunta."}</p>
          <div className="flex flex-wrap items-center gap-4"><button type="button" className="btn line" onClick={() => { setAns({}); setShown(false); setRound(round + 1); window.scrollTo(0, 0); }}><RotateCcw size={18} aria-hidden="true" />Tentar de novo</button>{next}</div>
        </div>)}
      {shown && after}
    </>
  );
}
