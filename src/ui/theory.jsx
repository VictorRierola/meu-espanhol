import React, { createContext, useContext } from "react";
import { SpeakButton } from "./speak.jsx";

/** Cada arquivo de teoria reúne vários temas; a página mostra só o que foi pedido. */
export const TopicContext = createContext(null);
export function Accordion({ topic, children }) {
  return useContext(TopicContext) === topic ? <div>{children}</div> : null;
}
export function TenseCompassRow({ tiempo, para, ejemplo, claves }) {
  return (
    <div className="py-3 border-b" style={{ borderColor: "var(--line)" }}>
      <div className="flex flex-wrap items-baseline gap-x-3"><b>{tiempo}</b><span lang="es" className="text-lg" style={{ color: "var(--cobalt)" }}>{ejemplo}</span></div>
      <div>{para}</div>
      <div className="soft" lang="es">{claves}</div>
    </div>
  );
}
export function RefRow({ es, uso, ej, trad }) {
  return (
    <div className="ref">
      <div><b>{es}</b>{uso && <span className="soft block">{uso}</span>}</div>
      <div className="min-w-0">{ej && <p className="es" lang="es">{ej}</p>}{trad && <p className="tr">{trad}</p>}</div>
      {ej && <SpeakButton text={ej.replace(/ ?(→|×|vs\.) ?/g, ". ")} />}
    </div>
  );
}
