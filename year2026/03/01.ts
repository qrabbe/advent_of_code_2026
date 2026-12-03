export function solve(lines: string[]) {
	let total = 0
	for (let col = 0; col < lines.length - 1; col++) {
		for (let row = 0; row < lines[col].length - 1; row++) {
			let TL = lines[col][row]

			if (TL == "#") {
				for (let d = 1; d < lines.length; d++) {
					let TR = lines[col]?.[row + d] ?? "_"
					let BL = lines[col + d]?.[row] ?? "_"
					let BR = lines[col + d]?.[row + d] ?? "_"
					if (TR == "#" && BL == "#" && BR == "#") {
						total++
					}
				}
			}
		}
	}

	return total
}
