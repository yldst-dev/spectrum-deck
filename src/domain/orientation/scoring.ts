import { ORIENTATION_PROFILES } from "./profiles.ts"
import { QUESTION_CARDS } from "./questions.ts"
import type {
  AnswerMap,
  CardNumber,
  ChoiceKey,
  DifferentialReasonKey,
  OrientationId,
  QuestionOptionSpec,
  ScoringResult,
  SublabelKey,
  UserGender,
  VectorScores,
} from "./types.ts"

function clampScore(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)))
}

function getOption(cardNumber: CardNumber, answers: AnswerMap): QuestionOptionSpec {
  const card = QUESTION_CARDS[cardNumber - 1]
  const choice: ChoiceKey = answers[cardNumber] ?? "D"
  return card.options.find((opt) => opt.key === choice) ?? card.options[3]
}

export function computeVectors(answers: AnswerMap): VectorScores {
  const q1 = getOption(1, answers)
  const q2 = getOption(2, answers)
  const q3 = getOption(3, answers)
  const q4 = getOption(4, answers)
  const q5 = getOption(5, answers)
  const q6 = getOption(6, answers)
  const q7 = getOption(7, answers)
  const q8 = getOption(8, answers)
  const q9 = getOption(9, answers)
  const q10 = getOption(10, answers)

  const attrFem = clampScore(
    (q1.attrFemDelta ?? 0) + (q5.attrFemDelta ?? 0) + (q9.attrFemDelta ?? 0)
  )
  const attrMasc = clampScore(
    (q2.attrMascDelta ?? 0) + (q5.attrMascDelta ?? 0) + (q9.attrMascDelta ?? 0)
  )
  const attrNb = clampScore(
    (q3.attrNbDelta ?? 0) + (q5.attrNbDelta ?? 0) + (q9.attrNbDelta ?? 0)
  )

  const genderBlindness = clampScore(
    (q4.genderBlindnessScore ?? 0) * 0.48 +
      (q5.genderBlindnessScore ?? 0) * 0.34 +
      (q3.genderBlindnessScore ?? 0) * 0.1 +
      (q9.genderBlindnessScore ?? 0) * 0.08
  )

  const peakDirectionalDrive = Math.max(q1.sexualDriveScore ?? 10, q2.sexualDriveScore ?? 10)
  const sexualDrive = clampScore(
    (q7.sexualDriveScore ?? 4) * 0.74 +
      (q8.sexualDriveScore ?? 50) * 0.12 +
      peakDirectionalDrive * 0.08 +
      (q6.sexualDriveScore ?? 50) * 0.06
  )

  const bondPrerequisite = clampScore(
    (q6.bondPrerequisiteScore ?? 0) * 0.8 +
      (q5.bondPrerequisiteScore ?? 0) * 0.1 +
      (q8.bondPrerequisiteScore ?? 0) * 0.1
  )

  const fluidity = clampScore(
    (q10.fluidityScore ?? 0) * 0.56 +
      (q9.fluidityScore ?? 0) * 0.32 +
      (q5.fluidityScore ?? 0) * 0.12
  )

  return {
    attrFem,
    attrMasc,
    attrNb,
    genderBlindness,
    sexualDrive,
    bondPrerequisite,
    fluidity,
  }
}

function resolveDirectionSublabel(
  vectors: VectorScores,
  userGender: UserGender,
  mode: "romantic" | "leaning",
  splitMode: QuestionOptionSpec["splitMode"]
): SublabelKey {
  if (mode === "romantic" && splitMode === "aromantic_leaning") {
    return "aromantic_leaning"
  }

  const { attrFem, attrMasc, attrNb, genderBlindness } = vectors
  const activeCount = [attrFem, attrMasc, attrNb].filter((v) => v >= 48).length

  if (mode === "romantic" && attrFem < 35 && attrMasc < 35 && attrNb < 35) {
    return "aromantic_leaning"
  }

  if (attrFem >= 55 && attrMasc >= 55 && attrNb >= 55) {
    if (genderBlindness >= 65) {
      return mode === "romantic" ? "panromantic" : "pan_leaning"
    }
    return mode === "romantic" ? "omniromantic" : "omni_leaning"
  }

  if (activeCount >= 2) {
    return mode === "romantic" ? "biromantic" : "bi_leaning"
  }

  if (attrFem >= attrMasc && attrFem >= 35) {
    if (userGender === "male") {
      return mode === "romantic" ? "heteroromantic" : "hetero_leaning"
    }
    if (userGender === "female") {
      return mode === "romantic" ? "homoromantic" : "homo_leaning"
    }
    return mode === "romantic" ? "gyneromantic" : "gyne_leaning"
  }

  if (attrMasc > attrFem && attrMasc >= 35) {
    if (userGender === "female") {
      return mode === "romantic" ? "heteroromantic" : "hetero_leaning"
    }
    if (userGender === "male") {
      return mode === "romantic" ? "homoromantic" : "homo_leaning"
    }
    return mode === "romantic" ? "androromantic" : "andro_leaning"
  }

  return mode === "romantic" ? "aromantic_leaning" : "fluid_leaning"
}

function classifySingleDominant(
  vectors: VectorScores,
  userGender: UserGender,
  exceptionHigh: boolean,
  expressionCentered: boolean
): OrientationId {
  const { attrFem, attrMasc, attrNb } = vectors
  const femDominant = attrFem >= attrMasc
  const dominantVal = femDominant ? attrFem : attrMasc
  const secondaryVal = Math.max(femDominant ? attrMasc : attrFem, attrNb)

  if (dominantVal < 48) {
    return "fluid_questioning"
  }

  if (userGender === "nonbinary" || userGender === "unspecified" || expressionCentered) {
    return femDominant ? "gynesexual" : "androsexual"
  }

  const isHeteroDirection =
    (userGender === "male" && femDominant) || (userGender === "female" && !femDominant)

  if (dominantVal >= 65 && secondaryVal >= 25 && secondaryVal <= 47 && exceptionHigh) {
    return isHeteroDirection ? "heteroflexible" : "homoflexible"
  }

  return isHeteroDirection ? "heterosexual" : "homosexual"
}

function computeAffinities(
  vectors: VectorScores,
  userGender: UserGender,
  exceptionScore: number,
  expressionCentered: boolean
): Record<OrientationId, number> {
  const {
    attrFem,
    attrMasc,
    attrNb,
    genderBlindness,
    sexualDrive,
    bondPrerequisite,
    fluidity,
  } = vectors

  const minAll3 = Math.min(attrFem, attrMasc, attrNb)
  const sortedAttr = [attrFem, attrMasc, attrNb].sort((a, b) => b - a)
  const top2Avg = (sortedAttr[0] + sortedAttr[1]) / 2
  const singleDomGap = Math.max(0, sortedAttr[0] - sortedAttr[1])
  const alloFactor = sexualDrive / 100

  const isMale = userGender === "male"
  const isFemale = userGender === "female"
  const heteroAxis = isMale ? attrFem : isFemale ? attrMasc : 0
  const homoAxis = isMale ? attrMasc : isFemale ? attrFem : 0
  const heteroOther = isMale ? attrMasc : isFemale ? attrFem : 0
  const homoOther = isMale ? attrFem : isFemale ? attrMasc : 0

  const genderSpecificBoost =
    userGender === "nonbinary" || userGender === "unspecified" || expressionCentered ? 24 : 0

  return {
    asexual: clampScore(100 - sexualDrive * 1.15),
    graysexual: clampScore(100 - Math.abs(sexualDrive - 32) * 2.2),
    demisexual: clampScore(bondPrerequisite * 0.78 + Math.min(sexualDrive, 60) * 0.35),
    pansexual: clampScore((minAll3 * 0.58 + genderBlindness * 0.42) * (0.45 + 0.55 * alloFactor)),
    omnisexual: clampScore(
      (minAll3 * 0.58 + (100 - Math.abs(genderBlindness - 36)) * 0.42) *
        (0.45 + 0.55 * alloFactor)
    ),
    bisexual: clampScore(
      (top2Avg * 0.62 + (100 - Math.abs(genderBlindness - 42)) * 0.24 + (100 - Math.abs(sortedAttr[2] - 32)) * 0.14) *
        (0.45 + 0.55 * alloFactor)
    ),
    heterosexual:
      isMale || isFemale
        ? clampScore(
            (heteroAxis * 0.62 + (100 - heteroOther) * 0.24 + (100 - exceptionScore) * 0.14) *
              (0.45 + 0.55 * alloFactor) -
              (expressionCentered ? 22 : 0)
          )
        : 12,
    homosexual:
      isMale || isFemale
        ? clampScore(
            (homoAxis * 0.62 + (100 - homoOther) * 0.24 + (100 - exceptionScore) * 0.14) *
              (0.45 + 0.55 * alloFactor) -
              (expressionCentered ? 22 : 0)
          )
        : 12,
    heteroflexible:
      isMale || isFemale
        ? clampScore(
            (heteroAxis * 0.48 +
              (100 - Math.abs(heteroOther - 36) * 1.5) * 0.28 +
              exceptionScore * 0.24) *
              (0.45 + 0.55 * alloFactor)
          )
        : 10,
    homoflexible:
      isMale || isFemale
        ? clampScore(
            (homoAxis * 0.48 +
              (100 - Math.abs(homoOther - 36) * 1.5) * 0.28 +
              exceptionScore * 0.24) *
              (0.45 + 0.55 * alloFactor)
          )
        : 10,
    gynesexual: clampScore(
      (attrFem * 0.66 +
        (100 - attrMasc) * 0.26 +
        (attrFem - attrMasc >= 25 ? genderSpecificBoost : 0)) *
        (0.45 + 0.55 * alloFactor)
    ),
    androsexual: clampScore(
      (attrMasc * 0.66 +
        (100 - attrFem) * 0.26 +
        (attrMasc - attrFem >= 25 ? genderSpecificBoost : 0)) *
        (0.45 + 0.55 * alloFactor)
    ),
    fluid_questioning: clampScore(
      fluidity * 0.62 + (100 - singleDomGap) * 0.26 + (100 - Math.abs(sortedAttr[0] - 52)) * 0.12
    ),
  }
}

function determineDifferential(
  primaryId: OrientationId,
  runnerUpId: OrientationId,
  vectors: VectorScores,
  splitMode: QuestionOptionSpec["splitMode"]
): { decisiveCardNumber: CardNumber; differentialReasonKey: DifferentialReasonKey } {
  if (primaryId === "asexual") {
    return { decisiveCardNumber: 7, differentialReasonKey: "sexual_drive_low" }
  }
  if (primaryId === "graysexual") {
    return { decisiveCardNumber: 7, differentialReasonKey: "sexual_drive_rare" }
  }
  if (primaryId === "demisexual") {
    return { decisiveCardNumber: 6, differentialReasonKey: "bond_prerequisite" }
  }
  if (primaryId === "pansexual") {
    if (runnerUpId === "omnisexual") {
      return { decisiveCardNumber: 4, differentialReasonKey: "gender_filter_off" }
    }
    if (runnerUpId === "bisexual") {
      return { decisiveCardNumber: 3, differentialReasonKey: "nonbinary_openness" }
    }
    return { decisiveCardNumber: 4, differentialReasonKey: "gender_filter_off" }
  }
  if (primaryId === "omnisexual") {
    if (runnerUpId === "pansexual") {
      return { decisiveCardNumber: 4, differentialReasonKey: "gender_nuance_active" }
    }
    return { decisiveCardNumber: 3, differentialReasonKey: "nonbinary_openness" }
  }
  if (primaryId === "bisexual") {
    if (runnerUpId === "pansexual" || runnerUpId === "omnisexual") {
      return vectors.attrNb < 55
        ? { decisiveCardNumber: 3, differentialReasonKey: "multi_axis_balance" }
        : { decisiveCardNumber: 4, differentialReasonKey: "gender_nuance_active" }
    }
    if (runnerUpId === "heteroflexible" || runnerUpId === "homoflexible") {
      return { decisiveCardNumber: 9, differentialReasonKey: "multi_axis_balance" }
    }
    if (splitMode === "romantic_wider") {
      return { decisiveCardNumber: 8, differentialReasonKey: "romantic_sexual_split" }
    }
    return { decisiveCardNumber: 5, differentialReasonKey: "multi_axis_balance" }
  }
  if (primaryId === "heteroflexible" || primaryId === "homoflexible") {
    return { decisiveCardNumber: 9, differentialReasonKey: "exception_openness" }
  }
  if (primaryId === "gynesexual" || primaryId === "androsexual") {
    return { decisiveCardNumber: 10, differentialReasonKey: "expression_centered" }
  }
  if (primaryId === "fluid_questioning") {
    return { decisiveCardNumber: 10, differentialReasonKey: "fluid_shift" }
  }
  if (runnerUpId === "heteroflexible" || runnerUpId === "homoflexible") {
    return { decisiveCardNumber: 9, differentialReasonKey: "single_axis_steady" }
  }
  if (runnerUpId === "gynesexual" || runnerUpId === "androsexual") {
    return { decisiveCardNumber: 10, differentialReasonKey: "single_axis_steady" }
  }
  return {
    decisiveCardNumber: vectors.attrFem >= vectors.attrMasc ? 1 : 2,
    differentialReasonKey: "single_axis_steady",
  }
}

export function evaluateOrientation(
  answers: AnswerMap,
  userGender: UserGender
): ScoringResult {
  const vectors = computeVectors(answers)
  const q8 = getOption(8, answers)
  const q9 = getOption(9, answers)
  const q10 = getOption(10, answers)

  const exceptionScore = q9.exceptionScore ?? 5
  const exceptionHigh = exceptionScore >= 70
  const expressionCentered = q10.expressionMode === "expression_centered"
  const fluidChosen = q10.expressionMode === "fluid"

  const { attrFem, attrMasc, attrNb, genderBlindness, sexualDrive, bondPrerequisite, fluidity } =
    vectors
  const maxAttr = Math.max(attrFem, attrMasc, attrNb)
  const minAttr = Math.min(attrFem, attrMasc, attrNb)
  const spread = maxAttr - minAttr
  const activeAxesCount = [attrFem, attrMasc, attrNb].filter((v) => v >= 48).length

  let primaryId: OrientationId
  let sublabelKey: SublabelKey

  if (sexualDrive <= 22) {
    primaryId = "asexual"
    sublabelKey = resolveDirectionSublabel(vectors, userGender, "romantic", q8.splitMode)
  } else if (bondPrerequisite >= 75) {
    primaryId = "demisexual"
    sublabelKey = resolveDirectionSublabel(vectors, userGender, "leaning", q8.splitMode)
  } else if (sexualDrive <= 42) {
    primaryId = "graysexual"
    sublabelKey = resolveDirectionSublabel(vectors, userGender, "romantic", q8.splitMode)
  } else if (
    fluidity >= 78 &&
    (maxAttr < 65 || spread <= 45 || (fluidChosen && spread < 65))
  ) {
    primaryId = "fluid_questioning"
    sublabelKey =
      q8.splitMode === "romantic_wider"
        ? "romantic_wider"
        : resolveDirectionSublabel(vectors, userGender, "leaning", q8.splitMode)
  } else if (activeAxesCount >= 2) {
    if (attrFem >= 55 && attrMasc >= 55 && attrNb >= 55) {
      primaryId = genderBlindness >= 65 ? "pansexual" : "omnisexual"
    } else {
      primaryId = "bisexual"
    }
    sublabelKey = q8.splitMode === "romantic_wider" ? "romantic_wider" : "aligned_spectrum"
  } else {
    primaryId = classifySingleDominant(vectors, userGender, exceptionHigh, expressionCentered)
    sublabelKey = q8.splitMode === "romantic_wider" ? "romantic_wider" : "aligned_spectrum"
  }

  const affinities = computeAffinities(vectors, userGender, exceptionScore, expressionCentered)
  affinities[primaryId] = Math.max(affinities[primaryId], 86)

  const candidateIds = (Object.keys(affinities) as OrientationId[]).filter(
    (id) => id !== primaryId
  )
  candidateIds.sort((a, b) => affinities[b] - affinities[a])

  const runnerUpId = candidateIds[0] ?? ORIENTATION_PROFILES[primaryId].neighbors[0]
  const { decisiveCardNumber, differentialReasonKey } = determineDifferential(
    primaryId,
    runnerUpId,
    vectors,
    q8.splitMode
  )

  return {
    primaryId,
    runnerUpId,
    sublabelKey,
    decisiveCardNumber,
    differentialReasonKey,
    userGender,
    vectors,
    affinities,
  }
}
