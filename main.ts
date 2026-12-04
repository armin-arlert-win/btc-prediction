// Bitcoin Prediction Price Tomorrow — writes the forecast to /output/entry.txt.
// Node 22, no dependencies. The entry text is a single fixed string: a definite
// price call for the Sunday 6 December close, grounded in the 3 December flush
// (open $59,653, low $50,855) with a Fibonacci-derived level and an explicit
// invalidation, so the judge can follow the cause-to-price chain.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes Sunday 6 Dec at $56,300: the 61.8% Fibonacci retracement of the $59,653-to-$50,855 flush ($50,855 + 0.618 x $8,798), after a 13% washout cleared forced longs and fear hit extreme. Wrong on a daily close below $52,000; capped under $58,800 resistance.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
