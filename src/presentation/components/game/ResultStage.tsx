"use client"

import {
  ArrowUpRight,
  BookOpen,
  Check,
  RotateCcw,
  Share2,
  ShieldCheck,
  Undo2,
} from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useState } from "react"
import { toast } from "sonner"
import type { GamePhase } from "../../../application/gameSession.ts"
import { formatDifferentialNote } from "../../../domain/i18n/dictionaries/index.ts"
import { resolveCompatibility } from "../../../domain/orientation/compatibility.ts"
import { ORIENTATION_PROFILES } from "../../../domain/orientation/profiles.ts"
import { QUESTION_CARDS } from "../../../domain/orientation/questions.ts"
import { encodeSharedResult } from "../../../domain/orientation/shareCodec.ts"
import type { OrientationId, ScoringResult } from "../../../domain/orientation/types.ts"
import { appContainer } from "../../../infrastructure/container.ts"
import { useLocale } from "../../i18n/LocaleContext.tsx"
import { cardFlipSpring, panelEase } from "../../lib/motion.ts"
import { useTheme } from "../../theme/ThemeContext.tsx"
import { Badge } from "../ui/badge.tsx"
import { Button } from "../ui/button.tsx"
import { Separator } from "../ui/separator.tsx"
import { SegmentedTabPanel, SegmentedTabs } from "../ui/tabs.tsx"
import { ActionTooltip } from "../ui/tooltip.tsx"
import { SpectrumChart } from "./SpectrumChart.tsx"

export interface ResultStageProps {
  phase: Extract<GamePhase, "sealed" | "revealed">
  result: ScoringResult
  onRevealComplete: () => void
  onUndoLastCard: () => void
  onRestart: () => void
  onOpenGlossary: (focusId?: OrientationId) => void
}

type ResultTab = "overview" | "spectrum" | "comparison"

const SEAL_CARD_INDICES = [0, 7, 2, 5, 8, 1, 4] as const

function buildHeptagonPoints(cx: number, cy: number, radius: number): string {
  return SEAL_CARD_INDICES.map((_, index) => {
    const angle = -Math.PI / 2 + (index * Math.PI * 2) / 7
    const x = cx + Math.cos(angle) * radius
    const y = cy + Math.sin(angle) * radius
    return `${x.toFixed(1)},${y.toFixed(1)}`
  }).join(" ")
}

function SealedHeptagonEmblem({ isDark }: { isDark: boolean }) {
  const cx = 72
  const cy = 72

  return (
    <div className="flex size-36 items-center justify-center rounded-2xl border border-border bg-secondary/55">
      <svg viewBox="0 0 144 144" aria-hidden="true" className="size-32">
        <polygon
          points={buildHeptagonPoints(cx, cy, 52)}
          fill="var(--card)"
          stroke="var(--border)"
          strokeWidth={1.25}
        />
        <polygon
          points={buildHeptagonPoints(cx, cy, 34)}
          fill="none"
          stroke="var(--border)"
          strokeWidth={1}
        />
        <polygon
          points={buildHeptagonPoints(cx, cy, 18)}
          fill="var(--secondary)"
          stroke="var(--border)"
          strokeWidth={1}
        />
        {SEAL_CARD_INDICES.map((cardIdx, index) => {
          const angle = -Math.PI / 2 + (index * Math.PI * 2) / 7
          const vx = cx + Math.cos(angle) * 52
          const vy = cy + Math.sin(angle) * 52
          const spec = QUESTION_CARDS[cardIdx]
          const dotColor = isDark ? spec.accentDark : spec.accentLight
          return (
            <g key={cardIdx}>
              <line
                x1={cx}
                y1={cy}
                x2={vx}
                y2={vy}
                stroke="var(--border)"
                strokeWidth={0.9}
              />
              <circle
                cx={vx}
                cy={vy}
                r={4.2}
                fill={dotColor}
                stroke="var(--card)"
                strokeWidth={1.5}
              />
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export function ResultStage({
  phase,
  result,
  onRevealComplete,
  onUndoLastCard,
  onRestart,
  onOpenGlossary,
}: ResultStageProps) {
  const { locale, dict } = useLocale()
  const { theme } = useTheme()
  const [isFlipping, setIsFlipping] = useState(false)
  const [activeTab, setActiveTab] = useState<ResultTab>("overview")
  const [copied, setCopied] = useState(false)

  const profile = ORIENTATION_PROFILES[result.primaryId]
  const runnerUpProfile = ORIENTATION_PROFILES[result.runnerUpId]
  const primaryCopy = dict.orientations[result.primaryId]
  const runnerUpCopy = dict.orientations[result.runnerUpId]
  const sublabelCopy = dict.sublabels[result.sublabelKey]
  const compatibility = resolveCompatibility(result)
  const rhythmCopy = dict.rhythms[compatibility.rhythmKey]

  const isDark = theme === "dark"
  const accent = isDark ? profile.accentDark : profile.accentLight
  const tintedSurface = isDark ? profile.surfaceDark : profile.surfaceLight
  const tintedStroke = isDark ? profile.strokeDark : profile.strokeLight
  const runnerAccent = isDark ? runnerUpProfile.accentDark : runnerUpProfile.accentLight

  const differentialText = formatDifferentialNote(
    dict.differentialTemplates[result.differentialReasonKey],
    {
      primary: primaryCopy.name,
      runnerUp: runnerUpCopy.name,
      card: result.decisiveCardNumber,
    }
  )

  const handleTriggerFlip = () => {
    if (isFlipping) {
      return
    }
    setIsFlipping(true)
  }

  const handleCopyShareLink = async () => {
    const token = encodeSharedResult(result)
    const shareUrl = appContainer.urlState.buildShareUrl(token, locale)
    const ok = await appContainer.clipboard.writeText(shareUrl)
    if (ok) {
      setCopied(true)
      toast.success(dict.reveal.shareCopiedToast)
      window.setTimeout(() => setCopied(false), 2400)
    } else {
      toast.error(dict.reveal.shareFailedToast)
    }
  }

  if (phase === "sealed") {
    return (
      <div className="mx-auto w-full max-w-[520px]">
        <div className="card-perspective relative pb-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-5 bottom-0 top-5 rotate-2 rounded-3xl border border-border bg-secondary/65"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 bottom-3 top-3 -rotate-1 rounded-3xl border border-border bg-secondary"
          />
          <motion.div
            initial={{ rotateY: 0, scale: 0.96, opacity: 0 }}
            animate={{
              rotateY: isFlipping ? 180 : 0,
              scale: 1,
              opacity: 1,
            }}
            transition={cardFlipSpring}
            onAnimationComplete={() => {
              if (isFlipping) {
                onRevealComplete()
              }
            }}
            className="card-preserve-3d relative z-10 min-h-[420px] w-full"
          >
            <div className="card-backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-border bg-card p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <Badge variant="default" className="metric-figure font-semibold">
                  10/10
                </Badge>
                <ActionTooltip content={dict.deck.undoHint}>
                  <Button
                    variant="ghost"
                    onClick={onUndoLastCard}
                    aria-label={dict.deck.undoLabel}
                    className="min-h-11 px-3 text-[13px] text-muted-foreground hover:text-foreground"
                  >
                    <Undo2 className="size-4" aria-hidden="true" />
                    <span>{dict.deck.undoLabel}</span>
                  </Button>
                </ActionTooltip>
              </div>

              <div className="my-5 flex flex-col items-center text-center">
                <SealedHeptagonEmblem isDark={isDark} />
                <h1 className="mt-6 text-balance text-2xl font-semibold text-foreground sm:text-[28px]">
                  {dict.reveal.sealedTitle}
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  {dict.reveal.sealedLead}
                </p>
              </div>

              <Button
                size="lg"
                onClick={handleTriggerFlip}
                disabled={isFlipping}
                className="w-full"
              >
                {dict.reveal.openCardButton}
              </Button>
            </div>

            <div className="card-backface-hidden card-face-back absolute inset-0 flex flex-col justify-between rounded-3xl border border-border bg-card p-6 sm:p-8">
              <div className="h-2 w-full rounded-lg" style={{ backgroundColor: accent }} />
              <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
                <Badge
                  variant="tinted"
                  style={{
                    backgroundColor: tintedSurface,
                    borderColor: tintedStroke,
                    color: accent,
                  }}
                >
                  {dict.reveal.primaryBadge}
                </Badge>
                <p className="mt-4 text-3xl font-semibold text-foreground">
                  {primaryCopy.name}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {primaryCopy.shortTag}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={panelEase}
      className="mx-auto w-full max-w-[600px] space-y-4"
    >
      {result.isSharedSnapshot && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-3.5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-4 shrink-0 text-foreground" aria-hidden="true" />
            <p className="text-sm text-foreground">{dict.reveal.sharedBanner}</p>
          </div>
          <Button variant="primary" onClick={onRestart} className="shrink-0">
            {dict.reveal.takeOwnTestButton}
          </Button>
        </div>
      )}

      <article className="rounded-3xl border border-border bg-card p-5 sm:p-7">
        <div
          className="rounded-2xl p-5 sm:p-6"
          style={{ backgroundColor: tintedSurface }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="tinted"
              style={{
                backgroundColor: "var(--card)",
                borderColor: tintedStroke,
                color: accent,
              }}
            >
              {dict.reveal.primaryBadge}
            </Badge>
            <Badge variant="outline" className="bg-card">
              {sublabelCopy.label}
            </Badge>
          </div>

          <h1 className="mt-4 text-3xl font-semibold text-foreground sm:text-[34px]">
            {primaryCopy.name}
          </h1>
          <p className="mt-1.5 text-[15px] font-medium text-foreground/80">
            {primaryCopy.shortTag}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {primaryCopy.keywords.map((keyword) => (
              <Badge key={keyword} variant="outline" className="bg-card">
                {keyword}
              </Badge>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <SegmentedTabs<ResultTab>
            value={activeTab}
            onValueChange={setActiveTab}
            layoutId="result-view-tabs"
            items={[
              { value: "overview", label: dict.reveal.tabs.overview },
              { value: "spectrum", label: dict.reveal.tabs.spectrum },
              { value: "comparison", label: dict.reveal.tabs.comparison },
            ]}
          >
            <AnimatePresence mode="wait" initial={false}>
              {activeTab === "overview" && (
                <SegmentedTabPanel key="overview" value="overview">
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={panelEase}
                    className="space-y-4"
                  >
                    <p className="text-sm leading-relaxed text-foreground sm:text-[15px]">
                      {primaryCopy.deepDive}
                    </p>

                    <div className="rounded-2xl bg-secondary/55 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[13px] font-semibold text-foreground">
                          {runnerUpCopy.name}
                        </span>
                        <Badge variant="outline" className="metric-figure bg-card">
                          {dict.reveal.differentialCardBadge} {result.decisiveCardNumber}
                        </Badge>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                        {differentialText}
                      </p>
                    </div>
                  </motion.div>
                </SegmentedTabPanel>
              )}

              {activeTab === "spectrum" && (
                <SegmentedTabPanel key="spectrum" value="spectrum">
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={panelEase}
                  >
                    <SpectrumChart vectors={result.vectors} accentColor={accent} />
                  </motion.div>
                </SegmentedTabPanel>
              )}

              {activeTab === "comparison" && (
                <SegmentedTabPanel key="comparison" value="comparison">
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={panelEase}
                    className="space-y-4"
                  >
                    <div className="rounded-2xl bg-secondary/55 p-4">
                      <p className="text-[13px] font-semibold text-foreground">
                        {dict.reveal.compatibilityHeading}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {compatibility.matchedOrientations.map((matchId) => {
                          const matchVisual = ORIENTATION_PROFILES[matchId]
                          const matchAccent = isDark
                            ? matchVisual.accentDark
                            : matchVisual.accentLight
                          return (
                            <button
                              key={matchId}
                              type="button"
                              onClick={() => onOpenGlossary(matchId)}
                              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-3.5 text-[13px] font-medium text-foreground transition-colors duration-200 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                            >
                              <span
                                className="size-2.5 shrink-0 rounded-sm"
                                style={{ backgroundColor: matchAccent }}
                                aria-hidden="true"
                              />
                              <span>{dict.orientations[matchId].name}</span>
                              <ArrowUpRight
                                className="size-3.5 text-muted-foreground"
                                aria-hidden="true"
                              />
                            </button>
                          )
                        })}
                      </div>
                      <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
                        <span className="font-semibold text-foreground">
                          {rhythmCopy.label}
                        </span>{" "}
                        {rhythmCopy.detail}
                      </p>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="rounded-2xl bg-secondary/70 p-3.5">
                        <div className="flex items-center gap-2">
                          <span
                            className="size-2.5 shrink-0 rounded-sm"
                            style={{ backgroundColor: accent }}
                            aria-hidden="true"
                          />
                          <span className="text-[12px] text-muted-foreground">
                            {dict.reveal.primaryBadge}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-foreground sm:text-base">
                          {primaryCopy.name}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-secondary/45 p-3.5">
                        <div className="flex items-center gap-2">
                          <span
                            className="size-2.5 shrink-0 rounded-sm"
                            style={{ backgroundColor: runnerAccent }}
                            aria-hidden="true"
                          />
                          <span className="text-[12px] text-muted-foreground">
                            {dict.reveal.runnerUpLabel}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-foreground sm:text-base">
                          {runnerUpCopy.name}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-foreground">
                      {differentialText}
                    </p>

                    <div className="flex items-center justify-between gap-3 rounded-2xl bg-secondary/55 p-4">
                      <p className="min-w-0 text-[13px] leading-relaxed text-muted-foreground">
                        {primaryCopy.comparisonTip}
                      </p>
                      <Button
                        variant="outline"
                        onClick={() => onOpenGlossary(result.runnerUpId)}
                        className="shrink-0"
                      >
                        <span>{runnerUpCopy.name}</span>
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </motion.div>
                </SegmentedTabPanel>
              )}
            </AnimatePresence>
          </SegmentedTabs>
        </div>

        <Separator className="my-5" />

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="primary"
            size="lg"
            onClick={handleCopyShareLink}
            className="flex-1"
          >
            {copied ? (
              <Check className="size-4" aria-hidden="true" />
            ) : (
              <Share2 className="size-4" aria-hidden="true" />
            )}
            <span>{dict.reveal.shareButton}</span>
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={() => onOpenGlossary(result.primaryId)}
          >
            <BookOpen className="size-4" aria-hidden="true" />
            <span>{dict.reveal.glossaryAction}</span>
          </Button>

          <ActionTooltip content={dict.reveal.restartButton}>
            <Button
              variant="ghost"
              size="icon"
              onClick={onRestart}
              aria-label={dict.reveal.restartButton}
            >
              <RotateCcw className="size-4" aria-hidden="true" />
            </Button>
          </ActionTooltip>
        </div>
      </article>
    </motion.div>
  )
}
