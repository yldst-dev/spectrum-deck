import type {
  ClipboardPort,
  LocaleStoragePort,
  ThemeMode,
  ThemeStoragePort,
  UrlStatePort,
} from "../application/ports.ts"
import { resolveLocale } from "../domain/i18n/dictionaries/index.ts"
import type { Locale } from "../domain/orientation/types.ts"

const LOCALE_STORAGE_KEY = "spectrum_deck_locale_v1"
const THEME_STORAGE_KEY = "spectrum_deck_theme_v1"

export function createBrowserLocaleStorage(): LocaleStoragePort {
  return {
    load(): Locale | null {
      if (typeof window === "undefined") {
        return null
      }
      try {
        const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)
        if (!stored) {
          return null
        }
        return resolveLocale(stored)
      } catch {
        return null
      }
    },
    save(locale: Locale): void {
      if (typeof window === "undefined") {
        return
      }
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
      } catch {
        return
      }
    },
    detectBrowserLocale(): Locale {
      if (typeof navigator === "undefined") {
        return "ko"
      }
      const candidates = [navigator.language, ...(navigator.languages ?? [])]
      for (const candidate of candidates) {
        const normalized = candidate?.trim().toLowerCase() ?? ""
        if (
          normalized.startsWith("ko") ||
          normalized.startsWith("zh") ||
          normalized.startsWith("ja") ||
          normalized.startsWith("en")
        ) {
          return resolveLocale(normalized)
        }
      }
      return "ko"
    },
  }
}

export function createBrowserThemeStorage(): ThemeStoragePort {
  return {
    load(): ThemeMode | null {
      if (typeof window === "undefined") {
        return null
      }
      try {
        const raw = window.localStorage.getItem(THEME_STORAGE_KEY)
        return raw === "dark" || raw === "light" ? raw : null
      } catch {
        return null
      }
    },
    save(theme: ThemeMode): void {
      if (typeof window === "undefined") {
        return
      }
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, theme)
      } catch {
        return
      }
    },
    prefersDark(): boolean {
      if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
        return false
      }
      return window.matchMedia("(prefers-color-scheme: dark)").matches
    },
  }
}

export function createBrowserClipboard(): ClipboardPort {
  return {
    async writeText(value: string): Promise<boolean> {
      if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
        return false
      }
      try {
        await navigator.clipboard.writeText(value)
        return true
      } catch {
        return false
      }
    },
  }
}

export function createBrowserUrlState(): UrlStatePort {
  return {
    readShareToken(): string | null {
      if (typeof window === "undefined") {
        return null
      }
      const params = new URLSearchParams(window.location.search)
      const token = params.get("r")
      return token && token.trim().length > 0 ? token.trim() : null
    },
    readLocaleParam(): Locale | null {
      if (typeof window === "undefined") {
        return null
      }
      const params = new URLSearchParams(window.location.search)
      const raw = params.get("lang")
      if (!raw) {
        return null
      }
      const normalized = raw.trim().toLowerCase()
      if (
        normalized === "ko" ||
        normalized === "zh" ||
        normalized === "ja" ||
        normalized === "en"
      ) {
        return normalized
      }
      return null
    },
    buildShareUrl(token: string, locale: Locale): string {
      if (typeof window === "undefined") {
        return `?r=${encodeURIComponent(token)}&lang=${locale}`
      }
      const url = new URL(window.location.href)
      url.searchParams.set("r", token)
      url.searchParams.set("lang", locale)
      return url.toString()
    },
    clearShareParams(): void {
      if (typeof window === "undefined") {
        return
      }
      const url = new URL(window.location.href)
      if (!url.searchParams.has("r") && !url.searchParams.has("lang")) {
        return
      }
      url.searchParams.delete("r")
      url.searchParams.delete("lang")
      window.history.replaceState({}, "", url.pathname + url.search)
    },
  }
}
