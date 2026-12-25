// Contraste AA das telas novas, antes e depois de corrigir. Capturas em shots/exames.
import fs from "node:fs"; import { launch, open, goTo } from "./lib.mjs";
const audit = () => {
  const px = (c) => { const x = document.createElement("canvas").getContext("2d"); x.fillStyle = c; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data]; };
  const cache = {}, get = (c) => (cache[c] ??= px(c));
  const L = (c) => c.slice(0, 3).map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
  const out = [];
  for (const e of document.querySelectorAll("#root *")) {
    if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || e.closest(".vh,[aria-hidden],button:disabled,svg,style")) continue;
    const s = getComputedStyle(e); let p = e, bg; while (p) { const c = get(getComputedStyle(p).backgroundColor); if (c[3] > 250) { bg = c; break; } p = p.parentElement; }
    const a = L(get(s.color)), d = L(bg || [255, 255, 255]), ratio = (Math.max(a, d) + .05) / (Math.min(a, d) + .05), size = parseFloat(s.fontSize);
    if (ratio < (size >= 24 || (size >= 18.66 && s.fontWeight >= 700) ? 3 : 4.5)) out.push(`${e.tagName}.${e.className} "${e.textContent.slice(0, 20)}" ${ratio.toFixed(2)}`);
  }
  return out;
};
const b = await launch(), out = new Set(); fs.mkdirSync("shots/exames", { recursive: true });
const R = ["", "dele", "dele/B1", "siele", "comparar", "ccse", "leitura/l-b2-reconstruir", "escuta/o-a1-tienda", "escrita/w-b2-grafico", "fala/s-a1-cocina", "fala/s-a2-mercado", "fala/s-b1-parque", "fala/s-b2-oficina", "gramatica/condicionales", "vocabulario", "vocabulario/comida", "verbos", "verbos/tema/irregulares", "verbos/negarse", "simulado/A1", "simulado"];
for (const w of [1280, 375]) { const { page } = await open(b, { width: w, height: 860 });
  for (const r of R) { await goTo(page, "exames/" + r); const go = page.locator("button", { hasText: /^Começar$/ }); if (r === "simulado/A1") await go.click();
    const c = page.locator("button", { hasText: /^(Corrigir|Entregar)$/ }).first(); if (await c.count()) { for (const s of await page.locator(".ex-block .opt input").all().then((a) => a.slice(0, 1))) await s.click(); if (w === 1280) await c.click(); }
    if (w === 1280) (await page.evaluate(audit)).forEach((x) => out.add(r + " " + x));
    await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: `shots/exames/c${w}-${r.replace(/\W+/g, "_") || "home"}.png`, fullPage: true }); } }
await b.close(); console.log([...out].slice(0, 20).join("\n") || "contraste AA: sem problemas"); if (out.size) process.exitCode = 1;
