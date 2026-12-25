const pad = (n) => String(n).padStart(2, "0");
export const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const todayKey = () => dayKey(new Date());
/** Dia a `n` dias de hoje, ao meio-dia para não tropeçar no horário de verão. */
export function daysAgo(n) { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - n); return d; }
export const DAY = 86400000;
/** Início do dia local: a revisão fica disponível o dia inteiro, não na hora exata. */
export function startOfDay(ts) { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); }
