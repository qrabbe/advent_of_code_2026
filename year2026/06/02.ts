import { buildMap, solve as solveDay01Part1 } from "./01"

export function solve(lines: string[], isExample: boolean = false) {
	let coords
	if (isExample) {
		coords = {
			1: { x: 11, y: 20 },
			2: { x: 10, y: 22 },
			3: { x: 12, y: 20 },
		}
	} else {
		coords = {
			1: { x: 47, y: 30 },
			2: { x: 29, y: 59 },
			3: { x: 56, y: 35 },
		}
	}

	let map = buildMap(lines)

	let corners = [...map].sort((a, b) => a[1].size - b[1].size).slice(0, 4)

	if (
		findDistanceBetween(map, corners[1][0], corners[2][0]) !=
		Math.sqrt(map.size) - 1
	) {
		throw Error("unsorted corners")
	}

	let middle = solveDay01Part1(lines)

	findPosition(
		coords[1].x,
		coords[1].y,
		findDistanceBetween(map, 1, middle!),
		coords[2].x,
		coords[2].y,
		findDistanceBetween(map, 2, middle!),
		coords[3].x,
		coords[3].y,
		findDistanceBetween(map, 3, middle!),
	)
}

function findDistanceBetween(
	map: Map<number, Set<number>>,
	start: number,
	target: number,
): number {
	let seenMap = new Map<number, Set<number>>()
	seenMap.set(0, new Set())
	seenMap.get(0)!.add(start)

	let found = false
	let depth = 0
	while (!found && depth < 100) {
		depth++
		seenMap.set(depth, new Set())
		seenMap.get(depth - 1)!.forEach((s) => {
			map.get(s)?.forEach((child) => {
				if (child == target) {
					found = true
				}

				if (!seenMap.get(depth - 2)?.has(child)) {
					seenMap.get(depth)!.add(child)
				}
			})
		})
	}

	return depth
}

function findPosition(
	x1: number,
	y1: number,
	d1: number,
	x2: number,
	y2: number,
	d2: number,
	x3: number,
	y3: number,
	d3: number,
) {
	for (let x = 0; x < 200; x++) {
		for (let y = 0; y < 200; y++) {
			const _d1 = Math.abs(x - x1) + Math.abs(y - y1)
			const _d2 = Math.abs(x - x2) + Math.abs(y - y2)
			const _d3 = Math.abs(x - x3) + Math.abs(y - y3)

			if (_d1 === d1 && _d2 === d2 && _d3 === d3) {
				return `${x},${y}`
			}
		}
	}
	return null
}
