"use client"

import { ArrowRight, Check, ShieldCheck } from "lucide-react"
import { motion } from "motion/react"
import { QUESTION_CARDS } from "../../../domain/orientation/questions.ts"
import type { UserGender } from "../../../domain/orientation/types.ts"
import { useLocale } from "../../i18n/LocaleContext.tsx"
import { cn } from "../../lib/cn.ts"
import { panelEase } from "../../lib/motion.ts"
import { useTheme } from "../../theme/ThemeContext.tsx"
import { Button } from "../ui/button.tsx"
import { Separator } from "../ui/separator.tsx"

export interface SetupCardProps {
  userGender: UserGender
  onSelectGender: (gender: UserGender) => void
  onStart: () => void
}

const GENDER_ORDER: readonly UserGender[] = [
  "male",
  "female",
  "nonbinary",
  "unspecified",
]

const RIBBON_INDICES = [0, 7, 2, 5, 8, 1, 4] as const

export function SetupCard({
  userGender,
  onSelectGender,
  onStart,
}: SetupCardProps) {
  const { dict } = useLocale()
  const { theme } = useTheme()
  const isDark = theme === "dark"

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={panelEase}
      className="relative mx-auto w-full max-w-[520px] pb-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 bottom-0 top-5 rotate-2 rounded-3xl border border-border bg-secondary/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 bottom-3 top-2.5 -rotate-1 rounded-3xl border border-border bg-secondary"
      />

      <section className="relative z-10 rounded-3xl border border-border bg-card p-6 sm:p-8">
        <div className="grid grid-cols-7 gap-1.5" aria-hidden="true">
          {RIBBON_INDICES.map((cardIdx) => {
            const spec = QUESTION_CARDS[cardIdx]
            return (
              <span
                key={cardIdx}
                className="h-1.5 rounded-sm"
                style={{
                  backgroundColor: isDark ? spec.accentDark : spec.accentLight,
                }}
              />
            )
          })}
        </div>

        <h1 className="mt-6 text-balance text-2xl font-semibold leading-tight text-foreground sm:text-[30px]">
          {dict.setup.headline}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-[15px]">
          {dict.setup.lead}
        </p>

        <Separator className="my-6" />

        <div>
          <p id="gender-baseline-heading" className="text-sm font-semibold text-foreground">
            {dict.setup.genderLabel}
          </p>

          <div
            role="radiogroup"
            aria-labelledby="gender-baseline-heading"
            className="mt-3 grid grid-cols-2 gap-2.5"
          >
            {GENDER_ORDER.map((gender) => {
              const selected = userGender === gender
              const copy = dict.setup.genders[gender]
              return (
                <button
                  key={gender}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onSelectGender(gender)}
                  className={cn(
                    "flex min-h-12 w-full cursor-pointer items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    selected
                      ? "border-foreground bg-secondary"
                      : "border-border bg-card hover:bg-secondary/60"
                  )}
                >
                  <span className="truncate text-sm font-semibold text-foreground">
                    {copy.label}
                  </span>
                  <span
                    className={cn(
                      "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
                      selected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-input bg-card"
                    )}
                  >
                    {selected && <Check className="size-3" aria-hidden="true" />}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3">
          <Button size="lg" onClick={onStart} className="w-full">
            <span>{dict.setup.startButton}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <p className="flex items-center justify-center gap-1.5 text-center text-[12px] text-muted-foreground">
            <ShieldCheck className="size-3.5 shrink-0" aria-hidden="true" />
            <span>{dict.setup.privacyNotice}</span>
          </p>
        </div>
      </section>
    </motion.div>
  )
}
