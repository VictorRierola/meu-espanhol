import React, { useContext, useRef, useState } from "react";
import { useAccount } from "../cloud/account.js";
import { SKILL_TAXONOMY } from "../data/skills.js";
import { dayKey, daysAgo, todayKey } from "../logic/dates.js";
import { achievements, computeStreak, knownWords, skillRows, useApp } from "../logic/progress.js";
import { speak } from "../logic/speech.js";
import { Choice, Dot, Empty, Meter, Modal, Page, Rows, Section, Tag, LinkRow } from "../ui/kit.jsx";
import { go, to } from "../ui/route.js";
import { VoiceContext } from "../ui/speak.jsx";
import { DRILLS } from "../logic/engine.js";

/** Respostas por dia nos últimos 14 dias. Uma série só: o título já diz o que é. */
function ActivityChart({ activity, goal }) {
  const [sel, setSel] = useState(null);
  const days = Array.from({ length: 14 }, (_, i) => { const d = daysAgo(13 - i); return { d, n: activity[dayKey(d)] || 0 }; });
  const max = Math.max(goal * 1.25, ...days.map((x) => x.n));
  const cur = sel == null ? null : days[sel];
  const label = (x) => `${x.d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}: ${x.n} ${x.n === 1 ? "resposta" : "respostas"}`;
  return (
    <figure className="panel">
      <figcaption className="mb-3 min-h-[1.5rem]" aria-live="polite">{cur ? label(cur) : `Linha tracejada: sua meta de ${goal} por dia`}</figcaption>
      <div className="bars">
        <span className="goal" style={{ bottom: `${(goal / max) * 100}%` }} aria-hidden="true" />
        {days.map((x, i) => <button key={i} type="button" aria-label={label(x)} onMouseEnter={() => setSel(i)} onMouseLeave={() => setSel(null)} onFocus={() => setSel(i)} onBlur={() => setSel(null)}><i style={{ height: `${(x.n / max) * 100}%` }} /></button>)}
      </div>
      <div className="grid text-center soft mt-1" style={{ gridTemplateColumns: "repeat(14, 1fr)" }} aria-hidden="true">{days.map((x, i) => <span key={i} className="text-sm">{i % 2 ? x.d.getDate() : ""}</span>)}</div>
    </figure>
  );
}
const STATES = [["fraco", "Reforçar", "sun"], ["andamento", "Em andamento", ""], ["firme", "Firme", "ok"]];
export function ProgressPage() {
  const { progress: p } = useApp();
  const streak = computeStreak(p.activity, p.streakBonus);
  const rows = skillRows(p).filter((r) => r.m);
  const acc = p.exercises.total ? Math.round((p.exercises.correct / p.exercises.total) * 100) : 0;
  const ach = achievements(p, streak);
  const got = ach.filter((a) => a.got);
  const nextUp = ach.filter((a) => !a.got).sort((a, b) => b.value / b.target - a.value / a.target);
  return (
    <Page title="Progresso" aside={<a className="btn line" href={to("ajustes")}>Ajustes</a>}>
      {!p.exercises.total ? <Empty title="Seu progresso aparece aqui" action={<a className="btn" href={to("praticar", "sessao", "daily")}>Fazer a primeira lição</a>}>Depois da primeira lição você vê o que já está firme e o que precisa de reforço.</Empty> : (
        <>
          <p className="text-xl max-w-[46ch]">Você conhece <b>{knownWords(p).size} palavras</b>, respondeu <b>{p.exercises.total} exercícios</b> com {acc}% de acerto e juntou <b>{p.xp} pontos</b>. {streak > 1 ? `São ${streak} dias seguidos` : "Estude hoje e amanhã para começar uma sequência"}{p.bestStreak > streak ? `; o seu recorde é ${p.bestStreak}.` : "."}</p>
          <Section title="Respostas por dia"><ActivityChart activity={p.activity} goal={p.settings.goal} /></Section>
          <Section title="Temas">
            {STATES.map(([id, title, tone]) => {
              const list = rows.filter((r) => r.state === id).sort((a, b) => a.accuracy - b.accuracy);
              return list.length > 0 && <div key={id} className="mb-6"><p className="mb-2"><Tag tone={tone}>{title}</Tag></p><Rows>{list.map((r) => {
                const body = <><span className="grow"><span className="font-semibold block">{r.label}</span><span className="soft">{r.m.correct} de {r.m.total} certas</span></span><span className="w-24 sm:w-48"><Meter value={r.accuracy} label={`Acerto em ${r.label}`} tone={id === "firme" ? "ok" : ""} /></span></>;
                return DRILLS.some((d) => d.skill === r.id) ? <a key={r.id} className="row" href={to("praticar", "sessao", "skill", r.id)}>{body}</a> : <div key={r.id} className="row">{body}</div>;
              })}</Rows></div>;
            })}
          </Section>
        </>
      )}
      <Section title="Conquistas" more={<span className="soft">{got.length} de {ach.length}</span>}>
        <Rows>{[...got, ...nextUp].map((a) => <div key={a.id} className="row"><Dot on={a.got} /><span className="grow"><span className="font-semibold block">{a.title}</span><span className="soft">{a.what}</span></span>{!a.got && <span className="w-24 sm:w-40"><span className="soft block text-right">{a.value}/{a.target}</span><Meter value={a.value} max={a.target} label={a.title} /></span>}</div>)}</Rows>
      </Section>
      {p.examHistory.length > 0 && <Section title="Provas simuladas"><Rows>{[...p.examHistory].reverse().map((e) => <div key={e.date} className="row"><Tag>{e.level}</Tag><span className="grow">{new Date(e.date).toLocaleDateString("pt-BR")}</span><b>{e.correct} de {e.total}</b></div>)}</Rows></Section>}
    </Page>
  );
}

export function SettingsPage() {
  const app = useApp();
  const { progress: p, setSettings } = app;
  const account = useAccount();
  const s = p.settings;
  const voice = useContext(VoiceContext);
  const [ask, setAsk] = useState(false);
  const [pending, setPending] = useState(null);
  const [msg, setMsg] = useState("");
  const file = useRef(null);
  function exportData() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(p, null, 1)], { type: "application/json" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `meu-espanhol-${todayKey()}.json` });
    a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMsg("Cópia salva na pasta de downloads.");
  }
  async function read(e) {
    const f = e.target.files[0]; e.target.value = "";
    if (!f) return;
    try { const d = JSON.parse(await f.text()); if (!d || typeof d !== "object" || !("srs" in d || "learnedVocab" in d || "exercises" in d)) throw 0; setPending(d); }
    catch { setMsg("Este arquivo não é uma cópia do Meu Espanhol. Escolha o arquivo .json que você salvou aqui."); }
  }
  const Row = ({ title, children, note }) => <div className="py-5 border-b" style={{ borderColor: "var(--line)" }}><h2 className="mb-2 text-lg">{title}</h2>{children}{note && <p className="soft mt-2 max-w-[60ch]">{note}</p>}</div>;
  return (
    <Page title="Ajustes" back={to("progresso")} backLabel="Progresso">
      {account.enabled && Row({ title: "Conta", note: account.user ? "O seu progresso acompanha você em qualquer aparelho." : "Com uma conta gratuita, o progresso fica guardado e abre em qualquer aparelho.", children: account.user ? <div className="flex flex-wrap gap-3 items-center"><span className="[overflow-wrap:anywhere]">{account.user.email}</span><a className="btn line" href={to("conta")}>Gerenciar conta</a></div> : <div className="flex flex-wrap gap-3"><a className="btn" href={to("conta", "criar")}>Criar conta</a><a className="btn line" href={to("conta", "entrar")}>Entrar</a></div> })}
      {Row({ title: "Nível", note: "Define as palavras novas e a gramática da lição do dia.", children: <><Choice label="Nível" value={s.level} onChange={(level) => setSettings({ level })} options={["A1", "A2", "B1", "B2", "C1", "C2"].map((l) => [l, l])} /><button type="button" className="link min-h-[2.75rem] mt-1" onClick={() => go("nivelamento")}>Descobrir o meu nível</button></> })}
      {Row({ title: "Meta diária", children: <Choice label="Meta diária" value={s.goal} onChange={(goal) => setSettings({ goal })} options={[[10, "10 respostas"], [20, "20 respostas"], [40, "40 respostas"]]} /> })}
      {Row({ title: "Espanhol", note: s.variant === "lat" ? "Sem vosotros nas conjugações e com voz latino-americana, se houver." : "Com vosotros e voz da Espanha, se houver.", children: <Choice label="Variante" value={s.variant} onChange={(variant) => setSettings({ variant })} options={[["es", "Espanha"], ["lat", "América Latina"]]} /> })}
      {Row({ title: "Voz", note: voice ? null : "Este aparelho não tem voz em espanhol. No Windows: Configurações, Hora e idioma, Fala, Adicionar vozes. No celular: Configurações, Acessibilidade, Conversão de texto em voz. Depois reabra o app.", children: voice && <div className="flex flex-wrap gap-3 items-center"><Choice label="Velocidade" value={s.rate} onChange={(rate) => setSettings({ rate })} options={[[0.7, "Devagar"], [0.9, "Normal"], [1.05, "Rápida"]]} /><button type="button" className="btn line" onClick={() => speak("Hola, así suena mi voz en español.")}>Testar</button></div> })}
      {Row({ title: "Seus dados", note: account.user ? "O progresso está na sua conta. A cópia é uma garantia a mais. Reiniciar vale também para a conta." : "O progresso fica só neste navegador. Guarde uma cópia para trocar de aparelho.", children: <div className="flex flex-wrap gap-3"><button type="button" className="btn line" onClick={exportData}>Salvar uma cópia</button><button type="button" className="btn line" onClick={() => file.current.click()}>Restaurar uma cópia</button><input ref={file} type="file" accept="application/json,.json" className="hidden" aria-label="Arquivo da cópia" onChange={read} /></div> })}
      {Row({ title: "Recomeçar do zero", note: "Apaga todo o progresso: respostas, exercícios, palavras, módulos, provas, textos escritos e ajustes. O app volta à primeira tela.", children: <button type="button" className="btn danger" onClick={() => setAsk(true)}>Reiniciar tudo</button> })}
      <p role="status" className="mt-3 font-semibold">{msg}</p>
      <Modal open={ask} onClose={() => setAsk(false)} title="Reiniciar tudo?">
        <p>Somem {knownWords(p).size} palavras conhecidas, {p.exercises.total} respostas, os módulos feitos, os textos escritos e os ajustes. Não dá para desfazer. Se quiser guardar o progresso, salve antes uma cópia; os textos escritos não entram nela.</p>
        <div className="flex flex-wrap gap-3 mt-5"><button type="button" className="btn danger" onClick={() => { app.reset(); window.scrollTo(0, 0); }}>Reiniciar tudo</button><button type="button" className="btn line" onClick={() => setAsk(false)}>Cancelar</button></div>
      </Modal>
      <Modal open={!!pending} onClose={() => setPending(null)} title="Substituir o progresso atual?">
        <p>A cópia tem {pending?.exercises?.total || 0} respostas. O progresso deste navegador tem {p.exercises.total} e será trocado por ela.</p>
        <div className="flex flex-wrap gap-3 mt-5"><button type="button" className="btn" onClick={() => { setMsg(app.importData(pending) ? "Cópia restaurada." : "Não foi possível ler a cópia."); setPending(null); }}>Substituir</button><button type="button" className="btn line" onClick={() => setPending(null)}>Cancelar</button></div>
      </Modal>
    </Page>
  );
}
