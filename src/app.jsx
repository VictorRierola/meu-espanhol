import React, { useEffect, useState } from "react";
import { ProgressContext, computeStreak, useProgressStore } from "./logic/progress.js";
import { AccountContext, savedUid, useAccountStore } from "./cloud/account.js";
import { ExamsArea, ExamsDoor } from "./exames/index.jsx";
import { hasSpanishVoice, setSpeechPrefs } from "./logic/speech.js";
import { AccountPage, AccountStage, PrivacyPage } from "./pages/account.jsx";
import { ExamPage } from "./pages/exam.jsx";
import { PathPage, TheoryPage, TopicPage } from "./pages/learn.jsx";
import { LibraryPage, VerbPage, VerbsPage, VideosPage, VocabPage } from "./pages/library.jsx";
import { NotFound } from "./pages/misc.jsx";
import { Onboarding, PlacementPage } from "./pages/onboarding.jsx";
import { ClockPage, ClozeList, ClozePage, ConjugationPage, PracticePage, SessionPage } from "./pages/practice.jsx";
import { ProgressPage, SettingsPage } from "./pages/progress.jsx";
import { ListenList, ListenPage, ProduceList, ProducePage, ReadingList, ReadingPage, TalkList, TalkPage } from "./pages/skills.jsx";
import { RouteArea } from "./ruta/paginas.jsx";
import { TodayPage } from "./pages/today.jsx";
import { UnitPage } from "./pages/unit.jsx";
import { Award, BookOpen, CalendarDays, Dumbbell, Library, Target } from "./ui/icons.jsx";
import { STUDENT } from "./ui/kit.jsx";
import { to, useRoute } from "./ui/route.js";
import { VoiceContext } from "./ui/speak.jsx";

const NAV = [["hoje", "Hoje", CalendarDays], ["aprender", "Aprender", BookOpen], ["praticar", "Praticar", Dumbbell], ["exames", "Exames", Award], ["biblioteca", "Biblioteca", Library], ["progresso", "Progresso", Target]];

function screen([a, b, c, d, e]) {
  if (a === "aprender" && b === "rota") return <RouteArea parts={[c, d, e]} />;
  if (a === "hoje") return <TodayPage />;
  if (a === "aprender") return !b ? <PathPage /> : b === "teoria" ? <TheoryPage /> : b === "unidade" ? <UnitPage id={c} /> : b === "tema" ? <TopicPage id={c} unitId={d} /> : <NotFound />;
  if (a === "praticar") {
    if (!b) return <PracticePage />;
    if (b === "conjugacao") return <ConjugationPage tense={c} />;
    if (b === "lacunas") return c ? <ClozePage id={c} /> : <ClozeList />;
    if (b === "escuta") return c ? <ListenPage id={c} /> : <ListenList />;
    if (b === "conversas") return c ? <TalkPage id={c} /> : <TalkList />;
    if (b === "escrita" || b === "fala") return c ? <ProducePage kind={b} id={c} /> : <ProduceList kind={b} />;
    if (b === "relogio") return <ClockPage />;
  }
  if (a === "biblioteca") {
    if (!b) return <LibraryPage />;
    if (b === "vocabulario") return <VocabPage cat={c} />;
    if (b === "verbos") return c ? <VerbPage inf={c} /> : <VerbsPage />;
    if (b === "leituras") return c ? <ReadingPage id={c} /> : <ReadingList />;
    if (b === "videos") return <VideosPage />;
  }
  if (a === "progresso") return <ProgressPage />;
  if (a === "ajustes") return <SettingsPage />;
  if (a === "conta") return <AccountPage view={b} />;
  if (a === "privacidade") return <PrivacyPage />;
  if (a === "exames") return <ExamsArea parts={[b, c, d]} />;
  return <NotFound />;
}

/** Um erro numa tela não derruba o app nem o progresso, que já está salvo. */
class Guard extends React.Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  render() {
    if (!this.state.error) return this.props.children;
    return <main className="main"><h1>Esta tela travou</h1><p className="my-4 max-w-[55ch]">O seu progresso está salvo. Volte para Hoje ou recarregue a página. Se acontecer de novo, salve uma cópia em Ajustes.</p><a className="btn" href={to("hoje")}>Ir para Hoje</a></main>;
  }
}

export function App() {
  const store = useProgressStore(savedUid());
  const account = useAccountStore(store);
  const parts = useRoute();
  const [voice, setVoice] = useState(true);
  const p = store.progress;
  const path = parts.join("/");
  useEffect(() => { hasSpanishVoice().then(setVoice); }, []);
  useEffect(() => { if (p) setSpeechPrefs({ variant: p.settings.variant, rate: p.settings.rate }); }, [p?.settings]);
  useEffect(() => { window.scrollTo(0, 0); }, [path]);
  if (!p) return null;
  const focus = !p.settings.onboarded ? (account.enabled && (parts[0] === "conta" || parts[0] === "privacidade") ? <AccountStage parts={parts} /> : <Onboarding />) : parts[0] === "nivelamento" ? <PlacementPage /> : parts[0] === "praticar" && parts[1] === "sessao" ? <SessionPage parts={parts.slice(2)} /> : null;
  const exam = parts[0] === "praticar" && parts[1] === "prova";
  const at = ["ajustes", "conta", "privacidade"].includes(parts[0]) ? "progresso" : parts[0];
  const streak = computeStreak(p.activity, p.streakBonus);
  return (
    <AccountContext.Provider value={account}><ProgressContext.Provider value={store}><VoiceContext.Provider value={voice}>
      {focus ? <Guard key={path}>{focus}</Guard> : (
        <div className="app">
          <a href="#conteudo" className="skip" onClick={(e) => { e.preventDefault(); document.querySelector("h1")?.focus(); }}>Ir para o conteúdo</a>
          <nav className="nav" aria-label="Principal">
            <a href={to("hoje")} className="brand">Meu Espanhol <small>para {STUDENT}</small></a>
            <ul role="list">{NAV.map(([id, label, Ico]) => <li key={id}><a href={to(id)} aria-current={at === id ? "page" : undefined}><Ico size={22} aria-hidden="true" />{label}</a></li>)}</ul>
            <div className="nav-foot">{streak > 0 && <p>{streak} {streak === 1 ? "dia seguido" : "dias seguidos"}</p>}<p>Nível {p.settings.level}</p>{account.enabled && <a className="link inline-block py-1" style={{ display: "inline-block", padding: ".35rem 0", margin: 0, background: "none", color: "var(--cobalt)", fontSize: "1rem" }} href={to("conta")}>{account.user ? account.user.name || "Minha conta" : "Entrar ou criar conta"}</a>}</div>
          </nav>
          <div className={exam ? "" : "main"}><Guard key={path}>{store.saveFailed && <p role="alert" className="note note-warn mb-4">O navegador não está deixando salvar. Salve uma cópia em Ajustes antes de fechar.</p>}{exam ? <ExamPage /> : <main>{screen(parts)}<ExamsDoor at={path} /></main>}</Guard></div>
        </div>
      )}
    </VoiceContext.Provider></ProgressContext.Provider></AccountContext.Provider>
  );
}
