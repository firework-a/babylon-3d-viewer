import { ClusteredLightContainer } from "core/Lights/Clustered/clusteredLightContainer";
import { PointLight } from "core/Lights/pointLight";
import { DirectionalLight } from "core/Lights/directionalLight";
import { SpotLight } from "core/Lights/spotLight";
import { Vector3 } from "core/Maths/math.vector";
import { type Scene } from "core/scene";
import { useState, type FunctionComponent } from "react";
import { TextInputPropertyLine } from "shared-ui-components/fluent/hoc/propertyLines/inputPropertyLine";
import { SpinButtonPropertyLine } from "shared-ui-components/fluent/hoc/propertyLines/spinButtonPropertyLine";
import { Vector3PropertyLine } from "shared-ui-components/fluent/hoc/propertyLines/vectorPropertyLine";
import { QuickCreateSection, QuickCreateItem } from "./quickCreateLayout";
import { type ISelectionService } from "../../services/selectionService";

type LightsContentProps = {
    scene: Scene;
    selectionService: ISelectionService;
};

/**
 * Lights content component
 * @param props - Component props
 * @returns React component
 */
export const LightsContent: FunctionComponent<LightsContentProps> = ({ scene, selectionService }) => {
    // Point Light state
    const [pointLightName, setPointLightName] = useState(__t("Point Light"));
    const [pointLightPosition, setPointLightPosition] = useState(new Vector3(0, 5, 0));

    // Directional Light state
    const [directionalLightName, setDirectionalLightName] = useState(__t("Directional Light"));
    const [directionalLightDirection, setDirectionalLightDirection] = useState(new Vector3(1, -1, 0));

    // Spotlight state
    const [spotlightName, setSpotlightName] = useState("Spotlight");
    const [spotlightPosition, setSpotlightPosition] = useState(new Vector3(0, 5, 0));
    const [spotlightDirection, setSpotlightDirection] = useState(new Vector3(0, -1, 0));
    const [spotlightAngle, setSpotlightAngle] = useState(1);
    const [spotlightExponent, setSpotlightExponent] = useState(1);

    // Clustered Light Container state
    const [clusteredLightContainerName, setClusteredLightContainerName] = useState(__t("Clustered Light"));

    const createPointLight = () => {
        const light = new PointLight(pointLightName, pointLightPosition, scene);
        light.intensity = 1.0;
        return light;
    };

    const createDirectionalLight = () => {
        const dirLight = new DirectionalLight(directionalLightName, directionalLightDirection, scene);
        dirLight.intensity = 1.0;
        return dirLight;
    };

    const createSpotlight = () => {
        const spotlight = new SpotLight(spotlightName, spotlightPosition, spotlightDirection, spotlightAngle, spotlightExponent, scene);
        spotlight.intensity = 1.0;
        return spotlight;
    };

    const createClusteredLightContainerAsync = async () => {
        await import("core/Lights/Clustered/clusteredLightingSceneComponent");
        return new ClusteredLightContainer(clusteredLightContainerName, [], scene);
    };

    return (
        <QuickCreateSection>
            {/* Point Light */}
            <QuickCreateItem selectionService={selectionService} label={__t("Point Light")} onCreate={() => createPointLight()}>
                <TextInputPropertyLine label={__t("Name")} value={pointLightName} onChange={(value) => setPointLightName(value)} />
                <Vector3PropertyLine label={__t("Position")} value={pointLightPosition} onChange={(value) => setPointLightPosition(value)} />
            </QuickCreateItem>

            {/* Directional Light */}
            <QuickCreateItem selectionService={selectionService} label={__t("Directional Light")} onCreate={() => createDirectionalLight()}>
                <TextInputPropertyLine label={__t("Name")} value={directionalLightName} onChange={(value) => setDirectionalLightName(value)} />
                <Vector3PropertyLine label="Direction" value={directionalLightDirection} onChange={(value) => setDirectionalLightDirection(value)} />
            </QuickCreateItem>

            {/* Spotlight */}
            <QuickCreateItem selectionService={selectionService} label="Spotlight" onCreate={() => createSpotlight()}>
                <TextInputPropertyLine label={__t("Name")} value={spotlightName} onChange={(value) => setSpotlightName(value)} />
                <Vector3PropertyLine label={__t("Position")} value={spotlightPosition} onChange={(value) => setSpotlightPosition(value)} />
                <Vector3PropertyLine label="Direction" value={spotlightDirection} onChange={(value) => setSpotlightDirection(value)} />
                <SpinButtonPropertyLine label="Angle" value={spotlightAngle} onChange={(value) => setSpotlightAngle(value)} min={0} max={Math.PI} step={0.1} />
                <SpinButtonPropertyLine label="Exponent" value={spotlightExponent} onChange={(value) => setSpotlightExponent(value)} min={0} max={10} step={0.1} />
            </QuickCreateItem>

            {/* Clustered Light Container */}
            <QuickCreateItem selectionService={selectionService} label={__t("Clustered Light")} onCreate={async () => await createClusteredLightContainerAsync()}>
                <TextInputPropertyLine label={__t("Name")} value={clusteredLightContainerName} onChange={(value) => setClusteredLightContainerName(value)} />
            </QuickCreateItem>
        </QuickCreateSection>
    );
};
