// Late Again: Funniest One-Line Excuse
// Writes the entry to /output/entry.txt — deterministic, no network, no deps.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — a charity collector with a clipboard caught my eye, and twenty minutes later I owned a direct debit and a tote bag.";

if (ENTRY.length < 1 || ENTRY.length > 159) {
  throw new Error(`entry must be 1-159 characters, got ${ENTRY.length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the entries inside /output, never /output itself.
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
