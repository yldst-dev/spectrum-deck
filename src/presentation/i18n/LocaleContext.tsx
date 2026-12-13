"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { DICTIONARIES } from "../../domain/i18n/dictionaries/index.ts"
import type { Dictionary } from "../../domain/i18n/types.ts"
import type { Locale } from "../../domain/orientation/types.ts"
import { appContainer } from "../../infrastructure/container.ts"

interface LocaleContextValue {
  locale: Locale
  dict: Dictionary
  setLocale: (next: Locale) => void
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ko")

  useEffect(() => {
    const paramLocale = appContainer.urlState.readLocaleParam()
    if (paramLocale) {
      setLocaleState(paramLocale)
      return
    }
    const stored = appContainer.localeStorage.load()
    if (stored) {
      setLocaleState(stored)
      return
    }
    const detected = appContainer.localeStorage.detectBrowserLocale()
    setLocaleState(detected)
  }, [])

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale
      document.title = DICTIONARIES[locale].meta.title
    }
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    appContainer.localeStorage.save(next)
  }, [])

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      dict: DICTIONARIES[locale],
      setLocale,
    }),
    [locale, setLocale]
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext)
  if (!ctx) {
    throw new Error("useLocale must be used inside LocaleProvider")
  }
  return ctx
}
