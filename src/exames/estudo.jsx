// Gramática, vocabulário e verbos.
import React, { useMemo, useState } from "react";
import { useApp } from "../logic/progress.js";
import { clean, sample, shuffle, stripAccents } from "../logic/text.js";
import { NotFound } from "../pages/misc.jsx";
import { DoneTag } from "../pages/practice.jsx";
import { Choice, Empty, LinkRow, Page, Rows, Section, Tag } from "../ui/kit.jsx";
import { SpeakButton } from "../ui/speak.jsx";
import { Activity } from "./activity.jsx";
import { GRAMATICA } from "./data/gramatica.js";
import { TENSES, VERB_THEMES } from "./data/verbos.js";
import { THEMES, WORDS } from "./data/vocabulario.js";
import { ipa } from "./logic/fonetica.js";
import { ALL_VERBS, conj, PERSONS, verbOf } from "./logic/tempos.js";
import { Acc, Errors, ex, LEVELS, Own, Rich, Table } from "./parts.jsx";
import { LevelPick } from "./pratica.jsx";

export const Theory = ({ parts }) => parts.map((p) => (
  <section key={p.h} className="mb-7"><h2 className="mb-2">{p.h}</h2>
    {p.p && <p className="max-w-[65ch] mb-3"><Rich>{p.p}</Rich></p>}
    {p.table && <Table label={p.h} head={p.table[0]} rows={p.table.slice(1)} />}
    {p.ex && <ul className="grid gap-2 mt-3">{p.ex.map(([a, b]) => <li key={a} className="flex items-center gap-2"><SpeakButton text={a} /><span><span lang="es" className="font-semibold">{a}</span><br /><span className="soft">{b}</span></span></li>)}</ul>}
  </section>));
export function GrammarList() {
  const { progress: p } = useApp();
  return <Page title="Gramática para os exames" back={ex()} backLabel="Exames" lead="Do A1 ao C2, com o que mais confunde quem fala português."><LevelPick items={GRAMATICA} render={(g) => <LinkRow key={g.id} href={ex("gramatica", g.id)} title={g.title} sub={g.lead} right={<DoneTag score={p.done[`ex:g-${g.id}`]} />} />} /></Page>;
}
export function GrammarPage({ id }) {
  const i = GRAMATICA.findIndex((x) => x.id === id), g = GRAMATICA[i], n = GRAMATICA[i + 1];
  if (!g) return <NotFound />;
  return (
    <Page title={g.title} back={ex("gramatica")} backLabel="Gramática" lead={g.lead} aside={<Tag>{g.level}</Tag>}>
      <Theory parts={g.parts} /><Section title="Erros comuns"><Errors list={g.mistakes} /></Section>
      <Section title="Pratique no estilo da prova"><Activity key={id} id={`g-${id}`} blocks={g.blocks} next={n ? <a className="link" href={ex("gramatica", n.id)}>Próxima: {n.title}</a> : <a className="link" href={ex("gramatica")}>Ver todas</a>} /></Section><Own />
    </Page>
  );
}

const norm = (s) => stripAccents(clean(s));
function Word({ w }) {
  const rows = [["Português", w.pt], ["Inglês", <span key="e" lang="en">{w.en}</span>], ["Definição", <span key="d" lang="es">{w.def}</span>], ["Gênero", w.gender], ["Plural", w.plural && <span key="p" lang={/plural|varia/.test(w.plural) ? undefined : "es"}>{w.plural}</span>], ["Sinônimos", w.syn && <span key="s" lang="es">{w.syn}</span>], ["Contrários", w.ant && <span key="a" lang="es">{w.ant}</span>], ["Combinações", w.col.length > 0 && <span key="c" lang="es">{w.col.join("; ")}</span>], ["Atenção", w.note]].filter((r) => r[1]);
  return (
    <Acc title={w.es} tag={w.level} lang="es" name={w.id}>
      <p className="flex items-center gap-2"><SpeakButton text={w.es} /><span className="soft">{ipa(w.es)}</span></p>
      <p className="flex items-center gap-2 mb-4"><SpeakButton text={w.ex} /><span><span lang="es" className="font-semibold">{w.ex}</span><br /><span className="soft">{w.exPt}</span></span></p>
      <dl className="ex-dl">{rows.map(([a, b]) => <React.Fragment key={a}><dt>{a}</dt><dd>{b}</dd></React.Fragment>)}</dl>
    </Acc>
  );
}
export function VocabHome() {
  const { progress: p } = useApp();
  const [q, setQ] = useState("");
  const [level, setLevel] = useState("");
  const k = norm(q);
  const found = k || level ? WORDS.filter((w) => (!level || w.level === level) && (!k || norm(`${w.es} ${w.pt} ${w.en}`).includes(k))) : null;
  return (
    <Page title="Vocabulário para os exames" back={ex()} backLabel="Exames" lead="Cada entrada traz definição em espanhol, pronúncia, combinações e o erro mais comum.">
      <label htmlFor="busca" className="font-semibold block mb-1">Buscar em espanhol, português ou inglês</label>
      <input id="busca" type="search" className="field mb-4" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
      <Choice label="Nível" value={level} onChange={setLevel} options={[["", "Todos"], ...LEVELS.map((l) => [l, l])]} />
      <p role="status" className="vh">{found ? `${found.length} resultados` : ""}</p>
      <div className="mt-6">{!found ? <Rows>{THEMES.map((t) => <LinkRow key={t.id} href={ex("vocabulario", t.id)} title={t.name} sub={t.words.slice(0, 3).map((w) => w.es).join("; ")} right={<DoneTag score={p.done[`ex:v-${t.id}`]} />} />)}</Rows>
        : found.length ? found.map((w) => <Word key={w.id} w={w} />) : <Empty title="Nada com essa busca">Tente a palavra sem artigo ou limpe o filtro de nível.</Empty>}</div>
      <p className="ex-src">A pronúncia segue o espanhol do centro e do norte da Espanha. Na América e no sul da Espanha, <span lang="es">z</span> e <span lang="es">ce, ci</span> soam como s.</p>
    </Page>
  );
}
export function VocabTheme({ id }) {
  const t = THEMES.find((x) => x.id === id);
  const blocks = useMemo(() => (t ? shuffle(t.words).map((w) => ({ t: "mc", q: w.def, o: [w.es, ...sample(t.words.filter((x) => x !== w && x.def !== w.def), 3).map((x) => x.es)], x: `${w.pt}. ${w.ex}` })) : []), [id]);
  if (!t) return <NotFound />;
  return (
    <Page title={t.name} back={ex("vocabulario")} backLabel="Vocabulário" lead={`${t.words.length} entradas, da mais simples à mais formal.`}>
      <div>{[...t.words].sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level)).map((w) => <Word key={w.id} w={w} />)}</div>
      <Section title="Que palavra corresponde à definição?"><Activity key={id} id={`v-${id}`} blocks={blocks} next={<a className="link" href={ex("vocabulario")}>Outro tema</a>} /></Section>
    </Page>
  );
}

const GROUPS = [["", "Todos"], ["novos", "Novos aqui"], ["irr", "Irregulares"], ["muda", "Mudam a vogal"], ["pron", "Pronominais"], ["prep", "Com preposição"], ["imp", "Impessoais"]];
export function VerbHome() {
  const { progress: p } = useApp();
  const [q, setQ] = useState("");
  const [g, setG] = useState("");
  const k = norm(q);
  const list = ALL_VERBS.filter((v) => (!k || norm(`${v.inf} ${v.pt}`).includes(k)) && (!g || (g === "novos" ? v.isNew : g === "pron" ? /se$/.test(v.inf) : v.groups.includes(g) || VERB_THEMES.some((t) => t.group === g && t.list.includes(v.inf)))));
  return (
    <Page title="Verbos e tempos" back={ex()} backLabel="Exames" lead="Como funciona cada grupo, para que serve cada tempo e a tabela completa de cada verbo.">
      <Section title="Aprenda por grupo" className="mt-2"><Rows>{VERB_THEMES.map((t) => <LinkRow key={t.id} href={ex("verbos", "tema", t.id)} title={t.title} sub={t.lead} right={<><DoneTag score={p.done[`ex:vt-${t.id}`]} /><Tag>{t.level}</Tag></>} />)}</Rows></Section>
      <Section title="Para que serve cada tempo">{TENSES.map((t) => <Acc key={t.id} title={t.name} lang="es"><p className="max-w-[60ch]">{t.use}</p><p className="flex items-center gap-2 mt-2"><SpeakButton text={t.ex[0]} /><span><span lang="es" className="font-semibold">{t.ex[0]}</span><br /><span className="soft">{t.ex[1]}</span></span></p></Acc>)}</Section>
      <Section title="Todos os verbos">
        <label htmlFor="vb" className="font-semibold block mb-1">Buscar em espanhol ou português</label><input id="vb" type="search" className="field mb-4" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
        <Choice label="Grupo" value={g} onChange={setG} options={GROUPS} /><p role="status" className="my-4 soft">{list.length} {list.length === 1 ? "verbo" : "verbos"}</p>
        {list.length ? <ul className="ex-verbs" role="list">{list.map((v) => <li key={v.inf}><a href={ex("verbos", v.inf)}><span lang="es">{v.inf}</span><span className="soft" style={{ fontWeight: 400 }}>{v.level}</span></a></li>)}</ul> : <Empty title="Nenhum verbo com essa busca">Tente o infinitivo ou escolha Todos.</Empty>}
      </Section>
    </Page>
  );
}
export function VerbTheme({ id }) {
  const i = VERB_THEMES.findIndex((x) => x.id === id), t = VERB_THEMES[i], n = VERB_THEMES[i + 1];
  if (!t) return <NotFound />;
  const more = [...new Set([...t.list, ...ALL_VERBS.filter((v) => t.group && v.groups.includes(t.group)).map((v) => v.inf)])];
  return (
    <Page title={t.title} back={ex("verbos")} backLabel="Verbos" lead={t.lead} aside={<Tag>{t.level}</Tag>}>
      <Theory parts={t.parts} />
      {more.length > 0 && <Section title="Verbos deste grupo"><ul className="ex-verbs" role="list">{more.map((v) => <li key={v}><a href={ex("verbos", v)}><span lang="es">{v}</span>{verbOf(v).prep && <span className="soft" lang="es" style={{ fontWeight: 400 }}>{verbOf(v).prep}</span>}</a></li>)}</ul></Section>}
      <Section title="Erros comuns"><Errors list={t.mistakes} /></Section>
      <Section title="Pratique no estilo da prova"><Activity key={id} id={`vt-${id}`} blocks={t.blocks} next={n ? <a className="link" href={ex("verbos", "tema", n.id)}>Próximo: {n.title}</a> : <a className="link" href={ex("verbos")}>Ver todos</a>} /></Section><Own />
    </Page>
  );
}
const DRILL = ["pres", "perf", "indef", "imperf", "fut", "cond", "subj", "subjimp", "imp", "impn"];
export function VerbOne({ inf }) {
  const v = verbOf(inf);
  const [round, setRound] = useState(0);
  const c = v && conj(v);
  const blocks = useMemo(() => {
    if (!v) return [];
    const all = DRILL.flatMap((t) => c.t[t].map((f, i) => ({ t, i, f })).filter((x) => x.f));
    return shuffle(DRILL).map((t) => sample(all.filter((x) => x.t === t), 1)[0]).filter(Boolean).slice(0, 6).map(({ t, i, f }) => {
      const T = TENSES.find((x) => x.id === t);
      return { t: "short", strict: true, q: `${inf}, ${PERSONS[i]}: ${T.name.toLowerCase()}`, a: t === "subjimp" ? [f, c.t.subjimp2[i]] : [f], x: T.use };
    });
  }, [inf, round]);
  if (!v) return <NotFound />;
  const modes = [...new Set(TENSES.map((t) => t.mode))];
  return (
    <Page title={<span lang="es">{v.inf}{v.prep ? ` ${v.prep}` : ""}</span>} name={v.inf} back={ex("verbos")} backLabel="Verbos" lead={v.pt} aside={<Tag>{v.level}</Tag>}>
      <p className="flex items-center gap-2"><SpeakButton text={v.inf} /><span className="soft">{ipa(v.inf)}</span></p>
      {v.ex && <p className="flex items-center gap-2"><SpeakButton text={v.ex} /><span><span lang="es" className="font-semibold">{v.ex}</span><br /><span className="soft">{v.exPt}</span></span></p>}
      <dl className="ex-dl mt-5"><dt>Gerúndio</dt><dd lang="es">{c.gerund}</dd><dt>Particípio</dt><dd lang="es">{c.part}</dd></dl>
      {modes.map((m) => {
        const ts = TENSES.filter((t) => t.mode === m && c.t[t.id].some(Boolean));
        return ts.length > 0 && <Section key={m} title={m}><div className="ex-tense">{ts.map((t) => (
          <div key={t.id}><h3 className="th" style={{ marginTop: 0 }} lang="es">{t.name}</h3><table><tbody>{c.t[t.id].map((f, i) => f && <tr key={i}><th scope="row" lang="es">{PERSONS[i]}</th><td lang="es"><b>{f}</b>{t.id === "subjimp" && <><br />{c.t.subjimp2[i]}</>}</td></tr>)}</tbody></table></div>))}</div></Section>;
      })}
      {c.t.anterior.some(Boolean) && <p className="ex-src">O <span lang="es">pretérito anterior</span> só aparece em textos literários.</p>}
      <Section title="Treine este verbo"><p className="soft mb-4">{/se$/.test(v.inf) ? "Escreva a forma com o pronome." : "Escreva só o verbo, sem a pessoa."} Aqui o acento conta: hablo e habló são formas diferentes.</p><Activity key={inf + round} id={`b-${inf}`} blocks={blocks} next={<button type="button" className="link min-h-[2.75rem]" onClick={() => setRound(round + 1)}>Outras formas</button>} /></Section>
    </Page>
  );
}
