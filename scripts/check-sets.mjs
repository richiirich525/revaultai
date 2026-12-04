/*
  check-sets — RevaultAI

  Every piece a set places has to exist on disk.

  loadPiece catches a failed load and returns null, and place() skips a null,
  which is correct: one missing prop must not take down a whole set. The cost
  of that correctness is silence. Seventeen pieces were declared with no file
  behind them, three of those were placed in real sets, and nineteen
  placements had been rendering nothing for long enough that nobody knew when
  it started. A live signed-out walkthrough found two of them.

  So the graceful fallback stays, and this stops it being the only thing
  between a missing asset and a shipped set.

  Resolution order is pieceInfo's, not an approximation of it: VEHICLE_META,
  then PIECE_META, then the furniture default. A check that resolved paths its
  own way would pass while the app looked somewhere else, which is the failure
  this file exists to prevent.
*/

import fs from "node:fs";
import path from "node:path";

const read = (f) => fs.readFileSync(f, "utf8");
const exteriors = read("src/lib/setExteriors.js");
const catalog = read("src/lib/setCatalog.js");
const vehicles = read("src/lib/setVehicles.js");

const metaFrom = (src) =>
  new Map([...src.matchAll(/"([^"]+)":\s*\{\s*dir:\s*"([^"]+)"/g)].map((m) => [m[1], m[2]]));

const PIECE_META = metaFrom(exteriors);
const VEHICLE_META = metaFrom(vehicles);

/* Mirrors pieceInfo in setCatalog.js. */
const dirFor = (name) => VEHICLE_META.get(name) ?? PIECE_META.get(name) ?? "furniture";

const placed = new Set();
for (const src of [exteriors, catalog]) {
  for (const m of src.matchAll(/piece:\s*"([^"]+)"/g)) placed.add(m[1]);
}

const fails = [];

for (const piece of [...placed].sort()) {
  const file = path.join("public/models", dirFor(piece), piece + ".glb");
  if (!fs.existsSync(file)) fails.push(`a set places "${piece}", but ${file} is not there`);
}

/* A declaration with no file is a trap for whoever places it next. */
for (const [piece, dir] of [...PIECE_META, ...VEHICLE_META]) {
  const file = path.join("public/models", dir, piece + ".glb");
  if (!fs.existsSync(file)) fails.push(`"${piece}" is declared in ${dir}/ but ${file} is not there`);
}

if (fails.length) {
  console.error("check-sets FAILED:");
  for (const f of [...new Set(fails)]) console.error("  - " + f);
  console.error("\n  Restore the .glb, or remove the declaration and any placements using it.");
  process.exit(1);
}

console.log(
  `check-sets: ${placed.size} distinct pieces placed across the set library, every file present.`,
);
