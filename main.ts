// One-Line Office Joke Laugh-Off — make.fun entry
// Writes one office joke to /output/entry.txt.
// Angle: the open-plan office's one quiet corner, now so prized it
// has a waiting list — and the twist is that nobody wants the quiet,
// they want the one desk where nobody can see their screen.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "The one quiet corner in our open-plan office has a waiting list of 23 people, because it is the only desk where nobody can see your screen.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
