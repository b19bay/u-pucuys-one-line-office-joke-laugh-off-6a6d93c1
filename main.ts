// One-Line Office Joke Laugh-Off — make.fun entry
// Writes one office joke to /output/entry.txt.
// Angle: the meeting about meetings — agenda, pre-read and follow-up
// all booked, and still nobody knows what it is about. The meeting
// is the centre, the twist is that the machinery is the joke.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "The meeting about meetings has an agenda, a pre-read, and a follow-up meeting booked, and nobody in the room knows what it is about.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
