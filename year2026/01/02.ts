export function solve(lines: number[]) {
	const counts = new Map<number, number>()

	for (const line of lines) {
		if (!counts.has(line)) {
			counts.set(line, 0)
		}

		counts.set(line, counts.get(line)! + 1)
	}

	return [...counts]
		.sort((a, b) => a[1] - b[1])
		.slice(0, 3)
		.reduce((product, [id]) => product * id, 1)
}
