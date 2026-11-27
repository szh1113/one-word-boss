// u-swift-badger-44-one-word-for-the-boss-6b48c735
//
// Writes exactly one word describing the boss to /output/entry.txt.
// Node 22, standard library only, no network access, fully deterministic:
// the same bytes are written on every run.
//
// The word: Bottleneck.
// Every decision in the place queues behind one person and stalls there —
// the approvals, the sign-offs, the answers everyone is waiting on. It is
// a word a colleague actually says about their boss at lunch ("he's the
// bottleneck"), it lands on its own with no caption, it catches a real
// habit of bosses rather than a mood, it is not the first word anyone
// reaches for, and it works in a kitchen, a warehouse or an office.
// Against the field's likely entries it wins on freshness: micromanager,
// tyrant and clueless are the first words anyone reaches for, and none of
// them names the habit itself — the queue forming behind one person —
// the way bottleneck does. Chokepoint and funnel were considered and
// dropped: neither is as established in office speech as bottleneck.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One word, no spaces, no hyphen, no trailing newline: exactly the word.
const WORD = "Bottleneck";

// The gate counts Unicode code points, 1 to 30, and refuses a text of
// only whitespace — check both here so a bad edit fails loudly instead
// of shipping a silent invalid entry.
const length = [...WORD].length;
if (length < 1 || length > 30) {
  throw new Error(`entry word must be 1–30 code points, got ${length}`);
}
if (WORD.trim().length === 0) {
  throw new Error("entry word must not be only whitespace");
}
if (/\s/.test(WORD)) {
  throw new Error("entry must be a single word with no whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, WORD, "utf8");

// Read back what was written and refuse to finish unless the bytes are
// exactly the word: a truncated or partial write must fail loudly here
// instead of shipping a silently invalid entry.
const written = readFileSync(outPath, "utf8");
if (written !== WORD) {
  throw new Error(`entry.txt does not contain exactly the word, got ${JSON.stringify(written)}`);
}
