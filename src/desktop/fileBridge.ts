/**
 * Tauri 原生拖放 → Babylon.js FilesInput 桥接。
 *
 * Tauri 接管了窗口的文件拖放（WebView 收不到 DOM drop），因此这里监听 Tauri 的
 * drag-drop 事件，把磁盘路径转成带 correctName 的 File 对象，再交给 Sandbox
 * 原有的 FilesInput 加载链路。UI 与加载逻辑保持原样。
 */
import { invoke } from "@tauri-apps/api/core";
import { getCurrentWebviewWindow } from "@tauri-apps/api/webviewWindow";
import { open } from "@tauri-apps/plugin-dialog";
import type { GlobalState } from "../sandbox/globalState";

interface CollectedFile {
    path: string;
    /** 相对拖入目录的路径，用作 Babylon 虚拟文件系统里的 correctName */
    relative: string;
}

type DragDropPayload =
    | { type: "enter" | "over"; paths?: string[]; position?: { x: number; y: number } }
    | { type: "drop"; paths: string[]; position?: { x: number; y: number } }
    | { type: "leave" };

/** 非 Tauri 浏览器预览时没有 __TAURI_INTERNALS__，此时跳过原生桥接。 */
export function isTauriDesktop(): boolean {
    return typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
}

async function toBabylonFile(entry: CollectedFile): Promise<File> {
    // 走 Rust 命令读字节，不依赖 asset 协议的 scope 配置。
    const base64 = await invoke<string>("read_file_b64", { path: entry.path });
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    const name = entry.relative.split("/").pop() || entry.relative;
    const file = new File([bytes], name);
    (file as File & { correctName?: string }).correctName = entry.relative.replace(/\\/g, "/").replace(/^\/+/, "");
    return file;
}

function deliver(files: File[]): void {
    const tryDeliver = (attempt: number): void => {
        const globalState = (globalThis as unknown as Record<string, unknown>).__BABYLON_VIEWER_GLOBAL_STATE__ as GlobalState | undefined;
        if (globalState?.filesInput) {
            // FilesInput 只认 dataTransfer.files；correctName 会作为虚拟路径注册。
            globalState.filesInput.loadFiles({ dataTransfer: { files } } as unknown as DragEvent);
            return;
        }
        if (attempt < 50) {
            // Sandbox 还在挂载，稍后重试（最多约 5 秒）。
            window.setTimeout(() => tryDeliver(attempt + 1), 100);
        } else {
            console.error("加载文件失败：Sandbox 未就绪");
        }
    };
    tryDeliver(0);
}

async function loadCollected(collected: CollectedFile[]): Promise<void> {
    const files = await Promise.all(collected.map(toBabylonFile));
    if (files.length > 0) {
        deliver(files);
    }
}

/** 从绝对路径加载（便于本地自检）。 */
export async function loadPaths(paths: string[]): Promise<void> {
    await loadCollected(await invoke<CollectedFile[]>("collect_files", { paths }));
}

/** 用 Tauri 原生对话框选文件，走与拖放相同的加载链路。 */
export async function openFilesViaDialog(): Promise<void> {
    const selected = await open({
        multiple: true,
        directory: false,
        filters: [
            {
                name: "3D 模型",
                extensions: ["glb", "gltf", "obj", "fbx", "stl", "ply", "usd", "usda", "usdc", "usdz", "babylon", "babylonproj", "splat", "spz", "sog", "env", "hdr", "exr", "dds", "ktx2"],
            },
        ],
    });
    if (!selected) {
        return;
    }
    const paths = Array.isArray(selected) ? selected : [selected];
    await loadCollected(await invoke<CollectedFile[]>("collect_files", { paths }));
}

/** 注册窗口级拖放监听。需在 Sandbox.Show 之前调用。 */
export async function setupDesktopFileDrop(): Promise<void> {
    if (!isTauriDesktop()) {
        return;
    }
    const webview = getCurrentWebviewWindow();
    await webview.onDragDropEvent(async (event) => {
        const payload = event.payload as DragDropPayload;
        if (payload.type !== "drop") {
            return;
        }
        try {
            await loadCollected(await invoke<CollectedFile[]>("collect_files", { paths: payload.paths }));
        } catch (error) {
            console.error("拖放文件加载失败", error);
        }
    });
}
