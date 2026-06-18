import { build } from "esbuild";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const srcApps = path.join(root, "src", "apps");
const dist = path.join(root, "dist");

function minifyCss(css) {
  return css
    .replace(/\/\*[^]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,])\s*/g, "$1")
    .trim();
}

async function buildApp(appName) {
  const appDir = path.join(srcApps, appName);
  const htmlPath = path.join(appDir, "index.html");
  const cssPath = path.join(appDir, "style.css");
  const jsPath = path.join(appDir, "main.js");

  const [htmlTemplate, cssSource] = await Promise.all([
    readFile(htmlPath, "utf8"),
    readFile(cssPath, "utf8")
  ]);

  const jsBuild = await build({
    entryPoints: [jsPath],
    bundle: true,
    minify: true,
    format: "esm",
    target: "es2020",
    write: false
  });

  const js = jsBuild.outputFiles[0].text.trim();
  const css = minifyCss(cssSource);
  const html = htmlTemplate
    .replace("<!--INLINE_CSS-->", css)
    .replace("<!--INLINE_JS-->", js)
    .replace(/>\s+</g, "><")
    .trim();

  const outDir = path.join(dist, appName);
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, "index.html"), `${html}\n`);
}

async function getAppNames() {
  const fs = await import("node:fs/promises");
  const entries = await fs.readdir(srcApps, { withFileTypes: true });
  return entries.filter((e) => e.isDirectory()).map((e) => e.name);
}

async function main() {
  await rm(dist, { recursive: true, force: true });
  await mkdir(dist, { recursive: true });

  const appNames = await getAppNames();
  await Promise.all(appNames.map(buildApp));
  console.log(`Built ${appNames.length} app(s): ${appNames.join(", ")}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
