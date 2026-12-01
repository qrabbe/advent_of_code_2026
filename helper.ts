// Shared utilities for puzzle solutions. Import with: import { ints } from "../../helper.ts"

/** Return str with replacement written over it starting at index. */
export function replaceAt(
	str: string,
	index: number,
	replacement: string,
): string {
	return (
		str.substring(0, index) +
		replacement +
		str.substring(index + replacement.length)
	)
}

/** All integers in a line, including negative ones. */
export function ints(line: string): number[] {
	return (line.match(/-?\d+/g) ?? []).map(Number)
}

/** Split lines into groups separated by blank lines. */
export function blocks(lines: string[]): string[][] {
	const groups: string[][] = [[]]
	for (const line of lines) {
		if (line.trim() === "") {
			if (groups[groups.length - 1].length > 0) groups.push([])
		} else {
			groups[groups.length - 1].push(line)
		}
	}
	return groups.filter((g) => g.length > 0)
}

/** Lines as a 2D array of characters, indexed grid[row][col]. */
export function grid(lines: string[]): string[][] {
	return lines.map((line) => line.split(""))
}

export const DIRS4: [number, number][] = [
	[-1, 0],
	[0, 1],
	[1, 0],
	[0, -1],
]
export const DIRS8: [number, number][] = [
	...DIRS4,
	[-1, -1],
	[-1, 1],
	[1, -1],
	[1, 1],
]
