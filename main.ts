// Funniest Excuse for Being Late to Work — entry program.
// Writes the excuse to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My GPS said 'recalculating' with such disappointment I had to pull over and reflect on my life choices.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
