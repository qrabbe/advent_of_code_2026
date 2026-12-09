export function solve(lines: string[]) {
	let total = 0

	let map = lines.map((e) => e.split(""))

	let changed = true

	while (changed) {
		changed = false

		for (let y = 0; y < map.length; y++) {
			const line = map[y]
			for (let x = 0; x < line.length; x++) {
				let element = map[y][x]

				if (element == ".") {
					const bT = isBlocked(map, y - 1, x)
					const bB = isBlocked(map, y + 1, x)
					const bL = isBlocked(map, y, x - 1)
					const bR = isBlocked(map, y, x + 1)

					if (bT && !bB && bL && !bR) {
						map[y][x] = "F"
						changed = true
					} else if (bT && !bB && !bL && bR) {
						map[y][x] = "7"
						changed = true
					} else if (!bT && bB && bL && !bR) {
						map[y][x] = "L"
						changed = true
					} else if (!bT && bB && !bL && bR) {
						map[y][x] = "J"
						changed = true
					} else if (bL && bR) {
						map[y][x] = "|"
						changed = true
					} else if (bT && bB) {
						map[y][x] = "-"
						changed = true
					} else if (
						bL &&
						isInbould(map, y - 1, x) &&
						["L", "J", "-"].includes(map[y - 1][x])
					) {
						map[y][x] = "F"
						changed = true
					} else if (
						bL &&
						isInbould(map, y + 1, x) &&
						["7", "F", "-"].includes(map[y + 1][x])
					) {
						map[y][x] = "L"
						changed = true
					} else if (
						bL &&
						isInbould(map, y, x + 1) &&
						["F", "L", "|"].includes(map[y][x + 1])
					) {
						map[y][x] = "|"
						changed = true
					} else if (
						bR &&
						isInbould(map, y - 1, x) &&
						["L", "J", "-"].includes(map[y - 1][x])
					) {
						map[y][x] = "7"
						changed = true
					} else if (
						bR &&
						isInbould(map, y + 1, x) &&
						["7", "F", "-"].includes(map[y + 1][x])
					) {
						map[y][x] = "J"
						changed = true
					} else if (
						bR &&
						isInbould(map, y, x - 1) &&
						["7", "J", "|"].includes(map[y][x - 1])
					) {
						map[y][x] = "|"
						changed = true
					} else if (
						bT &&
						isInbould(map, y, x - 1) &&
						["7", "J", "|"].includes(map[y][x - 1])
					) {
						map[y][x] = "F"
						changed = true
					} else if (
						bT &&
						isInbould(map, y, x + 1) &&
						["F", "L", "|"].includes(map[y][x + 1])
					) {
						map[y][x] = "7"
						changed = true
					} else if (
						bT &&
						isInbould(map, y + 1, x) &&
						["7", "F", "-"].includes(map[y + 1][x])
					) {
						map[y][x] = "-"
						changed = true
					} else if (
						bB &&
						isInbould(map, y, x - 1) &&
						["7", "J", "|"].includes(map[y][x - 1])
					) {
						map[y][x] = "L"
						changed = true
					} else if (
						bB &&
						isInbould(map, y, x + 1) &&
						["F", "L", "|"].includes(map[y][x + 1])
					) {
						map[y][x] = "J"
						changed = true
					} else if (
						bB &&
						isInbould(map, y - 1, x) &&
						["L", "J", "-"].includes(map[y - 1][x])
					) {
						map[y][x] = "-"
						changed = true
					} else if (
						isInbould(map, y - 1, x) &&
						["L", "J", "-"].includes(map[y - 1][x]) &&
						isInbould(map, y, x - 1) &&
						["7", "J", "|"].includes(map[y][x - 1])
					) {
						map[y][x] = "F"
						changed = true
					} else if (
						isInbould(map, y - 1, x) &&
						["L", "J", "-"].includes(map[y - 1][x]) &&
						isInbould(map, y, x + 1) &&
						["F", "L", "|"].includes(map[y][x + 1])
					) {
						map[y][x] = "7"
						changed = true
					} else if (
						isInbould(map, y + 1, x) &&
						["7", "F", "-"].includes(map[y + 1][x]) &&
						isInbould(map, y, x - 1) &&
						["7", "J", "|"].includes(map[y][x - 1])
					) {
						map[y][x] = "L"
						changed = true
					} else if (
						isInbould(map, y + 1, x) &&
						["7", "F", "-"].includes(map[y + 1][x]) &&
						isInbould(map, y, x + 1) &&
						["F", "L", "|"].includes(map[y][x + 1])
					) {
						map[y][x] = "J"
						changed = true
					} else if (
						isInbould(map, y, x - 1) &&
						["7", "J", "|"].includes(map[y][x - 1]) &&
						isInbould(map, y, x + 1) &&
						["F", "L", "|"].includes(map[y][x + 1])
					) {
						map[y][x] = "|"
						changed = true
					} else if (
						isInbould(map, y - 1, x) &&
						["L", "J", "-"].includes(map[y - 1][x]) &&
						isInbould(map, y + 1, x) &&
						["7", "F", "-"].includes(map[y + 1][x])
					) {
						map[y][x] = "-"
						changed = true
					} else if (
						isInbould(map, y - 1, x) &&
						["F", "7", "|"].includes(map[y - 1][x]) &&
						isInbould(map, y, x - 1) &&
						["F", "L", "-"].includes(map[y][x - 1])
					) {
						map[y][x] = "J"
						changed = true
					} else if (
						isInbould(map, y - 1, x) &&
						["F", "7", "|"].includes(map[y - 1][x]) &&
						isInbould(map, y, x + 1) &&
						["7", "J", "-"].includes(map[y][x + 1])
					) {
						map[y][x] = "L"
						changed = true
					} else if (
						isInbould(map, y + 1, x) &&
						["L", "J", "|"].includes(map[y + 1][x]) &&
						isInbould(map, y, x - 1) &&
						["F", "L", "-"].includes(map[y][x - 1])
					) {
						map[y][x] = "7"
						changed = true
					} else if (
						isInbould(map, y + 1, x) &&
						["L", "J", "|"].includes(map[y + 1][x]) &&
						isInbould(map, y, x + 1) &&
						["7", "J", "-"].includes(map[y][x + 1])
					) {
						map[y][x] = "F"
						changed = true
					} else if (
						isInbould(map, y, x - 1) &&
						["F", "L", "-"].includes(map[y][x - 1]) &&
						isInbould(map, y, x + 1) &&
						["7", "J", "-"].includes(map[y][x + 1])
					) {
						map[y][x] = "-"
						changed = true
					} else if (
						isInbould(map, y - 1, x) &&
						["F", "7", "|"].includes(map[y - 1][x]) &&
						isInbould(map, y + 1, x) &&
						["L", "J", "|"].includes(map[y + 1][x])
					) {
						map[y][x] = "|"
						changed = true
					}
				}
			}
		}
	}

	const times: Record<string, number> = {
		"|": 2,
		"-": 3,
		F: 5,
		"7": 7,
		L: 11,
		J: 13,
	}

	for (let y = 0; y < map.length; y++) {
		for (let x = 0; x < map[y].length; x++) {
			const element = map[y][x]

			if (element in times) {
				total += times[element] * (1 + y + 1000 * x)
			}
		}
	}

	return total
}

function isInbould(map: string[][], y: number, x: number) {
	return y >= 0 && y < map.length && x >= 0 && x < map[y].length
}

function isBlocked(map: string[][], y: number, x: number) {
	if (!isInbould(map, y, x)) {
		return true
	}

	return ["#"].includes(map[y][x])
}
