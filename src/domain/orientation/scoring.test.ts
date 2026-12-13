import assert from "node:assert/strict"
import test from "node:test"
import { DICTIONARIES, formatDifferentialNote } from "../i18n/dictionaries/index.ts"
import { resolveCompatibility } from "./compatibility.ts"
import { ORIENTATION_PROFILES } from "./profiles.ts"
import { evaluateOrientation } from "./scoring.ts"
import { decodeSharedResult, encodeSharedResult } from "./shareCodec.ts"
import {
  ORIENTATION_IDS,
  SUPPORTED_LOCALES,
  VECTOR_KEYS,
  type AnswerMap,
  type CardNumber,
  type ChoiceKey,
  type OrientationId,
  type UserGender,
} from "./types.ts"

function makeAnswers(tuple: readonly ChoiceKey[]): AnswerMap {
  const map: AnswerMap = {}
  for (let i = 0; i < 10; i += 1) {
    map[(i + 1) as CardNumber] = tuple[i]
  }
  return map
}

const ARCHETYPE_CASES: readonly {
  expected: OrientationId
  gender: UserGender
  choices: readonly ChoiceKey[]
}[] = [
  {
    expected: "pansexual",
    gender: "unspecified",
    choices: ["A", "A", "A", "A", "A", "D", "D", "A", "A", "C"],
  },
  {
    expected: "omnisexual",
    gender: "female",
    choices: ["A", "B", "B", "C", "B", "D", "D", "A", "A", "C"],
  },
  {
    expected: "bisexual",
    gender: "female",
    choices: ["A", "B", "D", "C", "B", "D", "D", "A", "B", "D"],
  },
  {
    expected: "demisexual",
    gender: "female",
    choices: ["B", "B", "B", "A", "B", "A", "C", "A", "A", "C"],
  },
  {
    expected: "asexual",
    gender: "nonbinary",
    choices: ["B", "B", "B", "A", "A", "A", "A", "C", "A", "D"],
  },
  {
    expected: "graysexual",
    gender: "male",
    choices: ["B", "D", "D", "C", "C", "B", "B", "C", "C", "D"],
  },
  {
    expected: "heterosexual",
    gender: "male",
    choices: ["A", "D", "D", "D", "D", "D", "D", "A", "D", "D"],
  },
  {
    expected: "homosexual",
    gender: "male",
    choices: ["D", "A", "D", "D", "D", "D", "D", "A", "D", "D"],
  },
  {
    expected: "heteroflexible",
    gender: "male",
    choices: ["A", "C", "D", "D", "C", "D", "D", "A", "B", "D"],
  },
  {
    expected: "homoflexible",
    gender: "female",
    choices: ["A", "C", "D", "D", "C", "D", "D", "A", "B", "D"],
  },
  {
    expected: "gynesexual",
    gender: "nonbinary",
    choices: ["A", "D", "D", "C", "D", "D", "D", "A", "D", "B"],
  },
  {
    expected: "androsexual",
    gender: "unspecified",
    choices: ["D", "A", "D", "C", "D", "D", "D", "A", "D", "B"],
  },
  {
    expected: "fluid_questioning",
    gender: "unspecified",
    choices: ["B", "C", "C", "B", "B", "C", "C", "B", "A", "A"],
  },
]

test("all 13 orientations are accurately reachable and separated", () => {
  const seen = new Set<OrientationId>()
  for (const scenario of ARCHETYPE_CASES) {
    const result = evaluateOrientation(makeAnswers(scenario.choices), scenario.gender)
    assert.equal(
      result.primaryId,
      scenario.expected,
      `Expected ${scenario.expected} but got ${result.primaryId} with vectors ${JSON.stringify(result.vectors)}`
    )
    assert.notEqual(result.runnerUpId, result.primaryId)
    assert.ok(result.decisiveCardNumber >= 1 && result.decisiveCardNumber <= 10)
    for (const key of VECTOR_KEYS) {
      assert.ok(result.vectors[key] >= 0 && result.vectors[key] <= 100)
    }
    const compat = resolveCompatibility(result)
    assert.equal(new Set(compat.matchedOrientations).size, 3)
    assert.ok(DICTIONARIES.ko.rhythms[compat.rhythmKey].label.length > 0)
    seen.add(result.primaryId)
  }
  assert.equal(seen.size, ORIENTATION_IDS.length)
})

test("expression-centered Card 10 overrides binary labels into gynesexual and androsexual", () => {
  const gyneResult = evaluateOrientation(
    makeAnswers(["A", "D", "D", "D", "D", "D", "D", "A", "D", "B"]),
    "male"
  )
  assert.equal(gyneResult.primaryId, "gynesexual")

  const androResult = evaluateOrientation(
    makeAnswers(["D", "A", "D", "D", "D", "D", "D", "A", "D", "B"]),
    "female"
  )
  assert.equal(androResult.primaryId, "androsexual")
})

test("asexual and demisexual produce accurate romantic and leaning sublabels", () => {
  const panAce = evaluateOrientation(
    makeAnswers(["B", "B", "B", "A", "A", "A", "A", "C", "A", "D"]),
    "female"
  )
  assert.equal(panAce.primaryId, "asexual")
  assert.equal(panAce.sublabelKey, "panromantic")

  const aroAce = evaluateOrientation(
    makeAnswers(["D", "D", "D", "A", "D", "A", "A", "D", "D", "D"]),
    "unspecified"
  )
  assert.equal(aroAce.primaryId, "asexual")
  assert.equal(aroAce.sublabelKey, "aromantic_leaning")

  const panDemi = evaluateOrientation(
    makeAnswers(["B", "B", "B", "A", "A", "A", "C", "A", "A", "C"]),
    "female"
  )
  assert.equal(panDemi.primaryId, "demisexual")
  assert.equal(panDemi.sublabelKey, "pan_leaning")
})

test("shareCodec round-trips summary payload without exposing raw answers", () => {
  const result = evaluateOrientation(
    makeAnswers(["A", "A", "A", "A", "A", "D", "D", "A", "A", "C"]),
    "nonbinary"
  )
  const token = encodeSharedResult(result)
  assert.ok(!token.includes("answers"))
  const decoded = decodeSharedResult(token)
  assert.ok(decoded)
  assert.equal(decoded.primaryId, result.primaryId)
  assert.equal(decoded.runnerUpId, result.runnerUpId)
  assert.equal(decoded.sublabelKey, result.sublabelKey)
  assert.equal(decoded.decisiveCardNumber, result.decisiveCardNumber)
  assert.equal(decoded.differentialReasonKey, result.differentialReasonKey)
  assert.deepEqual(decoded.vectors, result.vectors)
  assert.equal(decoded.isSharedSnapshot, true)
  assert.equal(decodeSharedResult("invalid-token-@@@"), null)
})

test("all 4 dictionaries are 100% populated and free of middot glyphs", () => {
  const forbiddenMiddot = /[\u00B7\u2022\u30FB\u2219\u2027]/
  for (const locale of SUPPORTED_LOCALES) {
    const dict = DICTIONARIES[locale]
    const serialized = JSON.stringify(dict)
    assert.ok(
      !forbiddenMiddot.test(serialized),
      `Forbidden interpunct glyph detected in locale ${locale}`
    )
    assert.ok(!serialized.includes("TODO"), `TODO marker detected in locale ${locale}`)

    for (const id of ORIENTATION_IDS) {
      assert.ok(ORIENTATION_PROFILES[id])
      assert.ok(dict.orientations[id].name.length > 0)
      assert.ok(dict.orientations[id].summary.length > 0)
      assert.ok(dict.orientations[id].deepDive.length > 0)
      assert.equal(dict.orientations[id].keywords.length, 3)
    }

    for (let card = 1; card <= 10; card += 1) {
      const q = dict.questions[card as CardNumber]
      assert.ok(q.scene.length > 0)
      assert.ok(q.situation.length > 0)
      assert.ok(q.question.length > 0)
      assert.ok(q.options.A.length > 0)
      assert.ok(q.options.B.length > 0)
      assert.ok(q.options.C.length > 0)
      assert.ok(q.options.D.length > 0)
    }

    const note = formatDifferentialNote(dict.differentialTemplates.gender_filter_off, {
      primary: dict.orientations.pansexual.name,
      runnerUp: dict.orientations.omnisexual.name,
      card: 4,
    })
    assert.ok(note.includes("4"))
    assert.ok(!note.includes("{"))
  }
})
