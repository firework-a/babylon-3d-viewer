import { type PointLight } from "core/index";
import { type FunctionComponent } from "react";

import { Color3PropertyLine } from "shared-ui-components/fluent/hoc/propertyLines/colorPropertyLine";
import { NumberInputPropertyLine } from "shared-ui-components/fluent/hoc/propertyLines/inputPropertyLine";
import { Vector3PropertyLine } from "shared-ui-components/fluent/hoc/propertyLines/vectorPropertyLine";

import { BoundProperty } from "../boundProperty";

export const PointLightSetupProperties: FunctionComponent<{ context: PointLight }> = ({ context: pointLight }) => {
    return (
        <>
            <BoundProperty label={__t("Diffuse")} component={Color3PropertyLine} target={pointLight} propertyKey="diffuse" />
            <BoundProperty label={__t("Specular")} component={Color3PropertyLine} target={pointLight} propertyKey="specular" />
            <BoundProperty label={__t("Position")} component={Vector3PropertyLine} target={pointLight} propertyKey="position" />
            <BoundProperty label={__t("Intensity")} component={NumberInputPropertyLine} target={pointLight} propertyKey="intensity" />
        </>
    );
};
