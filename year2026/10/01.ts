type Coord = {
	x: number
	y: number
}

const DIRECTIONS: Record<string, Coord> = {
	"^": { x: 0, y: -1 },
	v: { x: 0, y: 1 },
	"<": { x: -1, y: 0 },
	">": { x: 1, y: 0 },
}

export function solve(lines: string[]) {
	let total = 1
	for (const maze of lines.join("\n").split("\n\n")) {
		total *= solveBoard(maze.split("\n").map((e) => e.split("")))
	}
	return total
}

type State = Coord[]

export function solveBoard(lines: string[][]) {
	const robots = findRobots(lines)
	const grid = lines.map((row) => row.map((c) => (c === "@" ? "." : c)))

	const reached: number[] = robots.map(() => Infinity)

	let iterations: State[][] = [[robots]]
	const seen = new Set<string>([stateKey(robots)])

	let depth = 0
	while (iterations[depth].length > 0) {
		iterations.push([])

		for (const state of iterations[depth]) {
			for (const dir of Object.keys(DIRECTIONS)) {
				const next = state.map((p) => moveRobot(grid, p, dir))

				for (const [n, p] of next.entries()) {
					if (grid[p.y][p.x] === "S" && reached[n] === Infinity)
						reached[n] = depth + 1
				}

				const key = stateKey(next)
				if (!seen.has(key)) {
					seen.add(key)
					iterations[depth + 1].push(next)
				}
			}
		}

		if (reached.every((r) => r !== Infinity)) break

		iterations[depth] = []
		depth++
	}

	return reached.reduce((a, b) => a + b, 0)
}

function stateKey(state: State): string {
	return state.map((p) => `${p.x},${p.y}`).join(";")
}

function findRobots(iteration: string[][]): Coord[] {
	const robots: Coord[] = []
	for (let y = 0; y < iteration.length; y++) {
		for (let x = 0; x < iteration[y].length; x++) {
			if (iteration[y][x] === "@") robots.push({ x, y })
		}
	}
	return robots
}

function moveRobot(grid: string[][], pos: Coord, direction: string): Coord {
	const d = DIRECTIONS[direction]
	const nx = pos.x + d.x
	const ny = pos.y + d.y

	const target = grid[ny]?.[nx]
	if (target === undefined || target === "#") return pos
	return { x: nx, y: ny }
}
