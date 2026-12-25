// Testes da junção de progresso entre aparelhos. Uso: node tests/juntar.mjs
import { emptyProgress, migrate } from "../src/logic/progress.js"; import { countersOf, hasStudy, merge } from "../src/cloud/merge.js"; import { DAY } from "../src/logic/dates.js";
let bad = 0; const eq = (a, b, m) => { const ok = JSON.stringify(a) === JSON.stringify(b); console.log((ok ? "ok    " : "FALHA ") + m + (ok ? "" : ` ${JSON.stringify(a)} != ${JSON.stringify(b)}`)); if (!ok) bad++; };
const P = (o) => migrate({ ...emptyProgress(), ...o }); const T = Date.now();
const base = P({ exercises: { correct: 8, total: 10 }, xp: 50, activity: { "2026-12-01": 10 } });
const a = P({ ...base, exercises: { correct: 11, total: 15 }, xp: 70, activity: { "2026-12-01": 10, "2026-12-02": 5 }, learnedVocab: ["el gato"] });
const b = P({ ...base, exercises: { correct: 10, total: 13 }, xp: 60, activity: { "2026-12-01": 11, "2026-12-02": 2 }, learnedVocab: ["la casa"], done: { "t:cafe": 1 } });
const m = merge(a, b, countersOf(base));
eq(m.exercises, { correct: 13, total: 18 }, "dois aparelhos: respostas somadas uma vez só"); eq(m.xp, 80, "pontos"); eq(m.activity, { "2026-12-01": 11, "2026-12-02": 7 }, "atividade por dia");
eq(m.learnedVocab, ["el gato", "la casa"], "palavras dos dois lados"); eq(m.done, { "t:cafe": 1 }, "atividades concluídas");
eq(merge(m, m, countersOf(m)).exercises, m.exercises, "repetir a junção não muda nada");
const old = { ease: 2.5, interval: 30, reps: 5, due: T + 20 * DAY }, fail = { ease: 2.3, interval: 1, reps: 0, due: T + DAY };
eq(merge(P({ srs: { "v:x": old } }), P({ srs: { "v:x": fail } }), null).srs["v:x"].reps, 0, "vale a revisão mais recente, mesmo que seja um erro");
const guest = P({ exercises: { correct: 3, total: 4 }, resetAt: T, settings: { ...base.settings, level: "A1", onboarded: true } }), conta = P({ ...base, settings: { ...base.settings, level: "B2", onboarded: true } });
const g = merge(conta, guest, null, { adopt: true }); eq([g.exercises.total, g.settings.level], [14, "B2"], "estudo sem conta entra na conta e mantém as preferências dela");
eq(merge(a, P({ ...emptyProgress(), resetAt: T }), countersOf(base)).exercises.total, 0, "apagar tudo vale para a conta");
eq(merge(P({ resetAt: T }), a, countersOf(base)).exercises.total, 0, "apagado em outro aparelho não volta"); eq([hasStudy(emptyProgress()), hasStudy(guest)], [false, true], "reconhece quem já estudou");
if (bad) process.exitCode = 1;
