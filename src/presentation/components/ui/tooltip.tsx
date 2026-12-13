"use client"

import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip"
import type { ReactElement } from "react"

export function TooltipProvider({ children }: { children: React.ReactNode }) {
  return <BaseTooltip.Provider delay={260}>{children}</BaseTooltip.Provider>
}

export interface ActionTooltipProps {
  content: string
  children: ReactElement
  side?: "top" | "bottom" | "left" | "right"
}

export function ActionTooltip({
  content,
  children,
  side = "bottom",
}: ActionTooltipProps) {
  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger render={children} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner side={side} sideOffset={8} className="z-50">
          <BaseTooltip.Popup className="rounded-xl border border-border bg-popover px-3 py-1.5 text-[13px] font-medium text-popover-foreground scale-100 opacity-100 transition-[opacity,scale] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0">
            {content}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  )
}
