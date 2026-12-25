// Compara cada tela antiga com a versão congelada, pixel a pixel e texto a texto. Diferenças permitidas: o menu com Exames, o destaque em Hoje as portas (.ex-door), Mi ruta em Hoje e a sua aba em Aprender.
// Uso: node tests/exames-regressao.mjs <largura> <arquivo da versão anterior>
import crypto from "node:crypto"; import path from "node:path"; import { pathToFileURL } from "node:url"; import { launch, open } from "./lib.mjs";
import { UNITS } from "../src/data/units.js"; import { TOPICS } from "../src/data/topics.js";
const w = Number(process.argv[2]) || 1280, E = encodeURIComponent, dist = (p) => pathToFileURL(path.resolve(p)).href;
const R = ["hoje", "aprender", "aprender/teoria", "praticar", "praticar/conjugacao", "praticar/lacunas", "praticar/lacunas/cloze1", "praticar/escuta", "praticar/escuta/li-1", "praticar/conversas", "praticar/conversas/cafe", "praticar/escrita", "praticar/escrita/wr-1", "praticar/fala", "praticar/fala/sp-1", "praticar/relogio", "praticar/prova", "biblioteca", "biblioteca/vocabulario", "biblioteca/vocabulario/Comida", "biblioteca/verbos", "biblioteca/verbos/ser", "biblioteca/verbos/levantarse", "biblioteca/leituras", "biblioteca/leituras/cafeteria", "biblioteca/videos", "progresso", "ajustes", "nivelamento", "xyz", "praticar/sessao/daily", "praticar/sessao/skill/ser-estar", "praticar/sessao/" + "cat/Comida", ...UNITS.filter((_, i) => i % 3 === 0).map((u) => "aprender/unidade/" + u.id), ...TOPICS.filter((_, i) => i % 4 === 0).map((t) => "aprender/tema/" + t.id)];
const b = await launch();
const run = async (url) => {
  const { page } = await open(b, { width: w, height: 860 }), out = [];
  await page.clock.setFixedTime(new Date()).catch(() => {});
  for (const r of R) {
    await page.goto("about:blank"); await page.goto(url + "#/" + r); await page.waitForSelector("h1"); 
    await page.evaluate(() => document.fonts.ready); const doors = await page.evaluate(() => { const d = document.querySelectorAll(`.ex-door, .ex-today, .nav, .rt-home, .sub a[href="#/aprender/rota"]`); d.forEach((x) => x.remove()); return d.length; });
    const text = await page.evaluate(() => document.querySelector("#root").innerHTML); const shot = await page.screenshot({ fullPage: true, animations: "disabled" });
    out.push([crypto.createHash("md5").update(text).digest("hex"), crypto.createHash("md5").update(shot).digest("hex"), doors]);
  }
  return out;
};
const seed = `(() => { let s = 7; Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647; })()`;
const orig = b.newContext.bind(b); b.newContext = async (o) => { const c = await orig(o); await c.addInitScript(seed); return c; };
const [a, z] = await Promise.all([run(dist(process.argv[3] || "work/baseline/dist/meu-espanhol.html")), run(dist(process.argv[4] || "dist/meu-espanhol.html"))]);
await b.close(); const bad = R.filter((_, i) => a[i][0] !== z[i][0] || a[i][1] !== z[i][1]).map((r) => { const i = R.indexOf(r); return `${r}: ${a[i][0] !== z[i][0] ? "HTML " : ""}${a[i][1] !== z[i][1] ? "imagem" : ""}`; });
console.log(`${w}: ${R.length} telas comparadas, ${R.length - bad.length} idênticas; portas em ${R.filter((_, i) => z[i][2]).join(", ")}`); if (bad.length) { console.log(bad.join("\n")); process.exitCode = 1; }
