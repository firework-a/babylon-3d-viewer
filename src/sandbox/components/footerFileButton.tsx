import * as React from "react";
import { type GlobalState } from "../globalState";
import { isTauriDesktop, openFilesViaDialog } from "../../desktop/fileBridge";

interface IFooterFileButtonProps {
    globalState: GlobalState;
    enabled: boolean;
    icon: any;
    label: string;
    onFilesPicked: (evt: Event, files: FileList | null) => void;
}

export class FooterFileButton extends React.Component<IFooterFileButtonProps> {
    onFilePicked(evt: React.ChangeEvent<HTMLInputElement>) {
        this.props.onFilesPicked(evt.nativeEvent, evt.target.files);
    }

    public override render() {
        if (!this.props.enabled) {
            return null;
        }

        return (
            <div
                className="custom-upload"
                title={this.props.label}
                onClick={(evt) => {
                    // 桌面端改用 Tauri 原生对话框；Web 预览仍用 input[type=file]。
                    if (isTauriDesktop()) {
                        evt.preventDefault();
                        evt.stopPropagation();
                        void openFilesViaDialog();
                    }
                }}
            >
                <img src={this.props.icon} />
                <input type="file" id="files" multiple onChange={(evt) => this.onFilePicked(evt)} />
            </div>
        );
    }
}
