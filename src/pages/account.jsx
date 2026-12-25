import React, { useEffect, useRef, useState } from "react";
import { explain, useAccount } from "../cloud/account.js";
import { useApp } from "../logic/progress.js";
import { LinkRow, Modal, Page, Rows, Section } from "../ui/kit.jsx";
import { go, to } from "../ui/route.js";
import { NotFound } from "./misc.jsx";

const RULES = {
  name: (v) => (v.trim().length > 60 ? "Use até 60 caracteres." : ""),
  email: (v) => (!v.trim() ? "Escreva o seu e-mail." : /^\S+@\S+\.\S+$/.test(v.trim()) ? "" : "Escreva um e-mail completo, como ana@exemplo.com."),
  current: (v) => (v ? "" : "Escreva a sua senha."),
  fresh: (v) => (v.length >= 8 ? "" : `A senha precisa de pelo menos 8 caracteres${v ? `; esta tem ${v.length}` : ""}.`),
};
/** Campo com erro visível só depois que a pessoa saiu dele ou tentou enviar. */
function Field({ id, label, hint, rule, form, ...input }) {
  const [show, setShow] = useState(false);
  const secret = input.type === "password";
  const error = form.touched[id] ? RULES[rule](form.values[id] || "") : "";
  return (
    <div className="mb-4">
      <label htmlFor={id} className="font-semibold block">{label}</label>
      {hint && <p id={`${id}-dica`} className="soft">{hint}</p>}
      <div className="flex gap-2 items-center mt-1">
        <input {...input} id={id} name={id} className="field" type={secret && show ? "text" : input.type} value={form.values[id] || ""} style={error ? { borderColor: "var(--no)", background: "var(--no-wash)" } : undefined}
          aria-invalid={error ? "true" : "false"} aria-describedby={[hint && `${id}-dica`, error && `${id}-erro`].filter(Boolean).join(" ") || undefined}
          onChange={(e) => form.set(id, e.target.value)} onBlur={() => form.values[id] && form.touch(id)} />
        {secret && <button type="button" className="link min-h-[2.75rem] px-1 shrink-0" aria-pressed={show} aria-label={`Mostrar ${label.toLowerCase()}`} onClick={() => setShow(!show)}>{show ? "Ocultar" : "Mostrar"}</button>}
      </div>
      {error && <p id={`${id}-erro`} className="mt-1 font-semibold" style={{ color: "var(--no)" }}>Erro: {error}</p>}
    </div>
  );
}
/** Formulário: valida, envia uma vez só e mostra a resposta. */
function Form({ fields, submit, onSubmit, children, done }) {
  const [values, setValues] = useState({});
  const [touched, setTouched] = useState({});
  const [state, setState] = useState({ busy: false, error: "", ok: "" });
  const box = useRef(null);
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const form = { values, touched, set: (k, v) => setValues((o) => ({ ...o, [k]: v })), touch: (k) => setTouched((o) => ({ ...o, [k]: true })) };
  async function send(e) {
    e.preventDefault();
    if (state.busy) return;
    setTouched(Object.fromEntries(fields.map((f) => [f.id, true])));
    const bad = fields.find((f) => RULES[f.rule](values[f.id] || ""));
    if (bad) { setTimeout(() => box.current?.querySelector(`#${bad.id}`)?.focus()); return; }
    setState({ busy: true, error: "", ok: "" });
    try {
      await onSubmit(Object.fromEntries(fields.map((f) => [f.id, f.type === "password" ? values[f.id] : (values[f.id] || "").trim()])));
      if (alive.current) { setState({ busy: false, error: "", ok: done || "" }); setValues({}); setTouched({}); }
    } catch (err) { if (alive.current) setState({ busy: false, error: explain(err), ok: "" }); }
  }
  return (
    <form ref={box} noValidate onSubmit={send} className="max-w-[26rem]">
      {fields.map(({ id, ...f }, i) => <Field key={id} id={id} {...f} required={f.rule !== "name"} enterKeyHint={i === fields.length - 1 ? "done" : "next"} form={form} />)}
      <div aria-live="assertive">{state.error && <p className="note note-warn mb-4">{state.error}</p>}</div>
      <div aria-live="polite">{state.ok && <p className="note note-plain mb-4">{state.ok}</p>}</div>
      <button type="submit" className="btn" aria-disabled={state.busy}>{state.busy ? "Aguarde…" : submit}</button>
      {children}
    </form>
  );
}
const EMAIL = { id: "email", label: "E-mail", rule: "email", type: "email", autoComplete: "username", spellCheck: false };
const CURRENT = { id: "senha", label: "Senha", rule: "current", type: "password", autoComplete: "current-password" };
const FRESH = { id: "nova-senha", label: "Senha", hint: "Pelo menos 8 caracteres.", rule: "fresh", type: "password", autoComplete: "new-password" };
const Go = ({ to: href, children }) => <a className="link inline-block py-2" href={href}>{children}</a>;

const TITLES = { criar: "Criar conta", entrar: "Entrar", senha: "Recuperar a senha" };
function Gate({ view }) {
  const account = useAccount();
  const enter = () => go("hoje");
  if (view === "criar") return (
    <Form key="criar" submit="Criar conta" fields={[{ id: "nome", label: "Nome", hint: "Opcional. Aparece só para você.", rule: "name", type: "text", autoComplete: "name" }, EMAIL, FRESH]} onSubmit={(v) => account.register(v.nome, v.email, v["nova-senha"]).then(enter)}>
      <p className="mt-4">Já tem conta? <Go to={to("conta", "entrar")}>Entrar</Go></p>
      <p className="soft">Ao criar a conta, o seu progresso e os seus rascunhos ficam guardados on-line. <Go to={to("privacidade")}>Como cuidamos dos seus dados</Go></p>
    </Form>);
  if (view === "senha") return (
    <Form key="senha" submit="Enviar link" fields={[EMAIL]} done="Se houver uma conta com esse e-mail, o link chega em alguns minutos. Olhe também a caixa de spam." onSubmit={async (v) => { try { await account.recover(v.email); } catch (e) { if (e?.code !== "auth/user-not-found") throw e; } }}>
      <p className="mt-4"><Go to={to("conta", "entrar")}>Voltar para Entrar</Go></p>
    </Form>);
  return (
    <Form key="entrar" submit="Entrar" fields={[EMAIL, CURRENT]} onSubmit={(v) => account.login(v.email, v.senha).then(enter)}>
      <p className="mt-4"><Go to={to("conta", "senha")}>Esqueci a senha</Go></p>
      <p>Ainda não tem conta? <Go to={to("conta", "criar")}>Criar conta</Go></p>
    </Form>);
}
const LEAD = { criar: "É grátis. O que você já estudou neste aparelho vai junto.", entrar: "O seu progresso continua de onde parou.", senha: "Você recebe um link para escolher uma senha nova." };
const pickView = (v) => (TITLES[v] ? v : "entrar");

const STATUS = { idle: "Progresso guardado neste aparelho.", syncing: "Sincronizando…", ok: "Progresso guardado na sua conta.", offline: "Sem conexão com a conta. O progresso está guardado neste aparelho e sobe quando a conexão voltar.", full: "O servidor gratuito chegou ao limite de hoje. O progresso está guardado neste aparelho e sobe amanhã." };
function Profile() {
  const account = useAccount();
  const { progress: p } = useApp();
  const { user } = account;
  const [msg, setMsg] = useState("");
  const [open, setOpen] = useState(null);
  const [ask, setAsk] = useState(false);
  const [busy, setBusy] = useState(false);
  const mounted = useRef(true);
  useEffect(() => { mounted.current = true; if (!user.verified) account.refresh().catch(() => {}); return () => { mounted.current = false; }; }, []);
  const act = async (fn, text) => { if (busy) return; setBusy(true); try { await fn(); if (mounted.current) setMsg(text); } catch (e) { if (mounted.current) setMsg(explain(e)); } finally { if (mounted.current) setBusy(false); } };
  const leave = () => act(async () => { await account.leave(); go("conta", "entrar"); }, "");
  const Edit = ({ id, title, sub, children }) => <div className="py-4 border-b" style={{ borderColor: "var(--line)" }}><h2 className="text-lg"><button type="button" className="flex w-full justify-between gap-4 text-left min-h-[2.75rem] items-center" aria-expanded={open === id} onClick={() => { setMsg(""); setOpen(open === id ? null : id); }}><span>{title}<span className="soft block text-base font-normal [overflow-wrap:anywhere]">{sub}</span></span><span className="link text-base">{open === id ? "Fechar" : "Alterar"}</span></button></h2>{open === id && <div className="mt-3">{children}</div>}</div>;
  return (
    <Page title={user.name ? `Olá, ${user.name}` : "Minha conta"} name="Minha conta" back={to("ajustes")} backLabel="Ajustes">
      <p role="status">{STATUS[account.status]}{account.status === "offline" && <> <button type="button" className="link min-h-[2.75rem]" onClick={account.sync}>Tentar agora</button></>}</p>
      {!user.verified && <div className="note note-tip mt-4 max-w-[40rem]"><p>Confirme o seu e-mail pelo link que enviamos para <b className="[overflow-wrap:anywhere]">{user.email}</b>. É por ele que você recupera a senha.</p><button type="button" className="link min-h-[2.75rem]" onClick={() => act(account.verify, "Enviamos outro link. Olhe também a caixa de spam.")}>Enviar de novo</button></div>}
      <p role="status" className="mt-3 font-semibold">{msg}</p>
      <Section title="Dados da conta" className="mt-4">
        {Edit({ id: "n", title: "Nome", sub: user.name || "Sem nome", children: <Form key="n" submit="Salvar nome" done="Nome salvo." fields={[{ id: "nome", label: "Novo nome", rule: "name", type: "text", autoComplete: "name" }]} onSubmit={(v) => account.rename(v.nome)} /> })}
        {Edit({ id: "e", title: "E-mail", sub: user.email, children: <Form key="e" submit="Enviar confirmação" done="Abra o link que enviamos ao novo e-mail. Até lá, continua valendo o atual." fields={[{ ...EMAIL, label: "Novo e-mail", autoComplete: "email" }, { ...CURRENT, label: "Senha atual" }]} onSubmit={(v) => account.changeEmail(v.senha, v.email)} /> })}
        {Edit({ id: "s", title: "Senha", sub: "Troque quando quiser", children: <Form key="s" submit="Trocar senha" done="Senha trocada." fields={[{ ...CURRENT, label: "Senha atual" }, { ...FRESH, label: "Senha nova" }]} onSubmit={(v) => account.changePassword(v.senha, v["nova-senha"])} /> })}
      </Section>
      <div className="flex flex-wrap gap-3 mt-7"><button type="button" className="btn" aria-disabled={busy} onClick={leave}>{busy ? "Aguarde…" : "Sair"}</button><button type="button" className="btn line" style={{ color: "var(--no)" }} onClick={() => setAsk(true)}>Excluir conta</button></div>
      <p className="mt-5"><Go to={to("privacidade")}>Como cuidamos dos seus dados</Go></p>
      <Modal open={ask} onClose={() => setAsk(false)} title="Excluir a conta?">
        <p className="mb-4">Apagamos a conta, as {p.exercises.total} respostas e os rascunhos, aqui e no servidor. Não dá para desfazer.</p>
        {ask && <Form submit="Excluir para sempre" fields={[{ ...CURRENT, id: "senha-excluir", label: "Senha para confirmar" }]} onSubmit={(v) => account.remove(v["senha-excluir"]).then(() => go("conta", "criar"))} />}
      </Modal>
    </Page>
  );
}

export function AccountPage({ view }) {
  const account = useAccount();
  const v = pickView(view);
  if (!account.enabled) return <NotFound />;
  if (account.user) return <Profile />;
  return <Page title={TITLES[v]} back={to("ajustes")} backLabel="Ajustes" lead={LEAD[v]}><Gate view={v} /></Page>;
}
/** A mesma coisa para quem ainda não respondeu às perguntas iniciais: tela limpa, sem menu. */
export function AccountStage({ parts }) {
  const account = useAccount();
  const v = pickView(parts[1]);
  return <main className="main" style={{ maxWidth: "46rem", margin: "0 auto" }}>{parts[0] === "privacidade" ? <PrivacyPage /> : account.user ? <Profile /> : <Page title={TITLES[v]} back={to("hoje")} backLabel="Meu Espanhol" lead={LEAD[v]}><Gate view={v} /></Page>}</main>;
}
/** Convite discreto na tela Hoje, só para quem está sem conta. */
export function AccountNudge() {
  const account = useAccount();
  if (!account.enabled || account.user) return null;
  return <div className="mt-5"><Rows><LinkRow href={to("conta", "criar")} title="Guarde o seu progresso" sub="Crie uma conta gratuita ou entre na sua para continuar em outro aparelho" /></Rows></div>;
}
export function PrivacyPage() {
  const account = useAccount();
  const Item = ({ title, children }) => <Section title={title} className="mt-6"><div className="grid gap-2 max-w-[65ch]">{children}</div></Section>;
  if (!account.enabled) return <NotFound />;
  return (
    <Page title="Os seus dados" back={to("conta")} backLabel="Conta" lead="O que o app guarda, onde e como apagar.">
      <Item title="Sem conta"><p>O progresso, as preferências e os rascunhos ficam só no seu navegador. Nada disso é enviado.</p></Item>
      <Item title="Com conta"><p>Guardamos o e-mail, o nome que você escrever, o progresso, as preferências e os rascunhos de escrita. A senha não fica legível para ninguém: quem a protege é o Firebase, serviço do Google onde a conta e os dados ficam armazenados.</p><p>Usamos isso só para abrir o seu progresso em outros aparelhos e para recuperar a senha. Não há anúncios nem rastreamento, e não vendemos dados.</p></Item>
      <Item title="Microfone e vídeos"><p>As gravações das atividades de fala ficam no aparelho e somem ao sair da página. A lista de vídeos carrega imagens do YouTube, e o vídeo só abre quando você toca nele; aí valem as regras do YouTube.</p></Item>
      <Item title="Levar ou apagar"><p>Em <a className="link" href={to("ajustes")}>Ajustes</a> você baixa uma cópia de tudo. Em <a className="link" href={to("conta")}>Minha conta</a>, “Excluir conta” apaga a conta e os dados no servidor na hora.</p></Item>
    </Page>
  );
}
