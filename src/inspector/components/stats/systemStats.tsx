import { type Scene } from "core/index";

import { type FunctionComponent } from "react";

import { BooleanBadgePropertyLine } from "shared-ui-components/fluent/hoc/propertyLines/booleanBadgePropertyLine";
import { TextPropertyLine } from "shared-ui-components/fluent/hoc/propertyLines/textPropertyLine";
import { StringifiedPropertyLine } from "shared-ui-components/fluent/hoc/propertyLines/stringifiedPropertyLine";
import { useObservableState } from "shared-ui-components/modularTool/hooks/observableHooks";

export const SystemStats: FunctionComponent<{ context: Scene }> = ({ context: scene }) => {
    const engine = scene.getEngine();
    const caps = engine.getCaps();
    const resolution = useObservableState(() => `${engine.getRenderWidth()} x ${engine.getRenderHeight()}`, engine.onResizeObservable);
    const hardwareScalingLevel = useObservableState(() => engine.getHardwareScalingLevel(), engine.onResizeObservable);

    return (
        <>
            <TextPropertyLine key={__t("Resolution")} label={__t("Resolution")} value={resolution} />
            <StringifiedPropertyLine key="HardwareScalingLevel" label={__t("Hardware Scaling Level")} value={hardwareScalingLevel} />
            <TextPropertyLine key={__t("Engine")} label={__t("Engine")} value={engine.description} />
            <BooleanBadgePropertyLine key={__t("StdDerivatives")} label={__t("StdDerivatives")} value={caps.standardDerivatives} />
            <BooleanBadgePropertyLine key="CompressedTextures" label={__t("Compressed Textures")} value={caps.s3tc !== undefined} />
            <BooleanBadgePropertyLine key="HardwareInstances" label={__t("Hardware Instances")} value={caps.instancedArrays} />
            <BooleanBadgePropertyLine key="TextureFloat" label={__t("Texture Float")} value={caps.textureFloat} />
            <BooleanBadgePropertyLine key="TextureHalfFloat" label={__t("Texture Half Float")} value={caps.textureHalfFloat} />
            <BooleanBadgePropertyLine key="RenderToTextureFloat" label={__t("Render to Texture Float")} value={caps.textureFloatRender} />
            <BooleanBadgePropertyLine key="RenderToTextureHalfFloat" label={__t("Render to Texture Half Float")} value={caps.textureHalfFloatRender} />
            <BooleanBadgePropertyLine key="32bitsIndices" label={__t("32bits Indices")} value={caps.uintIndices} />
            <BooleanBadgePropertyLine key="FragmentDepth" label={__t("Fragment Depth")} value={caps.fragmentDepthSupported} />
            <BooleanBadgePropertyLine key="HighPrecisionShaders" label={__t("High Precision Shaders")} value={caps.highPrecisionShaderSupported} />
            <BooleanBadgePropertyLine key="DrawBuffers" label={__t("Draw Buffers")} value={caps.drawBuffersExtension} />
            <BooleanBadgePropertyLine key="VertexArrayObject" label={__t("Vertex Array Object")} value={caps.vertexArrayObject} />
            <BooleanBadgePropertyLine key="TimerQuery" label={__t("Timer Query")} value={caps.timerQuery !== undefined} />
            <BooleanBadgePropertyLine key={__t("Stencil")} label={__t("Stencil")} value={engine.isStencilEnable} />
            <BooleanBadgePropertyLine key="ParallelShaderCompilation" label={__t("Parallel Shader Compilation")} value={caps.parallelShaderCompile != null} />
            <StringifiedPropertyLine key="MaxTexturesUnits" label={__t("Max Textures Units")} value={caps.maxTexturesImageUnits} />
            <StringifiedPropertyLine key="MaxTexturesSize" label={__t("Max Textures Size")} value={caps.maxTextureSize} />
            <StringifiedPropertyLine key="MaxAnisotropy" label={__t("Max Anisotropy")} value={caps.maxAnisotropy} />
            <TextPropertyLine key={__t("Driver")} label={__t("Driver")} value={engine.extractDriverInfo()} />
        </>
    );
};
