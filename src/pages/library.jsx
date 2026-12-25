import React, { useMemo, useState } from "react";
import { CATEGORY_ORDER, adjRank, numberRank } from "../data/order.js";
import { LEVELS } from "../data/units.js";
import { REFLEXIVE_VERBS } from "../data/verbs-reflexivos.js";
import { VERBS } from "../data/verbs.js";
import { VIDEOS, VIDEO_CATEGORIES } from "../data/videos.js";
import { VOCAB } from "../data/vocab.js";
import { READINGS } from "../data/readings.js";
import { knownWords, useApp } from "../logic/progress.js";
import { NO_IMPERATIVE, PERSONS, TENSES, TENSE_BY_ID, VOSOTROS, examplesFor, imperativeExamples, imperativoAfirmativo, imperativoNegativo, isGustarLike, ptImperativo } from "../logic/tenses.js";
import { stripAccents } from "../logic/text.js";
import { Check, Search } from "../ui/icons.jsx";
import { Choice, Empty, LinkRow, Meter, Page, Rows, Section, Tag } from "../ui/kit.jsx";
import { to } from "../ui/route.js";
import { SpeakButton } from "../ui/speak.jsx";
import { VideoCard } from "../views/video-card.jsx";
import { NotFound } from "./misc.jsx";

const norm = (s) => stripAccents(s.toLowerCase());
const BY_CAT = {};
VOCAB.forEach((v) => (BY_CAT[v.cat] ??= []).push(v));
for (const c in BY_CAT) BY_CAT[c].sort((a, b) => (c === "Números" ? numberRank(a.fr) - numberRank(b.fr) : c === "Adjetivos" ? adjRank(a.fr) - adjRank(b.fr) : 0) || LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || a.fr.localeCompare(b.fr, "es"));

const ICON = Object.fromEntries(Object.entries(BY_CAT).map(([c, l]) => [c, l.find((v) => v.emoji)?.emoji || "💬"]));
function SearchBox({ value, onChange, label }) {
  return <div className="relative max-w-[34rem]"><Search size={20} aria-hidden="true" className="soft" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} /><input type="search" className="field" style={{ paddingLeft: "2.8rem" }} aria-label={label} placeholder={label} value={value} onChange={(e) => onChange(e.target.value)} /></div>;
}
export function LibraryPage() {
  const { progress: p } = useApp();
  const known = knownWords(p).size;
  return (
    <Page title="Biblioteca" lead="Tudo para consultar, com áudio.">
      <Rows>
        <LinkRow href={to("biblioteca", "vocabulario")} title="Vocabulário" sub={`${VOCAB.length} palavras e expressões por tema. Você conhece ${known}.`} />
        <LinkRow href={to("biblioteca", "verbos")} title="Verbos" sub={`${VERBS.length} verbos conjugados em ${TENSES.length} tempos, com frases`} />
        <LinkRow href={to("biblioteca", "leituras")} title="Leituras" sub={`${READINGS.length} textos com perguntas`} />
        <LinkRow href={to("biblioteca", "videos")} title="Vídeos" sub={`${VIDEOS.length} aulas do YouTube escolhidas por tema`} />
        <LinkRow href={to("aprender", "teoria")} title="Teoria" sub="Gramática, tempos, comunicação e pronúncia" />
      </Rows>
    </Page>
  );
}

const WordRow = React.memo(function WordRow({ v, known, onToggle }) {
  const [open, setOpen] = useState(false);
  const examples = v.examples?.length ? v.examples.map((e) => ({ es: e.fr, pt: e.es })) : v.ex ? [{ es: v.ex, pt: v.exEs }] : [];
  return (
    <div className="long">
      <div className="row !gap-1">
        <button type="button" className="grow flex items-center gap-3 text-left min-h-[2.75rem]" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span aria-hidden="true" className="text-xl min-w-7 whitespace-nowrap text-center shrink-0">{v.emoji}</span>
          <span className="min-w-0 [overflow-wrap:anywhere]"><span lang="es" className="font-semibold block">{v.fr}</span><span className="soft block">{v.es}</span></span>
        </button>
        <SpeakButton text={v.fr} />
        <button type="button" className="min-h-[2.75rem] px-3 rounded-lg font-semibold inline-flex items-center gap-1" style={known ? { color: "var(--ok)", background: "var(--ok-wash)" } : { color: "var(--cobalt)" }} aria-pressed={known} aria-label={`Já sei: ${v.fr}`} onClick={() => onToggle(v.fr)}>{known && <Check size={16} aria-hidden="true" />}Já sei</button>
      </div>
      {open && <div className="px-5 pb-4 sm:pl-16 grid gap-2">
        <p className="soft">Nível {v.level}{v.ph && <>, lê-se mais ou menos [{v.ph}]</>}</p>
        {examples.map((e) => <div key={e.es} className="flex justify-between gap-2"><div><p lang="es" className="es">{e.es}</p><p className="tr">{e.pt}</p></div><SpeakButton text={e.es} /></div>)}
      </div>}
    </div>
  );
});
export function VocabPage({ cat }) {
  const { progress: p, toggleWord } = useApp();
  const [q, setQ] = useState("");
  const [level, setLevel] = useState("");
  const known = useMemo(() => knownWords(p), [p.srs, p.learnedVocab]);
  const query = norm(q.trim());
  const pool = cat ? BY_CAT[cat] : VOCAB;
  const hits = useMemo(() => (!pool ? [] : pool.filter((v) => (!level || v.level === level) && (!query || norm(v.fr).includes(query) || norm(v.es).includes(query)))
    .sort((a, b) => (query ? score(a, query) - score(b, query) : 0))), [query, level, cat]);
  if (cat && !pool) return <NotFound />;
  const showList = cat || query;
  return (
    <Page title={cat || "Vocabulário"} back={cat ? to("biblioteca", "vocabulario") : to("biblioteca")} backLabel={cat ? "Vocabulário" : "Biblioteca"}
      aside={cat && <a className="btn" href={to("praticar", "sessao", "cat", cat)}>Praticar estas palavras</a>}
      lead={cat ? `${pool.filter((v) => known.has(v.fr)).length} de ${pool.length} conhecidas. Toque numa palavra para ver exemplos.` : null}>
      <SearchBox value={q} onChange={setQ} label={cat ? "Buscar neste tema" : "Buscar em espanhol ou português"} />
      {showList && <div className="my-4"><Choice label="Nível" value={level} onChange={setLevel} options={[["", "Todos"], ...LEVELS.filter((l) => pool.some((v) => v.level === l)).map((l) => [l, l])]} /></div>}
      {!showList ? (
        <div className="mt-6"><Rows>{CATEGORY_ORDER.filter((c) => BY_CAT[c]).map((c) => {
          const n = BY_CAT[c].filter((v) => known.has(v.fr)).length;
          return <LinkRow key={c} href={to("biblioteca", "vocabulario", c)} title={c} left={<span aria-hidden="true" className="text-2xl w-8 text-center">{ICON[c]}</span>} right={<span className="w-24 sm:w-40"><span className="soft block text-right">{n}/{BY_CAT[c].length}</span><Meter value={n} max={BY_CAT[c].length} label={`Palavras conhecidas de ${c}`} /></span>} />;
        })}</Rows></div>
      ) : hits.length ? <ul className="rows" role="list">{hits.slice(0, 150).map((v) => <li key={v.fr}><WordRow v={v} known={known.has(v.fr)} onToggle={toggleWord} /></li>)}{hits.length > 150 && <li className="row soft">Mostrando 150 de {hits.length}. Escreva mais letras para afinar.</li>}</ul>
        : <div className="mt-4"><Empty title="Nada encontrado">Confira a escrita ou busque pela palavra em português.</Empty></div>}
    </Page>
  );
}
const score = (v, q) => (norm(v.fr) === q || norm(v.es) === q ? 0 : norm(v.fr).replace(/^(el|la|los|las) /, "").startsWith(q) || norm(v.es).startsWith(q) ? 1 : 2);

export function VerbsPage() {
  const { progress: p } = useApp();
  const [q, setQ] = useState("");
  const [level, setLevel] = useState(p.settings.level === "C2" ? "C1" : p.settings.level || "A1");
  const query = norm(q.trim());
  const all = [...VERBS, ...REFLEXIVE_VERBS.filter((r) => !VERBS.some((v) => v.inf === r.inf))];
  const list = all.filter((v) => (query ? norm(v.inf).includes(query) || norm(v.es).includes(query) || Object.values(v.forms).some((f) => norm(f) === query) : v.level === level));
  return (
    <Page title="Verbos" back={to("biblioteca")} backLabel="Biblioteca">
      <SearchBox value={q} onChange={setQ} label="Buscar verbo, tradução ou forma" />
      {!query && <div className="my-4"><Choice label="Nível" value={level} onChange={setLevel} options={LEVELS.filter((l) => VERBS.some((v) => v.level === l)).map((l) => [l, l])} /></div>}
      <div className="mt-4">{list.length ? <Rows>{list.map((v) => <LinkRow key={v.inf} href={to("biblioteca", "verbos", v.inf)} title={v.inf} lang="es" sub={v.es} right={p.learnedVerbs.includes(v.inf) || p.srs["b:" + v.inf]?.reps >= 2 ? <Tag tone="ok">Já sei</Tag> : null} />)}</Rows> : <Empty title="Nenhum verbo encontrado">Tente o infinitivo, como hablar, ou a tradução.</Empty>}</div>
    </Page>
  );
}
export function VerbPage({ inf, tense: initial }) {
  const { progress: p, toggleVerb } = useApp();
  const full = VERBS.find((x) => x.inf === inf);
  const v = full || REFLEXIVE_VERBS.find((x) => x.inf === inf);
  const [tense, setTense] = useState(initial || "present");
  if (!v) return <NotFound />;
  const t = TENSE_BY_ID[tense];
  const lat = p.settings.variant === "lat";
  const known = p.learnedVerbs.includes(inf);
  const imp = tense === "imperativo";
  const forms = imp ? null : t.forms(v);
  const pts = imp ? null : t.pt(v);
  const ex = imp ? null : examplesFor(v, tense);
  const ie = imperativeExamples(v);
  const noImp = NO_IMPERATIVE.includes(inf);
  return (
    <Page title={<span lang="es">{inf}</span>} name={inf} back={to("biblioteca", "verbos")} backLabel="Verbos" lead={v.es}
      aside={<div className="flex gap-2"><SpeakButton text={inf} size={24} /><button type="button" className="btn line" aria-pressed={known} onClick={() => toggleVerb(inf)}>{known && <Check size={18} aria-hidden="true" />}Já sei</button></div>}>
      <Choice label="Tempo verbal" value={tense} onChange={setTense} options={TENSES.map((x) => [x.id, x.label])} />
      <div className="grid gap-8 mt-6 lg:grid-cols-[1fr_1.2fr]">
        <div>
          {imp ? (noImp ? <p className="note note-plain">Este verbo não se usa para dar ordens.</p> : (
            <table className="conj"><caption className="text-left font-bold mb-2">Com tú</caption><tbody>
              <tr><th scope="row">sim</th><td lang="es">{imperativoAfirmativo(v)}<small lang="pt-BR">{ptImperativo(v)}</small></td><td className="w-10"><SpeakButton text={imperativoAfirmativo(v)} /></td></tr>
              <tr><th scope="row">não</th><td lang="es">no {imperativoNegativo(v)}<small lang="pt-BR">não {ptImperativo(v)}</small></td><td><SpeakButton text={`no ${imperativoNegativo(v)}`} /></td></tr>
            </tbody></table>)) : (
            <table className="conj"><caption className="text-left font-bold mb-2">{t.label}</caption><tbody>
              {PERSONS.map((person, i) => (lat && i === VOSOTROS) || !forms[i] ? null : (
                <tr key={person}><th scope="row" lang="es">{isGustarLike(v) ? ["a mí", "a ti", "a él, a ella", "a nosotros", "a vosotros", "a ellos"][i] : person}</th><td lang="es">{forms[i]}<small lang="pt-BR">{tense === "present" && v.esForms ? Object.values(v.esForms)[i] : pts[i]}</small></td><td className="w-10"><SpeakButton text={forms[i]} /></td></tr>
              ))}
            </tbody></table>)}
          <div className="flex flex-wrap gap-3 mt-5">{full && !(imp && noImp) && <a className="btn" href={to("praticar", "sessao", "tense", tense, inf)}>Praticar {inf.replace(/ \(.*/, "")}</a>}<a className="link py-3" href={to("aprender", "tema", t.topic)}>Quando usar este tempo</a></div>
        </div>
        <div>
          <h2 className="mb-2">Em frases</h2>
          {(imp ? (noImp || !ie ? [] : [ie.aff, ie.neg]) : ex.length ? ex.filter((_, i) => !(lat && i === VOSOTROS)) : v.ex && tense === "present" ? [{ es: v.ex, pt: v.exEs }] : []).map((e) => <div key={e.es} className="flex justify-between gap-2 py-2.5 border-b" style={{ borderColor: "var(--line)" }}><div><p lang="es" className="es">{e.es}</p><p className="tr">{e.pt}</p></div><SpeakButton text={e.es} /></div>)}
          {!imp && !ex.length && tense !== "present" && <p className="soft">Ainda não há frases para este verbo neste tempo.</p>}
        </div>
      </div>
    </Page>
  );
}
const CAT_PT = { Pronunciación: "Fonética", "Comprensión auditiva": "Compreensão auditiva", Conversación: "Conversa", "Errores frecuentes": "Erros frequentes", "Español cotidiano": "Espanhol do dia a dia", "Español para extranjeros": "Cursos" };
export const videoCat = (c) => CAT_PT[c] || c;
export function VideosPage() {
  const [cat, setCat] = useState("Gramática");
  const cats = [...new Set(VIDEO_CATEGORIES.map(videoCat))];
  return (
    <Page title="Vídeos" back={to("biblioteca")} backLabel="Biblioteca" lead="Aulas de professores no YouTube. Precisam de internet.">
      <Choice label="Tema" value={cat} onChange={setCat} options={cats.map((c) => [c, c])} />
      <div className="grid gap-6 mt-6 sm:grid-cols-2 lg:grid-cols-3">{VIDEOS.filter((v) => videoCat(v.category) === cat).map((v) => <VideoCard key={v.id} video={v} />)}</div>
    </Page>
  );
}
