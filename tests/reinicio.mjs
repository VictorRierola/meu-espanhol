// Reiniciar tudo: volta ao primeiro dia e nada antigo reaparece. Uso: node tests/reinicio.mjs
import { launch, open, goTo, KEY, sample } from "./lib.mjs";
const b = await launch(); let bad = 0; const ok = (c, m) => { console.log((c ? "ok    " : "FALHA ") + m); if (!c) bad++; };
for (const width of [375, 1280]) {
  const { page, errors } = await open(b, { width, data: null });
  const data = { ...sample, done: { ...sample.done, "m:a1-sons": 1, "me:a1-sons": 1, "mf:a1-sons": Date.now(), "nv:A1": 0.9 }, settings: { ...sample.settings, level: "B2", variant: "lat", goal: 40 } };
  await goTo(page, "hoje"); await page.evaluate(([k, d]) => { localStorage.setItem(k, JSON.stringify(d)); localStorage.setItem("meu-espanhol-exames-rascunhos", '{"w":"texto"}'); localStorage.setItem("meu-espanhol-rascunho-wr-1", "texto"); }, [KEY, data]); await page.reload();
  await goTo(page, "ajustes"); await page.getByRole("button", { name: "Reiniciar tudo" }).click(); await page.getByRole("button", { name: "Cancelar" }).click();
  ok(await page.evaluate((k) => JSON.parse(localStorage.getItem(k)).exercises.total, KEY) === 92, width + " cancelar não apaga");
  await page.getByRole("button", { name: "Reiniciar tudo" }).click(); await page.locator("dialog[open]").getByRole("button", { name: "Reiniciar tudo" }).click();
  ok(await page.getByRole("heading", { name: "Quanto espanhol você já sabe?" }).count() === 1 && !(await page.locator("body").innerText()).includes("guardado"), width + " volta à primeira tela");
  await page.reload(); await page.waitForSelector("h1");
  const s = await page.evaluate((k) => ({ p: JSON.parse(localStorage.getItem(k)), keys: Object.keys(localStorage) }), KEY), p = s.p;
  ok(p.exercises.total === 0 && !p.xp && ["srs", "done", "units", "skillMastery", "activity"].every((k) => !Object.keys(p[k]).length) && !p.examHistory.length && !p.learnedVocab.length && !p.learnedVerbs.length && p.settings.level === null && p.settings.variant === "es", width + " tudo zerado depois de recarregar");
  ok(s.keys.length === 1, width + " rascunhos apagados " + s.keys);
  await page.getByRole("button", { name: /começando/ }).click(); await page.getByRole("button", { name: /20 respostas/ }).click(); await page.getByRole("button", { name: /Espanha/ }).click(); await page.waitForURL(/a1-1/);
  await goTo(page, "hoje"); ok((await page.locator("body").innerText()).includes("Clara M.A") && (await page.locator("body").innerText()).includes("0 de 20"), width + " recomeça do zero, com o nome à vista"); ok(!errors.length, width + " sem erros " + errors);
}
await b.close(); process.exit(bad ? 1 : 0);
