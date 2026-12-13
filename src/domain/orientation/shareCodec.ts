import { ORIENTATION_IDS, VECTOR_KEYS } from "./types.ts"
import type {
  CardNumber,
  DifferentialReasonKey,
  OrientationId,
  ScoringResult,
  SharedResultPayload,
  SublabelKey,
  UserGender,
  VectorScores,
} from "./types.ts"

const VALID_GENDERS = new Set<UserGender>(["male", "female", "nonbinary", "unspecified"])
const VALID_ORIENTATIONS = new Set<OrientationId>(ORIENTATION_IDS)
const VALID_SUBLABELS = new Set<SublabelKey>([
  "panromantic",
  "omniromantic",
  "biromantic",
  "heteroromantic",
  "homoromantic",
  "gyneromantic",
  "androromantic",
  "aromantic_leaning",
  "pan_leaning",
  "omni_leaning",
  "bi_leaning",
  "hetero_leaning",
  "homo_leaning",
  "gyne_leaning",
  "andro_leaning",
  "fluid_leaning",
  "romantic_wider",
  "aligned_spectrum",
])
const VALID_REASONS = new Set<DifferentialReasonKey>([
  "gender_filter_off",
  "gender_nuance_active",
  "multi_axis_balance",
  "nonbinary_openness",
  "bond_prerequisite",
  "sexual_drive_low",
  "sexual_drive_rare",
  "exception_openness",
  "single_axis_steady",
  "expression_centered",
  "fluid_shift",
  "romantic_sexual_split",
])

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input)
  let binary = ""
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i])
  }
  const base64 = btoa(binary)
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "")
}

function fromBase64Url(encoded: string): string {
  const normalized = encoded.replace(/-/g, "+").replace(/_/g, "/")
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4)
  const binary = atob(padded)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i)
  }
  return new TextDecoder().decode(bytes)
}

export function encodeSharedResult(result: ScoringResult): string {
  const payload: SharedResultPayload = {
    v: 1,
    p: result.primaryId,
    r: result.runnerUpId,
    s: result.sublabelKey,
    c: result.decisiveCardNumber,
    d: result.differentialReasonKey,
    g: result.userGender,
    vec: [
      result.vectors.attrFem,
      result.vectors.attrMasc,
      result.vectors.attrNb,
      result.vectors.genderBlindness,
      result.vectors.sexualDrive,
      result.vectors.bondPrerequisite,
      result.vectors.fluidity,
    ],
  }
  return toBase64Url(JSON.stringify(payload))
}

export function decodeSharedResult(token: string): ScoringResult | null {
  try {
    if (!token || token.length > 512) {
      return null
    }
    const raw = JSON.parse(fromBase64Url(token)) as Partial<SharedResultPayload>
    if (raw.v !== 1) {
      return null
    }
    if (!raw.p || !VALID_ORIENTATIONS.has(raw.p)) {
      return null
    }
    if (!raw.r || !VALID_ORIENTATIONS.has(raw.r) || raw.r === raw.p) {
      return null
    }
    if (!raw.s || !VALID_SUBLABELS.has(raw.s)) {
      return null
    }
    if (!raw.d || !VALID_REASONS.has(raw.d)) {
      return null
    }
    if (!raw.g || !VALID_GENDERS.has(raw.g)) {
      return null
    }
    if (
      typeof raw.c !== "number" ||
      !Number.isInteger(raw.c) ||
      raw.c < 1 ||
      raw.c > 10
    ) {
      return null
    }
    if (!Array.isArray(raw.vec) || raw.vec.length !== VECTOR_KEYS.length) {
      return null
    }

    const vectors = {} as VectorScores
    for (let i = 0; i < VECTOR_KEYS.length; i += 1) {
      const value = raw.vec[i]
      if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 100) {
        return null
      }
      vectors[VECTOR_KEYS[i]] = Math.round(value)
    }

    const affinities = {} as Record<OrientationId, number>
    for (const id of ORIENTATION_IDS) {
      affinities[id] = id === raw.p ? 92 : id === raw.r ? 74 : 25
    }

    return {
      primaryId: raw.p,
      runnerUpId: raw.r,
      sublabelKey: raw.s,
      decisiveCardNumber: raw.c as CardNumber,
      differentialReasonKey: raw.d,
      userGender: raw.g,
      vectors,
      affinities,
      isSharedSnapshot: true,
    }
  } catch {
    return null
  }
}
