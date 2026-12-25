// Abre todas as telas da seção de exames. Uso: node tests/exames-telas.mjs <375|768|1280> [--shots]
import fs from "node:fs"; import { launch, open, goTo } from "./lib.mjs";
import { LEITURA } from "../src/exames/data/leitura.js"; import { ESCUTA } from "../src/exames/data/escuta.js"; import { ESCRITA } from "../src/exames/data/escrita.js"; import { ORAL } from "../src/exames/data/oral.js"; import { GRAMATICA } from "../src/exames/data/gramatica.js"; import { THEMES } from "../src/exames/data/vocabulario.js"; import { NEW_VERBS, VERB_THEMES } from "../src/exames/data/verbos.js";
const L = ["A1", "A2", "B1", "B2", "C1", "C2"], ids = (p, l) => l.map((x) => `${p}/${x.id}`);
const info = ["", "dele", "siele", "comparar", "ccse", "outros", "fontes", "leitura", "escuta", "escrita", "fala", "simulado", "simulado/ccse", "gramatica", "vocabulario", "verbos", "verbos/gustar", "verbos/levantarse", "verbos/ser", "xyz", "constructor", "leitura/xyz", "verbos/xyz", "simulado/xyz", ...L.map((l) => "dele/" + l), ...L.map((l) => "simulado/" + l)];
const all = [...info, ...ids("leitura", LEITURA), ...ids("escuta", ESCUTA), ...ids("escrita", ESCRITA), ...ids("fala", ORAL), ...ids("gramatica", GRAMATICA), ...ids("vocabulario", THEMES), ...ids("verbos/tema", VERB_THEMES), ...NEW_VERBS.map((v) => "verbos/" + v.inf)];
const w = Number(process.argv[2]) || 375, shots = process.argv.includes("--shots"); fs.mkdirSync("shots/exames", { recursive: true });
const b = await launch(), out = [], N = 1;
await Promise.all([...Array(N)].map(async (_, k) => {
  const { page, errors } = await open(b, { width: w, height: 860 }); page.setDefaultTimeout(20000);
  for (const r of all.filter((_, i) => i % N === k)) {
    errors.length = 0; try { await goTo(page, "exames/" + r); } catch (e) { out.push(`${r} ${e.message.slice(0, 160)}`); continue; }
    if (/^simulado\/(..|ccse)$/.test(r)) try { await page.locator("button", { hasText: /^Começar$/ }).first().click(); await page.waitForSelector(".ex-bar"); } catch (e) { out.push(r + " não começou"); }
    if (r !== "vocabulario") await page.evaluate(() => document.querySelectorAll("details").forEach((d) => { d.open = true; }));
    const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, h: document.documentElement.scrollHeight, h1: document.querySelectorAll("h1").length, txt: document.body.innerText, stars: /\*\*|\{\d\}/.test(document.body.innerText), noname: [...document.querySelectorAll("main input,main select,main textarea,main button")].filter((e) => !e.labels?.length && !e.getAttribute("aria-label") && !e.innerText.trim()).length, small: [...document.querySelectorAll("main button,main select,main input:not([type=radio]),main summary")].filter((e) => { const b = e.getBoundingClientRect(); return b.width && b.height < 24; }).length, wide: [...document.querySelectorAll("main *")].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest(".sub")).slice(0, 2).map((e) => e.tagName + "." + (e.className.baseVal ?? e.className)) }));
    if (m.sw > m.cw || m.wide.length) out.push(`${r} TRANSBORDA ${m.sw}/${m.cw} ${m.wide}`);
    if (m.h1 !== 1) out.push(`${r} h1=${m.h1}`); if (/undefined|NaN|\[object|travou/.test(m.txt)) out.push(`${r} TEXTO`); if (m.stars) out.push(`${r} marcação crua`);
    if (m.noname) out.push(`${r} ${m.noname} campos sem nome`); if (m.small) out.push(`${r} alvos pequenos ${m.small}`); if (m.h > 26000) out.push(`${r} alta ${m.h}`); errors.forEach((e) => out.push(`${r} ERRO ${e}`));
    if (/xyz|constructor/.test(r) && !/não existe|não encontr|não foi/i.test(m.txt)) out.push(`${r} sem aviso de página inexistente: ${m.txt.slice(-120)}`);
    if (shots && (info.includes(r) || /l-b2-rec|o-a1-ti|w-b2|s-a1-coc|s-a2-mer|s-b1-par|s-b2-ofi|condic|tema\/irr|comida|negarse/.test(r))) { if (!/dele|ccse|vocab/.test(r)) await page.evaluate(() => document.querySelectorAll("details").forEach((d) => { d.open = false; })); await page.screenshot({ path: `shots/exames/${w}-${r.replace(/[^\w-]+/g, "_") || "home"}.png`, fullPage: true }); }
  }
}));
await b.close(); console.log(`${w}: ${all.length} telas`); console.log(out.slice(0, 40).join("\n") || "sem problemas"); if (out.length) process.exitCode = 1;
