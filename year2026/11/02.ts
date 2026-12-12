type Instruction = {
	op: "+" | "-"
	delta: number
	cond?: "<" | ">"
	limit: number
}

type Range = {
	start: number
	end: number
}

export function solve(lines: string[]) {
	const program: Instruction[] = lines.map(parse)

	let total = 0
	let ranges: Range[] = [{ start: 2026, end: 2026 }]

	for (const instruction of program.reverse()) {
		let nextRanges: Range[] = []

		for (const range of ranges) {
			nextRanges.push(...applyInstructionToRange(range, instruction))
		}
		ranges = nextRanges

		ranges = mergeTouchingRanges(ranges)
	}

	for (const range of ranges) {
		total += range.end - range.start + 1
	}

	return total
}

function mergeTouchingRanges(ranges: Range[]): Range[] {
	ranges.sort((a, b) => a.start - b.start)

	let consolidated: Range[] = []

	if (ranges.length <= 1) return ranges

	for (let i = 0; i < ranges.length; i++) {
		let current = ranges[i]
		let next = ranges[i + 1]

		if (next && current.end === next.start - 1) {
			consolidated.push({ start: current.start, end: next.end })
			i++
		} else {
			consolidated.push(current)
		}
	}

	return consolidated
}

function parse(line: string): Instruction {
	const [, , left, op, right, , , cond, condValue] = line.split(" ")

	return {
		op: op as "+" | "-",
		delta: Number(op === "+" ? right : left),
		cond: cond as "<" | ">" | undefined,
		limit: Number(condValue),
	}
}

function applyInstructionToRange(
	range: Range,
	instruction: Instruction,
): Range[] {
	let result: Range[] = []

	let rangeCondHit = undoRange(range, instruction)

	if (instruction.cond) {
		rangeCondHit = limitRange(rangeCondHit, instruction.cond, instruction.limit)
	}

	if (rangeCondHit.start <= rangeCondHit.end) {
		result.push(rangeCondHit)
	}

	if (instruction.cond) {
		let rangeCondMissed: Range

		if (instruction.cond == "<") {
			rangeCondMissed = limitRange(range, ">", instruction.limit - 1)
		} else {
			rangeCondMissed = limitRange(range, "<", instruction.limit + 1)
		}
		if (rangeCondMissed.start <= rangeCondMissed.end) {
			result.push(rangeCondMissed)
		}
	}

	return result
}

function undoRange(range: Range, instruction: Instruction): Range {
	let sign: number = instruction.op === "+" ? 1 : -1
	const a = sign * (range.start - instruction.delta)
	const b = sign * (range.end - instruction.delta)

	if (sign == 1) {
		return { start: a, end: b }
	} else {
		return { start: b, end: a }
	}
}

function limitRange(range: Range, cond: "<" | ">", limit: number): Range {
	if (cond == "<") {
		return { start: range.start, end: Math.min(range.end, limit - 1) }
	} else {
		return { start: Math.max(range.start, limit + 1), end: range.end }
	}
}
