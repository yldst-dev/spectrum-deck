import { evaluateOrientation } from "../domain/orientation/scoring.ts"
import type {
  AnswerMap,
  CardNumber,
  ChoiceKey,
  ScoringResult,
  UserGender,
} from "../domain/orientation/types.ts"

export type GamePhase = "setup" | "playing" | "sealed" | "revealed"

export type CardDirection = "forward" | "backward"

export interface GameSessionState {
  phase: GamePhase
  userGender: UserGender
  currentCard: CardNumber
  answers: AnswerMap
  direction: CardDirection
  lastExitChoice: ChoiceKey | null
  result: ScoringResult | null
}

export type GameSessionAction =
  | { type: "SET_GENDER"; gender: UserGender }
  | { type: "START_DECK" }
  | { type: "ANSWER_CARD"; choice: ChoiceKey }
  | { type: "UNDO_CARD" }
  | { type: "OPEN_RESULT" }
  | { type: "LOAD_SHARED_RESULT"; result: ScoringResult }
  | { type: "RESTART" }

export function createInitialGameSession(): GameSessionState {
  return {
    phase: "setup",
    userGender: "unspecified",
    currentCard: 1,
    answers: {},
    direction: "forward",
    lastExitChoice: null,
    result: null,
  }
}

export function reduceGameSession(
  state: GameSessionState,
  action: GameSessionAction
): GameSessionState {
  switch (action.type) {
    case "SET_GENDER":
      return {
        ...state,
        userGender: action.gender,
      }

    case "START_DECK":
      return {
        ...state,
        phase: "playing",
        currentCard: 1,
        answers: {},
        direction: "forward",
        lastExitChoice: null,
        result: null,
      }

    case "ANSWER_CARD": {
      if (state.phase !== "playing") {
        return state
      }
      const nextAnswers: AnswerMap = {
        ...state.answers,
        [state.currentCard]: action.choice,
      }
      if (state.currentCard >= 10) {
        return {
          ...state,
          answers: nextAnswers,
          direction: "forward",
          lastExitChoice: action.choice,
          phase: "sealed",
          result: evaluateOrientation(nextAnswers, state.userGender),
        }
      }
      return {
        ...state,
        answers: nextAnswers,
        currentCard: (state.currentCard + 1) as CardNumber,
        direction: "forward",
        lastExitChoice: action.choice,
      }
    }

    case "UNDO_CARD": {
      if (state.phase === "playing") {
        if (state.currentCard === 1) {
          return {
            ...state,
            phase: "setup",
            direction: "backward",
          }
        }
        return {
          ...state,
          currentCard: (state.currentCard - 1) as CardNumber,
          direction: "backward",
        }
      }
      if (state.phase === "sealed") {
        return {
          ...state,
          phase: "playing",
          currentCard: 10,
          direction: "backward",
          result: null,
        }
      }
      return state
    }

    case "OPEN_RESULT":
      if (state.phase !== "sealed" || !state.result) {
        return state
      }
      return {
        ...state,
        phase: "revealed",
      }

    case "LOAD_SHARED_RESULT":
      return {
        ...state,
        phase: "revealed",
        userGender: action.result.userGender,
        result: action.result,
      }

    case "RESTART":
      return {
        ...createInitialGameSession(),
        userGender: state.userGender,
      }
  }
}
