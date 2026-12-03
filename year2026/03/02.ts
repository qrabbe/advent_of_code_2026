export function solve(lines: string[]) {
	let total = 0
	for (let col = 0; col < lines.length - 1; col++) {
		for (let row = 0; row < lines[col].length; row++) {
			let TL = lines[col][row]

			if (TL == "#") {
				for (let d1 = 0; d1 < lines.length; d1++) {
					for (let d2 = 1; d2 < lines[col].length; d2++) {
						let TR = lines[col + d2]?.[row + d1] ?? "_"
						let BL = lines[col + d1]?.[row - d2] ?? "_"
						let BR = lines[col + d1 + d2]?.[row + d1 - d2] ?? "_"
						if (TR == "#" && BL == "#" && BR == "#") {
							total++
						}
					}
				}
			}
		}
	}

	return total
}
