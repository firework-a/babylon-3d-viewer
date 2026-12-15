/**
 * 编辑器面板在桌面查看器里用不到。原 Inspector 通过动态 import 打开它们，
 * 这里提供同名占位导出，避免为了这几个面板再打包整套编辑器源码。
 */
class EditorStub {
    public static Show(): void {
        console.warn("该编辑器在当前桌面版中未启用");
    }
}

export const NodeEditor = EditorStub;
export const GUIEditor = EditorStub;
export const NodeGeometryEditor = EditorStub;
export const NodeParticleEditor = EditorStub;
export const NodeRenderGraphEditor = EditorStub;
