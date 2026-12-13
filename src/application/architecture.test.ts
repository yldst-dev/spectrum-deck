import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import test from "node:test"
import { createInitialGameSession, reduceGameSession } from "./gameSession.ts"

function listTsFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) {
    return []
  }
  const files: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...listTsFiles(full))
    } else if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name) && !entry.name.endsWith(".test.ts")) {
      files.push(full)
    }
  }
  return files
}

function extractImports(content: string): string[] {
  const imports: string[] = []
  const regex = /(?:import|export)\s+(?:type\s+)?(?:[\s\S]*?)\s+from\s+["']([^"']+)["']/g
  let match: RegExpExecArray | null
  while ((match = regex.exec(content)) !== null) {
    imports.push(match[1])
  }
  return imports
}

test("clean architecture boundaries hold across domain and application layers", () => {
  const srcRoot = path.resolve(process.cwd(), "src")
  const domainFiles = listTsFiles(path.join(srcRoot, "domain"))
  const applicationFiles = listTsFiles(path.join(srcRoot, "application"))

  assert.ok(domainFiles.length > 0)
  assert.ok(applicationFiles.length > 0)

  for (const file of domainFiles) {
    const imports = extractImports(fs.readFileSync(file, "utf8"))
    for (const specifier of imports) {
      assert.ok(
        !specifier.includes("react") &&
          !specifier.includes("next") &&
          !specifier.includes("/application/") &&
          !specifier.includes("/infrastructure/") &&
          !specifier.includes("/presentation/"),
        `Domain violation in ${file}: forbidden import "${specifier}"`
      )
    }
  }

  for (const file of applicationFiles) {
    const imports = extractImports(fs.readFileSync(file, "utf8"))
    for (const specifier of imports) {
      assert.ok(
        !specifier.includes("react") &&
          !specifier.includes("next") &&
          !specifier.includes("/infrastructure/") &&
          !specifier.includes("/presentation/"),
        `Application violation in ${file}: forbidden import "${specifier}"`
      )
    }
  }
})

test("gameSession preserves answers on undo and produces result on card 10", () => {
  let state = createInitialGameSession()
  state = reduceGameSession(state, { type: "SET_GENDER", gender: "female" })
  state = reduceGameSession(state, { type: "START_DECK" })
  assert.equal(state.phase, "playing")
  assert.equal(state.currentCard, 1)

  state = reduceGameSession(state, { type: "ANSWER_CARD", choice: "A" })
  assert.equal(state.currentCard, 2)
  assert.equal(state.answers[1], "A")

  state = reduceGameSession(state, { type: "UNDO_CARD" })
  assert.equal(state.currentCard, 1)
  assert.equal(state.direction, "backward")
  assert.equal(state.answers[1], "A")

  const choices = ["A", "A", "A", "A", "A", "D", "D", "A", "A", "C"] as const
  for (const choice of choices) {
    state = reduceGameSession(state, { type: "ANSWER_CARD", choice })
  }
  assert.equal(state.phase, "sealed")
  assert.ok(state.result)
  assert.equal(state.result.primaryId, "pansexual")

  state = reduceGameSession(state, { type: "OPEN_RESULT" })
  assert.equal(state.phase, "revealed")
})
