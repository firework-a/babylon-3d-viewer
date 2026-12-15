// 提取 Inspector 源码里尚未本地化的英文 UI 文案（含空格的双引号字面量）。
import fs from "node:fs";
import path from "node:path";

const i18n = fs.readFileSync("src/i18n/index.ts", "utf8");
const known = new Set([...i18n.matchAll(/"([^"]+)":/g)].map((m) => m[1]));

const counts = new Map();
function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            walk(full);
        } else if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name)) {
            const text = fs.readFileSync(full, "utf8");
            for (const m of text.matchAll(/"([A-Za-z][A-Za-z0-9 ()/_,.:'\-?!]{7,90})"/g)) {
                const s = m[1];
                if (!/\s/.test(s) || known.has(s)) continue;
                if (/^(https?:|import|from|export|return|const|function|class|type|interface|typeof|async|await)/.test(s)) continue;
                counts.set(s, (counts.get(s) || 0) + 1);
            }
        }
    }
}
walk("src/inspector");
walk("src/vendor/sharedUiComponents");

const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
console.log(`unique: ${sorted.length}`);
for (const [s, n] of sorted.slice(0, 400)) console.log(`${n}\t${s}`);
