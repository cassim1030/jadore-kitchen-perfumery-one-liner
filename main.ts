import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "Kitchen 'Golden Hour Bloom' design, 50g, J'adore-inspired original—do not mix/apply yet. 0.01g scale, ethanol-soluble oils; base: synthetic musk 0.8g, vanilla 0.6g, cedar 0.5g, blackberry 0.3g; heart: jasmine 0.7g, rose 0.5g, tuberose 0.4g, lily-of-the-valley (no Lilial) 0.3g, freesia 0.3g, orchid 0.2g, plum 0.2g, violet 0.2g; top: pear 0.3g, melon 0.2g, magnolia 0.2g, peach 0.1g, FCF mandarin 0.1g, FCF bergamot 0.1g (concentrate 6.0g/12%). Verify product/grade/supplier/lot, INCI/allergens, SDS and IFRA Category 4 limits, all 18; no cold-pressed citrus; proceed only if every limit is met, else reformulate. Add 96% perfumery ethanol 44.0g/88%, never rubbing alcohol; cap, shake 1 minute. Macerate 14 days-4 weeks dark; label ingredients/date. Patch-test one drop inner elbow, wait 24h, not a safety assessment. Avoid eyes/broken skin; stop if irritated; keep from children/flames.";
const GATE = { min: 1, max: 900 } as const;
const NOTES = ["pear", "melon", "magnolia", "peach", "mandarin", "bergamot", "jasmine",
  "lily-of-the-valley", "tuberose", "freesia", "rose", "orchid", "plum", "violet",
  "musk", "vanilla", "cedar", "blackberry"];
const REQUIRED = [...NOTES, "Patch-test", "Macerate 14 days-4 weeks", "no Lilial"];
function checkEntry(text: string): string[] {
  const problems = REQUIRED.filter((part) => !text.includes(part)).map((p) => `missing: ${p}`);
  if (text.length < GATE.min || text.length > GATE.max) problems.push("gate 1-900");
  if (!text.trim()) problems.push("entry must not be blank");
  return problems;
}
function assertGate(text: string): void {
  const problems = checkEntry(text);
  if (problems.length) throw new Error(problems.join("; "));
}
function writeEntry(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}
assertGate(ENTRY); writeEntry(ENTRY);
console.log(`entry.txt written: ${ENTRY.length} chars`);
