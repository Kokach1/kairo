import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("out");

const BANNED_WORDS = [
  "placeholder",
  "demo",
  "lorem",
  "ipsum",
  "coming soon",
  "luxury",
  "luxurious",
  "exclusive",
  "bespoke",
  "curated",
  "handpicked",
  "unforgettable",
  "once in a lifetime",
  "world class",
  "premium",
  "signature",
  "journey of a lifetime",
  "hidden gem",
  "₹",
];

function walkHtml(dir) {
  const files = [];
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkHtml(full));
    } else if (entry.name.endsWith(".html")) {
      files.push(full);
    }
  }
  return files;
}

function stripTagsAndAttrs(html) {
  // Remove <script>, <style>, and HTML tags to inspect visible rendered text + meta/title/alt
  const withoutScripts = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ");
  // Keep attribute text from title/meta/alt/placeholder-attr value (not the word "placeholder=" itself)
  const textOnly = withoutScripts.replace(/<[^>]+>/g, " ");
  return textOnly;
}

const htmlFiles = walkHtml(OUT_DIR);
if (htmlFiles.length === 0) {
  console.error("No HTML files found in out/. Run npm run build first.");
  process.exit(1);
}

const failures = [];

for (const file of htmlFiles) {
  const raw = fs.readFileSync(file, "utf8");
  const visible = stripTagsAndAttrs(raw).toLowerCase();

  for (const word of BANNED_WORDS) {
    const re = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    if (re.test(visible)) {
      failures.push(`${path.relative(process.cwd(), file)} contains banned word: "${word}"`);
    }
  }
}

if (failures.length > 0) {
  console.error("Copy check FAILED:\n" + failures.join("\n"));
  process.exit(1);
}

console.log(`Copy check PASSED across ${htmlFiles.length} built HTML pages.`);
