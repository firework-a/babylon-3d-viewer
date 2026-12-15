use std::fs;
use std::path::{Path, PathBuf};

use base64::Engine;
use serde::Serialize;

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct CollectedFile {
    /// 磁盘绝对路径，前端用 asset:// 协议读取
    path: String,
    /// 相对拖入目录的路径，作为 Babylon 虚拟文件系统的 correctName
    relative: String,
}

fn collect_from_dir(root: &Path, dir: &Path, out: &mut Vec<CollectedFile>, depth: usize) {
    if depth > 12 {
        return;
    }
    let Ok(entries) = fs::read_dir(dir) else {
        return;
    };
    for entry in entries.flatten() {
        let path = entry.path();
        if path.is_dir() {
            collect_from_dir(root, &path, out, depth + 1);
        } else if path.is_file() {
            let name = path.file_name().unwrap_or_default().to_string_lossy().to_string();
            // 跳过编辑器临时文件
            if name.starts_with('.') || name.starts_with("~$") {
                continue;
            }
            let relative = path
                .strip_prefix(root)
                .unwrap_or(&path)
                .to_string_lossy()
                .replace('\\', "/");
            out.push(CollectedFile {
                path: path.to_string_lossy().to_string(),
                relative,
            });
        }
    }
}

/// 把窗口拖放得到的路径展开为文件列表。拖入文件夹时递归收集所有依赖文件。
#[tauri::command]
fn collect_files(paths: Vec<String>) -> Vec<CollectedFile> {
    let mut result = Vec::new();
    for raw in paths {
        let path = PathBuf::from(&raw);
        if path.is_dir() {
            collect_from_dir(&path, &path, &mut result, 0);
        } else if path.is_file() {
            let name = path.file_name().unwrap_or_default().to_string_lossy().to_string();
            result.push(CollectedFile {
                path: raw,
                relative: name,
            });
        }
    }
    result
}

/// 读取本地文件并以 base64 返回，避免前端依赖 asset 协议 scope。
#[tauri::command]
fn read_file_b64(path: String) -> Result<String, String> {
    let bytes = fs::read(&path).map_err(|e| e.to_string())?;
    Ok(base64::engine::general_purpose::STANDARD.encode(bytes))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![collect_files, read_file_b64])
        .run(tauri::generate_context!())
        .expect("启动 Babylon Viewer 失败");
}
