import { type Scene } from "core/index";

import { type FunctionComponent, useCallback } from "react";

import { EngineInstrumentation } from "core/Instrumentation/engineInstrumentation";
import { SceneInstrumentation } from "core/Instrumentation/sceneInstrumentation";

import { useObservableState } from "shared-ui-components/modularTool/hooks/observableHooks";
import { usePollingObservable } from "../../hooks/pollingHooks";
import { useResource } from "shared-ui-components/modularTool/hooks/resourceHooks";

// TODO: Dynamically import the right engine.query module based on the type of engine?
import "core/Engines/AbstractEngine/abstractEngine.timeQuery";
import "core/Engines/Extensions/engine.query";
import "core/Engines/WebGPU/Extensions/engine.query";
import { StringifiedPropertyLine } from "shared-ui-components/fluent/hoc/propertyLines/stringifiedPropertyLine";

export const FrameStepsStats: FunctionComponent<{ context: Scene }> = ({ context: scene }) => {
    const pollingObservable = usePollingObservable(1000);

    const sceneInstrumentation = useResource(
        useCallback(() => {
            const sceneInstrumentation = new SceneInstrumentation(scene);
            sceneInstrumentation.captureActiveMeshesEvaluationTime = true;
            sceneInstrumentation.captureRenderTargetsRenderTime = true;
            sceneInstrumentation.captureFrameTime = true;
            sceneInstrumentation.captureRenderTime = true;
            sceneInstrumentation.captureInterFrameTime = true;
            sceneInstrumentation.captureParticlesRenderTime = true;
            sceneInstrumentation.captureSpritesRenderTime = true;
            sceneInstrumentation.capturePhysicsTime = true;
            sceneInstrumentation.captureAnimationsTime = true;
            return sceneInstrumentation;
        }, [scene])
    );

    const engineInstrumentation = useResource(
        useCallback(() => {
            const engineInstrumentation = new EngineInstrumentation(scene.getEngine());
            engineInstrumentation.captureGPUFrameTime = true;
            return engineInstrumentation;
        }, [scene.getEngine()])
    );

    const absoluteFPS = useObservableState(() => Math.floor(1000.0 / sceneInstrumentation.frameTimeCounter.lastSecAverage), pollingObservable);
    const meshesSelection = useObservableState(() => sceneInstrumentation.activeMeshesEvaluationTimeCounter.lastSecAverage, pollingObservable);
    const renderTargets = useObservableState(() => sceneInstrumentation.renderTargetsRenderTimeCounter.lastSecAverage, pollingObservable);
    const particles = useObservableState(() => sceneInstrumentation.particlesRenderTimeCounter.lastSecAverage, pollingObservable);
    const sprites = useObservableState(() => sceneInstrumentation.spritesRenderTimeCounter.lastSecAverage, pollingObservable);
    const animations = useObservableState(() => sceneInstrumentation.animationsTimeCounter.lastSecAverage, pollingObservable);
    const physics = useObservableState(() => sceneInstrumentation.physicsTimeCounter.lastSecAverage, pollingObservable);
    const interFrameTime = useObservableState(() => sceneInstrumentation.interFrameTimeCounter.lastSecAverage, pollingObservable);
    const gpuFrameTime = useObservableState(() => engineInstrumentation.gpuFrameTimeCounter.lastSecAverage * 0.000001, pollingObservable);
    const gpuFrameTimeAverage = useObservableState(() => engineInstrumentation.gpuFrameTimeCounter.average * 0.000001, pollingObservable);

    return (
        <>
            <StringifiedPropertyLine key="AbsoluteFPS" label={__t("Absolute FPS")} value={absoluteFPS} />
            <StringifiedPropertyLine key="MeshesSelection" label={__t("Meshes Selection")} value={meshesSelection} precision={2} units="ms" />
            <StringifiedPropertyLine key="RenderTargets" label={__t("Render Targets")} value={renderTargets} precision={2} units="ms" />
            <StringifiedPropertyLine key={__t("Particles")} label={__t("Particles")} value={particles} precision={2} units="ms" />
            <StringifiedPropertyLine key={__t("Sprites")} label={__t("Sprites")} value={sprites} precision={2} units="ms" />
            <StringifiedPropertyLine key={__t("Animations")} label={__t("Animations")} value={animations} precision={2} units="ms" />
            <StringifiedPropertyLine key={__t("Physics")} label={__t("Physics")} value={physics} precision={2} units="ms" />
            <StringifiedPropertyLine key={__t("Render")} label={__t("Render")} value={sceneInstrumentation.renderTimeCounter.lastSecAverage} precision={2} units="ms" />
            <StringifiedPropertyLine key={__t("Frame")} label={__t("Frame")} value={sceneInstrumentation.frameTimeCounter.lastSecAverage} precision={2} units="ms" />
            <StringifiedPropertyLine key="InterFrameTime" label={__t("Inter-Frame Time")} value={interFrameTime} precision={2} units="ms" />
            <StringifiedPropertyLine key="GPUFrameTime" label={__t("GPU Frame Time")} value={gpuFrameTime} precision={2} units="ms" />
            <StringifiedPropertyLine key="GPUFrameTimeAverage" label={__t("GPU Frame Time (Average)")} value={gpuFrameTimeAverage} precision={2} units="ms" />
        </>
    );
};
