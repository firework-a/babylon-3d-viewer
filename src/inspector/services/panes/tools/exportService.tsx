import { type ServiceDefinition } from "shared-ui-components/modularTool/modularity/serviceDefinition";
import { ToolsServiceIdentity, type IToolsService } from "../toolsService";
import { type IDisposable } from "core/scene";
import { ExportBabylonTools, ExportGltfTools } from "../../../components/tools/exportTools";

export const ExportServiceDefinition: ServiceDefinition<[], [IToolsService]> = {
    friendlyName: "Export Tools",
    consumes: [ToolsServiceIdentity],
    factory: (toolsService) => {
        const contentRegistrations: IDisposable[] = [];

        // glTF export content
        contentRegistrations.push(
            toolsService.addSectionContent({
                key: __t("GLTF Export"),
                section: __t("GLTF Export"),
                component: ({ context }) => <ExportGltfTools scene={context} />,
            })
        );

        // Babylon export content
        contentRegistrations.push(
            toolsService.addSectionContent({
                key: __t("Babylon Export"),
                section: __t("Babylon Export"),
                component: ({ context }) => <ExportBabylonTools scene={context} />,
            })
        );

        return {
            dispose: () => {
                contentRegistrations.forEach((registration) => registration.dispose());
            },
        };
    },
};
