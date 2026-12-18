// Writes the burnt-rice three-step rescue entry to the output directory
// ($MAKEFUN_OUTPUT_DIR, else /output) as entry.txt. No network, no input files.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Burnt Rice, Three Steps: 1) Off heat, lid on 5 min; spoon pale top rice into a bowl, stopping 1cm above the black layer. 2) Cover bowl with a damp towel 5 min to lift smoke; fluff, never stir in black bits. 3) Serve; if acrid, discard—else chill within 1h, reheat once.";

const MAX_CHARS = 280;

function guardEntry(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, gate is 1-${MAX_CHARS}`);
  }
  if (ENTRY.trim().length === 0 || ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not be whitespace-only or have leading/trailing whitespace");
  }
  if (/[\u0000-\u001F\u007F]/.test(ENTRY)) {
    throw new Error("entry must be one line with no newline or control characters");
  }
  // Anchor words from the brief, verbatim, plus the delivery-format proof.
  if (!ENTRY.startsWith("Burnt Rice, Three Steps:")) {
    throw new Error("entry must open with the anchor title 'Burnt Rice, Three Steps:'");
  }
  // Exactly three numbered steps, in order, and no fourth.
  const stepAt = ["1)", "2)", "3)"].map((marker) => ENTRY.indexOf(marker));
  if (stepAt.some((at) => at < 0) || !(stepAt[0] < stepAt[1] && stepAt[1] < stepAt[2])) {
    throw new Error("entry must contain steps 1), 2), 3) in order");
  }
  if (ENTRY.includes("4)")) {
    throw new Error("entry must have exactly three steps, not four");
  }
  for (const marker of ["1)", "2)", "3)"]) {
    if (ENTRY.split(marker).length !== 2) {
      throw new Error(`step marker ${marker} must appear exactly once`);
    }
  }
  // Copy-ready values in every step: two 5-minute rests, the 1cm stop-line
  // tolerance, and the 1-hour chill limit; the rests sum to 10 minutes.
  const rests = [...ENTRY.matchAll(/(\d+) min/g)].map((m) => Number(m[1]));
  if (rests.length !== 2 || rests[0] + rests[1] !== 10) {
    throw new Error(`expected two rests summing to 10 min, got ${rests.join("+")}`);
  }
  if (!ENTRY.includes("1cm above the black layer")) {
    throw new Error("entry must keep the 1cm stop-line tolerance");
  }
  if (!ENTRY.includes("chill within 1h")) {
    throw new Error("entry must keep the chill-within-1h storage limit");
  }
  // Safety branch: acrid rice is discarded, black bits never stirred in.
  if (!ENTRY.includes("if acrid, discard") || !ENTRY.includes("never stir in black bits")) {
    throw new Error("entry must keep the acrid-discard branch and the no-black-bits rule");
  }
  if (!ENTRY.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
}

function main(): void {
  guardEntry();
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const file = join(dir, "entry.txt");
  try {
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    writeFileSync(file, ENTRY, "utf8");
  } catch {
    // Read-only output directory: nothing more we can do, exit cleanly.
    return;
  }
  const written = readFileSync(file, "utf8");
  if (written !== ENTRY) {
    throw new Error("verify-after-write failed: entry.txt does not match entry text");
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
    throw new Error("verify-after-write failed: entry.txt byte length does not match entry");
  }
}

main();
