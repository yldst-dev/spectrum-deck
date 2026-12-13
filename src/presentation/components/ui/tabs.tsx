"use client"

import { Tabs as BaseTabs } from "@base-ui/react/tabs"
import { LayoutGroup, motion } from "motion/react"
import type { ReactNode } from "react"
import { cn } from "../../lib/cn.ts"
import { pillSpring } from "../../lib/motion.ts"

export interface SegmentedTabItem<T extends string> {
  value: T
  label: string
}

export interface SegmentedTabsProps<T extends string> {
  value: T
  onValueChange: (value: T) => void
  items: readonly SegmentedTabItem<T>[]
  layoutId: string
  className?: string
  children?: ReactNode
}

export function SegmentedTabs<T extends string>({
  value,
  onValueChange,
  items,
  layoutId,
  className,
  children,
}: SegmentedTabsProps<T>) {
  return (
    <BaseTabs.Root
      value={value}
      onValueChange={(next) => {
        if (typeof next === "string") {
          onValueChange(next as T)
        }
      }}
      className={cn("w-full", className)}
    >
      <LayoutGroup id={layoutId}>
        <BaseTabs.List className="relative grid w-full grid-cols-3 items-center gap-1 rounded-full bg-secondary p-1.5">
          {items.map((item) => {
            const isActive = item.value === value
            return (
              <BaseTabs.Tab
                key={item.value}
                value={item.value}
                className={cn(
                  "relative z-10 flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full px-2 py-2.5 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring select-none sm:px-4 sm:text-sm",
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId={layoutId}
                    transition={pillSpring}
                    className="absolute inset-0 -z-10 rounded-full border border-border bg-card"
                  />
                )}
                <span className="truncate">{item.label}</span>
              </BaseTabs.Tab>
            )
          })}
        </BaseTabs.List>
      </LayoutGroup>
      {children}
    </BaseTabs.Root>
  )
}

export function SegmentedTabPanel({
  value,
  className,
  children,
}: {
  value: string
  className?: string
  children: ReactNode
}) {
  return (
    <BaseTabs.Panel value={value} className={cn("mt-5 outline-none", className)}>
      {children}
    </BaseTabs.Panel>
  )
}
