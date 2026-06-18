import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");
const maxAppBytes = Number(process.env.MAX_APP_BYTES || 20 * 1024);

async function listFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return listFiles(fullPath);
    return [fullPath];
  }));
  return files.flat();
}

function formatBytes(bytes) {
  return `${bytes} B (${(bytes / 1024).toFixed(2)} KB)`;
}

async function main() {
  const entries = await readdir(dist, { withFileTypes: true });
  const appDirs = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
  const overBudgetApps = [];

  for (const appName of appDirs) {
    const files = await listFiles(path.join(dist, appName));
    let rawTotal = 0;
    let gzipTotal = 0;
    let brotliTotal = 0;

    for (const file of files) {
      const data = await readFile(file);
      rawTotal += data.byteLength;
      gzipTotal += zlib.gzipSync(data, { level: 9 }).byteLength;
      brotliTotal += zlib.brotliCompressSync(data).byteLength;
    }

    console.log(`App ${appName} raw size:    ${formatBytes(rawTotal)}`);
    console.log(`App ${appName} gzip size:   ${formatBytes(gzipTotal)}`);
    console.log(`App ${appName} brotli size: ${formatBytes(brotliTotal)}`);
    console.log(`Per-app budget limit:       ${formatBytes(maxAppBytes)}`);

    if (rawTotal > maxAppBytes) {
      overBudgetApps.push({ appName, rawTotal });
    }
  }

  if (overBudgetApps.length > 0) {
    for (const item of overBudgetApps) {
      console.error(`Size budget exceeded: ${item.appName} is ${formatBytes(item.rawTotal)}.`);
    }
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
