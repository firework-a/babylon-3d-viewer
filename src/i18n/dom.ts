/**
 * DOM 兜底翻译：Inspector 的部分文案来自 Fluent UI 内部或运行时拼接，
 * 源码里没有整句可替换。这里只翻译与字典 key 完全一致的文本节点/属性，
 * 其它内容原样保留，且译文与原文相同时不再写 DOM，避免 MutationObserver 循环。
 */
import { getLang, t } from "./index";

const ATTRS = ["title", "aria-label", "placeholder", "aria-description", "aria-roledescription"];

function translateTextNode(node: Text): void {
    const raw = node.nodeValue ?? "";
    const trimmed = raw.trim();
    if (!trimmed) return;
    const translated = t(trimmed);
    if (translated !== trimmed) {
        node.nodeValue = raw.replace(trimmed, translated);
    }
}

function translateAttr(el: Element, name: string): void {
    const raw = el.getAttribute(name);
    if (!raw) return;
    const translated = t(raw.trim());
    if (translated !== raw.trim()) {
        el.setAttribute(name, translated);
    }
}

function scan(root: Node): void {
    if (root.nodeType === Node.TEXT_NODE) {
        translateTextNode(root as Text);
        return;
    }
    const el = root as Element;
    if (el.nodeType === Node.ELEMENT_NODE) {
        if (["SCRIPT", "STYLE"].includes(el.tagName)) return;
        for (const name of ATTRS) {
            translateAttr(el, name);
        }
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
        translateTextNode(node as Text);
    }
    if (el.querySelectorAll) {
        el.querySelectorAll("*").forEach((child) => {
            if (["SCRIPT", "STYLE"].includes(child.tagName)) return;
            for (const name of ATTRS) {
                translateAttr(child, name);
            }
        });
    }
}

/** 中文模式下安装 DOM 兜底翻译；英文模式无需处理。 */
export function installDomTranslator(): void {
    if (getLang() !== "zh" || typeof MutationObserver === "undefined") return;
    scan(document.body);
    const observer = new MutationObserver((mutations) => {
        for (const m of mutations) {
            if (m.type === "childList") {
                m.addedNodes.forEach(scan);
            } else if (m.type === "characterData") {
                translateTextNode(m.target as Text);
            } else if (m.type === "attributes" && m.attributeName) {
                translateAttr(m.target as Element, m.attributeName);
            }
        }
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    // 面板可能是延迟渲染的，再扫一次
    window.setTimeout(() => scan(document.body), 1500);
}
