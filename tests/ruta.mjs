// Percorre a rota como estudante: cada módulo, exercícios, avaliação, progresso salvo, bloqueio e links.
// Uso: node tests/ruta.mjs A1 A2 ... (níveis) | geral.   Escreve docs/recorrido/<nível>.json com os módulos que passaram.
import fs from "node:fs"; import { launch, open, goTo, KEY, URL0 } from "./lib.mjs";
import { ler } from "../src/ruta/leitor.js";
const LV = ["A1", "A2", "B1", "B2", "C1", "C2"], ALL = [];
for (const l of LV) ALL.push(...ler((await import(`../src/ruta/data/${l.toLowerCase()}.js`)).default, l));
const args = process.argv.slice(2), b = await launch(); let bad = 0;
const ok = (c, m) => { if (!c || !m.startsWith("·")) console.log((c ? "ok    " : "FALHA ") + m); if (!c) bad++; return c; };
const fresh = { exercises: { correct: 0, total: 0 }, settings: { level: "A1", goal: 20, variant: "es", rate: 0.9, onboarded: true } };
const read = async (page) => { await page.waitForTimeout(420); return page.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY); };
/** Responde aos blocos na tela. right: quantos acertar (o resto erra ou fica em branco). */
async function answer(page, blocks, right = blocks.length) {
  const root = page.locator(".ex-block");
  for (let i = 0; i < blocks.length; i++) {
    const q = blocks[i], good = i < right, el = root.nth(i);
    if (q.t === "mc") { const want = good ? q.o[0] : q.o[1]; await el.locator("label.opt").evaluateAll((l, w) => l.find((x) => x.querySelector("span").textContent === w).querySelector("input").click(), want); }
    else await el.locator("input").fill(good ? q.a[q.a.length - 1] : "zzz");
  }
  await page.getByRole("button", { name: "Corrigir" }).click();
  return page.locator(".ex-end p").first().innerText();
}
const passed = {};
async function level(l) {
  const mods = ALL.filter((m) => m.level === l), { page, errors, ctx } = await open(b, { data: fresh, width: LV.indexOf(l) % 2 ? 375 : 1280 });
  const links = new Set();
  for (const [i, m] of mods.entries()) {
    const was = bad, R = "aprender/rota/modulo/" + m.id; errors.length = 0;
    await goTo(page, R);
    const s = await page.evaluate(() => { const by = (t) => [...document.querySelectorAll("main h2")].find((h) => h.textContent === t)?.closest("section"); const e = document.querySelector("#explicacao");
      return { title: document.querySelector("h1").textContent, theory: e.innerText.length, es: e.querySelectorAll("[lang=es]").length, words: by("Vocabulário").querySelectorAll("li").length, verbs: [...by("Verbos").querySelectorAll("a")].length, err: by("Erros frequentes").querySelectorAll("tbody tr").length, use: by("Use o que aprendeu").querySelectorAll("a").length, links: [...document.querySelectorAll("main a[href^='#']")].map((a) => a.getAttribute("href")), over: document.documentElement.scrollWidth > document.documentElement.clientWidth, txt: /undefined|NaN|\[object|\*\*/.test(document.querySelector("main").innerText), next: [...document.querySelectorAll("main a")].some((a) => /^Próximo módulo|último módulo/.test(a.textContent)) }; });
    ok(s.title === m.title && s.theory > 250 && s.es >= 5 && s.words >= 6 && s.verbs === m.verbs.length && s.err >= 3 && s.use === 4 && s.next && !s.over && !s.txt, `· ${m.id} partes ${JSON.stringify({ ...s, links: undefined })}`);
    s.links.forEach((x) => links.add(x));
    let d = (await read(page))?.done || {}; ok(!Object.keys(d).some((k) => k.endsWith(":" + m.id)), `· ${m.id} abrir não marca nada`);
    if (await page.getByRole("button", { name: "Já estudei a explicação" }).count()) await page.getByRole("button", { name: "Já estudei a explicação" }).click();
    let t = await answer(page, m.treino); ok(t === `Você acertou ${m.treino.length} de ${m.treino.length}`, `· ${m.id} gabarito dos exercícios: ${t}`);
    ok(await page.locator(".ex-why").count() === m.treino.length, `· ${m.id} explicação em cada exercício`);
    if (i % 4 === 0) { // reprova primeiro
      await goTo(page, R + "/avaliacao"); await answer(page, m.prova, 2); d = (await read(page)).done;
      ok(d["me:" + m.id] < 0.7 && !d["mf:" + m.id], `· ${m.id} reprovar não conclui`);
      await goTo(page, "aprender/rota/" + l); ok((await page.locator(`a[href="#/${R}"]`).innerText()).includes("Para rever"), `· ${m.id} aparece como Para rever`);
    }
    await goTo(page, "hoje"); await goTo(page, R + "/avaliacao"); t = await answer(page, m.prova); ok(t === `Você acertou ${m.prova.length} de ${m.prova.length}`, `· ${m.id} gabarito da avaliação: ${t}`);
    ok(await page.getByText("Módulo concluído").count() === 1, `· ${m.id} avisa que concluiu`);
    d = (await read(page)).done; ok(d["m:" + m.id] === 1 && d["me:" + m.id] === 1 && d["mf:" + m.id] > 1e12, `· ${m.id} progresso salvo`);
    ok(!errors.length, `· ${m.id} console ${errors[0] || ""}`);
    if (bad === was) passed[m.id] = new Date().toISOString().slice(0, 10);
    // A avaliação do nível abre só com 80% dos módulos.
    const need = Math.ceil(mods.length * 0.8);
    if (i === need - 2) { await goTo(page, "aprender/rota/avaliacao/" + l); ok(await page.getByText("Bloqueado").count() === 1 && await page.getByText("Faltam 1.").count() === 1, `${l}: avaliação final bloqueada com ${need - 1} de ${need}`); }
  }
  await page.reload(); await goTo(page, "aprender/rota/" + l); const txt = await page.locator("main").innerText();
  ok(txt.includes(`${mods.length} de ${mods.length} módulos`), `${l}: ${mods.length} módulos concluídos depois de recarregar`);
  // Avaliação do nível: com tudo em branco reprova; a nota fica guardada.
  await goTo(page, "aprender/rota/avaliacao/" + l); const n = await page.locator(".ex-block").count();
  await page.getByRole("button", { name: "Entregar e corrigir" }).click(); ok((await page.locator(".ex-end").innerText()).includes("Você acertou 0 de") && await page.getByText("Vale rever").count() === 1, `${l}: avaliação final em branco reprova e recomenda módulos (${n} blocos)`);
  // Segunda versão: responde certo ao que é dos módulos, à leitura e à escuta.
  await page.getByRole("button", { name: "Fazer outra versão" }).click();
  const bank = new Map(ALL.filter((m) => m.level === l).flatMap((m) => m.prova).map((q) => [q.q + (q.o ? [...q.o].sort() : ""), q]));
  const { LEITURA } = await import("../src/exames/data/leitura.js"), { ESCUTA } = await import("../src/exames/data/escuta.js");
  const other = [...LEITURA, ...ESCUTA].filter((a) => a.level === l).flatMap((a) => a.blocks);
  const all = page.locator(".ex-block"), k = await all.count();
  for (let i = 0; i < k; i++) {
    const el = all.nth(i), head = (await el.locator("legend,.ex-q").first().innerText()).replace(/^\d+\. /, ""), opts = await el.locator("label.opt span").allInnerTexts();
    const fields = el.locator("select, .ex-text input"), nf = await fields.count();
    if (nf) { const q = other.find((x) => x.ins === head && (x.pairs || x.gaps)?.length === nf); if (q) for (let j = 0; j < nf; j++) { const v = q.pairs ? q.pairs[j][1] : q.gaps[j].o ? q.gaps[j].o[0] : q.gaps[j].a[0]; q.t === "fill" ? await fields.nth(j).fill(v) : await fields.nth(j).selectOption({ value: v }); } continue; }
    const q = bank.get(head + (opts.length ? [...opts].sort() : "")) || other.find((x) => x.q === head && (x.t !== "mc" || x.o.every((o) => opts.includes(o))));
    if (!q) continue; if (q.t === "short") await el.locator("input").fill(q.a[0]); else { const w = q.t === "tf" ? (q.a ? "Verdadero" : "Falso") : q.o[0]; await el.locator("label.opt").nth(opts.indexOf(w)).click(); }
  }
  await page.getByRole("button", { name: "Entregar e corrigir" }).click(); const res = await page.locator(".ex-end").innerText(), d = (await read(page)).done["nv:" + l];
  ok(d >= 0.7 && res.includes("Você passou"), `${l}: avaliação final aprovada (${Math.round(d * 100)}%)`);
  await goTo(page, "aprender/rota"); const nx = LV[LV.indexOf(l) + 1]; if (l === "A1") ok((await page.locator("main").innerText()).includes("Nível atual: A2"), "passar no A1 leva a rota para o A2");
  // Todos os links das páginas do nível abrem uma tela de verdade.
  await goTo(page, "aprender/rota/" + l); (await page.locator("main a[href^='#']").evaluateAll((a) => a.map((x) => x.getAttribute("href")))).forEach((x) => links.add(x));
  let dead = []; errors.length = 0;
  for (const h of links) { if (/rota\/modulo/.test(h)) { if (!ALL.some((m) => h.includes("/modulo/" + m.id))) dead.push(h); continue; } await page.evaluate((x) => { location.hash = x; }, h); await page.waitForTimeout(25); const x = await page.evaluate(() => document.querySelector("h1")?.textContent || ""); if (!x || /não existe|não encontrada|travou/i.test(x)) dead.push(h); }
  ok(!dead.length && !errors.length, `${l}: ${links.size} links abrem ${dead.slice(0, 4)} ${errors[0] || ""}`);
  await ctx.close();
}
async function geral() {
  // Quem já usava o app: o progresso antigo continua e conta na rota.
  const old = { ...fresh, units: { "a1-1": { theory: true, best: 0.9 } }, done: { "li:li-2": 1, "t:clase": 0.8 }, learnedVocab: ["el gato"], exercises: { correct: 70, total: 92 } };
  const { page, errors } = await open(b, { data: old, width: 375 }); await goTo(page, "hoje");
  ok(await page.getByRole("heading", { name: "Mi ruta de aprendizaje" }).count() === 1, "Hoje mostra Mi ruta de aprendizaje");
  ok((await page.locator("main").innerText()).includes("1 de 6 unidades do A1"), "unidade antiga concluída conta na rota");
  await page.getByRole("link", { name: /^Estudar: / }).click(); await page.waitForURL(/modulo\/a1-sons/); ok(true, "o botão abre o primeiro módulo");
  await page.getByRole("button", { name: "Exercícios" }).click(); await page.waitForTimeout(80); const y = await page.locator("#exercicios").evaluate((e) => e.getBoundingClientRect().top); ok(y > -5 && y < 500, `atalho leva aos exercícios (${Math.round(y)})`);
  const s = await read(page); ok(s.exercises.total === 92 && s.learnedVocab.length === 1 && s.done["li:li-2"] === 1, "dados antigos intactos");
  for (const r of ["aprender/rota/X9", "aprender/rota/modulo/nada", "aprender/rota/modulo/a1-ser/nada", "aprender/rota/avaliacao/Z", "aprender/rota/A1/x"]) { await goTo(page, r); ok(!errors.length && !/travou/.test(await page.locator("body").innerText()), "endereço errado tratado: " + r); }
  // Revisão depois de um mês; branco conta como erro e não conclui.
  const m = ALL[0], past = Date.now() - 40 * 864e5, two = await open(b, { data: { ...fresh, done: { ["m:" + m.id]: 1, ["me:" + m.id]: 1, ["mf:" + m.id]: past } } });
  await goTo(two.page, "aprender/rota"); ok((await two.page.locator("main").innerText()).includes("Faz mais de um mês"), "módulo antigo volta para revisão"); ok((await two.page.locator("main").innerText()).includes("1 de 18 módulos"), "e continua contado como concluído");
  await goTo(two.page, "aprender/rota/modulo/" + ALL[1].id + "/avaliacao"); await two.page.getByRole("button", { name: "Corrigir" }).click(); const d = (await read(two.page)).done; ok(d["me:" + ALL[1].id] < 0.02, "avaliação em branco vale zero");
  await two.page.getByRole("button", { name: "Tentar de novo" }).click(); ok(await two.page.getByRole("button", { name: "Corrigir" }).count() === 1, "dá para tentar de novo");
  ok(!errors.length && !two.errors.length, "console limpo " + (errors[0] || two.errors[0] || ""));
}
for (const a of args.length ? args : ["geral", ...LV]) try { a === "geral" ? await geral() : await level(a); } catch (e) { ok(false, a + ": " + e.message.slice(0, 500)); }
if (Object.keys(passed).length && !process.env.APP_URL) { fs.mkdirSync("docs/recorrido", { recursive: true }); for (const l of LV) { const m = Object.fromEntries(Object.entries(passed).filter(([k]) => k.startsWith(l.toLowerCase() + "-"))); if (Object.keys(m).length) fs.writeFileSync(`docs/recorrido/${l}.json`, JSON.stringify(m, null, 1)); } }
console.log(`${Object.keys(passed).length} módulos percorridos sem falha`);
await b.close(); process.exit(bad ? 1 : 0);
