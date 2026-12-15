import { EquirectangularCaptureTool } from "../../../components/tools/capture/equirectangularCaptureTool";
import { GIFCaptureTool } from "../../../components/tools/capture/gifCaptureTool";
import { SceneReplayTool } from "../../../components/tools/capture/sceneReplayTool";
import { ScreenshotTool } from "../../../components/tools/capture/screenshotTool";
import { VideoCaptureTool } from "../../../components/tools/capture/videoCaptureTool";
import { type ServiceDefinition } from "shared-ui-components/modularTool/modularity/serviceDefinition";
import { ToolsServiceIdentity, type IToolsService } from "../toolsService";
import { type IDisposable } from "core/scene";

export const CaptureToolsDefinition: ServiceDefinition<[], [IToolsService]> = {
    friendlyName: "Capture Tools",
    consumes: [ToolsServiceIdentity],
    factory: (toolsService) => {
        const contentRegistrations: IDisposable[] = [];

        // Screenshot
        contentRegistrations.push(
            toolsService.addSectionContent({
                key: __t("Screenshot"),
                section: __t("Screenshot"),
                order: 10,
                component: ({ context }) => <ScreenshotTool scene={context} />,
            })
        );

        // Equirectangular capture
        contentRegistrations.push(
            toolsService.addSectionContent({
                key: __t("Equirectangular"),
                section: __t("Equirectangular"),
                order: 15,
                component: ({ context }) => <EquirectangularCaptureTool scene={context} />,
            })
        );

        // Video recorder
        contentRegistrations.push(
            toolsService.addSectionContent({
                key: __t("Video"),
                section: __t("Video"),
                order: 20,
                component: ({ context }) => <VideoCaptureTool scene={context} />,
            })
        );

        // GIF recorder
        contentRegistrations.push(
            toolsService.addSectionContent({
                key: __t("GIF"),
                section: __t("GIF"),
                order: 25,
                component: ({ context }) => <GIFCaptureTool scene={context} />,
            })
        );

        // Scene replay
        contentRegistrations.push(
            toolsService.addSectionContent({
                key: __t("Scene Replay"),
                section: __t("Scene Replay"),
                order: 30,
                component: ({ context }) => <SceneReplayTool scene={context} />,
            })
        );

        return {
            dispose: () => {
                contentRegistrations.forEach((registration) => registration.dispose());
            },
        };
    },
};
