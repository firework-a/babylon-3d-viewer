import { type FunctionComponent, useRef } from "react";

import { type IGLTFValidationResults } from "babylonjs-gltf2interface";

import { ButtonLine } from "shared-ui-components/fluent/hoc/buttonLine";
import { ChildWindow } from "shared-ui-components/fluent/hoc/childWindow";
import { StringifiedPropertyLine } from "shared-ui-components/fluent/hoc/propertyLines/stringifiedPropertyLine";
import { MessageBar } from "shared-ui-components/fluent/primitives/messageBar";

export const GLTFValidationTool: FunctionComponent<{ validationResults: IGLTFValidationResults }> = ({ validationResults }) => {
    const childWindow = useRef<ChildWindow>(null);

    const issues = validationResults.issues;
    const hasErrors = issues.numErrors > 0;

    return (
        <>
            <MessageBar intent={hasErrors ? "error" : "success"} message={hasErrors ? "Your file has validation issues" : __t("Your file is a valid glTF file")} />
            <StringifiedPropertyLine key="NumErrors" label={__t("Errors")} value={issues.numErrors} />
            <StringifiedPropertyLine key="NumWarnings" label={__t("Warnings")} value={issues.numWarnings} />
            <StringifiedPropertyLine key="NumInfos" label={__t("Infos")} value={issues.numInfos} />
            <StringifiedPropertyLine key="NumHints" label={__t("Hints")} value={issues.numHints} />
            <ButtonLine label={__t("View Report Details")} onClick={() => childWindow.current?.open()} />
            <ChildWindow id="gltfValidationResults" imperativeRef={childWindow}>
                <pre style={{ margin: 0, overflow: "auto" }}>
                    <code>{JSON.stringify(validationResults, null, 2)}</code>
                </pre>
            </ChildWindow>
        </>
    );
};
