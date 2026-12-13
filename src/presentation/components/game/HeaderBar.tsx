"use client"

import { Popover as BasePopover } from "@base-ui/react/popover"
import { ArrowLeft, BookOpen, Check, Moon, SlidersHorizontal, Sun } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { DICTIONARIES } from "../../../domain/i18n/dictionaries/index.ts"
import { SUPPORTED_LOCALES } from "../../../domain/orientation/types.ts"
import { useLocale } from "../../i18n/LocaleContext.tsx"
import { cn } from "../../lib/cn.ts"
import { useTheme } from "../../theme/ThemeContext.tsx"
import { Separator } from "../ui/separator.tsx"

export function HeaderBar() {
  const pathname = usePathname()
  const { locale, dict, setLocale } = useLocale()
  const { theme, setTheme } = useTheme()
  const isGlossary = pathname === "/glossary"

  return (
    <header className="sticky top-0 z-40 h-[68px] w-full border-b border-border bg-background">
      <div className="mx-auto flex h-full w-full max-w-[820px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full px-2 text-base font-semibold text-foreground transition-colors duration-200 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {dict.brand.name}
        </Link>

        <div className="flex shrink-0 items-center gap-2">
          {isGlossary ? (
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>{dict.glossary.closeLabel}</span>
            </Link>
          ) : (
            <Link
              href="/glossary"
              aria-label={dict.header.glossaryButton}
              className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <BookOpen className="size-4" aria-hidden="true" />
              <span>{dict.header.glossaryButton}</span>
            </Link>
          )}

          <BasePopover.Root>
            <BasePopover.Trigger
              aria-label={dict.header.menuLabel}
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors duration-200 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring select-none"
            >
              <SlidersHorizontal className="size-4" aria-hidden="true" />
            </BasePopover.Trigger>
            <BasePopover.Portal>
              <BasePopover.Positioner sideOffset={8} align="end" className="z-50">
                <BasePopover.Popup className="w-64 rounded-2xl border border-border bg-popover p-3.5 text-popover-foreground scale-100 opacity-100 transition-[opacity,scale] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 outline-none">
                  <div>
                    <p className="px-1 text-[12px] font-medium text-muted-foreground">
                      {dict.header.languageLabel}
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-1.5">
                      {SUPPORTED_LOCALES.map((code) => {
                        const active = locale === code
                        return (
                          <button
                            key={code}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setLocale(code)}
                            className={cn(
                              "flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                              active
                                ? "border-foreground bg-secondary text-foreground"
                                : "border-border bg-card text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                            )}
                          >
                            <span>{DICTIONARIES[code].localeName}</span>
                            {active && <Check className="size-3.5 shrink-0" aria-hidden="true" />}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <Separator className="my-3.5" />

                  <div>
                    <p className="px-1 text-[12px] font-medium text-muted-foreground">
                      {dict.header.themeToggleLabel}
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        aria-pressed={theme === "light"}
                        onClick={() => setTheme("light")}
                        className={cn(
                          "flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                          theme === "light"
                            ? "border-foreground bg-secondary text-foreground"
                            : "border-border bg-card text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                        )}
                      >
                        <Sun className="size-4" aria-hidden="true" />
                        <span>{dict.header.themeLight}</span>
                      </button>

                      <button
                        type="button"
                        aria-pressed={theme === "dark"}
                        onClick={() => setTheme("dark")}
                        className={cn(
                          "flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                          theme === "dark"
                            ? "border-foreground bg-secondary text-foreground"
                            : "border-border bg-card text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                        )}
                      >
                        <Moon className="size-4" aria-hidden="true" />
                        <span>{dict.header.themeDark}</span>
                      </button>
                    </div>
                  </div>
                </BasePopover.Popup>
              </BasePopover.Positioner>
            </BasePopover.Portal>
          </BasePopover.Root>
        </div>
      </div>
    </header>
  )
}
