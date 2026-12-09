export function solve(lines: string[]) {
	let seed: string[] = lines[0].split(" ")[1].split("")
	let start: number = parseInt(lines[1].split(" ")[2])
	let lenght: number = parseInt(lines[2].split(" ")[2])

	let n = 0
	while (seed.length <= start + lenght) {
		seed.push(...seed.slice(n, n + n + 1).reverse())
		n++
	}

	return seed.slice(start - 1, start - 1 + lenght).join("")
}
