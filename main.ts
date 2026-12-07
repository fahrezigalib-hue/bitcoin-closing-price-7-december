// Bitcoin Closing Price on 7 December — one-line entry for make.fun.
// Writes the call to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "$46,500: the +7.2% bounce off the $43k shelf shows buyers defending hard, so momentum carries the close above $46k before sellers reload.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
