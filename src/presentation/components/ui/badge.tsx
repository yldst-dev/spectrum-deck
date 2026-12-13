import type { HTMLAttributes } from "react"
import { cn } from "../../lib/cn.ts"

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "tinted"
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[13px] font-medium leading-none",
        variant === "default" && "bg-secondary text-secondary-foreground",
        variant === "outline" && "border border-border bg-card text-foreground",
        variant === "tinted" && "border",
        className
      )}
      {...props}
    />
  )
}
