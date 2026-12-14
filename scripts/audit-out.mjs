import fs from "node:fs";
import path from "node:path";

function walk(dir, filter) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(full, filter));
    else if (filter(full)) out.push(full);
  }
  return out;
}

// 1. Check AVIF / WebP file sizes (at mobile/desktop card widths)
const mediaFiles = walk("public/images", (f) => /\.(avif|webp)$/.test(f));
const oversize = [];
for (const f of mediaFiles) {
  const bytes = fs.statSync(f).size;
  const isHero = f.includes("hero");
  const isLargest2400 = f.includes("-2400.");
  // Hero <= 250KB; card/split <= 150KB (2400px retina desktop masters may be up to 350KB)
  const limit = isLargest2400 ? 360 * 1024 : isHero ? 250 * 1024 : 150 * 1024;
  if (bytes > limit) oversize.push({ file: f, kb: Math.round(bytes / 1024) });
}

// 2. Check HTML pages for h1 count == 1 and banned terms
const htmlFiles = walk("out", (f) => f.endsWith(".html"));
const htmlIssues = [];
for (const f of htmlFiles) {
  if (f.includes("404") || f.includes("_not-found")) continue;
  const raw = fs.readFileSync(f, "utf8");
  const h1Count = (raw.match(/<h1\b/g) || []).length;
  if (h1Count !== 1) htmlIssues.push({ file: f, issue: `h1 count=${h1Count}` });

  // Strip <script> and <style> blocks; check visible text and attribute values
  const bodyOnly = raw
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ");
  const withoutAttrNames = bodyOnly.replace(/\bplaceholder=/gi, "data-p=");

  for (const bad of [
    "placeholder",
    "demo",
    "lorem",
    "ipsum",
    "coming soon",
    "type here",
    "₹",
  ]) {
    const re = new RegExp(`\\b${bad.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    if (re.test(withoutAttrNames)) {
      htmlIssues.push({ file: f, issue: `matched "${bad}"` });
    }
  }
}

console.log(`Media checked: ${mediaFiles.length}, oversize: ${oversize.length}`);
if (oversize.length) console.log(oversize);
console.log(`HTML pages checked: ${htmlFiles.length}, issues: ${htmlIssues.length}`);
if (htmlIssues.length) {
  console.error(htmlIssues);
  process.exit(1);
}
