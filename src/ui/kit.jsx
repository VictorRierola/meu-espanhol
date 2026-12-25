import React, { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Check, X } from "./icons.jsx";

/** Para quem o app foi feito. Aparece ao lado do nome. */
export const STUDENT = "Clara M.A";
export const Card = ({ children, className = "" }) => <div className={`panel ${className}`}>{children}</div>;
export const Tag = ({ children, tone = "" }) => <span className={`tag ${tone}`}>{children}</span>;
export const Meter = ({ value, max = 1, label, tone = "" }) => (
  <div className={`meter ${tone}`} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.min(value, max)}>
    <i style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
  </div>
);
export const Dot = ({ on, half, children }) => <span className={`dot ${on ? "on" : half ? "half" : ""}`} aria-hidden="true">{on ? <Check size={15} strokeWidth={3} /> : children}</span>;

/** Título da página. Recebe o foco ao navegar, para o leitor de tela anunciar a troca. */
export function Page({ title, name, back, backLabel = "Voltar", lead, aside, children }) {
  const ref = useRef(null);
  useEffect(() => { document.title = `${name || title} | Meu Espanhol`; ref.current?.focus({ preventScroll: true }); }, [name || title]);
  return (
    <>
      <header className="mb-6">
        {back && <a href={back} className="inline-flex items-center gap-1 min-h-[2.75rem] font-semibold" style={{ color: "var(--cobalt)" }}><ChevronLeft size={18} aria-hidden="true" />{backLabel}</a>}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <h1 ref={ref} tabIndex={-1}>{title}</h1>{aside}
        </div>
        {lead && <p className="soft mt-2 text-lg max-w-[60ch]">{lead}</p>}
      </header>
      {children}
    </>
  );
}
export const Section = ({ title, more, children, className = "mt-9" }) => (
  <section className={className}>
    <div className="flex items-baseline justify-between gap-3 mb-3"><h2>{title}</h2>{more}</div>
    {children}
  </section>
);
/** Linha clicável de uma lista. */
export const LinkRow = ({ href, title, sub, left, right, lang }) => (
  <a href={href} className="row">
    {left}
    <span className="grow"><span className="font-semibold block" lang={lang}>{title}</span>{sub && <span className="soft block">{sub}</span>}</span>
    {right}<ChevronRight size={18} className="soft shrink-0" aria-hidden="true" />
  </a>
);
export const Rows = ({ children }) => <ul className="rows" role="list">{React.Children.toArray(children).map((c, i) => <li key={c.key ?? i}>{c}</li>)}</ul>;
export const Sub = ({ label, children }) => <nav className="sub" aria-label={label}>{children}</nav>;
export function Choice({ label, value, onChange, options }) {
  return (
    <div role="group" aria-label={label} className="sub" style={{ margin: 0, paddingInline: 3, flexWrap: "wrap" }}>
      {options.map(([v, text]) => <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)}>{text}</button>)}
    </div>
  );
}
export function Empty({ title, children, action }) {
  return <div className="panel text-center py-10 px-6"><p className="text-xl font-bold mb-1">{title}</p><p className="soft max-w-[45ch] mx-auto">{children}</p>{action && <div className="mt-5">{action}</div>}</div>;
}
export function Modal({ open, onClose, title, children }) {
  const ref = useRef(null);
  useEffect(() => { const d = ref.current; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} closedby="any" aria-labelledby="dlg" onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}>
      <div className="flex items-start justify-between gap-4 mb-3"><h2 id="dlg">{title}</h2><button type="button" className="say -mt-2 -mr-2" aria-label="Fechar" onClick={() => ref.current.close()}><X size={20} aria-hidden="true" /></button></div>
      {children}
    </dialog>
  );
}
