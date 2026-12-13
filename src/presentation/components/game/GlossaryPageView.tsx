"use client"

import { Search } from "lucide-react"
import { LayoutGroup, motion } from "motion/react"
import { useSearchParams } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import { ORIENTATION_PROFILES } from "../../../domain/orientation/profiles.ts"
import {
  ORIENTATION_IDS,
  type OrientationCategory,
  type OrientationId,
} from "../../../domain/orientation/types.ts"
import { useGameSession } from "../../game/GameSessionContext.tsx"
import { useLocale } from "../../i18n/LocaleContext.tsx"
import { cn } from "../../lib/cn.ts"
import { panelEase, pillSpring } from "../../lib/motion.ts"
import { useTheme } from "../../theme/ThemeContext.tsx"
import { Badge } from "../ui/badge.tsx"
import { HeaderBar } from "./HeaderBar.tsx"

type CategoryFilter = "all" | OrientationCategory

const CATEGORIES: readonly CategoryFilter[] = [
  "all",
  "multisexual",
  "ace_spectrum",
  "monosexual_flexible",
  "expression_fluid",
]

const VALID_IDS = new Set<string>(ORIENTATION_IDS)

export function GlossaryPageView() {
  const searchParams = useSearchParams()
  const { dict } = useLocale()
  const { theme } = useTheme()
  const { session } = useGameSession()

  const focusParam = searchParams.get("focus")
  const initialFocus =
    focusParam && VALID_IDS.has(focusParam) ? (focusParam as OrientationId) : null

  const [category, setCategory] = useState<CategoryFilter>("all")
  const [query, setQuery] = useState("")
  const [highlightedId, setHighlightedId] = useState<OrientationId | null>(initialFocus)

  const matchedId = session.result?.primaryId ?? null

  useEffect(() => {
    if (!initialFocus) {
      return
    }
    setHighlightedId(initialFocus)
    const timer = window.setTimeout(() => {
      document
        .getElementById(`glossary-card-${initialFocus}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" })
    }, 120)
    return () => window.clearTimeout(timer)
  }, [initialFocus])

  const filteredIds = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ORIENTATION_IDS.filter((id) => {
      const visual = ORIENTATION_PROFILES[id]
      if (category !== "all" && visual.category !== category) {
        return false
      }
      if (!q) {
        return true
      }
      const copy = dict.orientations[id]
      const haystack = [copy.name, copy.shortTag, copy.summary, ...copy.keywords, id]
        .join(" ")
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [category, query, dict])

  const handleSelectNeighbor = (neighborId: OrientationId) => {
    setCategory("all")
    setQuery("")
    setHighlightedId(neighborId)
    window.setTimeout(() => {
      document
        .getElementById(`glossary-card-${neighborId}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" })
    }, 60)
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <HeaderBar />

      <div className="mx-auto w-full max-w-[820px] px-4 pt-8 pb-4 sm:px-6 sm:pt-10">
        <h1 className="text-2xl font-semibold text-foreground sm:text-[30px]">
          {dict.glossary.title}
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground sm:text-[15px]">
          {dict.glossary.description}
        </p>
      </div>

      <div
        data-glossary-filter-bar="true"
        className="sticky top-[68px] z-30 w-full border-b border-border bg-background"
      >
        <div className="mx-auto flex w-full max-w-[820px] flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <LayoutGroup id="glossary-page-categories">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => {
                const active = category === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={cn(
                      "relative z-10 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      active
                        ? "text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="glossary-page-category-pill"
                        transition={pillSpring}
                        className="absolute inset-0 -z-10 rounded-full bg-primary"
                      />
                    )}
                    <span>{dict.glossary.categories[cat]}</span>
                  </button>
                )
              })}
            </div>
          </LayoutGroup>

          <div className="relative w-full sm:w-56">
            <label htmlFor="glossary-page-search" className="sr-only">
              {dict.glossary.searchPlaceholder}
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              id="glossary-page-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={dict.glossary.searchPlaceholder}
              className="min-h-11 w-full rounded-xl border border-input bg-card pl-10 pr-3.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            />
          </div>
        </div>
      </div>

      <main className="mx-auto w-full max-w-[820px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={panelEase}
        >
          {filteredIds.length === 0 ? (
            <div className="rounded-3xl border border-border bg-card py-16 text-center text-sm text-muted-foreground">
              {dict.glossary.emptyText}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {filteredIds.map((id) => {
                const visual = ORIENTATION_PROFILES[id]
                const copy = dict.orientations[id]
                const accent = theme === "dark" ? visual.accentDark : visual.accentLight
                const surface = theme === "dark" ? visual.surfaceDark : visual.surfaceLight
                const stroke = theme === "dark" ? visual.strokeDark : visual.strokeLight
                const isMatched = matchedId === id
                const isHighlighted = highlightedId === id

                return (
                  <article
                    key={id}
                    id={`glossary-card-${id}`}
                    onClick={() => setHighlightedId(isHighlighted ? null : id)}
                    style={isHighlighted ? { borderColor: accent } : undefined}
                    className={cn(
                      "flex scroll-mt-44 cursor-pointer flex-col justify-between rounded-3xl border bg-card p-5 transition-colors duration-200 sm:p-6",
                      !isHighlighted && "border-border hover:bg-secondary/35"
                    )}
                  >
                    <div>
                      <div
                        className="mb-4 h-1.5 w-12 rounded-sm"
                        style={{ backgroundColor: accent }}
                        aria-hidden="true"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-xl font-semibold text-foreground">
                          {copy.name}
                        </h2>

                        {isMatched && (
                          <Badge
                            variant="tinted"
                            style={{
                              backgroundColor: surface,
                              borderColor: stroke,
                              color: accent,
                            }}
                          >
                            {dict.glossary.yourResultTag}
                          </Badge>
                        )}
                      </div>

                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {copy.summary}
                      </p>

                      {isHighlighted && (
                        <p className="mt-3 rounded-2xl bg-secondary/60 px-3.5 py-2.5 text-[13px] leading-relaxed text-foreground">
                          {copy.comparisonTip}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-1.5 pt-2">
                      {visual.neighbors.map((neighborId) => (
                        <button
                          key={neighborId}
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation()
                            handleSelectNeighbor(neighborId)
                          }}
                          className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-border bg-card px-3.5 text-[13px] font-medium text-muted-foreground transition-colors duration-200 hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          {dict.orientations[neighborId].name}
                        </button>
                      ))}
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </motion.div>
      </main>
    </div>
  )
}
