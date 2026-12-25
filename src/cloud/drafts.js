/** Rascunhos de escrita: cada conta tem os seus. Ao trocar de conta, os da anterior saem da vista. */
const EXAMS = "meu-espanhol-exames-rascunhos", OLD = "meu-espanhol-rascunho-", STASH = "meu-espanhol-rascunhos:";
const keys = () => Object.keys(localStorage).filter((k) => k === EXAMS || k.startsWith(OLD));
const ours = (k) => k === EXAMS || k.startsWith(OLD);
const parse = (s) => { try { const d = JSON.parse(s); return d && typeof d === "object" && !Array.isArray(d) ? d : {}; } catch { return {}; } };

export const readDrafts = () => { try { return Object.fromEntries(keys().sort().map((k) => [k, localStorage.getItem(k)]).filter(([, v]) => v)); } catch { return {}; } };
function put(d) { try { keys().forEach((k) => localStorage.removeItem(k)); for (const k in d) if (ours(k) && typeof d[k] === "string") localStorage.setItem(k, d[k]); } catch { /* sem espaço */ } }
export function swapDrafts(from, to) {
  try { localStorage.setItem(STASH + (from || ""), JSON.stringify(readDrafts())); put(parse(localStorage.getItem(STASH + (to || "")))); localStorage.removeItem(STASH + (to || "")); } catch { /* sem espaço */ }
}
export const dropDrafts = (scope) => { try { localStorage.removeItem(STASH + (scope || "")); } catch { /* nada a fazer */ } };
export const takeStash = (scope) => { try { return parse(localStorage.getItem(STASH + (scope || ""))); } catch { return {}; } };
export const writeDrafts = put;
/** O texto deste aparelho vale; o da nuvem preenche o que falta aqui. */
export function mergeDrafts(remote, local) {
  const out = { ...remote, ...local };
  if (remote[EXAMS] && local[EXAMS]) out[EXAMS] = JSON.stringify({ ...parse(remote[EXAMS]), ...parse(local[EXAMS]) });
  return out;
}
export const draftsText = (d) => JSON.stringify(d);
export const parseDrafts = parse;
