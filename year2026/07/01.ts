type Coord = { x: number; y: number }

export function solve(lines: string[]) {
	const { x, y } = getCoordForItem(lines, "SHOVEL")
	return `${x},${y}`
}

function findDefiniton(lines: string[], search: string): string {
	for (const line of lines) {
		if (line.split(" ")[0] == search) {
			return line
		}
	}
	return ""
}

function getCoordForItem(lines: string[], search: string): Coord {
	let line = findDefiniton(lines, search)!
	if (line.includes("is at")) {
		let p = line.split(" ")[3].split(",").map(Number)
		return { x: p[0], y: p[1] }
	} else if (line.includes("from")) {
		let p = line.split(" ")[2].split(",").map(Number)
		let t = line.split(" ")[4]
		let pt = getCoordForItem(lines, t)
		return { x: pt.x + p[0], y: pt.y + p[1] }
	} else if (line.includes("and")) {
		let t1 = line.split(" ")[3]
		let t2 = line.split(" ")[5]
		let p1 = getCoordForItem(lines, t1)
		let p2 = getCoordForItem(lines, t2)

		let px1 = Math.min(p1.x, p2.x)
		let px2 = Math.max(p1.x, p2.x)
		let py1 = Math.min(p1.y, p2.y)
		let py2 = Math.max(p1.y, p2.y)

		let nx = px1 + 0.5 * (px2 - px1)
		let ny = py1 + 0.5 * (py2 - py1)
		return { x: nx, y: ny }
	} else {
		throw Error("Unknown: " + line)
	}
}
