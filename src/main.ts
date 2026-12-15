/**
 * 桌面版本地入口。
 *
 * 官方 Sandbox 的生产入口依赖 CDN bootstrap（public/index.js + 构建期生成的
 * babylon.sandbox.js）。桌面版全部走本地 ES6 包，所以这里直接 import 所需模块，
 * 然后调用 Sandbox.Show，与原站的界面和逻辑保持一致。
 */

// 一次性注册所有内置加载器（glTF/OBJ/FBX/STL/PLY/SPLAT/USD/BVH…）。
// 原站由 CDN 的 babylonjs.loaders 全量注入；桌面版必须用 ES6 的等价 API，
// 否则 .ply / .splat / .stl 等格式会因找不到 loader 而静默失败。
import { registerBuiltInLoaders } from "@babylonjs/loaders/dynamic";

// Inspector 动画面板需要的 side effect，以及 glTF 实例化网格。
import "@babylonjs/core/Animations/animatable";
import "@babylonjs/core/Meshes/instancedMesh";

import { Sandbox } from "./sandbox/sandbox";
import { setupDesktopFileDrop } from "./desktop/fileBridge";
import { getLang, setLang, t, toggleLang } from "./i18n";
import { installDomTranslator } from "./i18n/dom";

// Inspector 源码中的文案通过全局 t 函数替换（见 src/inspector 的本地化脚本）。
(globalThis as unknown as Record<string, unknown>).__t = t;

// 语言切换入口：Ctrl+L，或控制台 setViewerLanguage('en'|'zh')。
window.addEventListener("keydown", (event) => {
    if (event.ctrlKey && event.key.toLowerCase() === "l") {
        event.preventDefault();
        toggleLang();
    }
});
(window as unknown as Record<string, unknown>).setViewerLanguage = setLang;
(window as unknown as Record<string, unknown>).getViewerLanguage = getLang;

async function start(): Promise<void> {
    // 兜底翻译 Fluent UI 内部 / 运行时拼接出来的文案
    installDomTranslator();

    // 先注册拖放监听：Tauri 的原生 handler 在监听建立前会显示禁止拖放图标。
    await setupDesktopFileDrop();

    registerBuiltInLoaders();

    const hostElement = document.getElementById("host-element") as HTMLElement;

    // globalState.showDebugLayer() 通过 globalThis.INSPECTOR?.ShowInspector
    // 打开 Inspector v2；原站由 CDN 注入，桌面版需要手动挂上本地模块。
    const inspector = await import("./inspector/index");
    (globalThis as unknown as Record<string, unknown>).INSPECTOR = inspector;

    // 方案二：WebGL2 为默认路径；若 WebView 暴露了 navigator.gpu 且用户显式开启，
    // 则 renderingZone 会自动改用 WebGPUEngine。URL 带 ?webgpu 也可开启，与原站一致。
    Sandbox.Show(hostElement, { version: "desktop", bundles: [] });
}

start();
