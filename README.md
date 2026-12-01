# aoc

My solutions for [Advent of Code](https://adventofcode.com/).

- 2025: Python, one script per part
- 2026: TypeScript, run with [Bun](https://bun.sh) through `run.ts`

## Repository Layout (2026)

```
run.ts                  # CLI entry point / puzzle runner
helper.ts               # shared utilities
year2026/
  correct_solutions.md  # known-good answers for my input
  01/                   # day 01
    01.ts               # part 1 solution
    01.txt              # real input        (not committed)
    01.example.txt      # example input     (not committed)
    02.ts               # part 2 solution
    02.txt              # leave empty unless part 2 needs a different input
    02.example.txt      # same
  02/ … 12/
```

> **Inputs are not in this repository.** Advent of Code asks that puzzle inputs
> are not shared, so all `.txt` files are gitignored. Put your own `01.txt`
> and `01.example.txt` into a day's directory before running it.

## Usage

You only need [Bun](https://bun.sh) (`irm bun.sh/install.ps1 | iex` on Windows).

```sh
bun run.ts <year> <day> <part> [e]
```

Examples:

```sh
bun run.ts 2026 6 2 e   # day 6, part 2, example input
bun run.ts 2026 6 2     # day 6, part 2, real input
```

The answer goes to stdout. The input file used and the run time go to stderr.

Part 2 uses `02.txt` / `02.example.txt` when they have content. Otherwise it uses the part 1 files.

## Writing a Solution

Every part is a module that exports a single `solve` function:

- **`lines`**: the input file, split into lines
- **`isExample`**: `true` when the run was started with the `e` flag

```ts
export function solve(lines: string[], isExample: boolean = false) {
	const gridSize = isExample ? 7 : 71
	// …
}
```

Shared helpers are in [helper.ts](helper.ts) and are imported with a relative path:

```ts
import { blocks, ints } from "../../helper.ts"
```

## Each Day

1. Add the input files to `year2026/NN/`: `01.txt` and `01.example.txt`
2. Write `01.ts`
3. Run it on the example first: `bun run.ts 2026 N 1 e`
4. Then on the real input: `bun run.ts 2026 N 1`
5. Record the answer in [year2026/correct_solutions.md](year2026/correct_solutions.md)

Do steps 2–5 again for part 2 with `02.ts`.
