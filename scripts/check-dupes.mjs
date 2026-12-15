import fs from "node:fs";
const t = fs.readFileSync("src/i18n/index.ts", "utf8");
const m = [...t.matchAll(/^    "([^"]+)":/gm)].map((x) => x[1]);
const d = m.filter((x, i) => m.indexOf(x) !== i);
console.log([...new Set(d)].join("\n") || "none");
