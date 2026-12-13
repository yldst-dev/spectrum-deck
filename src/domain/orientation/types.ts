export type Locale = "ko" | "zh" | "ja" | "en"

export const SUPPORTED_LOCALES: readonly Locale[] = ["ko", "zh", "ja", "en"] as const

export type UserGender = "male" | "female" | "nonbinary" | "unspecified"

export type VectorKey =
  | "attrFem"
  | "attrMasc"
  | "attrNb"
  | "genderBlindness"
  | "sexualDrive"
  | "bondPrerequisite"
  | "fluidity"

export const VECTOR_KEYS: readonly VectorKey[] = [
  "attrFem",
  "attrMasc",
  "attrNb",
  "genderBlindness",
  "sexualDrive",
  "bondPrerequisite",
  "fluidity",
] as const

export type OrientationId =
  | "pansexual"
  | "bisexual"
  | "omnisexual"
  | "demisexual"
  | "asexual"
  | "graysexual"
  | "heterosexual"
  | "homosexual"
  | "heteroflexible"
  | "homoflexible"
  | "gynesexual"
  | "androsexual"
  | "fluid_questioning"

export const ORIENTATION_IDS: readonly OrientationId[] = [
  "pansexual",
  "bisexual",
  "omnisexual",
  "demisexual",
  "asexual",
  "graysexual",
  "heterosexual",
  "homosexual",
  "heteroflexible",
  "homoflexible",
  "gynesexual",
  "androsexual",
  "fluid_questioning",
] as const

export type OrientationCategory =
  | "multisexual"
  | "ace_spectrum"
  | "monosexual_flexible"
  | "expression_fluid"

export type ChoiceKey = "A" | "B" | "C" | "D"

export type CardNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10

export type VectorScores = Record<VectorKey, number>

export type AnswerMap = Partial<Record<CardNumber, ChoiceKey>>

export type SublabelKey =
  | "panromantic"
  | "omniromantic"
  | "biromantic"
  | "heteroromantic"
  | "homoromantic"
  | "gyneromantic"
  | "androromantic"
  | "aromantic_leaning"
  | "pan_leaning"
  | "omni_leaning"
  | "bi_leaning"
  | "hetero_leaning"
  | "homo_leaning"
  | "gyne_leaning"
  | "andro_leaning"
  | "fluid_leaning"
  | "romantic_wider"
  | "aligned_spectrum"

export type DifferentialReasonKey =
  | "gender_filter_off"
  | "gender_nuance_active"
  | "multi_axis_balance"
  | "nonbinary_openness"
  | "bond_prerequisite"
  | "sexual_drive_low"
  | "sexual_drive_rare"
  | "exception_openness"
  | "single_axis_steady"
  | "expression_centered"
  | "fluid_shift"
  | "romantic_sexual_split"

export interface QuestionOptionSpec {
  key: ChoiceKey
  attrFemDelta?: number
  attrMascDelta?: number
  attrNbDelta?: number
  genderBlindnessScore?: number
  sexualDriveScore?: number
  bondPrerequisiteScore?: number
  fluidityScore?: number
  exceptionScore?: number
  splitMode?: "aligned" | "romantic_wider" | "romantic_only" | "aromantic_leaning"
  expressionMode?: "fluid" | "expression_centered" | "open_steady" | "steady"
}

export interface QuestionCardSpec {
  cardNumber: CardNumber
  focusVector: VectorKey
  accentLight: string
  accentDark: string
  surfaceLight: string
  surfaceDark: string
  strokeLight: string
  strokeDark: string
  options: readonly [
    QuestionOptionSpec,
    QuestionOptionSpec,
    QuestionOptionSpec,
    QuestionOptionSpec,
  ]
}

export interface OrientationVisualProfile {
  id: OrientationId
  category: OrientationCategory
  accentLight: string
  accentDark: string
  surfaceLight: string
  surfaceDark: string
  strokeLight: string
  strokeDark: string
  neighbors: readonly [OrientationId, OrientationId]
}

export type RelationshipRhythmKey =
  | "slow_deep_trust"
  | "gentle_low_pressure"
  | "open_beyond_labels"
  | "expressive_chemistry"
  | "flexible_evolving"
  | "clear_steady_bond"

export interface CompatibilityProfile {
  matchedOrientations: readonly [OrientationId, OrientationId, OrientationId]
  rhythmKey: RelationshipRhythmKey
}

export interface ScoringResult {
  primaryId: OrientationId
  runnerUpId: OrientationId
  sublabelKey: SublabelKey
  decisiveCardNumber: CardNumber
  differentialReasonKey: DifferentialReasonKey
  userGender: UserGender
  vectors: VectorScores
  affinities: Record<OrientationId, number>
  isSharedSnapshot?: boolean
}

export interface SharedResultPayload {
  v: 1
  p: OrientationId
  r: OrientationId
  s: SublabelKey
  c: CardNumber
  d: DifferentialReasonKey
  g: UserGender
  vec: [number, number, number, number, number, number, number]
}
