"use client"

import { motion } from "motion/react"
import { useEffect, useState } from "react"
import { VECTOR_KEYS, type VectorScores } from "../../../domain/orientation/types.ts"
import { useLocale } from "../../i18n/LocaleContext.tsx"
import { cn } from "../../lib/cn.ts"
import { chartBarSpring } from "../../lib/motion.ts"

export interface SpectrumChartProps {
  vectors: VectorScores
  accentColor: string
}

const CENTER_X = 230
const CENTER_Y = 180
const MAX_RADIUS = 116
const LABEL_RADIUS = 140
const RING_LEVELS = [25, 50, 75, 100] as const

function getVertexCoords(index: number, ratio: number, radius = MAX_RADIUS) {
  const angle = -Math.PI / 2 + (index * Math.PI * 2) / VECTOR_KEYS.length
  return {
    x: CENTER_X + Math.cos(angle) * radius * ratio,
    y: CENTER_Y + Math.sin(angle) * radius * ratio,
  }
}

function buildPolygonPoints(radii: readonly number[]): string {
  return radii
    .map((ratio, index) => {
      const { x, y } = getVertexCoords(index, ratio)
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(" ")
}

function getLabelAnchor(index: number): "start" | "middle" | "end" {
  if (index === 0) {
    return "middle"
  }
  if (index === 1 || index === 2 || index === 3) {
    return "start"
  }
  return "end"
}

export function SpectrumChart({ vectors, accentColor }: SpectrumChartProps) {
  const { dict } = useLocale()
  const [mounted, setMounted] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  useEffect(() => {
    let rafId = 0
    rafId = window.requestAnimationFrame(() => {
      setMounted(true)
    })
    return () => {
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  const ratios = VECTOR_KEYS.map((key) => Math.max(0.08, vectors[key] / 100))
  const dataPoints = buildPolygonPoints(ratios)
  const activeKey = activeIndex !== null ? VECTOR_KEYS[activeIndex] : null

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-secondary/55 px-2 py-3 sm:px-4 sm:py-4">
        <svg
          viewBox="0 0 460 356"
          role="img"
          aria-label={dict.reveal.spectrumHeading}
          className="mx-auto block h-auto w-full max-w-[440px] overflow-visible select-none"
        >
          {RING_LEVELS.map((level) => {
            const ratio = level / 100
            const ringPoints = buildPolygonPoints(VECTOR_KEYS.map(() => ratio))
            return (
              <polygon
                key={level}
                points={ringPoints}
                fill={level === 100 ? "var(--card)" : "none"}
                fillOpacity={level === 100 ? 0.55 : 0}
                stroke="var(--border)"
                strokeWidth={level === 100 ? 1.25 : 1}
              />
            )
          })}

          {VECTOR_KEYS.map((key, index) => {
            const outer = getVertexCoords(index, 1)
            const isHighlighted = activeIndex === index
            return (
              <line
                key={key}
                x1={CENTER_X}
                y1={CENTER_Y}
                x2={outer.x}
                y2={outer.y}
                stroke={isHighlighted ? accentColor : "var(--border)"}
                strokeWidth={isHighlighted ? 1.5 : 1}
              />
            )
          })}

          <motion.g
            initial={{ scale: 0.05, opacity: 0 }}
            animate={mounted ? { scale: 1, opacity: 1 } : { scale: 0.05, opacity: 0 }}
            transition={chartBarSpring}
            style={{ transformOrigin: `${CENTER_X}px ${CENTER_Y}px` }}
          >
            <polygon
              points={dataPoints}
              fill={accentColor}
              fillOpacity={0.2}
              stroke={accentColor}
              strokeWidth={2.5}
              strokeLinejoin="round"
            />

            {VECTOR_KEYS.map((key, index) => {
              const point = getVertexCoords(index, ratios[index])
              const isHighlighted = activeIndex === index
              const isDimmed = activeIndex !== null && activeIndex !== index
              return (
                <g
                  key={key}
                  tabIndex={0}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                  onFocus={() => setActiveIndex(index)}
                  onBlur={() => setActiveIndex(null)}
                  onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                  className="cursor-pointer outline-none"
                >
                  <circle cx={point.x} cy={point.y} r={14} fill="transparent" />
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={isHighlighted ? 6 : 4.5}
                    fill={accentColor}
                    fillOpacity={isDimmed ? 0.45 : 1}
                    stroke="var(--card)"
                    strokeWidth={2}
                  />
                </g>
              )
            })}
          </motion.g>

          {VECTOR_KEYS.map((key, index) => {
            const pos = getVertexCoords(index, 1, LABEL_RADIUS)
            const anchor = getLabelAnchor(index)
            const score = vectors[key]
            const isHighlighted = activeIndex === index
            const isDimmed = activeIndex !== null && activeIndex !== index
            const yAdjust = index === 0 ? -10 : index === 3 || index === 4 ? 14 : 2

            return (
              <g
                key={key}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="cursor-pointer"
                opacity={isDimmed ? 0.4 : 1}
              >
                <text
                  x={pos.x}
                  y={pos.y + yAdjust - 8}
                  textAnchor={anchor}
                  className="metric-figure fill-foreground text-[13px] font-semibold"
                >
                  {score}
                </text>
                <text
                  x={pos.x}
                  y={pos.y + yAdjust + 10}
                  textAnchor={anchor}
                  className={cn(
                    "text-[12px] font-medium",
                    isHighlighted ? "fill-foreground" : "fill-muted-foreground"
                  )}
                >
                  {dict.vectors[key].shortLabel}
                </text>
              </g>
            )
          })}
        </svg>

        <p className="mt-1 min-h-5 text-center text-[13px] text-muted-foreground">
          {activeKey
            ? `${dict.vectors[activeKey].label} ${vectors[activeKey]}/100  ${dict.vectors[activeKey].description}`
            : dict.reveal.spectrumLead}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {VECTOR_KEYS.map((key, index) => {
          const isHighlighted = activeIndex === index
          return (
            <button
              key={key}
              type="button"
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              onFocus={() => setActiveIndex(index)}
              onBlur={() => setActiveIndex(null)}
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              className={cn(
                "flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                isHighlighted
                  ? "border-foreground bg-secondary"
                  : "border-border bg-card hover:bg-secondary/50"
              )}
            >
              <span className="truncate text-[13px] font-medium text-foreground">
                {dict.vectors[key].shortLabel}
              </span>
              <span className="metric-figure shrink-0 text-[13px] font-semibold text-muted-foreground">
                {vectors[key]}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
