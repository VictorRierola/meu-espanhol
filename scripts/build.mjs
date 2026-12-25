// Compila src/ en un único HTML autónomo: dist/meu-espanhol.html
// Uso: node scripts/build.mjs [--watch]
import esbuild from "esbuild";
import postcss from "postcss";
import tailwind from "tailwindcss";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const p = (...x) => path.join(root, ...x);
const font = (pkg, file) => `data:font/woff2;base64,${fs.readFileSync(p("node_modules", "@fontsource-variable", pkg, "files", file)).toString("base64")}`;

export async function build() {
  const t0 = Date.now();
  const [js, css] = await Promise.all([
    esbuild.build({
      entryPoints: [p("src/main.jsx")], bundle: true, write: false, minify: true, charset: "utf8",
      jsx: "automatic", target: ["chrome100", "safari15", "firefox100"],
      define: { "process.env.NODE_ENV": '"production"', __CLOUD__: "null" }, logLevel: "warning",
    }),
    postcss([tailwind({ config: p("tailwind.config.cjs") })]).process(fs.readFileSync(p("src/styles.css"), "utf8"), { from: p("src/styles.css") }),
  ]);
  const minCss = (await esbuild.transform(css.css, { loader: "css", minify: true, charset: "utf8" })).code
    .replaceAll("__GABARITO__", font("gabarito", "gabarito-latin-wght-normal.woff2"))
    .replaceAll("__ALEGREYA__", font("alegreya", "alegreya-latin-wght-normal.woff2"));
  // "</script" dentro de una cadena JS cerraría la etiqueta antes de tiempo.
  const code = js.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
  const html = fs.readFileSync(p("src/index.html"), "utf8")
    .replace("/*__CSS__*/", () => minCss)
    .replace("/*__JS__*/", () => code);
  fs.mkdirSync(p("dist"), { recursive: true });
  fs.writeFileSync(p("dist/meu-espanhol.html"), html);
  console.log(`dist/meu-espanhol.html  ${(html.length / 1e6).toFixed(2)} MB  (JS ${(code.length / 1e6).toFixed(2)}, CSS ${(minCss.length / 1e3).toFixed(0)} KB)  ${Date.now() - t0} ms`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await build();
  if (process.argv.includes("--watch")) {
    let timer;
    fs.watch(p("src"), { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(() => build().catch((e) => console.error(e.message)), 150); });
    console.log("Vigilando src/ …");
  }
}
