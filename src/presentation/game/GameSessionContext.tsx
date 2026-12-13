"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react"
import {
  createInitialGameSession,
  reduceGameSession,
  type GameSessionAction,
  type GameSessionState,
} from "../../application/gameSession.ts"
import { decodeSharedResult } from "../../domain/orientation/shareCodec.ts"
import { appContainer } from "../../infrastructure/container.ts"

interface GameSessionContextValue {
  session: GameSessionState
  dispatch: Dispatch<GameSessionAction>
  restart: () => void
}

const GameSessionContext = createContext<GameSessionContextValue | null>(null)

export function GameSessionProvider({ children }: { children: ReactNode }) {
  const [session, dispatch] = useReducer(
    reduceGameSession,
    undefined,
    createInitialGameSession
  )

  useEffect(() => {
    const token = appContainer.urlState.readShareToken()
    if (!token) {
      return
    }
    const decoded = decodeSharedResult(token)
    if (decoded) {
      dispatch({ type: "LOAD_SHARED_RESULT", result: decoded })
    }
  }, [])

  const restart = useCallback(() => {
    appContainer.urlState.clearShareParams()
    dispatch({ type: "RESTART" })
  }, [])

  const value = useMemo<GameSessionContextValue>(
    () => ({ session, dispatch, restart }),
    [session, restart]
  )

  return (
    <GameSessionContext.Provider value={value}>
      {children}
    </GameSessionContext.Provider>
  )
}

export function useGameSession(): GameSessionContextValue {
  const ctx = useContext(GameSessionContext)
  if (!ctx) {
    throw new Error("useGameSession must be used inside GameSessionProvider")
  }
  return ctx
}
