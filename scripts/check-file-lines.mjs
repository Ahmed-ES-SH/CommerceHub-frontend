// AGENTS.md, File size: every source file stays at or under 300 lines.
// ESLint's max-lines covers JS/TS; this script also covers CSS and JSON.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const MAX_LINES = 300;
const ROOTS = ["app", "scripts", "proxy.ts", "next.config.ts", "eslint.config.mjs"];
const EXTENSIONS = /\.(tsx?|jsx?|mjs|cjs|css|json)$/;
const SKIP_DIRS = new Set(["node_modules", ".next"]);

function collect(path, out) {
  let stats;
  try {
    stats = statSync(path);
  } catch {
    return out;
  }
  if (stats.isDirectory()) {
    for (const name of readdirSync(path)) {
      if (!SKIP_DIRS.has(name)) collect(join(path, name), out);
    }
  } else if (EXTENSIONS.test(path)) {
    out.push(path);
  }
  return out;
}

const tooLong = ROOTS.flatMap((root) => collect(root, []))
  .map((file) => ({ file, lines: readFileSync(file, "utf8").split(/\r?\n/).length }))
  .filter(({ lines }) => lines > MAX_LINES);

if (tooLong.length) {
  for (const { file, lines } of tooLong) {
    console.error(`${relative(".", file)}: ${lines} lines (max ${MAX_LINES})`);
  }
  console.error("Split these files: see AGENTS.md, File size.");
  process.exit(1);
}
console.log(`check:lines passed: no file over ${MAX_LINES} lines.`);
