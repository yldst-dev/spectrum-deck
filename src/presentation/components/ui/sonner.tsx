"use client"

import type { CSSProperties } from "react"
import { Toaster as SonnerToaster } from "sonner"
import { useTheme } from "../../theme/ThemeContext.tsx"

export function Toaster() {
  const { theme } = useTheme()

  const style = {
    "--normal-bg": "var(--popover)",
    "--normal-text": "var(--popover-foreground)",
    "--normal-border": "var(--border)",
    "--warning-bg": "var(--warning-surface)",
    "--warning-text": "var(--warning-foreground)",
    "--error-bg": "var(--danger-surface)",
    "--error-text": "var(--danger-foreground)",
    "--border-radius": "1rem",
  } as CSSProperties

  return (
    <SonnerToaster
      theme={theme}
      position="bottom-center"
      richColors
      style={style}
      toastOptions={{
        className: "shadow-none border border-border font-sans text-sm",
      }}
    />
  )
}
