// Rapid BTC Call Sprint (remake) — entry program.
// Writes one committed BTC price call (<=160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Remake angle: bearish continuation. The original entry called a bounce to
// $49,500 capped at $52k; this remake commits the other way — the $46k flush
// is not the low, the bounce fails, and a lower low prints within a week.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "BTC's $46k flush is not the low: dip-buyers get one bounce to $47,800, then $44,500 breaks within a week as ETF outflows hit thin weekend books.";

function main(): void {
  // Gate self-check: 1..160 UTF-8 characters, not only white space.
  const chars = [...CALL].length;
  if (chars < 1 || chars > 160 || CALL.trim().length === 0) {
    throw new Error(`call violates the 160-char gate (${chars} chars)`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
}

main();
