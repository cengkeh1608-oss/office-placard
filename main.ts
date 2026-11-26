// Office Artifacts: The One-Line Placard Contest — museum placard for a sticky note.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sticky note, 2004, yellow paper. Bore the server-room password for six years; removed by a cleaner. Civilisation fell within the week.";

// Gate: one line of 1 to 180 characters, not only white space.
// The placard must read as a real museum label: object, catalogue date,
// material, and a specific imagined history, stated deadpan.
if (entry.length < 1 || entry.length > 180 || entry.trim().length === 0) {
  throw new Error("entry must be 1 to 180 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
