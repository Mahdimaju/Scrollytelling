import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SOURCE_DIRS = ["app", "components", "data", "lib"];

function walk(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      results.push(...walk(full));
    } else if (/\.(ts|tsx|css)$/.test(entry)) {
      results.push(full);
    }
  }
  return results;
}

const files = SOURCE_DIRS.flatMap((d) => walk(path.join(ROOT, d)));
assert.ok(files.length > 15, "Expected source files across app/components/data/lib");

const bannedBuzzwords = [
  /AI\s+Powered/i,
  /Next\s+Generation/i,
  /Revolutionary/i,
  /Cutting\s+Edge/i,
  /\bSeamless\b/i,
];

for (const file of files) {
  const content = readFileSync(file, "utf8");
  const rel = path.relative(ROOT, file);

  assert.equal(
    content.includes("\u2014"),
    false,
    `R-02 violation: em dash found in ${rel}`
  );

  for (const pattern of bannedBuzzwords) {
    assert.equal(
      pattern.test(content),
      false,
      `R-16 violation (${pattern}) found in ${rel}`
    );
  }
}

// Verify all 7 summits and exact PRD elevations appear in seed data.
const seedText = readFileSync(path.join(ROOT, "data", "seed-mountains.ts"), "utf8");
const expectedElevations = [4884, 3805, 3726, 3676, 3478, 3027, 2278];
for (const elev of expectedElevations) {
  assert.ok(
    seedText.includes(`elevationMeters: ${elev}`),
    `Missing PRD elevation ${elev} in data/seed-mountains.ts`
  );
}

console.log(
  `PASS: Checked ${files.length} source files (0 em dashes, 0 banned buzzwords, all 7 PRD summit elevations verified).`
);
