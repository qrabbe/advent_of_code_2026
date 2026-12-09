import { init } from "z3-solver"

export async function solve(lines: string[]) {
	let { Context } = await init()
	let { Solver, Real } = Context("main")
	let solver = new Solver()

	let point = (id: string) => ({
		x: Real.const(id + "x"),
		y: Real.const(id + "y"),
	})

	for (const line of lines) {
		let splitted = line.split(" ")

		if (line.includes("is at")) {
			let pt = point(splitted[0])
			let coords = splitted[3].split(",").map(Number)

			solver.add(pt.x.eq(coords[0]))
			solver.add(pt.y.eq(coords[1]))
		}

		if (line.includes("from")) {
			let pt1 = point(splitted[0])
			let pt2 = point(splitted[4])
			let delta = splitted[2].split(",").map(Number)

			solver.add(pt1.x.eq(pt2.x.add(delta[0])))
			solver.add(pt1.y.eq(pt2.y.add(delta[1])))
		}

		if (line.includes("between")) {
			let middle = point(splitted[0])
			let pt1 = point(splitted[3])
			let pt2 = point(splitted[5])

			solver.add(middle.x.mul(2).eq(pt1.x.add(pt2.x)))
			solver.add(middle.y.mul(2).eq(pt1.y.add(pt2.y)))
		}
	}

	await solver.check()
	let model = solver.model()

	let target = point("X")
	let x = parseFloat(model.eval(target.x).toString())
	let y = parseFloat(model.eval(target.y).toString())

	return `${x},${y}`
}
