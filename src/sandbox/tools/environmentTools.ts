import { HDRCubeTexture } from "@babylonjs/core/Materials/Textures/hdrCubeTexture";
import { CubeTexture } from "@babylonjs/core/Materials/Textures/cubeTexture";
import { type Scene } from "@babylonjs/core/scene";
import { LocalStorageHelper } from "./localStorageHelper";
import { type GlobalState } from "../globalState";
import { t } from "../../i18n";
import { type StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import { type PBRMaterial } from "@babylonjs/core/Materials/PBR/pbrMaterial";
import { Texture } from "@babylonjs/core/Materials/Textures/texture";
import { EngineStore } from "@babylonjs/core/Engines/engineStore";
import { EXRCubeTexture } from "@babylonjs/core/Materials/Textures/exrCubeTexture";

export class EnvironmentTools {
    public static SkyboxPath = "";
    // 桌面版全部走本地资源：文件随构建一起打包到 dist/env/，运行时不访问网络。
    public static Skyboxes = ["/env/sanGiuseppeBridge.env", "/env/ulmerMuenster.env", "/env/studio.env"];

    public static get SkyboxesNames(): string[] {
        return [t("env.default"), t("env.plaza"), t("env.studio")];
    }

    public static SkyboxesRotation = [5.54, 1.9, 0];

    public static LoadSkyboxPathTexture(scene: Scene) {
        let path = this.SkyboxPath;
        let rotationY = 0;

        if (path.length === 0) {
            const defaultSkyboxIndex = Math.max(0, LocalStorageHelper.ReadLocalStorageValue("defaultSkyboxId", 0));
            path = this.Skyboxes[defaultSkyboxIndex];
            rotationY = this.SkyboxesRotation[defaultSkyboxIndex];
        }

        if (path.endsWith(".hdr")) {
            return new HDRCubeTexture(path, scene, 256, false, true, false, true, undefined, undefined, undefined, true, true);
        }

        if (path.endsWith(".exr")) {
            return new EXRCubeTexture(path, scene, 256, false, true, false, true, undefined, undefined, undefined, true, true);
        }

        const envTexture = CubeTexture.CreateFromPrefilteredData(path, scene);
        envTexture.rotationY = rotationY;
        return envTexture;
    }

    public static GetActiveSkyboxName() {
        const defaultSkyboxIndex = Math.max(0, LocalStorageHelper.ReadLocalStorageValue("defaultSkyboxId", 0));
        return this.SkyboxesNames[defaultSkyboxIndex];
    }

    public static ResetEnvironmentTexture() {
        const currentScene = EngineStore.LastCreatedScene!;
        if (!currentScene) {
            return;
        }

        if (currentScene.environmentTexture) {
            currentScene.environmentTexture.dispose();
        }

        currentScene.environmentTexture = this.LoadSkyboxPathTexture(currentScene);
        for (let i = 0; i < currentScene.materials.length; i++) {
            const material = currentScene.materials[i] as StandardMaterial | PBRMaterial;
            if (material.name === "skyBox") {
                const reflectionTexture = material.reflectionTexture;
                if (reflectionTexture && reflectionTexture.coordinatesMode === Texture.SKYBOX_MODE) {
                    if (material.reflectionTexture) {
                        material.reflectionTexture.dispose();
                    }

                    if (currentScene.environmentTexture) {
                        material.reflectionTexture = currentScene.environmentTexture.clone();
                        if (material.reflectionTexture) {
                            material.reflectionTexture.coordinatesMode = Texture.SKYBOX_MODE;
                        }
                    }
                }
            }
        }
    }

    public static HookWithEnvironmentChange(globalState: GlobalState) {
        globalState.onEnvironmentChanged.add((option) => {
            this.SkyboxPath = "";
            const index = EnvironmentTools.SkyboxesNames.indexOf(option);

            if (typeof Storage !== "undefined") {
                localStorage.setItem("defaultSkyboxId", index.toString());
            }

            this.ResetEnvironmentTexture();
        });
    }
}
