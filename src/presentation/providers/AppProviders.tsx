"use client"

import { MotionConfig } from "motion/react"
import type { ReactNode } from "react"
import { Toaster } from "../components/ui/sonner.tsx"
import { TooltipProvider } from "../components/ui/tooltip.tsx"
import { GameSessionProvider } from "../game/GameSessionContext.tsx"
import { LocaleProvider } from "../i18n/LocaleContext.tsx"
import { ThemeProvider } from "../theme/ThemeContext.tsx"

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LocaleProvider>
          <GameSessionProvider>
            <TooltipProvider>
              {children}
              <Toaster />
            </TooltipProvider>
          </GameSessionProvider>
        </LocaleProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}
