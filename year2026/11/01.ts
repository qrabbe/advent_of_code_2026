type Instruction = {
	op: "+" | "-"
	x: number
	cond?: "<" | ">"
	limit: number
}

export function solve(lines: string[]) {
	let acc: number = 2026

	const program: Instruction[] = lines.map(parse)

	for (const { op, x, cond, limit } of program) {
		if (cond === "<" && !(acc < limit)) continue
		if (cond === ">" && !(acc > limit)) continue
		acc = op === "+" ? acc + x : x - acc
	}

	return acc
}

function parse(line: string): Instruction {
	const [, , left, op, right, , , cond, limit] = line.split(" ")

	return {
		op: op as "+" | "-",
		x: Number(op === "+" ? right : left),
		cond: cond as "<" | ">" | undefined,
		limit: Number(limit),
	}
}
