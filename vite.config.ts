import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// 官方 Sandbox 源码使用 monorepo 内部裸模块名（core/*、loaders/*、inspector/*、
// shared-ui-components/*）。这里把它们映射到 npm 上发布的 ES6 包和本地复制的项目文件模块。
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: [
            { find: /^core$/, replacement: "@babylonjs/core" },
            { find: /^core\//, replacement: "@babylonjs/core/" },
            { find: /^loaders$/, replacement: "@babylonjs/loaders" },
            { find: /^loaders\//, replacement: "@babylonjs/loaders/" },
            { find: /^inspector$/, replacement: path.resolve(__dirname, "src/inspector/index.ts") },
            { find: /^inspector\//, replacement: path.resolve(__dirname, "src/inspector") + "/" },
            { find: /^shared-ui-components\/projects\//, replacement: path.resolve(__dirname, "src/vendor/projects/") + "/" },
            { find: /^shared-ui-components\//, replacement: path.resolve(__dirname, "src/vendor/sharedUiComponents/") + "/" },
            // 编辑器面板用不到，指向占位模块而不是打包整套编辑器
            { find: /^gui-editor\/guiEditor$/, replacement: path.resolve(__dirname, "src/inspector/misc/editorStubs.ts") },
            { find: /^node-editor\/nodeEditor$/, replacement: path.resolve(__dirname, "src/inspector/misc/editorStubs.ts") },
            { find: /^node-geometry-editor\/nodeGeometryEditor$/, replacement: path.resolve(__dirname, "src/inspector/misc/editorStubs.ts") },
            { find: /^node-particle-editor\/nodeParticleEditor$/, replacement: path.resolve(__dirname, "src/inspector/misc/editorStubs.ts") },
            { find: /^node-render-graph-editor\/nodeRenderGraphEditor$/, replacement: path.resolve(__dirname, "src/inspector/misc/editorStubs.ts") },
            { find: /^addons$/, replacement: "@babylonjs/addons" },
            { find: /^addons\//, replacement: "@babylonjs/addons/" },
            { find: /^gui$/, replacement: "@babylonjs/gui" },
            { find: /^gui\//, replacement: "@babylonjs/gui/" },
            { find: /^materials$/, replacement: "@babylonjs/materials" },
            { find: /^materials\//, replacement: "@babylonjs/materials/" },
            { find: /^serializers$/, replacement: "@babylonjs/serializers" },
            { find: /^serializers\//, replacement: "@babylonjs/serializers/" },
        ],
    },
    clearScreen: false,
    server: {
        port: 1420,
        strictPort: true,
        host: "127.0.0.1",
        hmr: { port: 1421 },
        // Rust 编译产物会被 Vite 监听到并触发 EBUSY（Windows 上尤其严重）
        watch: { ignored: ["**/src-tauri/**", "**/dist/**"] },
    },
    build: {
        target: "es2022",
        outDir: "dist",
        chunkSizeWarningLimit: 4000,
    },
});
