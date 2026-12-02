export function solve(lines: string[]) {
	let instructions = "r" + lines[0]

	const map = new Map<string, number>([
		["o", 1],
		["y", 2],
		["g", 3],
		["b", 4],
		["v", 5],
		["r", 6],
	])

	let total = 0
	for (let index = 0; index < instructions.length - 1; index++) {
		const current = map.get(instructions[index])!
		const next = map.get(instructions[index + 1])!

		let distance = (next - current + 6) % 6 || 6

		total += distance
	}
	return total
}
