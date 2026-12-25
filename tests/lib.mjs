import { chromium } from "playwright-core";
import path from "node:path";
import { pathToFileURL } from "node:url";
// APP_URL permite passar as mesmas provas por uma web publicada.
export const URL0 = process.env.APP_URL || pathToFileURL(path.resolve("dist/meu-espanhol.html")).href;
export const launch = () => chromium.launch({ channel: "chrome", headless: true });
export const KEY = "progreso-frances-v4";
export const day = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
export const sample = { learnedVocab: ["el gato", "el perro"], learnedVerbs: ["ser"], exercises: { correct: 70, total: 92 }, xp: 480, sessions: 6, activity: Object.fromEntries([1, 2, 3, 5, 6, 8, 9].map((n) => [day(n), 8 + n * 3])), skillMastery: { "ser-estar": { correct: 9, total: 10, reps: 4, interval: 6, due: 0, ease: 2.5, lastResult: true }, gustar: { correct: 1, total: 4, reps: 0, interval: 1, due: 0, ease: 2, lastResult: false }, presente: { correct: 5, total: 7, reps: 1, interval: 1, due: 0, ease: 2, lastResult: true } }, srs: { "v:el gato": { ease: 2.5, interval: 6, reps: 2, due: 1 }, "b:ser": { ease: 2.5, interval: 6, reps: 2, due: 1 } }, units: { "a1-1": { theory: true, best: 0.8 } }, done: { "li:li-2": 1, "t:clase": 0.8 }, examHistory: [{ level: "A1", correct: 12, total: 18, date: Date.now() }], settings: { level: "A1", goal: 20, variant: "es", rate: 0.9, onboarded: true } };
export async function open(browser, { width = 1280, height = 860, data = sample, voice = true, ...rest } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce", ...rest });
  await ctx.addInitScript(({ KEY, data, voice }) => {
    if (data && !localStorage.getItem(KEY)) localStorage.setItem(KEY, JSON.stringify(data));
    if (voice) { speechSynthesis.getVoices = () => [{ name: "Google español", lang: "es-ES" }]; window.SpeechSynthesisUtterance = function (t) { this.text = t; }; window.__said = []; speechSynthesis.speak = (u) => { window.__said.push(u.text); setTimeout(() => u.onend && u.onend(), 5); }; }
  }, { KEY, data, voice });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror " + e.message));
  page.on("console", (m) => { if (m.type() === "error" && !/net::|Failed to load resource/.test(m.text())) errors.push(m.text().slice(0, 300)); });
  page.__errors = errors;
  return { ctx, page, errors };
}
const errors = (p) => p.__errors?.join(" | ");
export const goTo = async (page, r) => { await page.goto(URL0 + "#/" + r); await page.waitForSelector("h1", { timeout: 12000 }).catch(() => { throw new Error("sem h1: " + r + " " + errors(page)); }); await page.waitForTimeout(60); };
