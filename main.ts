// Output contract: /output/entry.txt receives exactly this one excuse line,
// byte-for-byte, with no trailing newline appended.
// One line of comedy for "Funniest One-Line Excuse for Being Late":
// HR books the narrator into mandatory punctuality training, and the
// narrator is late to the very class that teaches people not to be late.
// The joke is the self-defeating loop: the cure for lateness is itself
// the reason for being late, and the last phrase ("how not to be late")
// lands the irony in one breath.
// "mandatory" does the heavy lifting: it turns a scheduling slip into a bureaucratic trap, so the lateness feels imposed rather than chosen.
// Irony level: HR scheduled the anti-lateness lesson at the exact hour lateness strikes hardest.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "HR booked me into mandatory punctuality training at 8 a.m., so I was late to the class on how not to be late.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
