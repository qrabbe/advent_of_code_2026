export function solve(lines: string[]) {
	const map = new Map<string, number>([
		["o", 1],
		["y", 2],
		["g", 3],
		["b", 4],
		["v", 5],
		["r", 6],
	])

	let sorted = lines[0]
		.split("")
		.sort((a, b) => map.get(b)! - map.get(a)!)
		.join("")

	let instructions = "r" + sorted

	let total = 0
	for (let index = 0; index < instructions.length - 1; index++) {
		const current = map.get(instructions[index])!
		const next = map.get(instructions[index + 1])!

		let distance = (next - current + 6) % 6 || 6

		total += distance
	}
	return total
}
