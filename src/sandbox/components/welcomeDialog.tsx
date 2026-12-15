import { type FunctionComponent, useState } from "react";
import logo from "../img/logo-fullscreen.svg";
import { LocalStorageHelper } from "../tools/localStorageHelper";
import { t } from "../../i18n";

import "../scss/welcomeDialog.scss";

interface IWelcomeDialogProps {
    onInstall: () => void;
    onClose: () => void;
    canInstall: boolean;
}

/**
 * Welcome dialog for users coming from 3D Viewer
 *
 * @param props component properties
 * @returns welcome dialog component
 */
export const WelcomeDialog: FunctionComponent<IWelcomeDialogProps> = (props) => {
    const [doNotShowAgain, setDoNotShowAgain] = useState(false);

    const handleClose = () => {
        if (doNotShowAgain && !props.canInstall) {
            LocalStorageHelper.SetWelcomeDialogDismissed();
        }
        props.onClose();
    };

    return (
        <div className="welcome-dialog-overlay">
            <div className="welcome-dialog">
                <img src={logo} alt="Babylon.js Logo" className="welcome-logo" />
                <h1>{t("welcome.title")}</h1>
                <p>{t("welcome.description")}</p>
                {props.canInstall && <p>{t("welcome.installHint")}</p>}
                <div className="welcome-buttons">
                    {props.canInstall && (
                        <button className="welcome-button primary" onClick={props.onInstall}>
                            {t("welcome.install")}
                        </button>
                    )}
                    <button className={`welcome-button ${props.canInstall ? "secondary" : "primary"}`} onClick={handleClose}>
                        {props.canInstall ? t("welcome.notNow") : t("welcome.continue")}
                    </button>
                </div>
                {!props.canInstall && (
                    <label className="welcome-checkbox">
                        <input type="checkbox" checked={doNotShowAgain} onChange={(e) => setDoNotShowAgain(e.target.checked)} />
                        <span>{t("welcome.doNotShow")}</span>
                    </label>
                )}
            </div>
        </div>
    );
};
