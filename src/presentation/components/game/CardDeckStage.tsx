"use client"

import { Undo2 } from "lucide-react"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from "motion/react"
import type { CardDirection } from "../../../application/gameSession.ts"
import { QUESTION_CARDS } from "../../../domain/orientation/questions.ts"
import type { CardNumber, ChoiceKey } from "../../../domain/orientation/types.ts"
import { useLocale } from "../../i18n/LocaleContext.tsx"
import { cn } from "../../lib/cn.ts"
import { cardDeckSpring } from "../../lib/motion.ts"
import { useTheme } from "../../theme/ThemeContext.tsx"
import { Badge } from "../ui/badge.tsx"
import { Button } from "../ui/button.tsx"
import { ActionTooltip } from "../ui/tooltip.tsx"

export interface CardDeckStageProps {
  currentCard: CardNumber
  direction: CardDirection
  lastExitChoice: ChoiceKey | null
  previousChoice?: ChoiceKey
  onAnswer: (choice: ChoiceKey) => void
  onUndo: () => void
}

const CHOICE_ORDER: readonly { key: ChoiceKey; shortcut: string }[] = [
  { key: "A", shortcut: "1" },
  { key: "B", shortcut: "2" },
  { key: "C", shortcut: "3" },
  { key: "D", shortcut: "4" },
]

interface CardMotionCustom {
  direction: CardDirection
  exitChoice: ChoiceKey | null
}

const deckCardVariants = {
  enter: (custom: CardMotionCustom) =>
    custom.direction === "backward"
      ? { x: -220, y: -10, rotate: -7, scale: 0.98, opacity: 0 }
      : { x: 0, y: 16, rotate: 0, scale: 0.96, opacity: 0.85 },
  center: {
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
    opacity: 1,
  },
  exit: (custom: CardMotionCustom) => {
    if (custom.direction === "backward") {
      return { x: 0, y: 18, rotate: 0, scale: 0.95, opacity: 0 }
    }
    const sign =
      custom.exitChoice === "C" || custom.exitChoice === "D" ? -1 : 1
    return {
      x: sign * 260,
      y: 18,
      rotate: sign * 9,
      scale: 0.96,
      opacity: 0,
    }
  },
}

interface ActiveCardFaceProps {
  currentCard: CardNumber
  direction: CardDirection
  lastExitChoice: ChoiceKey | null
  previousChoice?: ChoiceKey
  onAnswer: (choice: ChoiceKey) => void
  onUndo: () => void
}

function ActiveCardFace({
  currentCard,
  direction,
  lastExitChoice,
  previousChoice,
  onAnswer,
  onUndo,
}: ActiveCardFaceProps) {
  const { dict } = useLocale()
  const { theme } = useTheme()
  const isDark = theme === "dark"
  const cardSpec = QUESTION_CARDS[currentCard - 1]
  const questionCopy = dict.questions[currentCard]

  const accent = isDark ? cardSpec.accentDark : cardSpec.accentLight
  const surface = isDark ? cardSpec.surfaceDark : cardSpec.surfaceLight
  const stroke = isDark ? cardSpec.strokeDark : cardSpec.strokeLight

  const dragX = useMotionValue(0)
  const dragRotate = useTransform(dragX, [-180, 0, 180], [-7, 0, 7])
  const backCueOpacity = useTransform(dragX, [-110, -35, 0], [1, 0, 0])
  const keepCueOpacity = useTransform(dragX, [0, 35, 110], [0, 0, 1])

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -95 || info.velocity.x < -420) {
      onUndo()
      return
    }
    if (previousChoice && (info.offset.x > 95 || info.velocity.x > 420)) {
      onAnswer(previousChoice)
    }
  }

  const handleSelectOption = (choice: ChoiceKey) => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
    onAnswer(choice)
  }

  return (
    <motion.article
      custom={{ direction, exitChoice: lastExitChoice }}
      variants={deckCardVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={cardDeckSpring}
      style={{ x: dragX, rotate: dragRotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.38}
      onDragEnd={handleDragEnd}
      className="relative z-20 rounded-3xl border border-border bg-card p-5 touch-pan-y sm:p-7"
    >
      <motion.div
        style={{ opacity: backCueOpacity }}
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-5 z-30 rounded-md border border-border bg-card px-2.5 py-1 text-[12px] font-semibold text-foreground"
      >
        {dict.deck.swipeBackCue}
      </motion.div>

      {previousChoice && (
        <motion.div
          style={{ opacity: keepCueOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute left-5 top-5 z-30 rounded-md border border-border bg-card px-2.5 py-1 text-[12px] font-semibold text-foreground"
        >
          {dict.deck.swipeKeepCue}
        </motion.div>
      )}

      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Badge
            variant="tinted"
            className="metric-figure shrink-0 font-semibold"
            style={{
              backgroundColor: surface,
              borderColor: stroke,
              color: accent,
            }}
          >
            {currentCard}/10
          </Badge>
          <span className="truncate text-[13px] font-medium text-muted-foreground">
            {questionCopy.scene}
          </span>
        </div>

        <ActionTooltip content={dict.deck.undoHint}>
          <Button
            variant="ghost"
            onClick={onUndo}
            aria-label={dict.deck.undoLabel}
            className="min-h-11 px-3 text-[13px] text-muted-foreground hover:text-foreground"
          >
            <Undo2 className="size-4" aria-hidden="true" />
            <span>{dict.deck.undoLabel}</span>
          </Button>
        </ActionTooltip>
      </div>

      <div
        role="progressbar"
        aria-label={dict.deck.progressLabel}
        aria-valuemin={0}
        aria-valuemax={10}
        aria-valuenow={currentCard}
        className="mt-3.5 grid grid-cols-10 gap-1"
      >
        {QUESTION_CARDS.map((item) => {
          const filled = item.cardNumber <= currentCard
          const barColor = isDark ? item.accentDark : item.accentLight
          return (
            <span
              key={item.cardNumber}
              className="h-1.5 rounded-sm transition-colors duration-200"
              style={{
                backgroundColor: filled ? barColor : "var(--secondary)",
              }}
            />
          )
        })}
      </div>

      <div className="mt-7">
        <p className="text-sm text-muted-foreground sm:text-[15px]">
          {questionCopy.situation}
        </p>
        <h2 className="mt-1.5 text-balance text-[22px] font-semibold leading-snug text-foreground sm:text-[25px]">
          {questionCopy.question}
        </h2>
      </div>

      <div className="mt-6 flex flex-col gap-2.5">
        {CHOICE_ORDER.map(({ key, shortcut }) => {
          const isPrevious = previousChoice === key
          return (
            <button
              key={`${currentCard}-${key}`}
              type="button"
              onClick={() => handleSelectOption(key)}
              style={
                isPrevious
                  ? {
                      borderColor: accent,
                      backgroundColor: surface,
                    }
                  : undefined
              }
              className={cn(
                "flex min-h-13 w-full cursor-pointer items-center gap-3.5 rounded-2xl border px-4 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                !isPrevious && "border-border bg-card hover:bg-secondary/65"
              )}
            >
              <span
                style={
                  isPrevious
                    ? {
                        backgroundColor: accent,
                        color: "var(--card)",
                      }
                    : undefined
                }
                className={cn(
                  "metric-figure flex size-7 shrink-0 items-center justify-center rounded-lg text-[13px] font-semibold transition-colors duration-200",
                  !isPrevious && "bg-secondary text-secondary-foreground"
                )}
              >
                {shortcut}
              </span>
              <span className="min-w-0 flex-1 text-[15px] font-medium leading-snug text-foreground">
                {questionCopy.options[key]}
              </span>
              {isPrevious && (
                <Badge
                  variant="tinted"
                  style={{
                    backgroundColor: "var(--card)",
                    borderColor: stroke,
                    color: accent,
                  }}
                  className="shrink-0 text-[12px]"
                >
                  {dict.deck.previousAnswerTag}
                </Badge>
              )}
            </button>
          )
        })}
      </div>
    </motion.article>
  )
}

export function CardDeckStage({
  currentCard,
  direction,
  lastExitChoice,
  previousChoice,
  onAnswer,
  onUndo,
}: CardDeckStageProps) {
  const remainingAfterCurrent = 10 - currentCard

  return (
    <div className="mx-auto w-full max-w-[520px]">
      <div className="relative pb-9">
        {remainingAfterCurrent >= 2 && (
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ scale: 0.92, y: 28, rotate: 2, opacity: 1 }}
            transition={cardDeckSpring}
            className="pointer-events-none absolute inset-x-2 top-0 bottom-9 rounded-3xl border border-border bg-secondary/65 origin-bottom"
          />
        )}

        {remainingAfterCurrent >= 1 && (
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ scale: 0.96, y: 14, rotate: -1.5, opacity: 1 }}
            transition={cardDeckSpring}
            className="pointer-events-none absolute inset-x-1 top-0 bottom-9 rounded-3xl border border-border bg-secondary origin-bottom"
          />
        )}

        <AnimatePresence
          mode="popLayout"
          initial={false}
          custom={{ direction, exitChoice: lastExitChoice }}
        >
          <ActiveCardFace
            key={currentCard}
            currentCard={currentCard}
            direction={direction}
            lastExitChoice={lastExitChoice}
            previousChoice={previousChoice}
            onAnswer={onAnswer}
            onUndo={onUndo}
          />
        </AnimatePresence>
      </div>
    </div>
  )
}
