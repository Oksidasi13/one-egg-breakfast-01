import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Crack one egg into sizzling chili crisp: shatter-crisp lace edges, a molten golden yolk ready to break, crunchy garlic-chili oil spooned over. Salty, spicy, rich. 3 minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
