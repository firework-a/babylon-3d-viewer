# babylon-3d-viewer

一个基于 Tauri 2 的 Windows 桌面 3D 模型查看器（应用显示名：Babylon Viewer）。拖入模型即可查看，支持动画播放、环境光切换、材质/节点调试，所有依赖与资源都随应用分发，运行时不访问网络。

[![Build](https://github.com/firework-a/babylon-3d-viewer/actions/workflows/build.yml/badge.svg)](https://github.com/firework-a/babylon-3d-viewer/actions/workflows/build.yml)
![Windows](https://img.shields.io/badge/Windows-11-0078D6?logo=windows&logoColor=white)
![Tauri](https://img.shields.io/badge/Tauri-2-orange?logo=tauri&logoColor=white)
![Babylon.js](https://img.shields.io/badge/Babylon.js-9.x-orange)
![Node.js](https://img.shields.io/badge/Node.js-24-green?logo=node.js&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-12.18-7F6458?logo=pnpm&logoColor=white)

## 预览

![babylon-3d-viewer 预览](docs/assets/image.png)

## 功能

- **本地打开**：把模型文件直接拖到窗口，或使用底部工具栏的打开按钮；拖入文件夹会自动递归收集贴图等依赖。
- **格式支持**：glTF / glb / obj / fbx / stl / ply / splat / spz / sog / usd / babylon / babylonproj 等，由 Babylon 内置加载器按需解析。
- **查看与调试**：默认相机取景、动画播放/暂停/拖动进度、环境贴图切换、相机与材质变体选择、Inspector v2（节点、材质、贴图、统计、工具、设置）。
- **完全离线**：引擎、加载器、Inspector、环境贴图和示例模型均打包在本地。
- **多语言**：中文 / 英文，按系统语言自动选择，可随时切换。
- **渲染**：默认 WebGL2（硬件加速）；检测到 WebGPU 可用时可手动开启。

## 安装

从 GitHub Releases 下载对应架构的安装包：

- `x64`：`x86_64-pc-windows-msvc`
- `x86`：`i686-pc-windows-msvc`

 MSI 安装需要 WiX Toolset v3 与 VBSCRIPT 可选功能，Windows 11 默认具备。

## 从源码运行 / 构建

环境要求：

- Node.js **24**
- pnpm **12.18.0**（`packageManager` 已固定）
- Rust stable（MSVC toolchain）
- 本地生成 MSI 需要 WiX Toolset v3

```bash
pnpm install
```

开发模式请用**非管理员权限**启动：

- 双击 `dev.bat`，或
- 在普通权限终端执行 `pnpm tauri dev`

> 不要用管理员权限终端启动。Windows 不允许普通权限的资源管理器把文件拖进高完整性级别进程，会显示禁用图标且收不到拖放事件。

生产构建：

```bash
pnpm tauri build
```

首次启动会编译 Rust，约 2～5 分钟；后续为增量编译。

## 使用

- 拖入模型文件，或点击底部工具栏的打开图标选择文件。
- 拖入包含贴图的文件夹时，依赖会按相对路径一并注册。
- 快捷键：
  - `R`：重新加载当前模型
  - `Space`：显示/隐藏底部工具栏
  - `Ctrl+L`：中文 / 英文切换（切换后重载窗口）

渲染后端默认为 WebGL2。若 WebView 暴露了 `navigator.gpu`，可通过以下任一方式启用 WebGPU：

- URL 加 `?webgpu`
- 控制台执行 `localStorage.setItem('babylonViewer.useWebGPU', '1')` 后重启

WebGPU 在当前 WebView2 上仍可能有兼容问题，随时可用同样方式回退到 WebGL2。

## 多语言

界面文案集中在 `src/i18n/index.ts`，内置 `en` 与 `zh` 两套字典。首次启动按 `navigator.language` 自动选择，结果保存在 `localStorage`。也可以在控制台执行 `setViewerLanguage('en')` / `setViewerLanguage('zh')` 切换。新增语言只需补一份字典并扩展 `Lang` 类型。

Inspector 的部分文案来自 Fluent UI 内部或运行时拼接，除源码级替换外，`src/i18n/dom.ts` 会在 DOM 层做兜底翻译；只翻译与词典完全匹配的文本和属性，不影响其它内容。

## 自动打包

`.github/workflows/build.yml` 会同时构建 Windows x64 / x86 两个 MSI：

- 手动触发（workflow_dispatch）：构建并上传 workflow artifacts
- push `v*` 标签：构建并直接发布 Release，上传两个安装包

普通 push 和 PR 不会触发构建，避免无谓消耗构建分钟。

工作流使用 `actions/checkout@v7`、`actions/setup-node@v6`（Node 24）、`pnpm/action-setup@v4`（pnpm 12.18.0）、`dtolnay/rust-toolchain@stable`、`tauri-apps/tauri-action@v1`。若创建 Release 报权限错误，请在 Settings → Actions → Workflow permissions 中开启 “Read and write permissions”。

## 目录结构

```
src/main.ts              应用入口：加载器注册、Inspector 挂载、语言初始化
src/sandbox/             查看器 UI 与渲染逻辑
src/inspector/           Inspector v2 UI 源码（已本地化）
src/vendor/              .babylonproj 与 Inspector 共享 UI 模块
src/desktop/fileBridge.ts Tauri 原生拖放 / 文件对话框桥接
src/i18n/                国际化字典与 DOM 兜底翻译
src-tauri/               Tauri Rust 外壳与配置
public/env/              本地环境贴图
public/models/           本地示例模型
scripts/                 文案本地化辅助脚本
```

## 参考

本项目参考了 [Babylon.js](https://github.com/BabylonJS/Babylon.js) 官方仓库的 Sandbox 与 Inspector v2 实现，以及 [Tauri](https://github.com/tauri-apps/tauri) 的桌面应用方案。相关源码遵循 Apache-2.0 许可。
