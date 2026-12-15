// 修复批量替换在 JSX 属性上造成的语法问题：uniqueId=__t("X") → uniqueId={__t("X")}
import fs from "node:fs";
import path from "node:path";

function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            walk(full);
        } else if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name)) {
            let text = fs.readFileSync(full, "utf8");
            const before = text;
            text = text.replace(/=__t\("([^"]*)"\)/g, '={__t("$1")}');
            if (text !== before) {
                fs.writeFileSync(full, text, "utf8");
            }
        }
    }
}

walk("src/inspector");
walk("src/vendor/sharedUiComponents");
