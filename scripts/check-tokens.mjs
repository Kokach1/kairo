import fs from "node:fs";
import path from "node:path";

const SRC_DIR = path.resolve("src");
const TOKENS_DIR = path.resolve("src/tokens");

const HEX_RE = /#[0-9a-fA-F]{3,8}\b/g;
const MS_RE = /\b\d+(?:\.\d+)?ms\b/g;
const BEZIER_RE = /cubic-bezier\(/g;

function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (/\.(css|ts|tsx|js|jsx)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const failures = [];

for (const file of walk(SRC_DIR)) {
  if (file.startsWith(TOKENS_DIR)) continue;
  const content = fs.readFileSync(file, "utf8");
  const lines = content.split(/\r?\n/);

  lines.forEach((line, idx) => {
    // Allow Tailwind arbitrary opacity or URL hashes? No raw hex colours anywhere outside tokens/.
    const hexMatches = line.match(HEX_RE);
    if (hexMatches) {
      failures.push(`${path.relative(process.cwd(), file)}:${idx + 1} raw hex: ${hexMatches.join(", ")}`);
    }
    const msMatches = line.match(MS_RE);
    if (msMatches) {
      failures.push(`${path.relative(process.cwd(), file)}:${idx + 1} raw ms literal: ${msMatches.join(", ")}`);
    }
    if (BEZIER_RE.test(line)) {
      failures.push(`${path.relative(process.cwd(), file)}:${idx + 1} raw cubic-bezier()`);
    }
  });
}

if (failures.length > 0) {
  console.error("Token check FAILED:\n" + failures.join("\n"));
  process.exit(1);
}

console.log("Token check PASSED: no raw hex, ms literals, or cubic-bezier() found outside src/tokens/.");
