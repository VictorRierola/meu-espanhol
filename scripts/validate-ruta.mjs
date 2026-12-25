// Confere os módulos de src/ruta e escreve a matriz de cobertura. Uso: node scripts/validate-ruta.mjs [--matriz]
import esbuild from "esbuild"; import path from "node:path"; import { fileURLToPath, pathToFileURL } from "node:url"; import fs from "node:fs"; import os from "node:os";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = ["ruta/percurso", "data/topics", "data/skills", "data/vocab", "data/verbs", "exames/data/gramatica", "exames/data/vocabulario", "exames/logic/tempos", "logic/engine"].map((f, i) => `export * as m${i} from "./src/${f}.js";`).join("\n") + `\nexport { checkTyped } from "./src/logic/text.js";`;
const r = await esbuild.build({ stdin: { contents: src, resolveDir: root }, bundle: true, write: false, format: "esm", platform: "node", loader: { ".js": "jsx" } });
const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "rt-")), "d.mjs"); fs.writeFileSync(tmp, r.outputFiles[0].text);
const B = await import(pathToFileURL(tmp).href), D = Object.assign({}, ...Object.keys(B).filter((k) => /^m\d/.test(k)).map((k) => B[k]));
const bad = [], err = (id, m) => bad.push(`${id}: ${m}`);
const flat = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\p{L}\d ]/gu, "").replace(/\s+/g, " ").trim();
const seenId = new Set(), seenQ = new Map(), rows = [];
const THEMES = new Set(D.THEMES.map((t) => t.id)), CATS = new Set(D.CATEGORIES), GRAM = new Set(D.GRAMATICA.map((g) => g.id)), VERB = new Set(D.VERBS.map((v) => v.inf)), ALLV = new Set(D.ALL_VERBS.map((v) => v.inf));
for (const m of D.MODULES) {
  const before = bad.length, id = m.id;
  if (seenId.has(id)) err(id, "id repetido"); seenId.add(id);
  if (!m.title || !m.goal) err(id, "sem título ou objetivo");
  if (!D.SKILL_BY_ID[m.skill]) err(id, "habilidade " + m.skill);
  m.topics.forEach((t) => D.TOPIC_BY_ID[t] || err(id, "tema " + t)); m.lessons.forEach((t) => GRAM.has(t) || err(id, "aula " + t));
  m.cats.forEach((t) => CATS.has(t) || err(id, "categoria " + t)); m.themes.forEach((t) => THEMES.has(t) || err(id, "tema de vocabulário " + t)); m.verbs.forEach((t) => VERB.has(t) || ALLV.has(t) || err(id, "verbo " + t));
  if (!m.cats.length) err(id, "sem categoria"); if (!m.verbs.length) err(id, "sem verbos");
  const ownEx = m.parts.reduce((n, x) => n + (x.ex?.length || 0), 0);
  if (!m.topics.length && !m.lessons.length && (m.parts.length < 2 || ownEx < 4)) err(id, `explicação curta: ${m.parts.length} partes, ${ownEx} exemplos`);
  for (const x of m.parts) { if (x.ex?.some((e) => /\*/.test(e.join()))) err(id, "negrito em exemplo"); if (!x.p && !x.table && !x.ex) err(id, "parte vazia " + x.h); if (x.table?.some((l) => l.length !== x.table[0].length)) err(id, "tabela torta " + x.h); if (x.p && new Set(x.p).size !== x.p.length) err(id, "parágrafo repetido"); }
  if (m.mistakes.length < 3) err(id, `${m.mistakes.length} erros frequentes`); if (new Set(m.mistakes.map((x) => x[0])).size !== m.mistakes.length) err(id, "erro repetido");
  if (m.treino.length < 6 || m.prova.length < 6) err(id, `${m.treino.length} exercícios e ${m.prova.length} de avaliação`);
  for (const b of [...m.treino, ...m.prova]) {
    const at = `${id} "${b.q.slice(0, 45)}"`, key = flat(b.q + (b.o ? [...b.o].sort().join() : ""));
    if (seenQ.has(key)) err(at, "pergunta repetida em " + seenQ.get(key)); seenQ.set(key, id);
    if (!b.x) err(at, "sem explicação");
    if (b.t === "mc") { if (b.o.length < 3) err(at, "poucas opções"); if (new Set(b.o).size !== b.o.length) err(at, "opções repetidas"); if (b.o.some((o) => !o)) err(at, "opção vazia"); }
    else { if (!/___/.test(b.q)) err(at, "sem lacuna"); for (const a of b.a) if (B.checkTyped(a, b.a) !== "ok") err(at, "a resposta certa não é aceita: " + a); }
    if (/\*|`|\bundefined\b/.test(b.q + b.x + (b.o || b.a).join())) err(at, "marcação solta");
  }
  const words = D.wordsOf(m); if (words.length < 6) err(id, `${words.length} palavras`); if (words.some((w) => !w.es || !w.pt || !w.ex)) err(id, "palavra incompleta");
  const apply = D.applyOf(m); if (apply.length !== 4 || apply.some((a) => !a.id || !a.title)) err(id, "falta atividade de uso");
  rows.push({ m, words: words.length, ownEx, apply, drills: D.DRILLS.filter((d) => d.skill === m.skill).length, ok: bad.length === before });
}
for (const t of Object.keys(D.TOPIC_BY_ID)) if (!D.MODULES.some((m) => m.topics.includes(t))) err("tema " + t, "não aparece em nenhum módulo");
for (const g of GRAM) if (!D.MODULES.some((m) => m.lessons.includes(g))) err("aula " + g, "não aparece em nenhum módulo");
for (const c of CATS) if (!D.MODULES.some((m) => m.cats.includes(c))) err("categoria " + c, "não aparece em nenhum módulo");
for (const c of THEMES) if (!D.MODULES.some((m) => m.themes.includes(c))) err("tema de vocabulário " + c, "não aparece em nenhum módulo");
// As quatro habilidades: cada atividade de um nível aparece em algum módulo?
for (const l of D.LEVELS) { const x = D.levelExam(l, (a) => a, (a) => a[0]); if (x.items.length < 18 || !x.read || !x.listen) err("avaliação " + l, `${x.items.length} perguntas`); }
const n = (f) => D.MODULES.reduce((s, m) => s + f(m), 0);
console.log(`${D.MODULES.length} módulos (${D.LEVELS.map((l) => l + " " + D.modulesOf(l).length).join(", ")}); ${n((m) => m.treino.length)} exercícios e ${n((m) => m.prova.length)} perguntas de avaliação; ${n((m) => m.mistakes.length)} erros frequentes`);
console.log(bad.length ? bad.join("\n") : "OK"); if (bad.length) process.exitCode = 1;
if (process.argv.includes("--matriz")) {
  const dir = path.join(root, "docs/recorrido"), seen = Object.assign({}, ...(fs.existsSync(dir) ? fs.readdirSync(dir) : []).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"))));
  const cell = (s) => String(s).replace(/\|/g, "/");
  const lines = rows.map(({ m, words, ownEx, apply, drills, ok }) => { const w = seen[m.id];
    return `| ${m.level} | ${cell(m.title)} | ${[m.parts.length && `própria (${m.parts.length} partes, ${ownEx} exemplos)`, ...m.topics.map((t) => "tema " + t), ...m.lessons.map((t) => "aula " + t)].filter(Boolean).join("; ")} | ${words} | ${m.verbs.length} | ${m.treino.length} + ${drills} de treino livre | ${m.treino.length + m.prova.length} com explicação | ${m.prova.length} | ${apply.map((a) => a.id).join(", ")} | \`#/aprender/rota/modulo/${m.id}\` | ${w ? "sim" : "não"} | ${!ok ? "Precisa de correção" : !w ? "Incompleto: falta percorrer no navegador" : m.parts.length ? "Criado e verificado" : "Completo"} |`; });
  fs.mkdirSync(path.join(root, "docs"), { recursive: true });
  fs.writeFileSync(path.join(root, "docs/COBERTURA.md"), `# Matriz de cobertura\n\nGerada por \`npm run cobertura\`. Não edite à mão. A coluna "Percorrido" só diz sim quando \`tests/ruta.mjs\` abriu o módulo no navegador, respondeu a tudo e conferiu o progresso salvo.\n\n"Completo": a explicação já existia no app e ganhou exercícios, avaliação e lugar na rota. "Criado e verificado": a explicação também é nova.\nA verificação é automática e de leitura nossa; não houve revisão por docente nativo.\n\n| Nível | Módulo | Teoria | Palavras | Verbos | Exercícios | Soluções | Avaliação | Ler, escutar, escrever, falar | Rota | Percorrido | Estado |\n|---|---|---|---|---|---|---|---|---|---|---|---|\n${lines.join("\n")}\n`);
  console.log(`docs/COBERTURA.md: ${rows.length} linhas, ${rows.filter((x) => seen[x.m.id] && x.ok).length} percorridas`);
}
