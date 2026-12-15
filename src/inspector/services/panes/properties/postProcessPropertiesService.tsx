import { PostProcess } from "core/PostProcesses/postProcess";
import { PostProcessProperties } from "../../../components/properties/postProcesses/postProcessProperties";
import { type ServiceDefinition } from "shared-ui-components/modularTool/modularity/serviceDefinition";
import { type IPropertiesService, PropertiesServiceIdentity } from "./propertiesService";

export const PostProcessPropertiesServiceDefinition: ServiceDefinition<[], [IPropertiesService]> = {
    friendlyName: __t("Post Process Properties"),
    consumes: [PropertiesServiceIdentity],
    factory: (propertiesService) => {
        const postProcessContentRegistration = propertiesService.addSectionContent({
            key: __t("Post Process Properties"),
            predicate: (entity: unknown) => entity instanceof PostProcess,
            content: [
                {
                    section: __t("General"),
                    component: ({ context }) => <PostProcessProperties postProcess={context} />,
                },
            ],
        });

        return {
            dispose: () => {
                postProcessContentRegistration.dispose();
            },
        };
    },
};
