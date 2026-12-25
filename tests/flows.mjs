// Fluxos de uso real. Uso: node tests/flows.mjs <grupo>  (sem grupo: todos)
import fs from "node:fs"; import os from "node:os"; import path from "node:path";
import { launch, open, goTo, KEY, sample, day, URL0 } from "./lib.mjs";
const b = await launch(); let bad = 0;
const ok = (c, m) => { console.log((c ? "ok    " : "FALHA ") + m); if (!c) bad++; };
const saved = async (page) => { await page.waitForTimeout(600); return page.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY); };
/** Responde uma sessão inteira como uma pessoa: erra algumas de propósito e acerta na volta. */
export async function play(page, { missEvery = 3 } = {}) {
  const learned = new Map(); const kinds = {}; let n = 0;
  for (; n < 90; n++) {
    if (!(await page.locator(".stage-top").count())) break;
    const k = await page.evaluate(() => document.querySelector("#resp") ? (document.querySelector(".listen-big") ? "dictation" : "type") : document.querySelector(".tiles") ? "order" : document.querySelector(".opts") ? (document.querySelector(".listen-big") ? "listen" : "choice") : "intro");
    kinds[k] = (kinds[k] || 0) + 1;
    if (k === "intro") { await page.getByRole("button", { name: "Continuar" }).click(); continue; }
    const id = await page.evaluate(() => (document.querySelector(".listen-big") ? "A" + window.__said.at(-1) : document.querySelector(".ask").textContent) + "|" + (document.querySelector(".ask ~ p, .stage-body p.mt-2")?.textContent || "") + [...document.querySelectorAll(".opt span")].map((x) => x.textContent).sort());
    const known = learned.get(id);
    if (k === "choice" || k === "listen") { if (known) await page.locator(".opt").filter({ has: page.getByText(known, { exact: true }) }).first().click(); else await page.keyboard.press("1"); }
    else if (k === "order") {
      if (known) for (const w of known.replace(/[¿?¡!.,;:]/g, "").split(/\s+/)) { const t = page.locator(".tiles:not(.slot) .tile:not([disabled])"); const all = await t.allTextContents(); await t.nth(all.findIndex((x) => x.toLowerCase() === w.toLowerCase())).click(); }
      if (known) await page.getByRole("button", { name: "Verificar" }).click(); else await page.getByRole("button", { name: "Não sei" }).click();
    } else if (known) { await page.locator("#resp").fill(known); await page.keyboard.press("Enter"); } else await page.getByRole("button", { name: "Não sei" }).click();
    const v = await page.locator(".verdict").innerText();
    const right = await page.locator(".verdict").evaluate((e) => e.classList.contains("right"));
    if (known && !right) throw new Error(`resposta correta recusada: ${id} => ${known} :: ${v}`);
    if (!known) { const a = k === "choice" || k === "listen" ? await page.locator(".opt.right span").innerText() : (await page.locator(".verdict b").first().innerText()); learned.set(id, a); }
    await page.keyboard.press("Enter"); await page.waitForTimeout(15);
  }
  return { n, kinds };
}
const G = {
  async inicio() {
    const { page, errors } = await open(b, { width: 375, height: 780, data: null });
    await page.goto(URL0); await page.getByRole("button", { name: /Estou começando/ }).click(); await page.getByRole("button", { name: /20 respostas/ }).click(); await page.getByRole("button", { name: /Espanha/ }).click();
    await page.waitForURL(/unidade\/a1-1/); ok(await page.getByRole("heading", { level: 1 }).innerText() === "Prazer em conhecer", "primeiro uso leva à primeira unidade");
    await page.getByRole("link", { name: /^1?\s*Entender/ }).click(); await page.waitForURL(/tema/);
    for (let i = 0; i < 6 && !(await page.getByRole("button", { name: /Entendi/ }).count()); i++) { await page.getByRole("link", { name: /^Seguir para/ }).click(); await page.waitForTimeout(100); }
    await page.getByRole("button", { name: /Entendi/ }).click(); await page.waitForURL(/sessao\/unit/); await page.waitForSelector(".stage");
    const r = await play(page); ok(await page.getByText("na primeira tentativa").count() === 1, `sessão da unidade termina (${r.n} passos ${JSON.stringify(r.kinds)})`);
    const s = await saved(page); ok(s.units["a1-1"].theory === true && s.exercises.total > 8 && s.settings.onboarded, `progresso salvo: ${s.exercises.correct}/${s.exercises.total}, unidade ${JSON.stringify(s.units["a1-1"])}`);
    await page.reload(); await goTo(page, "hoje"); ok((await page.locator("body").innerText()).includes(`${s.activity[day(0)]} de 20`), "depois de recarregar, a meta mostra o mesmo número");
    ok(!errors.length, "sem erros " + errors[0]);
  },
  async nivelamento() {
    const { page } = await open(b, { data: null }); await page.goto(URL0); await page.getByRole("button", { name: /Não sei dizer/ }).click();
    for (let i = 0; i < 9 && !(await page.getByText(/^Seu nível/).count()); i++) { await page.getByRole("button", { name: "Não sei" }).click(); await page.waitForTimeout(30); }
    ok(await page.getByText("Seu nível: A1").count() === 1, "nivelamento sem acertos dá A1");
    await page.getByRole("button", { name: "Voltar" }).click(); ok(await page.getByRole("heading", { name: /Quanto espanhol/ }).count() === 1, "voltar funciona");
  },
  async sessoes() {
    const list = ["daily", "review", "weak", "dictation", "order", "skill/gustar", "tense/subjuntivo", "tense/imperativo", "tense/perfectoCompuesto/hacer", "cat/" + encodeURIComponent("Família"), "unit/b2-1", "unit/c1-1"];
    await Promise.all([0, 1, 2].map(async (w) => { for (const s of list.filter((_, i) => i % 3 === w)) { const { page, ctx, errors } = await open(b); await goTo(page, "praticar/sessao/" + s); try { const r = await play(page); ok(await page.getByText("na primeira tentativa").count() === 1 && !errors.length, `${s} ${r.n} ${JSON.stringify(r.kinds)} ${errors[0] || ""}`); } catch (e) { ok(false, s + " " + e.message.slice(0, 300)); } await ctx.close(); } }));
  },
  async dados() {
    const { page, errors } = await open(b, { data: { learnedVocab: ["el gato", "la casa"], learnedVerbs: ["ser"], exercises: { correct: 30, total: 50 }, skillMastery: { "ser-estar": { correct: 3, total: 4, reps: 1, interval: 1, due: 0, ease: 2 } }, examHistory: [], streak: { count: 9, last: day(1) } } });
    await page.goto(URL0); await page.waitForSelector("h1"); ok(await page.getByText("Seu progresso está guardado").count() === 1, "quem já usava vê que o progresso continua");
    await page.getByRole("button", { name: /básico/ }).click(); await page.getByRole("button", { name: /10 respostas/ }).click(); await page.getByRole("button", { name: /América/ }).click(); await page.waitForURL(/hoje/);
    let s = await saved(page); ok(s.exercises.total === 50 && s.learnedVocab.length === 2 && s.settings.variant === "lat", "dados antigos migrados");
    await goTo(page, "biblioteca/verbos/hablar"); ok(!(await page.locator("main").innerText()).includes("vosotros"), "América Latina sem vosotros");
    await goTo(page, "ajustes"); const [d] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Salvar uma cópia" }).click()]);
    const f = path.join(os.tmpdir(), "me-teste.json"); await d.saveAs(f); ok(JSON.parse(fs.readFileSync(f, "utf8")).exercises.total === 50, "cópia salva é válida");
    await page.getByRole("button", { name: "Reiniciar tudo" }).click(); await page.keyboard.press("Escape"); ok((await saved(page)).exercises.total === 50, "Esc no diálogo não apaga");
    await page.getByRole("button", { name: "Reiniciar tudo" }).click(); await page.locator("dialog").getByRole("button", { name: "Reiniciar tudo" }).click(); s = await saved(page); ok(s.exercises.total === 0, "apagar zera");
    if (!s.settings.onboarded) { await page.reload(); await page.waitForSelector("h1"); await page.getByRole("button", { name: /começando/ }).click(); await page.getByRole("button", { name: /10 respostas/ }).click(); await page.getByRole("button", { name: /Espanha/ }).click(); await goTo(page, "ajustes"); }
    fs.writeFileSync(f + ".bad", "oi"); await page.locator("input[type=file]").setInputFiles(f + ".bad"); await page.getByText("não é uma cópia").waitFor({ timeout: 3000 }); ok(true, "arquivo inválido é recusado");
    await page.locator("input[type=file]").setInputFiles(f); await page.getByRole("button", { name: "Substituir" }).click(); ok((await saved(page)).exercises.total === 50, "cópia restaurada");
    fs.rmSync(f); fs.rmSync(f + ".bad"); ok(!errors.length, "sem erros " + errors[0]);
    const c = await open(b, { data: null }); await c.ctx.addInitScript((k) => localStorage.setItem(k, "{quebrado"), KEY); await c.page.goto(URL0); ok(await c.page.waitForSelector("h1").then(() => true), "progresso corrompido não impede abrir");
  },
  async prova() {
    const { page, errors } = await open(b); await page.clock.install(); await goTo(page, "praticar/prova").catch(() => {}); await page.getByRole("button", { name: "Começar a prova" }).click();
    const n = +(await page.getByText(/Questão 1 de/).innerText()).match(/de (\d+)/)[1];
    for (let i = 0; i < 4; i++) { await page.locator(".opt").first().click(); await page.getByRole("button", { name: "Próxima" }).click(); }
    ok(!(await page.locator(".opt.right,.opt.wrong").count()), "prova não corrige no meio"); await page.getByRole("button", { name: "Entregar" }).first().click(); ok((await page.locator("dialog").innerText()).includes(`Faltam ${n - 4}`), "avisa o que falta"); await page.getByRole("button", { name: "Voltar à prova" }).click();
    await page.clock.fastForward("16:00"); await page.getByText("Errada").first().waitFor({ timeout: 4000 }); const s = await page.evaluate((k) => new Promise((r) => { r(0); }), KEY); await page.clock.runFor(2000); const p = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY); ok(p.examHistory.length === 2 && p.examHistory[1].total === n, "tempo esgotado entrega e guarda o resultado"); ok(!errors.length, "sem erros " + errors[0]);
  },
  async paginas() {
    const { page, errors } = await open(b, { width: 375, height: 780 });
    await goTo(page, "praticar/conversas/cafe"); for (let i = 0; i < 40 && !(await page.getByText("Conversa concluída").count()); i++) { await page.locator(".opt:not([disabled])").first().click(); await page.waitForTimeout(20); } ok(await page.getByText("Conversa concluída").count() === 1, "conversa chega ao fim"); ok((await saved(page)).done["t:cafe"] != null, "conversa registrada");
    await goTo(page, "praticar/lacunas/cloze1"); const sel = page.locator("main select"); for (let i = 0; i < await sel.count(); i++) await sel.nth(i).selectOption({ index: 1 }); await page.getByRole("button", { name: "Verificar" }).click(); ok(await page.getByText(/de \d+ certas/).count() === 1, "texto com lacunas corrigido");
    await goTo(page, "biblioteca/leituras/cafeteria"); await page.locator(".w", { hasText: /^café$/ }).first().click(); ok((await page.locator(".gloss").innerText()).includes("café"), "tocar palavra mostra tradução"); 
    for (let i = 0; i < 12 && await page.locator("main .opt:not([disabled])").count(); i++) { await page.locator("main .opt:not([disabled])").first().click(); const c = page.getByRole("button", { name: /Continuar|Próxima/ }); if (await c.count()) await c.first().click(); } ok((await saved(page)).done["rd:cafeteria"] != null, "leitura registrada"); ok(await page.locator(".proof").count() > 0, "trecho da resposta marcado");
    await goTo(page, "biblioteca/vocabulario"); await page.getByRole("searchbox").fill("cachorro"); ok(await page.getByText("el perro", { exact: true }).count() === 1, "busca em português acha el perro"); await page.getByRole("searchbox").fill("zzzz"); ok(await page.getByText("Nada encontrado").count() === 1, "busca vazia explica");
    await goTo(page, "biblioteca/vocabulario/Comida"); await page.getByRole("button", { name: /^Já sei: / }).first().click(); ok((await saved(page)).learnedVocab.length === 3, "Já sei fica salvo");
    await goTo(page, "praticar/escrita/wr-1"); await page.locator("textarea").fill("hola ".repeat(25)); await page.getByRole("button", { name: /Comparar/ }).click(); await page.locator("input[type=checkbox]").first().check(); await page.getByRole("button", { name: /Registrar/ }).click(); ok((await saved(page)).done["wr:wr-1"] > 0, "escrita registrada"); await page.reload(); await page.waitForSelector("textarea"); ok((await page.locator("textarea").inputValue()).startsWith("hola"), "rascunho mantido");
    await goTo(page, "praticar/relogio"); await page.getByRole("button", { name: "1 h mais" }).click(); ok((await page.locator("main").innerText()).includes("cuatro"), "relógio pelos botões"); ok(!errors.length, "sem erros " + errors[0]);
  },
  async contraste() {
    const { page } = await open(b); const seen = new Set();
    for (const r of ["hoje", "aprender", "aprender/rota", "aprender/rota/A1", "aprender/rota/modulo/b1-cambio", "aprender/rota/modulo/a1-gustar/avaliacao", "aprender/rota/avaliacao/A1", "aprender/tema/ser-estar", "aprender/tema/presente", "praticar", "biblioteca/verbos/ser", "biblioteca/vocabulario/Comida", "progresso", "ajustes", "praticar/conversas/cafe", "praticar/escrita/wr-1", "praticar/sessao/skill/ser-estar"]) { await goTo(page, r).catch(() => {}); (await page.evaluate(() => {
      const px = (c) => { const x = document.createElement("canvas").getContext("2d"); x.fillStyle = c; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data]; }; const L = (c) => c.slice(0, 3).map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
      const out = []; for (const e of document.querySelectorAll("#root *")) { if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || e.closest(".vh,[aria-hidden],:disabled,svg")) continue; const s = getComputedStyle(e); let p = e, bg; while (p) { const c = px(getComputedStyle(p).backgroundColor); if (c[3] > 250) { bg = c; break; } p = p.parentElement; } const a = L(px(s.color)), d = L(bg || [255, 255, 255]); const ratio = (Math.max(a, d) + .05) / (Math.min(a, d) + .05); const big = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && s.fontWeight >= 700); if (ratio < (big ? 3 : 4.5)) out.push(`${e.tagName}.${e.className} "${e.textContent.slice(0, 20)}" ${ratio.toFixed(2)}`); } return out; })).forEach((x) => seen.add(r + " " + x)); }
    ok(!seen.size, "contraste AA " + [...seen].slice(0, 12).join(" | "));
  },
};
const which = process.argv[2] ? [process.argv[2]] : Object.keys(G);
for (const g of which) try { await G[g](); } catch (e) { ok(false, g + ": " + e.message.slice(0, 400)); }
await b.close(); process.exit(bad ? 1 : 0);
