// 一次性脚本：把复制进来的 Inspector 源码里的英文文案字面量替换为 __t("原句")。
// 运行：node scripts/localize-inspector.mjs
import fs from "node:fs";
import path from "node:path";

const i18n = fs.readFileSync("src/i18n/index.ts", "utf8");
const body = i18n.split("const inspectorZh")[1].split("};")[0];
const keys = [...body.matchAll(/^    "([^"]+)":/gm)].map((m) => m[1]);
console.log(`dictionary entries: ${keys.length}`);

function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            walk(full);
        } else if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name)) {
            let text = fs.readFileSync(full, "utf8");
            const before = text;
            for (const key of keys) {
                const quoted = `"${key}"`;
                const translated = `__t(${quoted})`;
                // 已经替换过的跳过，避免嵌套
                if (text.includes(translated)) {
                    continue;
                }
                text = text.split(quoted).join(translated);
            }
            if (text !== before) {
                fs.writeFileSync(full, text, "utf8");
                console.log("updated:", path.relative(process.cwd(), full));
            }
        }
    }
}

walk("src/inspector");
walk("src/vendor/sharedUiComponents");
