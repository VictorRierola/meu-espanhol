// Teste de nível: percorre todos os níveis acertando até um ponto e confere o resultado. Uso: node tests/nivelamento.mjs
import { launch, open, URL0, KEY } from "./lib.mjs";
import { NIVEL } from "../src/data/nivelamento.js";
import esbuild from "esbuild"; import fs from "node:fs"; import path from "node:path"; import os from "node:os"; import { pathToFileURL } from "node:url";
const r = await esbuild.build({ stdin: { contents: 'export { buildPlacement } from "./src/logic/engine.js";', resolveDir: process.cwd() }, bundle: true, write: false, format: "esm", platform: "node", loader: { ".js": "jsx" } });
const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "nv-")), "d.mjs"); fs.writeFileSync(f, r.outputFiles[0].text); const { buildPlacement } = await import(pathToFileURL(f).href);
const dbg = []; let bad = 0; const ok = (c, m) => { console.log((c ? "ok    " : "FALHA ") + m); if (!c) bad++; };
// Todas as respostas possíveis do sorteio: pergunta -> resposta.
const flat = (t) => t.replace(/_+|lacuna/g, "").replace(/\s+/g, " ").trim();
const key = new Map(), sizes = new Set(); let broken = 0;
for (let i = 0; i < 3000; i++) for (const b of buildPlacement(true)) { sizes.add(b.level + b.items.length); for (const q of b.items) { if (!q.options?.includes(q.answer) || new Set(q.options).size !== q.options.length || q.options.length < 3) broken++; const k = flat(q.q); if (!key.has(k)) key.set(k, new Set()); key.get(k).add(q.answer); } }
ok(!broken, `3000 sorteios sem pergunta quebrada (${key.size} perguntas; ${[...sizes].join(" ")})`);
ok(buildPlacement(false).every((b) => b.items.every((q) => !q.heard)), "sem voz, não há pergunta de escuta");
ok(Object.values(NIVEL).every((l) => ["ler", "ouvir", "uso"].every((k) => l.some((x) => x.kind === k))), "leitura, escuta e uso em todos os níveis");
const b = await launch(); const LV = ["A1", "A2", "B1", "B2", "C1", "C2"];
await Promise.all([[0, "A1"], [2, "B1"], [5, "C2"], [6, "C2"]].map(async ([pass, want]) => {
  const { page, errors } = await open(b, { data: null, width: pass % 2 ? 375 : 1280 }); await page.goto(URL0); await page.getByRole("button", { name: /Não sei dizer/ }).click();
  const seen = new Set(); let miss = 0, n = 0;
  for (; n < 60 && !(await page.getByText(/^Seu nível/).count()); n++) {
    const at = await page.evaluate(() => { const m = document.querySelector("[role=progressbar]"); return { q: document.querySelector("h1").textContent.replace(/_+|lacuna/g, "").replace(/\s+/g, " ").trim(), v: +m.getAttribute("aria-valuenow"), max: +m.getAttribute("aria-valuemax"), p: document.querySelector("p.soft").textContent, over: document.documentElement.scrollWidth > innerWidth }; });
    seen.add(at.p.split(".")[0]); if (at.over) miss++;
    if (Math.floor(at.v / (at.max / 6)) >= pass) await page.getByRole("button", { name: "Não sei" }).click();
    else { const opts = await page.locator(".opt").allInnerTexts(); const k = opts.findIndex((t) => key.get(at.q)?.has(t)); if (k >= 0) await page.locator(".opt").nth(k).click(); else { miss++; dbg.push(JSON.stringify([at.q, opts, [...(key.get(at.q) || [])]])); await page.locator(".opt").first().click(); } }
    await page.waitForTimeout(15);
  }
  const got = (await page.getByText(/^Seu nível/).innerText().catch(() => "")).match(/[ABC][12]/)?.[0];
  ok(got === want && !errors.length, `acertando ${LV.slice(0, pass).join(" ") || "nada"}: ${got} em ${n} perguntas, ${miss} dúvidas; ${[...seen].join(" / ")} ${errors[0] || ""}`);
  if (pass === 6) { await page.getByRole("button", { name: /20 respostas/ }).click(); await page.getByRole("button", { name: /Espanha/ }).click(); await page.waitForURL(/unidade\/c2-1/, { timeout: 4000 }).catch(() => {}); await page.waitForTimeout(500); ok((await page.evaluate((k) => JSON.parse(localStorage.getItem(k)).settings.level, KEY)) === "C2", "nível salvo e primeira unidade do C2 aberta"); }
}));
{ const { page } = await open(b, { data: null }); await page.goto(URL0); await page.getByRole("button", { name: /Estou começando/ }).click(); await page.getByRole("button", { name: /20 respostas/ }).click(); await page.getByRole("button", { name: /Espanha/ }).click(); await page.waitForURL(/a1-1/); ok(true, "quem prefere começa no A1 sem fazer o teste"); }
if (bad && dbg.length) console.log(dbg.slice(0, 8).join("\n"));
await b.close(); process.exit(bad ? 1 : 0);
