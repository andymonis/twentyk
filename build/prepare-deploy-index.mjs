import { copyFile, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const srcDir = path.join(root, "src");
const distDir = path.join(root, "dist");

const srcIndex = path.join(srcDir, "index.html");
const srcCss = path.join(srcDir, "site.css");
const distIndex = path.join(distDir, "index.html");
const distCss = path.join(distDir, "site.css");

const START_MARKER = "<!-- list-of-apps -->";
const END_MARKER = "<!-- /list-of-apps -->";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function getAppNames() {
  const entries = await readdir(distDir, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));
}

function buildAppRows(appNames) {
  if (!appNames.length) {
    return "<p>No apps available.</p>";
  }

  return appNames
    .map((appName) => {
      const safeName = escapeHtml(appName);
      return `<p><a href="./${safeName}/">${safeName}</a></p>`;
    })
    .join("\n");
}

function injectAppRows(template, rows) {
  const start = template.indexOf(START_MARKER);
  const end = template.indexOf(END_MARKER);

  if (start === -1 || end === -1 || end <= start) {
    throw new Error("Could not find list markers in src/index.html");
  }

  const head = template.slice(0, start + START_MARKER.length);
  const tail = template.slice(end);
  return `${head}\n${rows}\n        ${tail}`;
}

async function main() {
  await mkdir(distDir, { recursive: true });

  const [indexTemplate, appNames] = await Promise.all([
    readFile(srcIndex, "utf8"),
    getAppNames()
  ]);

  const rows = buildAppRows(appNames);
  const indexOutput = injectAppRows(indexTemplate, rows);

  await Promise.all([
    writeFile(distIndex, indexOutput),
    copyFile(srcCss, distCss)
  ]);

  console.log(`Prepared dist index with ${appNames.length} app link(s).`);
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});