import { existsSync, readFileSync, statSync } from "node:fs"

const [yearArg, dayArg, partArg, mode] = process.argv.slice(2)

if (!yearArg || !dayArg || !partArg) {
	console.error("Usage: bun run.ts <year> <day> <part> [e]")
	process.exit(1)
}

const year = yearArg
const day = dayArg.padStart(2, "0")
const part = partArg.padStart(2, "0")
const useExample = mode === "e"

const dayDir = new URL(`year${year}/${day}/`, import.meta.url)
const solutionUrl = new URL(`${part}.ts`, dayDir)
if (!existsSync(solutionUrl)) {
	console.error(`No solution file: ${Bun.fileURLToPath(solutionUrl)}`)
	process.exit(1)
}

// Advent of Code gives one input per day, so part 2 falls back to part 1's input
// when its own file is missing or empty
const suffix = useExample ? ".example.txt" : ".txt"
const candidates = [
	new URL(`${part}${suffix}`, dayDir),
	new URL(`01${suffix}`, dayDir),
]
const inputUrl = candidates.find(
	(url) => existsSync(url) && statSync(url).size > 0,
)
if (!inputUrl) {
	console.error(
		`No input: paste it into ${Bun.fileURLToPath(candidates[candidates.length - 1])}`,
	)
	process.exit(1)
}

const raw = readFileSync(inputUrl, "utf8").trimEnd()
const lines = raw.split(/\r?\n/)

const { solve } = await import(solutionUrl.href)

const start = performance.now()
const result = await solve(lines, useExample)
const elapsed = performance.now() - start

console.log(result)
console.error(
	`(${inputUrl.pathname.split("/").pop()}, ${elapsed.toFixed(1)} ms)`,
)
