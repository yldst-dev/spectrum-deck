"use client"

import { AnimatePresence } from "motion/react"
import { useRouter } from "next/navigation"
import { useCallback, useEffect } from "react"
import type { ChoiceKey, OrientationId } from "../../../domain/orientation/types.ts"
import { useGameSession } from "../../game/GameSessionContext.tsx"
import { CardDeckStage } from "./CardDeckStage.tsx"
import { HeaderBar } from "./HeaderBar.tsx"
import { ResultStage } from "./ResultStage.tsx"
import { SetupCard } from "./SetupCard.tsx"

const KEY_TO_CHOICE: Record<string, ChoiceKey> = {
  "1": "A",
  "2": "B",
  "3": "C",
  "4": "D",
}

export function OrientationGameShell() {
  const router = useRouter()
  const { session, dispatch, restart } = useGameSession()

  const handleOpenGlossary = useCallback(
    (focusId?: OrientationId) => {
      router.push(focusId ? `/glossary?focus=${focusId}` : "/glossary")
    },
    [router]
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return
      }
      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable ||
          target.closest("[role='listbox']"))
      ) {
        return
      }

      if (session.phase === "playing") {
        const mapped = KEY_TO_CHOICE[event.key]
        if (mapped) {
          event.preventDefault()
          dispatch({ type: "ANSWER_CARD", choice: mapped })
          return
        }
        if (event.key === "Backspace") {
          event.preventDefault()
          dispatch({ type: "UNDO_CARD" })
        }
        return
      }

      if (session.phase === "sealed" && event.key === "Backspace") {
        event.preventDefault()
        dispatch({ type: "UNDO_CARD" })
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [session.phase, dispatch])

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <HeaderBar />

      <main className="mx-auto flex w-full max-w-[820px] flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-12">
        <AnimatePresence mode="wait">
          {session.phase === "setup" && (
            <SetupCard
              key="setup"
              userGender={session.userGender}
              onSelectGender={(gender) => dispatch({ type: "SET_GENDER", gender })}
              onStart={() => dispatch({ type: "START_DECK" })}
            />
          )}

          {session.phase === "playing" && (
            <CardDeckStage
              key="playing"
              currentCard={session.currentCard}
              direction={session.direction}
              lastExitChoice={session.lastExitChoice}
              previousChoice={session.answers[session.currentCard]}
              onAnswer={(choice) => dispatch({ type: "ANSWER_CARD", choice })}
              onUndo={() => dispatch({ type: "UNDO_CARD" })}
            />
          )}

          {(session.phase === "sealed" || session.phase === "revealed") &&
            session.result && (
              <ResultStage
                key={session.phase === "sealed" ? "sealed" : "revealed"}
                phase={session.phase}
                result={session.result}
                onRevealComplete={() => dispatch({ type: "OPEN_RESULT" })}
                onUndoLastCard={() => dispatch({ type: "UNDO_CARD" })}
                onRestart={restart}
                onOpenGlossary={handleOpenGlossary}
              />
            )}
        </AnimatePresence>
      </main>
    </div>
  )
}
