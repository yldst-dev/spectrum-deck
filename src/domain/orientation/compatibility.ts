import type {
  CompatibilityProfile,
  OrientationId,
  RelationshipRhythmKey,
  ScoringResult,
  SublabelKey,
} from "./types.ts"

function sublabelToOrientation(sublabel: SublabelKey): OrientationId {
  switch (sublabel) {
    case "panromantic":
    case "pan_leaning":
      return "pansexual"
    case "omniromantic":
    case "omni_leaning":
      return "omnisexual"
    case "biromantic":
    case "bi_leaning":
      return "bisexual"
    case "heteroromantic":
    case "hetero_leaning":
      return "heterosexual"
    case "homoromantic":
    case "homo_leaning":
      return "homosexual"
    case "gyneromantic":
    case "gyne_leaning":
      return "gynesexual"
    case "androromantic":
    case "andro_leaning":
      return "androsexual"
    default:
      return "pansexual"
  }
}

function uniqueTrio(
  candidates: readonly OrientationId[]
): readonly [OrientationId, OrientationId, OrientationId] {
  const result: OrientationId[] = []
  for (const id of candidates) {
    if (!result.includes(id)) {
      result.push(id)
    }
    if (result.length === 3) {
      break
    }
  }
  const fallback: readonly OrientationId[] = ["pansexual", "bisexual", "demisexual"]
  for (const id of fallback) {
    if (result.length === 3) {
      break
    }
    if (!result.includes(id)) {
      result.push(id)
    }
  }
  return [result[0], result[1], result[2]]
}

function resolveRhythm(result: ScoringResult): RelationshipRhythmKey {
  const { primaryId, vectors } = result

  if (vectors.sexualDrive <= 35 || primaryId === "asexual" || primaryId === "graysexual") {
    return "gentle_low_pressure"
  }
  if (vectors.bondPrerequisite >= 65 || primaryId === "demisexual") {
    return "slow_deep_trust"
  }
  if (vectors.genderBlindness >= 68 || primaryId === "pansexual") {
    return "open_beyond_labels"
  }
  if (
    vectors.fluidity >= 65 ||
    primaryId === "fluid_questioning" ||
    primaryId === "heteroflexible" ||
    primaryId === "homoflexible"
  ) {
    return "flexible_evolving"
  }
  if (
    primaryId === "omnisexual" ||
    primaryId === "bisexual" ||
    primaryId === "gynesexual" ||
    primaryId === "androsexual"
  ) {
    return "expressive_chemistry"
  }
  return "clear_steady_bond"
}

export function resolveCompatibility(result: ScoringResult): CompatibilityProfile {
  const { primaryId, userGender, sublabelKey, vectors } = result
  const rhythmKey = resolveRhythm(result)
  const directionTarget = sublabelToOrientation(sublabelKey)

  let candidates: readonly OrientationId[]

  switch (primaryId) {
    case "pansexual":
      candidates =
        vectors.bondPrerequisite >= 55
          ? ["pansexual", "omnisexual", "demisexual"]
          : ["pansexual", "omnisexual", "bisexual"]
      break
    case "omnisexual":
      candidates =
        vectors.bondPrerequisite >= 55
          ? ["omnisexual", "pansexual", "demisexual"]
          : ["omnisexual", "pansexual", "bisexual"]
      break
    case "bisexual":
      candidates =
        vectors.bondPrerequisite >= 55
          ? ["bisexual", "pansexual", "demisexual"]
          : ["bisexual", "pansexual", "omnisexual"]
      break
    case "demisexual":
      candidates = ["demisexual", "graysexual", directionTarget]
      break
    case "asexual":
      candidates = ["asexual", "graysexual", "demisexual"]
      break
    case "graysexual":
      candidates =
        vectors.sexualDrive >= 30
          ? ["graysexual", "demisexual", directionTarget]
          : ["graysexual", "demisexual", "asexual"]
      break
    case "heterosexual":
      candidates = ["heterosexual", "bisexual", "heteroflexible"]
      break
    case "homosexual":
      candidates = ["homosexual", "bisexual", "homoflexible"]
      break
    case "heteroflexible":
      candidates = ["heteroflexible", "bisexual", "heterosexual"]
      break
    case "homoflexible":
      candidates = ["homoflexible", "bisexual", "homosexual"]
      break
    case "gynesexual":
      candidates =
        userGender === "male"
          ? ["heterosexual", "bisexual", "pansexual"]
          : userGender === "female"
            ? ["homosexual", "bisexual", "pansexual"]
            : ["pansexual", "bisexual", "omnisexual"]
      break
    case "androsexual":
      candidates =
        userGender === "female"
          ? ["heterosexual", "bisexual", "pansexual"]
          : userGender === "male"
            ? ["homosexual", "bisexual", "pansexual"]
            : ["pansexual", "bisexual", "omnisexual"]
      break
    case "fluid_questioning":
      candidates = ["pansexual", "fluid_questioning", "bisexual"]
      break
  }

  return {
    matchedOrientations: uniqueTrio(candidates),
    rhythmKey,
  }
}
