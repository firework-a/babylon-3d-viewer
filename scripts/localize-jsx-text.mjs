// 把 JSX 裸文本节点（>English<）也换成 __t("English")，覆盖 tooltip/提示文案。
import fs from "node:fs";
import path from "node:path";

const i18n = fs.readFileSync("src/i18n/index.ts", "utf8");
const body = i18n.split("const inspectorZh")[1].split("};")[0];
const keys = [...body.matchAll(/^    "([^"]+)":/gm)].map((m) => m[1]).filter((k) => !/[\\"]/.test(k));

function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            walk(full);
        } else if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name)) {
            let text = fs.readFileSync(full, "utf8");
            const before = text;
            for (const key of keys) {
                // 仅匹配 JSX 文本节点，不动字符串字面量
                text = text.replace(new RegExp(`>\\s*${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*<`, "g"), `>{__t("${key}")}<`);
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
