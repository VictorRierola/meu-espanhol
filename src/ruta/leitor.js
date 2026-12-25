/** Lê os módulos escritos em ./data/*.js. Uma linha, uma informação:
 *  @@ id              começa um módulo           t título · g objetivo
 *  f T:tema G:aula    teoria que já existe no app (temas de Aprender, aulas de Exames)
 *  s habilidade       que recebe as respostas    c categorias; de vocabulário   x temas; de Exames   v verbos;
 *  # subtítulo        depois dele: texto, | tabela | (a primeira linha é o cabeçalho), > espanhol = português
 *  ! errado -> certo : por quê
 *  == treino, == prova  e, dentro deles:
 *  ? pergunta :: certa | errada | errada :: explicação
 *  ~ frase com ___ :: resposta | outra aceita :: explicação      (~! exige o acento)      */
const cut = (s, by) => s.split(by).map((x) => x.trim());
export function ler(text, level) {
  const out = [];
  let m, part, where;
  text.split("\n").forEach((raw, n) => {
    const line = raw.trim();
    if (!line) return;
    const bad = (why) => { throw new Error(`${level}, linha ${n + 1}: ${why}: ${line.slice(0, 70)}`); };
    if (line.startsWith("@@ ")) { m = { id: line.slice(3), level, topics: [], lessons: [], cats: [], themes: [], verbs: [], parts: [], mistakes: [], treino: [], prova: [] }; out.push(m); part = where = null; return; }
    if (line.startsWith("== ")) { where = line.slice(3); if (where !== "treino" && where !== "prova") bad("parte desconhecida"); return; }
    if (where) {
      const [head, ans, x] = cut(line.replace(/^(\?|~!|~) /, ""), " :: ");
      if (!x) bad("faltam campos");
      const list = cut(ans, " | ");
      if (line.startsWith("? ")) m[where].push({ t: "mc", q: head, o: list, x });
      else if (line.startsWith("~")) m[where].push({ t: "short", q: head, a: list, strict: line.startsWith("~!"), x });
      else bad("exercício desconhecido");
      return;
    }
    if (line.startsWith("# ")) { part = { h: line.slice(2) }; m.parts.push(part); return; }
    if (line.startsWith("! ")) { const [, a, b, c] = line.match(/^! (.+?) -> (.+?) : (.+)$/) || bad("erro mal escrito"); m.mistakes.push([a, b, c]); return; }
    if (!part) {
      const k = line[0], v = line.slice(2).trim(), many = () => cut(v, ";");
      if (line[1] !== " ") bad("cabeçalho");
      if (k === "t") m.title = v; else if (k === "g") m.goal = v; else if (k === "s") m.skill = v;
      else if (k === "f") v.split(" ").forEach((r) => (r.startsWith("T:") ? m.topics : m.lessons).push(r.slice(2)));
      else if (k === "c") m.cats = many(); else if (k === "x") m.themes = many(); else if (k === "v") m.verbs = many();
      else bad("cabeçalho");
      return;
    }
    if (line.startsWith("|")) { (part.table ??= []).push(cut(line.slice(1), " | ")); return; }
    if (line.startsWith("> ")) { const [a, b] = cut(line.slice(2), " = "); if (!b) bad("exemplo sem tradução"); (part.ex ??= []).push([a, b]); return; }
    (part.p ??= []).push(line);
  });
  return out;
}
