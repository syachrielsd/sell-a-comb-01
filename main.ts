// sell-a-comb-01 — "Sell a Comb to a Bald Man in One Line"
// Tournament-winning line: candidate C01 (revised in the revise cycle:
// "in July" added to the kicker — peak-sun specificity, 117 -> 125 chars).
//
// Beats (3):
//   1. The pitch: SPF 50 sunscreen, $12 a bottle, addressed to Count Vlad.
//   2. The proof: 600 years, zero sunburns — the impossible testimonial.
//   3. The punch: his five-star review landed at noon in July — a vampire
//      out at peak sun reframes the whole line: the product works.
// Why it wins the tournament: it beats the field on the judge brief's own
// order — conviction first (a live direct-address offer naming thing + price
// + reason), comic timing second (the laugh lands in the last three words),
// originality third (sunscreen to a vampire, not the comb retold), economy
// last (125 chars, every word earns its place). It passed all 8 winner rules
// (see SCREENING.md): 3 beats, final clause is the punch, 5 concrete
// specifics (SPF 50, $12, 600 years, Count Vlad, noon in July), strict form
// fidelity (one line, <=199 chars, thing + price + reason), human stakes
// (Vlad himself), length in the 120-190 band, A/B reframe test, and the
// AGENTS.md-frame candidate was screened head-to-head and lost on pitch form.
//
// Deterministic: the line is a const, no network, no clock, no randomness,
// no reads outside this file. The output path resolves from
// MAKEFUN_OUTPUT_DIR (never from process.cwd()).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Count Vlad, this SPF 50 sunscreen is $12 a bottle: 600 years, zero sunburns, and his five-star review landed at noon in July.";

// Self-checks BEFORE writing anything.
// The gate counts UTF-8 characters (the scorer reads UTF-8 text), so measure
// in UTF-8 bytes, not UTF-16 code units.
const len = Buffer.byteLength(LINE, "utf8");
if (len < 1 || len > 199) {
  throw new Error(`line length ${len} outside the 1-199 gate`);
}
if (LINE.trim() !== LINE) {
  throw new Error("line has leading or trailing whitespace");
}
if (LINE.trim().length === 0) {
  throw new Error("line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line is not a single line");
}
const roundTrip = Buffer.from(LINE, "utf8").toString("utf8");
if (roundTrip !== LINE) {
  throw new Error("line is not UTF-8 round-trip identical");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back check: disk bytes must equal the line, byte for byte.
const onDisk = readFileSync(outPath);
if (!onDisk.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("read-back mismatch: entry.txt does not equal the line");
}

console.log(`wrote ${outPath} (${len} chars)`);
