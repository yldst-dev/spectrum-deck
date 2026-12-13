import type { Locale } from "../domain/orientation/types.ts"

export type ThemeMode = "light" | "dark"

export interface LocaleStoragePort {
  load(): Locale | null
  save(locale: Locale): void
  detectBrowserLocale(): Locale
}

export interface ThemeStoragePort {
  load(): ThemeMode | null
  save(theme: ThemeMode): void
  prefersDark(): boolean
}

export interface ClipboardPort {
  writeText(value: string): Promise<boolean>
}

export interface UrlStatePort {
  readShareToken(): string | null
  readLocaleParam(): Locale | null
  buildShareUrl(token: string, locale: Locale): string
  clearShareParams(): void
}
