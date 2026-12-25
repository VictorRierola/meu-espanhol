// Procura coisas que se cobrem ou se encostam. Uso: node tests/sobreposicao.mjs <largura> <curso|resto|exames>
import fs from "node:fs"; import { launch, open, goTo, URL0, sample } from "./lib.mjs";
import { UNITS } from "../src/data/units.js"; import { TOPICS } from "../src/data/topics.js"; import { SCENARIOS } from "../src/data/scenarios.js"; import { ler } from "../src/ruta/leitor.js";
import { LEITURA } from "../src/exames/data/leitura.js"; import { ESCUTA } from "../src/exames/data/escuta.js"; import { ESCRITA } from "../src/exames/data/escrita.js"; import { ORAL } from "../src/exames/data/oral.js"; import { GRAMATICA } from "../src/exames/data/gramatica.js"; import { THEMES } from "../src/exames/data/vocabulario.js"; import { NEW_VERBS, VERB_THEMES } from "../src/exames/data/verbos.js";
import { READINGS } from "../src/data/readings.js"; import { LISTENING_BANK } from "../src/data/listening.js"; import { CLOZE_TEXTS } from "../src/data/cloze.js"; import { WRITING_BANK } from "../src/data/writing.js"; import { SPEAKING_BANK } from "../src/data/speaking.js"; import { CATEGORIES } from "../src/data/vocab.js"; import { VERBS } from "../src/data/verbs.js"; import { REFLEXIVE_VERBS } from "../src/data/verbs-reflexivos.js";
const L = ["A1", "A2", "B1", "B2", "C1", "C2"], E = encodeURIComponent;
const MODS = (await Promise.all(L.map(async (l) => ler((await import(`../src/ruta/data/${l.toLowerCase()}.js`)).default, l)))).flat().map((m) => m.id);
const src = fs.readFileSync(new URL("./screens.mjs", import.meta.url), "utf8"); const base = new Function("E", "return " + src.match(/const base = (\[.*\]);/)[1])(E);
export const CURSO = [...base, "aprender/rota", ...L.flatMap((l) => ["aprender/rota/" + l, "aprender/rota/avaliacao/" + l]), "aprender/rota/modulo/a1-sons/avaliacao", ...MODS.map((m) => "aprender/rota/modulo/" + m), ...UNITS.map((u) => "aprender/unidade/" + u.id), ...TOPICS.map((t) => "aprender/tema/" + t.id), ...SCENARIOS.map((s) => "praticar/conversas/" + s.id)];
export const RESTO = [...READINGS.map((x) => "biblioteca/leituras/" + x.id), ...LISTENING_BANK.map((x) => "praticar/escuta/" + x.id), ...CLOZE_TEXTS.map((x) => "praticar/lacunas/" + x.id), ...WRITING_BANK.map((x) => "praticar/escrita/" + x.id), ...SPEAKING_BANK.map((x) => "praticar/fala/" + x.id), ...CATEGORIES.map((c) => "biblioteca/vocabulario/" + E(c)), ...[...VERBS, ...REFLEXIVE_VERBS].map((v) => "biblioteca/verbos/" + E(v.inf))];
const ids = (p, l) => l.map((x) => `exames/${p}/${x.id}`);
export const EXAMES = [...["", "dele", "siele", "comparar", "ccse", "outros", "fontes", "leitura", "escuta", "escrita", "fala", "simulado", "simulado/ccse", "gramatica", "vocabulario", "verbos", "verbos/gustar", "verbos/ser", ...L.map((l) => "dele/" + l), ...L.map((l) => "simulado/" + l)].map((x) => "exames/" + x), ...ids("leitura", LEITURA), ...ids("escuta", ESCUTA), ...ids("escrita", ESCRITA), ...ids("fala", ORAL), ...ids("gramatica", GRAMATICA), ...ids("vocabulario", THEMES), ...ids("verbos/tema", VERB_THEMES), ...NEW_VERBS.map((v) => "exames/verbos/" + v.inf)];

/** Mede a tinta de cada texto e a caixa de cada controle; devolve os pares que se cobrem. */
export function medir() {
  const out = [], cv = document.createElement("canvas").getContext("2d"), dlg = document.querySelector("dialog[open]");
  const root = dlg || document.querySelector("#root"), fixed = (e) => { for (; e && e !== root; e = e.parentElement) { const p = getComputedStyle(e).position; if (p === "fixed" || (p === "sticky" && !e.matches("nav.nav"))) return true; } return false; };
  const items = [], name = (e) => (e.tagName.toLowerCase() + (e.className && typeof e.className === "string" ? "." + e.className.trim().split(/\s+/).slice(0, 2).join(".") : ""));
  const skip = (e) => e.closest(".vh,.mark,[hidden],.skip,option,script,style,noscript") || getComputedStyle(e).visibility === "hidden" || (e.closest("details:not([open])") && !e.closest("summary"));
  const clip = (e, r) => { let { left: l, right: rt, top: t, bottom: b } = r; for (let p = e.parentElement; p && p !== root; p = p.parentElement) { const c = getComputedStyle(p); if (c.overflowX !== "visible") { const q = p.getBoundingClientRect(); l = Math.max(l, q.left); rt = Math.min(rt, q.right); t = Math.max(t, q.top); b = Math.min(b, q.bottom); } } return { l, r: rt, t, b }; };
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) {
    const e = n.parentElement; if (!n.data.trim() || skip(e) || e.closest("svg")) continue;
    const c = getComputedStyle(e); cv.font = `${c.fontStyle} ${c.fontWeight} ${c.fontSize} ${c.fontFamily}`; const m = cv.measureText(n.data.trim());
    const g = document.createRange(); g.selectNodeContents(n);
    for (const r of g.getClientRects()) { if (r.width < 2) continue; const h = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent, base = r.top + (r.height - h) / 2 + m.fontBoundingBoxAscent; items.push({ e, k: "texto", s: n.data.trim().slice(0, 28), ...clip(e, { left: r.left, right: r.right, top: base - m.actualBoundingBoxAscent, bottom: base + m.actualBoundingBoxDescent }) }); }
  }
  for (const e of root.querySelectorAll("button,input,select,textarea,a.btn,a.row,.panel,.note,.opt,.tag,.meter,.dot,svg:not(button svg, .field + svg, :has(+ .field)),table,.bubble,summary")) { if (skip(e)) continue; const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue; items.push({ e, k: "caixa", s: name(e) + " " + (e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 22), ...clip(e, r) }); }
  const vis = items.filter((x) => x.r - x.l > 1 && x.b - x.t > 1 && !fixed(x.e)).sort((a, b) => a.t - b.t);
  for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) {
    const a = vis[i], b = vis[j]; if (b.t > a.b + 6) { if (b.t > a.b + 400) break; continue; } if (a.e === b.e || a.e.contains(b.e) || b.e.contains(a.e)) continue;
    const x = Math.min(a.r, b.r) - Math.max(a.l, b.l), y = Math.min(a.b, b.b) - Math.max(a.t, b.t);
    if (x > 1.5 && y > 1.5) out.push(`COBRE ${Math.round(x)}x${Math.round(y)} [${a.s}] / [${b.s}]`);
    else if (x > 1.5 && y > -4 && (a.k === "caixa" || b.k === "caixa") && !a.e.closest(".rows,.keys,table,.ex-table,.conj,ul.week") && !(a.e.matches(".tag,.meter") || b.e.matches(".tag,.meter"))) { const bg = (z) => z.k === "texto" || z.e.matches(".panel,.note,.opt,.btn,.listen-big,.field,input:not([type=radio]):not([type=checkbox]),select,textarea,.bubble"); if (bg(a) && bg(b)) out.push(`ENCOSTA ${Math.round(-y)}px [${a.s}] / [${b.s}]`); }
  }
  // Texto que sai da sua própria caixa.
  for (const a of items) if (a.k === "texto") { const p = a.e.closest("button:not(.link),.btn,.opt,.panel,.note,.tag,.bubble,.dot"); if (p) { const r = p.getBoundingClientRect(); if (a.r > r.right + 1.5 || a.l < r.left - 1.5 || a.b > r.bottom + 1.5 || a.t < r.top - 1.5) out.push(`SAI [${a.s}] de ${name(p)}`); } }
  // Texto cortado por reticências ou overflow.
  for (const e of root.querySelectorAll("*")) { if (skip(e) || e.closest("svg")) continue; const c = getComputedStyle(e); if (c.overflowX === "hidden" && e.scrollWidth > e.clientWidth + 2 && e.innerText?.trim() && !e.querySelector(".mark")) out.push(`CORTA ${name(e)}`); }
  return [...new Set(out)];
}
/** O que fica preso na tela (menu, veredito, barra) não pode esconder o fim da página. */
export async function fim(page) {
  return page.evaluate(async () => { scrollTo(0, 1e6); await new Promise((r) => setTimeout(r, 30)); const bars = [...document.querySelectorAll(".nav,.verdict,.gloss")].filter((e) => !e.hidden && e.getBoundingClientRect().height && getComputedStyle(e).position !== "static" && e.getBoundingClientRect().width > innerWidth * .6); const o = [];
    for (const e of document.querySelectorAll("#root button,#root a,#root input,#root p")) { if (bars.some((b) => b.contains(e)) || e.closest("[hidden],.vh,.skip") || (e.closest("details:not([open])") && !e.closest("summary"))) continue; const r = e.getBoundingClientRect(); if (!r.height || r.bottom < 0) continue; for (const b of bars) { const q = b.getBoundingClientRect(); if (r.bottom > q.top + 2 && r.top < q.bottom) o.push(`FIM coberto por ${b.className}: ${(e.textContent || "").slice(0, 30)}`); } } scrollTo(0, 0); return [...new Set(o)].slice(0, 3); });
}
if (process.argv[1]?.endsWith("sobreposicao.mjs")) {
  const w = Number(process.argv[2]) || 375, which = process.argv[3] || "curso", b = await launch(), found = new Map(); let n = 0;
  const add = (r, l) => l.forEach((x) => { const k = x.replace(/\d+x\d+/, "").replace(/\d+px/, ""); if (!found.has(k)) found.set(k, { x, at: [] }); found.get(k).at.push(r); });
  const [k, de] = (process.argv[4] || "1/1").split("/").map(Number);
  const { page } = await open(b, { width: w, height: w < 700 ? 740 : 860 });
  for (const r of (which === "exames" ? EXAMES : which === "resto" ? RESTO : CURSO).filter((_, i) => i % de === k - 1)) { try { await goTo(page, r); } catch (e) { add(r, ["ABRIR " + e.message.slice(0, 60)]); continue; } n++; await page.addStyleTag({ content: ".long{content-visibility:visible!important}" }); await page.evaluate(() => document.fonts.ready); add(r, await page.evaluate(medir)); add(r, await fim(page)); }
  await b.close(); console.log(`${w} ${which}: ${n} telas, ${found.size} achados`); for (const { x, at } of [...found.values()].slice(0, 70)) console.log(`${x}  <- ${at[0]}${at.length > 1 ? ` +${at.length - 1}` : ""}`); process.exitCode = found.size ? 1 : 0;
}
