#!/usr/bin/env node
/**
 * Fast, dependency-free JPEG page extractor for large scanned book PDFs
 * (such as COMPACT IT Preliminary or Job Solution scans).
 *
 * Usage:
 *   npm run extract-pdf -- "C:\path\to\book.pdf" "extracted_pages/book_name"
 */
import fs from "fs";
import path from "path";

const [, , pdfArg, outArg] = process.argv;

if (!pdfArg) {
  console.error(
    'Usage: node scripts/extract-pdf-pages.mjs "<path-to-scanned.pdf>" [output-dir]'
  );
  process.exit(1);
}

const pdfPath = path.resolve(pdfArg);
if (!fs.existsSync(pdfPath)) {
  console.error(`File not found: ${pdfPath}`);
  process.exit(1);
}

const baseName = path.basename(pdfPath, path.extname(pdfPath));
const outDir = path.resolve(outArg || path.join("extracted_pages", baseName));
fs.mkdirSync(outDir, { recursive: true });

console.log(`Reading ${pdfPath}...`);
const buf = fs.readFileSync(pdfPath);

const jpegStartSig = Buffer.from([0xff, 0xd8, 0xff]);
const endStreamSig = Buffer.from("endstream");

const pages = [];
let idx = 0;

while (idx < buf.length) {
  const start = buf.indexOf(jpegStartSig, idx);
  if (start === -1) break;
  const endStream = buf.indexOf(endStreamSig, start);
  if (endStream === -1) break;

  let end = endStream;
  while (end > start && !(buf[end - 2] === 0xff && buf[end - 1] === 0xd9)) {
    end--;
  }
  if (end > start + 10_000) {
    pages.push({ start, end });
  }
  idx = endStream + 9;
}

if (pages.length === 0) {
  console.warn("No embedded JPEG scans found in this PDF (it may be a text-based PDF).");
  process.exit(0);
}

pages.forEach((p, i) => {
  const fileName = `page_${String(i + 1).padStart(3, "0")}.jpg`;
  const target = path.join(outDir, fileName);
  fs.writeFileSync(target, buf.subarray(p.start, p.end));
});

console.log(`Extracted ${pages.length} scanned JPEG pages into ${outDir}`);
