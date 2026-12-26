// One-Line Recipe for the Perfect Grilled Cheese Sandwich
// Writes the single-sentence recipe to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "Mayo two thick sourdough slices edge to edge, dust outsides with grated Parmesan, fill with sharp cheddar and Gruyère, cook low 4 minutes a side, then rest 1 minute before cutting.";

// Gate guard: the sealed scorer accepts 1-200 characters on one line.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(line);
