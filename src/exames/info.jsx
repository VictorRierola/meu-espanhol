// Páginas de informação sobre os exames.
import React from "react";
import { useApp } from "../logic/progress.js";
import { NotFound } from "../pages/misc.jsx";
import { DoneTag } from "../pages/practice.jsx";
import { LinkRow, Page, Rows, Section, Tag } from "../ui/kit.jsx";
import { to } from "../ui/route.js";
import { ESCRITA } from "./data/escrita.js";
import { ESCUTA } from "./data/escuta.js";
import { EXAMPLES, STRATEGY } from "./data/estrategias.js";
import { GRAMATICA } from "./data/gramatica.js";
import { CCSE, CHECKED, DELE, DELE_CRITERIA, DELE_DATES, DELE_STEPS, deleScoring, MISTAKES, NATIONALITY, OTHERS, PICK, SIELE, SOURCES, VERSUS } from "./data/info.js";
import { LEITURA } from "./data/leitura.js";
import { ORAL } from "./data/oral.js";
import { THEMES, WORDS } from "./data/vocabulario.js";
import { ALL_VERBS } from "./logic/tempos.js";
import { Acc, ex, LEVELS, Own, Src, Table } from "./parts.jsx";

export const Steps = ({ list }) => <ol className="grid gap-2 list-decimal pl-6">{list.map((s) => <li key={s} className="max-w-[65ch]">{s}</li>)}</ol>;
const Bullets = ({ list }) => <ul className="grid gap-2">{list.map((s) => <li key={s} className="li max-w-[65ch]">{s}</li>)}</ul>;
const Defs = ({ list }) => <dl className="ex-dl">{list.map(([a, b]) => <React.Fragment key={a}><dt style={{ color: "var(--ink)", fontWeight: 600 }}>{a}</dt><dd className="max-w-[60ch]">{b}</dd></React.Fragment>)}</dl>;
const P = ({ children }) => <p className="max-w-[65ch] mb-3">{children}</p>;
export function Strategies({ only }) {
  return <div>{(only || ["leitura", "escuta", "escrita", "fala"]).map((k) => <Acc key={k} title={STRATEGY[k].title}><Steps list={STRATEGY[k].steps} /></Acc>)}</div>;
}
export function Example({ id }) {
  const e = EXAMPLES[id];
  return (
    <div className="panel max-w-[46rem]">
      <p className="soft">{e.intro}</p>{e.text && <p className="es my-3" lang="es">{e.text}</p>}
      <p className="font-semibold my-3" lang="es">{e.q}</p>
      <ul className="grid gap-3">{e.o.map(([o, x], i) => <li key={o}><p className="font-semibold" style={i === e.right ? { color: "var(--ok)" } : undefined}><span lang={e.right < 0 ? undefined : "es"}>{o}</span></p><p>{x}</p></li>)}</ul>
      <p className="note note-tip mt-4">{e.tip}</p><Own />
    </div>
  );
}

export function Home() {
  const { progress: p } = useApp();
  const has = (pre) => Object.keys(p.done).filter((k) => k.startsWith(`ex:${pre}`)).length;
  const row = (href, title, sub, n, total) => <LinkRow key={title} href={href} title={title} sub={sub} right={n ? <Tag tone={n >= total ? "ok" : "sun"}>{n} de {total}</Tag> : null} />;
  return (
    <Page title="Exames oficiais de espanhol" lead="O que cada certificado prova, qual serve para você e como treinar para ele.">
      <Section title="Para que você precisa do exame?" className="mt-2">
        <div className="ex-paths">{PICK.map(([goal, a, route]) => <a key={goal} href={to(...route)}><span className="font-semibold">{goal}</span><span>{a}</span></a>)}</div>
      </Section>
      <Section title="Conheça os exames">
        <Rows>
          {row(ex("dele"), "DELE", "Diploma de um nível, do A1 ao C2. Não vence.")}
          {row(ex("siele"), "SIELE", "Certificado com pontos, no computador. Vale cinco anos.")}
          {row(ex("comparar"), "DELE ou SIELE", "As diferenças, lado a lado")}
          {row(ex("ccse"), "CCSE e nacionalidade espanhola", "Não é prova de língua: trata da Constituição e da sociedade")}
          {row(ex("outros"), "Outros certificados", "CELU, escolas oficiais de idiomas e DELE escolar")}
          {row(ex("fontes"), "Fontes oficiais", `Dados conferidos em ${CHECKED}`)}
        </Rows>
      </Section>
      <Section title="Treine as provas">
        <Rows>
          {row(ex("simulado"), "Simulados com tempo", "Leitura e escuta de cada nível, e a prova CCSE")}
          {row(ex("leitura"), "Leitura", `${LEITURA.length} textos com perguntas e explicações`, has("l-"), LEITURA.length)}
          {row(ex("escuta"), "Escuta", `${ESCUTA.length} áudios lidos pela voz do aparelho`, has("o-"), ESCUTA.length)}
          {row(ex("escrita"), "Escrita", `${ESCRITA.length} tarefas com modelo e critérios`, has("w-"), ESCRITA.length)}
          {row(ex("fala"), "Fala", `${ORAL.length} tarefas com imagem, debate e conversa`, has("s-"), ORAL.length)}
        </Rows>
      </Section>
      <Section title="Estude a língua da prova">
        <Rows>
          {row(ex("gramatica"), "Gramática do A1 ao C2", `${GRAMATICA.length} aulas com erros comuns e exercícios`, has("g-"), GRAMATICA.length)}
          {row(ex("vocabulario"), "Vocabulário por tema", `${WORDS.length} entradas em ${THEMES.length} temas, com definição e uso`, has("v-"), THEMES.length)}
          {row(ex("verbos"), "Verbos e tempos", `${ALL_VERBS.length} verbos em todos os tempos`, has("vt-"), 8)}
        </Rows>
      </Section>
      <p className="ex-src mt-8 max-w-[65ch]">Este app não tem vínculo com o Instituto Cervantes nem com o SIELE. Regras e datas vêm das fontes oficiais. Textos, áudios e perguntas foram criados aqui, no estilo das provas.</p>
    </Page>
  );
}

export function DelePage({ level }) {
  if (level) return <DeleLevel level={level} />;
  return (
    <Page title="DELE" back={ex()} backLabel="Exames" lead="Diplomas de Español como Lengua Extranjera: seis provas separadas, uma para cada nível.">
      <P>O DELE certifica que você tem um nível de espanhol, do A1 ao C2. O Instituto Cervantes emite o diploma em nome do Ministério da Educação da Espanha, e ele não vence. Você se inscreve em um nível e o resultado é Apto ou No apto.</P>
      <Section title="Escolha o nível"><nav className="ex-levels" aria-label="Níveis do DELE">{LEVELS.map((l) => <a key={l} href={ex("dele", l)}>{l}</a>)}</nav></Section>
      <Section title="Quem precisa"><Bullets list={["Quem pede a nacionalidade espanhola: a partir do A2, salvo isenção.", "Quem quer um diploma sem data de validade para estudo ou trabalho.", "Quem precisa provar um nível exato. Confirme antes se a instituição aceita o DELE e qual nível pede."]} /><Src ids={["boe-jus", "ny"]} /></Section>
      <Section title="Como se pontua"><P>Do A1 ao C1: {deleScoring("B1")}</P><P>No C2: {deleScoring("C2")}</P><P>O resultado sai em cerca de dois meses.</P><Src ids={["seul"]} /></Section>
      <Section title="O que avaliam na escrita e na fala">
        <h3 className="th">Escrita</h3><Defs list={DELE_CRITERIA.escrita} /><h3 className="th">Fala</h3><Defs list={DELE_CRITERIA.oral} />
        <p className="ex-src">Resumo nosso das escalas usadas pelos avaliadores.</p>
      </Section>
      <Section title="Datas de 2027"><Table stack label="Datas do DELE em 2027" head={["Prova", "Inscrição até", "Níveis"]} rows={DELE_DATES} /><Src ids={["cal"]} /><p className="ex-src">Conferido em {CHECKED}. Confirme no centro antes de pagar: nem todos oferecem todas as datas.</p></Section>
      <Section title="Como se inscrever"><Steps list={DELE_STEPS} /></Section>
      <Section title="Uma pergunta, passo a passo"><Example id="dele" /></Section>
      <Section title="Estratégias por prova"><Strategies /></Section>
      <Section title="Erros que custam o diploma"><Defs list={MISTAKES} /></Section>
    </Page>
  );
}
const forLevel = (list, level, exam) => list.filter((x) => x.level === level && (!exam || x.exams.includes(exam)));
export function PracticeLinks({ level, exam }) {
  const { progress: p } = useApp();
  const rows = [["leitura", "Leitura", LEITURA], ["escuta", "Escuta", ESCUTA], ["escrita", "Escrita", ESCRITA], ["fala", "Fala", ORAL]].flatMap(([k, name, l]) => forLevel(l, level, exam).map((x) => <LinkRow key={x.id} href={ex(k, x.id)} title={x.title} lang="es" sub={<span lang="pt-BR">{name}: {x.kind.toLowerCase()}</span>} right={<DoneTag score={p.done[`ex:${x.id}`]} />} />));
  return <Rows>{rows}</Rows>;
}
function DeleLevel({ level }) {
  const d = DELE.find((x) => x.level === level);
  if (!d) return <NotFound />;
  const i = LEVELS.indexOf(level);
  return (
    <Page title={`DELE ${level}`} back={ex("dele")} backLabel="DELE" lead={d.sum}>
      <P>{d.who}</P>
      <Section title="As provas"><Table stack label="Provas" head={["Prova", "Duração", "O que você faz"]} rows={d.parts} /><Src ids={["seul", "berlin"]} /></Section>
      <Section title="Pontuação"><P>{deleScoring(level)}</P><Src ids={["seul"]} /></Section>
      <Section title="Em que se concentrar"><Bullets list={d.focus} />
        <p className="mt-4 flex flex-wrap gap-x-5">{GRAMATICA.filter((g) => g.level === level).map((g) => <a key={g.id} className="link inline-flex items-center min-h-[2.75rem]" href={ex("gramatica", g.id)}>{g.title}</a>)}</p></Section>
      <Section title="Treine este nível" more={<a className="link" href={ex("simulado", level)}>Fazer simulado</a>}><PracticeLinks level={level} exam="DELE" /><Own /></Section>
      <Section title="Estratégias por prova"><Strategies /></Section>
      <p className="mt-8 flex flex-wrap gap-6">{i > 0 && <a className="link" href={ex("dele", LEVELS[i - 1])}>Ver o {LEVELS[i - 1]}</a>}{i < 5 && <a className="link" href={ex("dele", LEVELS[i + 1])}>Ver o {LEVELS[i + 1]}</a>}</p>
    </Page>
  );
}
export function SielePage() {
  return (
    <Page title="SIELE" back={ex()} backLabel="Exames" lead="Uma prova única, no computador, que mede em pontos o seu nível, do A1 ao C1.">
      <P>O Servicio Internacional de Evaluación de la Lengua Española é promovido pelo Instituto Cervantes, pela Universidade Nacional Autônoma do México, pela Universidade de Salamanca e pela Universidade de Buenos Aires. Não existe reprovação: você recebe a pontuação e o nível de cada habilidade. O certificado vale cinco anos.</P>
      <Section title="Quem costuma escolher"><Bullets list={["Quem precisa do resultado logo.", "Quem não sabe em que nível está.", "Quem só precisa provar uma ou duas habilidades."]} /></Section>
      <Section title="As quatro provas"><Table stack label="Provas do SIELE" head={["Prova", "Duração", "Tarefas", "Como é"]} rows={SIELE.parts} /><Src ids={["siele", "guia-siele"]} /></Section>
      <Section title="Modalidades"><Table stack label="Modalidades" head={["Modalidade", "Inclui", "Pontos"]} rows={SIELE.modes} /><Src ids={["siele"]} /></Section>
      <Section title="Pontos mínimos por nível"><P>Cada prova vale 250 pontos.</P><Table label="Pontos mínimos por nível" head={["Nível", "Leitura", "Escuta", "Escrita", "Fala"]} rows={SIELE.bands.map((r) => r.map((c, i) => (i ? <span key={i} className="num">{c}</span> : c)))} /><Src ids={["guia-siele"]} /></Section>
      <Section title="Como se inscrever"><Steps list={SIELE.steps} /><p className="mt-3"><a className="link" href="https://siele.org" target="_blank" rel="noopener noreferrer">Ir para siele.org</a></p></Section>
      <Section title="Uma tarefa, passo a passo"><Example id="siele" /></Section>
      <Section title="Como se preparar"><Bullets list={SIELE.tips} /></Section>
      <Section title="Estratégias por prova"><Strategies /></Section>
      <Section title="Treine"><Rows><LinkRow href={ex("simulado")} title="Simulados por nível" sub="Leitura e escuta com tempo" /><LinkRow href={ex("escrita")} title="Escrita" sub="Responder a uma mensagem e dar opinião" /><LinkRow href={ex("fala")} title="Fala" sub="Fale com o cronômetro, como na gravação" /></Rows></Section>
    </Page>
  );
}
export function ComparePage() {
  return (
    <Page title="DELE ou SIELE" back={ex()} backLabel="Exames" lead="Os dois são do Instituto Cervantes. Mudam o formato, a validade e o que você recebe.">
      <Table stack label="Comparação" head={["", "DELE", "SIELE"]} rows={VERSUS} /><Src ids={["ny", "siele", "seul", "boe-jus"]} />
      <Section title="Como decidir"><Bullets list={["Pergunte primeiro a quem vai receber o certificado. A resposta dessa instituição vale mais do que qualquer comparação.", "Tem prazo curto ou não sabe o seu nível? O SIELE costuma servir melhor.", "Quer um diploma para sempre e já domina o nível? Faça o DELE.", "É para a nacionalidade espanhola? Faça o DELE A2 ou superior, além da CCSE."]} /></Section>
    </Page>
  );
}
export function CcsePage() {
  return (
    <Page title="CCSE e nacionalidade espanhola" back={ex()} backLabel="Exames" lead="Conocimientos Constitucionales y Socioculturales de España: a prova sobre o país, para quem pede a nacionalidade.">
      <div className="note note-plain max-w-[46rem]"><p className="note-h">Não é um exame de língua</p><p>O DELE prova que você fala espanhol. A CCSE prova que conhece as leis, a cultura e a vida na Espanha. Quem pede a nacionalidade pode precisar das duas.</p></div>
      <Section title="Como é a prova">
        <P>São 25 perguntas em 45 minutos. Para sair Apto é preciso acertar 15.</P>
        <Table stack label="Tarefas da CCSE" head={["Tarefa", "Perguntas", "Assunto"]} rows={CCSE.tasks} /><Src ids={["ccse-esp"]} /><p className="ex-src">As especificações públicas que encontramos são de 2017. O manual do ano traz qualquer mudança.</p>
      </Section>
      <Section title="Preço, validade e segunda chance">
        <P>O Instituto Cervantes de Bruxelas informa 85 € de inscrição. O resultado Apto vale quatro anos. O Instituto informa também uma segunda tentativa para quem não passa ou falta; confira as condições ao se inscrever.</P><Src ids={["ccse-bru", "boe-jus"]} />
      </Section>
      <Section title="Datas de 2027"><Table stack label="Datas da CCSE" head={["Prova", "Inscrição até"]} rows={CCSE.dates} /><Src ids={["cal"]} /><p className="ex-src">Conferido em {CHECKED}. Segundo o centro de Bruxelas, a CCSE só é aplicada na Espanha.</p></Section>
      <Section title="Como se inscrever"><Steps list={["Crie uma conta no portal de exames do Instituto Cervantes.", "Escolha a data, a cidade e o centro na Espanha.", "Pague a inscrição e guarde o comprovante.", "Leve ao exame o mesmo documento da inscrição."]} /><Src ids={["cal"]} /></Section>
      <Section title="O que a nacionalidade por residência exige">
        <div>{NATIONALITY.map(([t, x, s]) => <Acc key={t} title={t} open><P>{x}</P><Src ids={[s]} /></Acc>)}<Acc title="Países isentos do DELE"><P>Quem tem a nacionalidade destes países não precisa do DELE, mas precisa da CCSE: {CCSE.exempt}.</P><Src ids={["boe-jus"]} /></Acc></div>
        <p className="ex-src">Isto é informação geral, não orientação jurídica. Confirme o seu caso com o Ministério da Justiça da Espanha ou com um advogado.</p>
      </Section>
      <Section title="Uma pergunta, passo a passo"><Example id="ccse" /></Section>
      <Section title="Como se preparar"><Bullets list={CCSE.tips} /><p className="mt-5"><a className="btn" href={ex("simulado", "ccse")}>Fazer um simulado CCSE</a></p><Own /></Section>
    </Page>
  );
}
export function OthersPage() {
  return (
    <Page title="Outros certificados" back={ex()} backLabel="Exames" lead="Menos conhecidos, mas certos para alguns objetivos.">
      {OTHERS.map((o) => <Section key={o.name} title={o.name} more={<Tag>{o.place}</Tag>}><P>{o.text}</P><Defs list={o.facts} /><Src ids={[o.src]} /></Section>)}
    </Page>
  );
}
export function SourcesPage() {
  return (
    <Page title="Fontes oficiais" back={ex()} backLabel="Exames" lead={`Tudo o que é regra, data ou pontuação saiu daqui. Conferido em ${CHECKED}.`}>
      <ul className="rows" role="list">{SOURCES.map((s) => <li key={s.id}><a className="row" href={s.url} target="_blank" rel="noopener noreferrer"><span className="grow"><span className="font-semibold block">{s.title}</span><span className="soft block">{s.org}. {s.use}.</span></span></a></li>)}</ul>
      <Section title="O que é nosso"><P>Textos, áudios, perguntas, modelos, aulas e vocabulário foram escritos para este app. Seguem o estilo das provas, mas nenhum foi copiado delas nem revisado por uma banca oficial. Para ver exames reais, use os modelos em PDF que o Instituto Cervantes publica.</P></Section>
    </Page>
  );
}
