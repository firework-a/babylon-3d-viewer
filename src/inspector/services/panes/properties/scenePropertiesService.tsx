import { type ServiceDefinition } from "shared-ui-components/modularTool/modularity/serviceDefinition";
import { type IPropertiesService, PropertiesServiceIdentity } from "./propertiesService";
import { type ISelectionService, SelectionServiceIdentity } from "../../selectionService";
import {
    SceneCollisionsProperties,
    SceneMaterialImageProcessingProperties,
    ScenePhysicsProperties,
    SceneRenderingProperties,
    SceneShadowsProperties,
} from "../../../components/scene/sceneProperties";
import { Scene } from "core/scene";

export const ScenePropertiesServiceDefinition: ServiceDefinition<[], [IPropertiesService, ISelectionService]> = {
    friendlyName: __t("Scene Properties"),
    consumes: [PropertiesServiceIdentity, SelectionServiceIdentity],
    factory: (propertiesService, selectionService) => {
        const sceneContentRegistration = propertiesService.addSectionContent({
            key: __t("Scene Properties"),
            predicate: (entity: unknown) => entity instanceof Scene,
            content: [
                {
                    section: __t("Rendering"),
                    component: ({ context }) => <SceneRenderingProperties scene={context} selectionService={selectionService} />,
                },
                {
                    section: __t("Material Image Processing"),
                    component: ({ context }) => <SceneMaterialImageProcessingProperties scene={context} />,
                },
                {
                    section: __t("Physics"),
                    component: ({ context }) => <ScenePhysicsProperties scene={context} />,
                },
                {
                    section: __t("Collisions"),
                    component: ({ context }) => <SceneCollisionsProperties scene={context} />,
                },
                {
                    section: __t("Shadows"),
                    component: ({ context }) => <SceneShadowsProperties scene={context} />,
                },
            ],
        });
        return {
            dispose: () => {
                sceneContentRegistration.dispose();
            },
        };
    },
};
