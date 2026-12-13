import type { Locale } from "../../orientation/types.ts"
import type { Dictionary } from "../types.ts"
import { enDictionary } from "./en.ts"
import { jaDictionary } from "./ja.ts"
import { koDictionary } from "./ko.ts"
import { zhDictionary } from "./zh.ts"

export const DICTIONARIES: Record<Locale, Dictionary> = {
  ko: koDictionary,
  zh: zhDictionary,
  ja: jaDictionary,
  en: enDictionary,
}

export function resolveLocale(raw?: string | null): Locale {
  if (!raw) {
    return "ko"
  }
  const normalized = raw.trim().toLowerCase()
  if (normalized.startsWith("ko")) {
    return "ko"
  }
  if (normalized.startsWith("zh")) {
    return "zh"
  }
  if (normalized.startsWith("ja")) {
    return "ja"
  }
  if (normalized.startsWith("en")) {
    return "en"
  }
  return "ko"
}

export function formatDifferentialNote(
  template: string,
  params: { primary: string; runnerUp: string; card: number }
): string {
  return template
    .replaceAll("{primary}", params.primary)
    .replaceAll("{runnerUp}", params.runnerUp)
    .replaceAll("{card}", String(params.card))
}
