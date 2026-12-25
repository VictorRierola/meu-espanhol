// Versão para publicar na web, com contas: dist-web/ (HTML, JS, CSS e fontes separados, com cache longo).
// Uso: node scripts/build-web.mjs            lê FIREBASE_* do ambiente ou do arquivo .env
//      node scripts/build-web.mjs --emulador contas no emulador local, para testes
import esbuild from "esbuild"; import postcss from "postcss"; import tailwind from "tailwindcss";
import crypto from "node:crypto"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), p = (...x) => path.join(root, ...x);
const local = process.argv.includes("--emulador"), out = p(local ? "dist-web-teste" : "dist-web");
if (!local && fs.existsSync(p(".env"))) process.loadEnvFile(p(".env"));
const need = { apiKey: "FIREBASE_API_KEY", authDomain: "FIREBASE_AUTH_DOMAIN", projectId: "FIREBASE_PROJECT_ID", appId: "FIREBASE_APP_ID" };
const cloud = local ? { apiKey: "demo", authDomain: "localhost", projectId: "demo-meu-espanhol", appId: "demo", emulator: true } : Object.fromEntries(Object.entries(need).map(([k, v]) => [k, process.env[v]?.trim()]));
const missing = Object.keys(need).filter((k) => !cloud[k]).map((k) => need[k]);
// Publicar sem contas por descuido seria pior do que não publicar.
if (missing.length) { console.error(`Faltam variáveis de ambiente: ${missing.join(", ")}. Veja .env.example.`); process.exit(1); }

fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(path.join(out, "assets"), { recursive: true });
const asset = (name, data) => { const ext = path.extname(name), file = `assets/${path.basename(name, ext)}-${crypto.createHash("sha256").update(data).digest("hex").slice(0, 10)}${ext}`; fs.writeFileSync(path.join(out, file), data); return "/" + file; };
const font = (pkg, file) => asset(file, fs.readFileSync(p("node_modules/@fontsource-variable", pkg, "files", file)));
const [js, css] = await Promise.all([
  esbuild.build({ entryPoints: { app: p("src/main.jsx") }, bundle: true, splitting: true, format: "esm", outdir: path.join(out, "assets"), entryNames: "[name]-[hash]", chunkNames: "parte-[hash]", minify: true, charset: "utf8", jsx: "automatic", target: ["chrome100", "safari15", "firefox100"], define: { "process.env.NODE_ENV": '"production"', __CLOUD__: JSON.stringify(cloud) }, metafile: true, legalComments: "none", logLevel: "warning" }),
  postcss([tailwind({ config: p("tailwind.config.cjs") })]).process(fs.readFileSync(p("src/styles.css"), "utf8"), { from: p("src/styles.css") }),
]);
const gab = font("gabarito", "gabarito-latin-wght-normal.woff2"), ale = font("alegreya", "alegreya-latin-wght-normal.woff2");
const sheet = asset("estilo.css", (await esbuild.transform(css.css, { loader: "css", minify: true, charset: "utf8" })).code.replaceAll("__GABARITO__", gab).replaceAll("__ALEGREYA__", ale));
const [entry, info] = Object.entries(js.metafile.outputs).find(([, o]) => o.entryPoint?.endsWith("main.jsx"));
const main = "/assets/" + path.basename(entry), parts = info.imports.filter((i) => i.kind === "import-statement").map((i) => "/assets/" + path.basename(i.path));
const icon = fs.readFileSync(p("src/index.html"), "utf8").match(/data:image\/svg\+xml,([^"]+)"/)[1];
fs.writeFileSync(path.join(out, "icone.svg"), decodeURIComponent(icon));
fs.writeFileSync(path.join(out, "robots.txt"), "User-agent: *\nAllow: /\n");
fs.writeFileSync(path.join(out, "manifest.webmanifest"), JSON.stringify({ name: "Meu Espanhol", short_name: "Meu Espanhol", lang: "pt-BR", start_url: "/", display: "standalone", background_color: "#f3f6fc", theme_color: "#16224F", icons: [{ src: "/icone.svg", sizes: "any", type: "image/svg+xml" }] }));
const html = fs.readFileSync(p("src/index.html"), "utf8")
  .replace(/<link rel="icon"[^>]*>/, () => `<link rel="icon" href="/icone.svg" type="image/svg+xml" />\n<link rel="manifest" href="/manifest.webmanifest" />\n<meta property="og:title" content="Meu Espanhol" />\n<meta property="og:description" content="Curso de espanhol para brasileiros, do A1 ao C2, com preparação para DELE e SIELE." />\n<meta property="og:type" content="website" />\n<link rel="preload" href="${gab}" as="font" type="font/woff2" crossorigin />`)
  .replace("<style>/*__CSS__*/</style>", () => `<link rel="stylesheet" href="${sheet}" />\n${parts.map((x) => `<link rel="modulepreload" href="${x}" />`).join("\n")}`)
  .replace("<script>/*__JS__*/</script>", () => `<script type="module" src="${main}"></script>`);
if (/__(CSS|JS)__/.test(html)) throw new Error("index.html mudou: marca não encontrada");
fs.writeFileSync(path.join(out, "index.html"), html);
const size = fs.readdirSync(path.join(out, "assets")).map((f) => [f, Math.round(fs.statSync(path.join(out, "assets", f)).size / 1024)]);
console.log(`${path.basename(out)}/ pronto: ${size.map(([f, k]) => `${f} ${k} KB`).join(", ")}`);
