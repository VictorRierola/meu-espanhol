// Abre todas as telas em três larguras: erros, transbordo horizontal, títulos e textos quebrados.
import fs from "node:fs";
import { launch, open, goTo } from "./lib.mjs";
import { UNITS } from "../src/data/units.js"; import { TOPICS } from "../src/data/topics.js"; import { SCENARIOS } from "../src/data/scenarios.js";
import { ler } from "../src/ruta/leitor.js";
const MODS = (await Promise.all(["A1", "A2", "B1", "B2", "C1", "C2"].map(async (l) => ler((await import(`../src/ruta/data/${l.toLowerCase()}.js`)).default, l)))).flat().map((m) => m.id);
const E = encodeURIComponent;
const base = ["hoje", "aprender", "aprender/teoria", "praticar", "praticar/conjugacao", "praticar/lacunas", "praticar/lacunas/cloze1", "praticar/lacunas/cloze31", "praticar/escuta", "praticar/escuta/li-1", "praticar/conversas", "praticar/conversas/cafe", "praticar/escrita", "praticar/escrita/wr-1", "praticar/fala", "praticar/fala/sp-1", "praticar/relogio", "praticar/prova", "biblioteca", "biblioteca/vocabulario", "biblioteca/vocabulario/Comida", "biblioteca/vocabulario/" + E("Profissões"), "biblioteca/verbos", "biblioteca/verbos/ser", "biblioteca/verbos/gustar", "biblioteca/verbos/levantarse", "biblioteca/leituras", "biblioteca/leituras/cafeteria", "biblioteca/leituras/columna-lenguaje-inclusivo", "biblioteca/videos", "progresso", "ajustes", "nivelamento", "xyz", ...["daily", "review", "weak", "dictation", "order", "skill/ser-estar", "tense/indefinido", "tense/present/hacer", "cat/Comida", "unit/a1-1"].map((s) => "praticar/sessao/" + s)];
const base2 = ["aprender/rota", ...["A1", "A2", "B1", "B2", "C1", "C2"].flatMap((l) => ["aprender/rota/" + l, "aprender/rota/avaliacao/" + l]), "aprender/rota/modulo/a1-sons/avaliacao", ...MODS.map((m) => "aprender/rota/modulo/" + m)];
const all = [...base, ...base2, ...UNITS.map((u) => "aprender/unidade/" + u.id), ...TOPICS.map((t) => "aprender/tema/" + t.id), ...SCENARIOS.map((s) => "praticar/conversas/" + s.id)];
const b = await launch(); const shots = process.argv.includes("--shots"); const out = [];
await Promise.all([[375, 780], [768, 1024], [1280, 860]].filter(([w]) => !Number(process.argv[2]) || w === Number(process.argv[2])).map(async ([w, h]) => {
  const { page, errors } = await open(b, { width: w, height: h });
  for (const r of all) {
    errors.length = 0; try { await goTo(page, r); } catch (e) { out.push(`${w} ${r} ${e.message.slice(0, 80)} ${errors[0] || ""}`); continue; }
    const m = await page.evaluate(() => { const small = [...document.querySelectorAll("button,a.btn,.nav a,select,input:not([type=checkbox]):not([type=radio]):not([type=file])")].filter((e) => { const b = e.getBoundingClientRect(); return b.width && b.height < 24 && !e.classList.contains("vh"); }).length; return { sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, h: document.documentElement.scrollHeight, h1: document.querySelectorAll("h1").length, txt: document.body.innerText, wide: [...document.querySelectorAll("main *")].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest(".sub,.gloss")).slice(0, 2).map((e) => e.tagName + "." + e.className), small }; });
    if (m.sw > m.cw) out.push(`${w} ${r} TRANSBORDA ${m.sw} ${m.wide}`);
    if (m.h1 !== 1) out.push(`${w} ${r} h1=${m.h1}`);
    if (/undefined|NaN|\[object|travou/.test(m.txt)) out.push(`${w} ${r} TEXTO ${m.txt.match(/.{0,30}(undefined|NaN|\[object|travou).{0,30}/)[0]}`);
    if (m.txt.length < 60) out.push(`${w} ${r} VAZIA`); if (m.small) out.push(`${w} ${r} alvos pequenos ${m.small}`);
    if (m.h > 16000) out.push(`${w} ${r} alta ${m.h}`); errors.forEach((e) => out.push(`${w} ${r} ERRO ${e}`));
    if (shots && w !== 768 && base.includes(r)) await page.screenshot({ path: `shots/new/${w}-${r.replace(/[^\w-]+/g, "_").slice(0, 50)}.png` });
  }
}));
await b.close(); console.log(`${all.length} telas`); console.log([...new Set(out)].slice(0, 40).join("\n") || "sem problemas"); if (out.length) process.exitCode = 1;
