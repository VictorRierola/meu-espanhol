/** Conta e sincronização. Sem __CLOUD__ (versão de arquivo único) tudo aqui fica desligado. */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { emptyProgress, migrate } from "../logic/progress.js";
import { draftsText, dropDrafts, mergeDrafts, parseDrafts, readDrafts, swapDrafts, takeStash, writeDrafts } from "./drafts.js";
import { countersOf, hasStudy, merge } from "./merge.js";

export const CLOUD = !!__CLOUD__;
const WHO = "meu-espanhol-conta", META = "meu-espanhol-nuvem:";
const load = () => (__CLOUD__ ? import("./firebase.js") : Promise.reject(new Error("sem nuvem")));
const get = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const set = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem espaço */ } };
/** Conta aberta neste navegador, conhecida antes de o Firebase carregar. */
export const savedUid = () => (CLOUD ? get(WHO)?.uid || null : null);

const TEXT = {
  "auth/email-already-in-use": "Já existe uma conta com este e-mail. Entre com ela ou recupere a senha.",
  "auth/invalid-credential": "E-mail ou senha incorretos.", "auth/wrong-password": "Senha incorreta.", "auth/user-not-found": "E-mail ou senha incorretos.",
  "auth/invalid-login-credentials": "E-mail ou senha incorretos.",
  "auth/invalid-email": "Este e-mail não parece válido. Confira se falta alguma letra.",
  "auth/weak-password": "Senha fraca. Use pelo menos 8 caracteres.", "auth/password-does-not-meet-requirements": "Senha fraca. Use pelo menos 8 caracteres, com letras e números.",
  "auth/too-many-requests": "Muitas tentativas seguidas. Espere alguns minutos e tente de novo.", "auth/quota-exceeded": "O envio de e-mails chegou ao limite de hoje. Tente amanhã.",
  "auth/network-request-failed": "Sem conexão com a internet. Verifique e tente de novo.", unavailable: "Sem conexão com a internet. Verifique e tente de novo.",
  "auth/user-disabled": "Esta conta foi desativada.",
};
export const explain = (e) => TEXT[e?.code] || TEXT[String(e?.code || "").replace("firestore/", "")] || "Não deu certo agora. Tente de novo em alguns minutos.";
const within = (ms, p) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(Object.assign(new Error("tempo"), { code: "unavailable" })), ms))]);

export const AccountContext = createContext({ enabled: false, user: null });
export const useAccount = () => useContext(AccountContext);

export function useAccountStore(store) {
  const [user, setUser] = useState(() => (CLOUD ? get(WHO) : null));
  const [status, setStatus] = useState("idle"); // idle · syncing · ok · offline · full
  const uid = useRef(user?.uid || null);
  const meta = useRef(null);
  const api = useRef(null);
  const busy = useRef(null);
  const entering = useRef(false);
  const timer = useRef(0);
  const turn = useRef(0);
  const s = useRef(store); s.current = store;

  const saveMeta = () => uid.current && set(META + uid.current, meta.current);
  const remember = (u) => { set(WHO, u); setUser(u); };

  /** Uma sincronização: lê a nuvem, junta o que for preciso e grava numa transação só. */
  const run = useCallback(async (token) => {
    const id = uid.current, m = meta.current;
    const fire = (api.current ??= await load());
    const mine = s.current.peek(), draftsMine = readDrafts(), dirty = m.dirty || draftsText(draftsMine) !== m.drafts;
    let out, outDrafts, rev;
    await fire.transact(id, (doc) => {
      const remote = doc && migrate(parseDrafts(doc.progress)), dr = doc ? parseDrafts(doc.drafts) : {};
      // Uma gravação anterior pode ter chegado sem que a resposta voltasse: não somar de novo.
      const landed = !!m.pending && !!remote?.writes?.includes(m.pending.id);
      if (!doc) [out, outDrafts, rev] = [mine, draftsMine, 1];
      else if (doc.rev === m.rev) [out, outDrafts, rev] = [mine, draftsMine, doc.rev + (dirty ? 1 : 0)];
      else if (!dirty && m.rev) [out, outDrafts, rev] = [remote, dr, doc.rev];
      else [out, outDrafts, rev] = [merge(remote, mine, landed ? m.pending.base : m.base, { adopt: !m.rev && !landed }), mergeDrafts(dr, draftsMine), doc.rev + 1];
      if (doc && rev === doc.rev) return null;
      const write = Math.random().toString(36).slice(2, 12);
      m.pending = { id: write, base: countersOf(mine) }; saveMeta();
      return { rev, progress: JSON.stringify({ ...out, writes: [...(remote?.writes || []), write].slice(-6) }), drafts: draftsText(outDrafts) };
    });
    if (uid.current !== id || turn.current !== token) return;
    // O que foi respondido enquanto a rede trabalhava entra por cima do resultado.
    const now = s.current.peek(), changed = now !== mine;
    const typed = draftsText(readDrafts()) !== draftsText(draftsMine);
    meta.current = { rev, dirty: changed, base: countersOf(out), drafts: draftsText(outDrafts) };
    if (out !== mine) s.current.replace(changed ? merge(out, now, countersOf(mine)) : out);
    if (!typed && draftsText(outDrafts) !== draftsText(draftsMine)) writeDrafts(outDrafts);
    saveMeta();
  }, []);

  const sync = useCallback(() => {
    if (!uid.current || entering.current) return Promise.resolve();
    if (busy.current) return busy.current.then(() => (meta.current?.dirty ? sync() : undefined));
    setStatus("syncing");
    clearTimeout(timer.current); timer.current = 0;
    busy.current = within(20000, run(++turn.current)).then(() => setStatus("ok"), (e) => { turn.current++; setStatus(/resource-exhausted/.test(e?.code) ? "full" : "offline"); throw e; }).finally(() => { busy.current = null; });
    return busy.current;
  }, [run]);
  const quiet = useCallback(() => sync().catch(() => {}), [sync]);
  /** Junta várias respostas numa gravação só: poupa rede e a cota gratuita. */
  const soon = useCallback(() => { timer.current ||= setTimeout(() => { timer.current = 0; quiet(); }, 8000); }, [quiet]);

  const open = useCallback((id) => {
    const from = uid.current;
    if (from === id) return;
    clearTimeout(timer.current); timer.current = 0;
    swapDrafts(from, id);
    uid.current = id;
    meta.current = id ? get(META + id) || { rev: 0, dirty: false, base: null, drafts: "{}" } : null;
    s.current.swap(id);
    setStatus("idle");
  }, []);
  const forget = useCallback((id) => { s.current.discard(id); set(META + id, null); dropDrafts(id); }, []);

  useEffect(() => {
    if (!CLOUD) return undefined;
    if (uid.current) meta.current = get(META + uid.current) || { rev: 0, dirty: true, base: null, drafts: "{}" };
    s.current.onChange(() => { if (uid.current) { if (!meta.current.dirty) { meta.current.dirty = true; saveMeta(); } soon(); } });
    let stop = () => {};
    load().then((fire) => {
      api.current = fire;
      stop = fire.watch((u) => {
        if (entering.current) return;
        if (!u) { const id = uid.current; if (id) { const gone = !get(META + id); open(null); remember(null); if (gone) forget(id); } return; }
        open(u.uid); remember(u); quiet();
      });
    }).catch(() => setStatus("offline"));
    const wake = () => { if (document.visibilityState === "visible") quiet(); else if (meta.current?.dirty) quiet(); };
    const online = () => quiet();
    // Os rascunhos são gravados pelas telas: uma olhada de vez em quando basta.
    const look = setInterval(() => { if (uid.current && document.visibilityState === "visible" && draftsText(readDrafts()) !== meta.current.drafts) soon(); }, 6000);
    document.addEventListener("visibilitychange", wake); window.addEventListener("online", online);
    return () => { stop(); clearInterval(look); document.removeEventListener("visibilitychange", wake); window.removeEventListener("online", online); };
  }, [open, quiet, soon, forget]);

  /** Entrar ou criar conta. Primeiro lê a nuvem; só depois mexe neste aparelho.
   *  O que foi estudado sem conta passa para ela. */
  const enter = async (how) => {
    const fire = (api.current ??= await load());
    entering.current = true;
    let u;
    try {
      u = await how(fire);
      const known = !!get(META + u.uid);
      let doc = null;
      if (!known) {
        try { await within(20000, fire.transact(u.uid, (d) => { doc = d; return null; })); }
        catch (e) { await fire.logout().catch(() => {}); throw e; }
      }
      const guest = s.current.peek(), text = readDrafts();
      open(u.uid);
      if (!known) {
        const remote = doc ? migrate(parseDrafts(doc.progress)) : emptyProgress(), drafts = doc ? parseDrafts(doc.drafts) : {};
        meta.current = { rev: doc?.rev || 0, dirty: !doc, base: countersOf(remote), drafts: draftsText(drafts) };
        s.current.replace(remote); writeDrafts(drafts);
      }
      if (hasStudy(guest)) { s.current.replace(merge(s.current.peek(), guest, null, { adopt: true })); meta.current.dirty = true; }
      writeDrafts(mergeDrafts(text, readDrafts()));
      saveMeta();
      // Já está gravado na conta deste aparelho: a cópia sem dono pode sair.
      s.current.discard(null); dropDrafts(null);
      remember(u);
    } finally { entering.current = false; }
    quiet();
    return u;
  };
  const leave = async () => {
    const id = uid.current;
    await within(8000, sync().then(() => (meta.current?.dirty ? sync() : undefined))).catch(() => {});
    const clean = !meta.current.dirty && draftsText(readDrafts()) === meta.current.drafts;
    entering.current = true;
    try { await api.current.logout(); open(null); remember(null); if (clean) forget(id); } finally { entering.current = false; }
    return clean;
  };
  const remove = async (password) => {
    const id = uid.current;
    entering.current = true;
    try { await busy.current?.catch(() => {}); await api.current.remove(password); open(null); remember(null); forget(id); } finally { entering.current = false; }
  };
  return {
    enabled: CLOUD, user, status, sync: quiet, leave, remove,
    register: (name, email, password) => enter((f) => f.register(name, email, password)),
    login: (email, password) => enter((f) => f.login(email, password)),
    recover: async (email) => (api.current ??= await load()).recover(email),
    verify: () => api.current.verify(),
    refresh: async () => { const u = await api.current.refresh(); if (u) remember(u); return u; },
    rename: async (name) => remember(await api.current.rename(name)),
    changePassword: (a, b) => api.current.changePassword(a, b),
    changeEmail: (p, e) => api.current.changeEmail(p, e),
  };
}
