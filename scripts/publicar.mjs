// Valida, compila e publica a web no GitHub Pages: dist-pages/ vira a ramificação gh-pages. Uso: npm run publicar
import { execFileSync as run } from "node:child_process"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), index = path.join(root, ".git", "index-pages");
const show = { cwd: root, stdio: "inherit" };
for (const s of ["validate-content.mjs", "validate-exames.mjs", "validate-ruta.mjs"]) run(process.execPath, ["scripts/" + s], show);
run(process.execPath, ["scripts/build-web.mjs", "--paginas"], show);
fs.writeFileSync(path.join(root, "dist-pages/.nojekyll"), "");
// Um índice à parte: a cópia de trabalho e a ramificação atual ficam como estão.
const git = (...a) => run("git", a, { cwd: root, encoding: "utf8", env: { ...process.env, GIT_INDEX_FILE: index } }).trim();
fs.rmSync(index, { force: true });
git("--work-tree=dist-pages", "add", "-A", "-f", ".");
const tree = git("write-tree"), old = git("ls-remote", "origin", "refs/heads/gh-pages").split("\t")[0];
if (old) git("fetch", "-q", "origin", "gh-pages");
const commit = git("commit-tree", tree, ...(old ? ["-p", old] : []), "-m", `Web publicada a partir de ${git("rev-parse", "--short", "HEAD")}`);
fs.rmSync(index, { force: true });
run("git", ["push", "origin", `${commit}:refs/heads/gh-pages`], show);
