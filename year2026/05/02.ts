import { solve as SolveDay05Part1 } from "./01"

export function solve(lines: string[], isExample: boolean = false) {
	return SolveDay05Part1(lines, isExample, Number.MAX_VALUE, 9999)
}
