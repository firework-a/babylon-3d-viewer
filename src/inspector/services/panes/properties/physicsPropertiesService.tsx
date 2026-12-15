import { type ServiceDefinition } from "shared-ui-components/modularTool/modularity/serviceDefinition";
import { type IPropertiesService, PropertiesServiceIdentity } from "./propertiesService";

import { TransformNode } from "core/Meshes/transformNode";

import { TransformNodePhysicsProperties } from "../../../components/properties/physics/physicsProperties";

export const PhysicsPropertiesServiceDefinition: ServiceDefinition<[], [IPropertiesService]> = {
    friendlyName: __t("Physics Properties"),
    consumes: [PropertiesServiceIdentity],
    factory: (propertiesService) => {
        const contentRegistration = propertiesService.addSectionContent({
            key: __t("Physics Properties"),
            predicate: (entity: unknown) => entity instanceof TransformNode,
            content: [
                {
                    section: __t("Physics"),
                    component: ({ context: node }) => <TransformNodePhysicsProperties node={node} />,
                },
            ],
        });

        return {
            dispose: () => {
                contentRegistration.dispose();
            },
        };
    },
};
