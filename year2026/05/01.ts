export function solve(
	lines: string[],
	isExample: boolean = false,
	depthLimit: number = 3,
	digitLimit: number = Number.MAX_VALUE,
) {
	let instructionSet = lines[0].split(" ").map((a) => {
		return a.slice(1, -1)
	})

	const activePopulation: { number: number; depth: number }[] = [
		{ number: 0, depth: 0 },
	]
	const seen = new Set<number>()

	for (const parent of activePopulation) {
		if (!seen.has(parent.number)) {
			seen.add(parent.number)

			if (parent.depth < depthLimit) {
				for (const newInstruction of instructionSet) {
					let child = evaluateCombination(
						parent.number,
						newInstruction,
						digitLimit,
					)
					activePopulation.push({
						number: child,
						depth: parent.depth + 1,
					})
				}
			}
		}
	}

	let total = 0
	seen.forEach((n) => {
		total += n
	})
	return total
}

function evaluateCombination(
	startDigit: number,
	instruction: string,
	maxDigit: number,
): number {
	let display = startDigit

	if (instruction == "1->9") {
		display = parseInt(display.toString().replaceAll("1", "9"))
	} else if (instruction == "*6") {
		display *= 6
	} else if (instruction == "6") {
		display *= 10
		display += 6
	} else if (instruction == "9") {
		display *= 10
		display += 9
	} else if (instruction == "*9") {
		display *= 9
	} else if (instruction == "oct") {
		display = parseInt(display.toString(8), 10)
	} else if (instruction == "3") {
		display *= 10
		display += 3
	} else if (instruction == "bksp") {
		display = Math.floor(display / 10)
	} else if (instruction == "0->9") {
		display = parseInt(display.toString().replaceAll("0", "9"))
	} else if (instruction == "/2") {
		display = Math.floor(display / 2)
	} else {
		throw Error("Unknown Instruction")
	}

	if (!Number.isInteger(display)) {
		throw Error(startDigit + " + " + instruction + " caused NaN or Inf")
	}

	if (display > maxDigit) {
		return startDigit
	}

	return display
}
