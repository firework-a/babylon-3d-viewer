import { type ServiceDefinition } from "shared-ui-components/modularTool/modularity/serviceDefinition";
import { ToolsServiceIdentity, type IToolsService } from "../../toolsService";
import { GLTFAnimationImportTool } from "../../../../components/tools/import/gltfAnimationImportTool";

export const GLTFAnimationImportServiceDefinition: ServiceDefinition<[], [IToolsService]> = {
    friendlyName: __t("GLTF Animation Import"),
    consumes: [ToolsServiceIdentity],
    factory: (toolsService) => {
        const contentRegistration = toolsService.addSectionContent({
            key: "AnimationImport",
            order: 40,
            section: __t("GLTF Animation Import"),
            component: ({ context }) => <GLTFAnimationImportTool scene={context} />,
        });

        return {
            dispose: () => {
                contentRegistration.dispose();
            },
        };
    },
};
