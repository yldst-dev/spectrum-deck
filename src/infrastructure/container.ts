import type {
  ClipboardPort,
  LocaleStoragePort,
  ThemeStoragePort,
  UrlStatePort,
} from "../application/ports.ts"
import {
  createBrowserClipboard,
  createBrowserLocaleStorage,
  createBrowserThemeStorage,
  createBrowserUrlState,
} from "./browserAdapters.ts"

export interface AppContainer {
  localeStorage: LocaleStoragePort
  themeStorage: ThemeStoragePort
  clipboard: ClipboardPort
  urlState: UrlStatePort
}

export const appContainer: AppContainer = {
  localeStorage: createBrowserLocaleStorage(),
  themeStorage: createBrowserThemeStorage(),
  clipboard: createBrowserClipboard(),
  urlState: createBrowserUrlState(),
}
