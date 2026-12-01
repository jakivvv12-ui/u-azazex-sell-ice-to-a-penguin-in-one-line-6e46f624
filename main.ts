import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Skip beak-quarrying an iceberg: our ice is pre-cut, stackable, and house-trained—guests see a host, not a construction site.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
