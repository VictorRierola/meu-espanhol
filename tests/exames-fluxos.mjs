// Resolve cada exercício no navegador com o gabarito (100%) e em branco (0%). Uso: node tests/exames-fluxos.mjs <gabaritos|resto>
import { launch, open, goTo, KEY } from "./lib.mjs";
import { LEITURA } from "../src/exames/data/leitura.js"; import { ESCUTA } from "../src/exames/data/escuta.js"; import { GRAMATICA } from "../src/exames/data/gramatica.js"; import { VERB_THEMES } from "../src/exames/data/verbos.js"; import { THEMES } from "../src/exames/data/vocabulario.js"; import { CCSE_Q } from "../src/exames/data/ccse.js";
const out = [], ok = (c, m) => { if (!c) out.push(m); }, b = await launch();
async function solve(page, blocks, pre = "") {
  for (let i = 0; i < blocks.length; i++) {
    const q = blocks[i], id = `${pre}${i}`;
    if (q.t === "mc" || q.t === "tf") { const want = q.t === "mc" ? q.o[0] : q.a ? "Verdadero" : "Falso"; await page.evaluate(([id, want]) => [...document.querySelectorAll(`input[name="${id}"]`)].find((e) => e.nextSibling.textContent === want).click(), [id, want]); }
    else if (q.t === "short") await page.fill(`[id="f${id}"]`, q.a[0]);
    else if (q.t === "match") for (let k = 0; k < q.pairs.length; k++) await page.selectOption(`[id="f${id}-${k}"]`, q.pairs[k][1]);
    else if (q.t === "order") { const box = page.locator(".ex-order").nth(blocks.slice(0, i).filter((x) => x.t === "order").length); for (let k = 0; k < q.items.length; k++) for (let g = 0; g < 9; g++) { const at = (await box.locator("li p").allTextContents()).indexOf(q.items[k]); if (at === k) break; await box.locator("li").nth(at).locator("button").first().click(); } if (q.items.every(() => true) && !(await box.locator("li p").allTextContents()).every((t, k) => t === q.items[k])) throw new Error("ordem"); }
    else { const nth = blocks.slice(0, i).filter((x) => x.t === "cloze" || x.t === "fill").length; const box = page.locator(".ex-text").nth(nth).locator(".ex-in"); for (let k = 0; k < q.gaps.length; k++) q.t === "cloze" ? await box.nth(k).selectOption(q.gaps[k].o[0]) : await box.nth(k).fill(q.gaps[k].a[0]); }
  }
}
const score = async (page) => (await page.locator(".ex-end p").first().textContent()).match(/(\d+) de (\d+)/).slice(1).map(Number);
if (process.argv[2] !== "resto") {
  const vocab = THEMES.map((t) => [`vocabulario/${t.id}`, null, t]);
  const jobs = [...LEITURA.map((a) => [`leitura/${a.id}`, a.blocks]), ...ESCUTA.map((a) => [`escuta/${a.id}`, a.blocks]), ...GRAMATICA.map((a) => [`gramatica/${a.id}`, a.blocks]), ...VERB_THEMES.map((a) => [`verbos/tema/${a.id}`, a.blocks]), ...vocab];
  let units = 0; const N = 2;
  await Promise.all([...Array(N)].map(async (_, k) => {
    const { page, errors } = await open(b); page.setDefaultTimeout(20000);
    for (const [r, blocks, theme] of jobs.filter((_, i) => i % N === k)) try {
      await goTo(page, "exames/" + r);
      await page.locator("button", { hasText: /^Corrigir$/ }).first().click(); let [g, t] = await score(page); ok(g === 0, `${r}: em branco deu ${g}`);
      await page.locator("button", { hasText: /^Tentar de novo$/ }).first().click();
      if (theme) for (let i = 0; i < theme.words.length; i++) { const def = (await page.locator(".ex-block legend").nth(i).textContent()).replace(/^\d+\. /, ""); const w = theme.words.find((x) => x.def === def); await page.evaluate(([i, w]) => [...document.querySelectorAll(`input[name="${i}"]`)].find((e) => e.nextSibling.textContent === w).click(), [i, w.es]); }
      else await solve(page, blocks);
      await page.locator("button", { hasText: /^Corrigir$/ }).first().click(); [g, t] = await score(page); units += t; ok(g === t && t > 0, `${r}: gabarito deu ${g} de ${t}`);
      ok(!errors.length, `${r}: ${errors[0]}`); errors.length = 0;
    } catch (e) { out.push(`${r}: ${e.message.slice(0, 200)}`); }
  }));
  console.log(`${jobs.length} exercícios, ${units} respostas conferidas no navegador`);
} else {
  for (const f of [
    async () => { // portas nas telas antigas, e navegação igual
      const { page } = await open(b); page.setDefaultTimeout(20000);
      for (const [r, n] of [["hoje", 0], ["aprender", 2], ["praticar", 2], ["biblioteca", 2], ["progresso", 0], ["ajustes", 0], ["biblioteca/verbos", 0]]) { await goTo(page, r); ok(await page.locator(".ex-door a").count() === n, `${r}: portas`); ok(await page.locator(".nav li").count() === 6, `${r}: menu`); }
      await goTo(page, "hoje"); ok(await page.locator(".ex-today li a").count() === 4, "destaque em Hoje"); await page.click(".nav >> text=Exames"); await page.waitForSelector("text=Para que você precisa do exame?"); ok(await page.locator(".nav [aria-current]").textContent() === "Exames", "aba ativa"); await page.goBack(); await page.click(".ex-today >> text=DELE"); await page.waitForSelector("h1:has-text(\"DELE\")");
    },
    async () => { // simulado A1: áudio no máximo duas vezes, entrega, progresso salvo
      const { page } = await open(b); page.setDefaultTimeout(20000); await goTo(page, "exames/simulado/A1"); await page.locator("button", { hasText: /^Começar$/ }).first().click();
      const P = [...LEITURA.filter((x) => x.level === "A1"), ...ESCUTA.filter((x) => x.level === "A1")];
      const big = page.locator(".listen-big").first(); await big.click(); await page.waitForTimeout(150); await big.click(); await page.waitForTimeout(100); ok(await big.isDisabled(), "3ª escuta permitida"); ok((await page.evaluate(() => window.__said.length)) > 2, "sem voz");
      let ti = 0, oi = 0; for (const a of P) { for (let i = 0; i < a.blocks.length; i++) { const q = a.blocks[i], id = `${a.id}-${i}`; if (q.t === "mc" || q.t === "tf") { const want = q.t === "mc" ? q.o[0] : q.a ? "Verdadero" : "Falso"; await page.evaluate(([id, want]) => [...document.querySelectorAll(`input[name="${id}"]`)].find((e) => e.nextSibling.textContent === want).click(), [id, want]); } } }
      await page.locator("button", { hasText: /^Entregar$/ }).first().click(); await page.waitForSelector("text=Você acertou"); await page.waitForTimeout(600);
      const d = await page.evaluate((K) => JSON.parse(localStorage.getItem(K)), KEY); ok(d.done["ex:sim-A1"] > 0.3, "simulado não salvo"); ok(d.done["t:clase"] === 0.8 && d.learnedVocab.length === 2, "progresso antigo perdido");
    },
    async () => { // CCSE: proporção e gabarito
      const { page } = await open(b); page.setDefaultTimeout(20000); await goTo(page, "exames/simulado/ccse"); await page.locator("button", { hasText: /^Começar$/ }).first().click();
      const qs = await page.locator(".ex-block legend").allTextContents(); ok(qs.length === 25, "ccse " + qs.length); ok(new Set(qs.map((q) => q.replace(/^\d+\. /, ""))).size === 25, "ccse repetida");
      await page.evaluate((Q) => document.querySelectorAll(".ex-block").forEach((f) => { const q = Q.find((x) => x.q === f.querySelector("legend").textContent.replace(/^\d+\. /, "")); const w = q.o ? q.o[0] : q.a ? "Verdadero" : "Falso"; [...f.querySelectorAll("input")].find((e) => e.nextSibling.textContent === w).click(); }), CCSE_Q);
      await page.click(".ex-bar .btn"); ok(await page.locator("text=Você acertou 25 de 25").count() === 1, "ccse 25/25"); ok(await page.locator("text=Passou do mínimo").count() === 1, "ccse apto");
    },
    async () => { // escrita: contagem, rascunho após recarregar, avaliação; fala: cronômetro e cena
      const { page } = await open(b); page.setDefaultTimeout(20000); await goTo(page, "exames/escrita/w-b1-" ).catch(() => {}); await goTo(page, "exames/escrita"); await page.locator(".rows a").first().click(); await page.waitForSelector("textarea");
      await page.fill("textarea", "Hola, me llamo Ana y tengo 30 años."); ok((await page.textContent("#conta")).startsWith("8 palavras"), "conta: " + (await page.textContent("#conta"))); await page.reload(); await page.waitForSelector("textarea"); ok((await page.inputValue("textarea")).startsWith("Hola"), "rascunho perdido");
      ok(await page.locator("button:has-text('Guardar avaliação')").isDisabled(), "avaliação vazia aceita"); for (const f of await page.locator(".ex-rate").all()) await f.locator("label").last().click(); await page.locator("button", { hasText: /^Guardar avaliação$/ }).first().click(); await page.waitForSelector("text=100%");
      await goTo(page, "exames/fala/s-a1-cocina"); ok(await page.locator("svg.ex-scene").count() === 1, "sem cena"); await page.locator("button", { hasText: /^Começar o preparo$/ }).first().click(); await page.waitForTimeout(1700); const c = await page.locator(".ex-clock").first().textContent(); ok(/^0:5[789]$/.test(c), "relógio " + c); await page.locator("button", { hasText: /^Pausar$/ }).first().click(); const c2 = await page.locator(".ex-clock").first().textContent(); await page.waitForTimeout(1200); ok(c2 === await page.locator(".ex-clock").first().textContent(), "pausa");
    },
    async () => { // busca, acento, teclado, treino de verbo
      const { page } = await open(b); page.setDefaultTimeout(20000); await goTo(page, "exames/vocabulario"); await page.fill("#busca", "saudade"); ok(await page.locator(".ex-acc").count() === 1, "busca vocabulário"); await page.fill("#busca", "zzzz"); await page.waitForSelector("text=Nada com essa busca");
      await goTo(page, "exames/verbos"); await page.fill("#vb", "reclamar"); ok((await page.locator(".ex-verbs a").textContent()).startsWith("quejarse"), "busca verbo"); await page.fill("#vb", ""); await page.locator("button", { hasText: /^Impessoais$/ }).first().click(); ok(await page.locator(".ex-verbs a").count() === 4, "filtro");
      await goTo(page, "exames/gramatica/futuro-cond"); const f = page.locator(".ex-text").nth(1).locator("input"); await f.nth(0).fill("HARA"); await page.locator("button", { hasText: /^Corrigir$/ }).first().click(); await page.waitForSelector("text=Cuidado com o acento");
      await goTo(page, "exames/leitura/l-a1-piso"); await page.locator(".ex-block input[type=radio]").first().focus(); await page.keyboard.press("ArrowDown"); ok(await page.locator(".ex-block .opt.sel").count() === 1, "teclado");
      await goTo(page, "exames/verbos/traer"); ok(/trajéramos/.test(await page.textContent("main")) && /trayendo/.test(await page.textContent("main")), "tabela traer"); const L = await page.locator(".ex-block label").count(); ok(L === 6, "treino " + L);
    },
    async () => { // sem voz: vira leitura
      const { page } = await open(b, { voice: false }); page.setDefaultTimeout(20000); await page.addInitScript(() => { speechSynthesis.getVoices = () => []; }); await goTo(page, "exames/escuta/o-a1-tienda"); await page.waitForSelector("text=a atividade vira leitura", { timeout: 5000 }).catch(() => out.push("sem voz: aviso"));
    },
  ].entries()) await f[1]().catch((e) => out.push(`fluxo ${f[0] + 1}: ${e.message.slice(0, 250)}`));
  console.log("fluxos: portas, simulado, CCSE, escrita e fala, busca e teclado, sem voz");
}
await b.close(); console.log(out.join("\n") || "sem problemas"); if (out.length) process.exitCode = 1;
