/**
 * @krizaka/ui/app-frame — `AppFrame`: the one signed-in frame of every Krizaka web product (sections, account and the primary
 * action in; the rail — a tab bar on a phone —, the family's top bar and the account menu out, with the preferences always in
 * the menu), and the shared vocabulary and rules it is built on (also in `@krizaka/ui/app-frame/server`). Client.
 */
export { AppFrame, type AppFrameAccount, type AppFrameAccountLink, type AppFrameLanguage, type AppFrameProps, type AppFrameTheme } from "./app-frame";
export type { AppFrameHelp } from "./help-entry";
export * from "./server";
