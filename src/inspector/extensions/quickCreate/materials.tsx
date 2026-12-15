import { NodeMaterial } from "core/Materials/Node/nodeMaterial";
import { PBRMaterial } from "core/Materials/PBR/pbrMaterial";
import { StandardMaterial } from "core/Materials/standardMaterial";
import { type Scene } from "core/scene";
import { useState, type FunctionComponent } from "react";
import { TextInputPropertyLine } from "shared-ui-components/fluent/hoc/propertyLines/inputPropertyLine";
import { QuickCreateSection, QuickCreateItem } from "./quickCreateLayout";
import { type ISelectionService } from "../../services/selectionService";

type MaterialsContentProps = {
    scene: Scene;
    selectionService: ISelectionService;
};

/**
 * Materials content component
 * @param props - Component props
 * @returns React component
 */
export const MaterialsContent: FunctionComponent<MaterialsContentProps> = ({ scene, selectionService }) => {
    // Node Material state
    const [nodeMaterialName, setNodeMaterialName] = useState(__t("Node Material"));
    const [nodeMaterialSnippetId, setNodeMaterialSnippetId] = useState("");

    // PBR Material state
    const [pbrMaterialName, setPbrMaterialName] = useState(__t("PBR Material"));

    // Standard Material state
    const [standardMaterialName, setStandardMaterialName] = useState(__t("Standard Material"));

    const createPBRMaterial = () => {
        return new PBRMaterial(pbrMaterialName, scene);
    };

    const createStandardMaterial = () => {
        return new StandardMaterial(standardMaterialName, scene);
    };

    const handleCreateNodeMaterialAsync = async () => {
        if (nodeMaterialSnippetId) {
            const nodeMaterial = await NodeMaterial.ParseFromSnippetAsync(nodeMaterialSnippetId, scene);
            nodeMaterial.name = nodeMaterialName;
            return nodeMaterial;
        } else {
            const nodeMaterial = new NodeMaterial(nodeMaterialName, scene);
            nodeMaterial.setToDefault();
            nodeMaterial.build();
            return nodeMaterial;
        }
    };

    return (
        <QuickCreateSection>
            {/* Node Material */}
            <QuickCreateItem selectionService={selectionService} label={__t("Node Material")} onCreate={handleCreateNodeMaterialAsync}>
                <TextInputPropertyLine label={__t("Name")} value={nodeMaterialName} onChange={(value) => setNodeMaterialName(value)} />
                <TextInputPropertyLine label={__t("Snippet ID")} value={nodeMaterialSnippetId} onChange={(value) => setNodeMaterialSnippetId(value)} />
            </QuickCreateItem>

            {/* PBR Material */}
            <QuickCreateItem selectionService={selectionService} label={__t("PBR Material")} onCreate={() => createPBRMaterial()}>
                <TextInputPropertyLine label={__t("Name")} value={pbrMaterialName} onChange={(value) => setPbrMaterialName(value)} />
            </QuickCreateItem>

            {/* Standard Material */}
            <QuickCreateItem selectionService={selectionService} label={__t("Standard Material")} onCreate={() => createStandardMaterial()}>
                <TextInputPropertyLine label={__t("Name")} value={standardMaterialName} onChange={(value) => setStandardMaterialName(value)} />
            </QuickCreateItem>
        </QuickCreateSection>
    );
};
