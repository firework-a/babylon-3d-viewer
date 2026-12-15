/* eslint-disable @typescript-eslint/no-restricted-imports */
import { Sandbox } from "../index";

const GlobalObject = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : undefined;
if (typeof GlobalObject !== "undefined") {
    (<any>GlobalObject).BABYLON = (<any>GlobalObject).BABYLON || {};
    (<any>GlobalObject).BABYLON.Sandbox = Sandbox;
}

export * from "../index";
