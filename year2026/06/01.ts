export function solve(lines: string[]) {
	let map = buildMap(lines)

	let corners = [...map].sort((a, b) => a[1].size - b[1].size).slice(0, 4)

	let seenMap = new Map<number, Set<number>>()
	const seenAll = new Set<number>()

	seenMap.set(0, new Set())
	corners.forEach((c) => {
		seenMap.get(0)!.add(c[0])
		seenAll.add(c[0])
	})

	let depth = 1
	while (seenAll.size != map.size - 1 && depth < 40) {
		seenMap.set(depth, new Set())
		seenMap.get(depth - 1)!.forEach((s) => {
			map.get(s)?.forEach((child) => {
				if (seenAll.has(child)) {
					return
				}

				seenMap.get(depth)!.add(child)
				seenAll.add(child)
			})
		})

		depth++
	}

	return [...map.keys()].find((k) => !seenAll.has(k))
}

export function buildMap(lines: string[]) {
	let map = new Map<number, Set<number>>()

	for (const line of lines) {
		let id = parseInt(line.split("-")[0])
		let connected = line.split("-")[1].split(",").map(Number)

		connected.forEach((n) => {
			if (!map.has(id)) map.set(id, new Set())
			map.get(id)!.add(n)

			if (!map.has(n)) map.set(n, new Set())
			map.get(n)!.add(id)
		})
	}

	return map
}
