// 还原被误替换的类型字面量（TS 类型成员以分号结尾，对象字面量以逗号结尾）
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
            text = text.replace(/(\b[A-Za-z_]\w*:\s*)__t\("([^"]+)"\)(?=\s*;)/g, '$1"$2"');
            text = text.replace(/(type [A-Za-z_]\w* = [^;]*?\| )__t\("([^"]+)"\)/g, '$1"$2"');
            if (text !== before) {
                fs.writeFileSync(full, text, "utf8");
                console.log("fixed:", path.relative(process.cwd(), full));
            }
        }
    }
}

walk("src/inspector");
walk("src/vendor/sharedUiComponents");
