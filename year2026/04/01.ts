export function solve(lines: string[]) {
	let total = 0
	for (const line of lines) {
		for (let index = 0; index < line.length; index++) {
			let matcher = line.slice(0, index + 1)

			if (repeatsMatch(line.split(""), matcher.split(""))) {
				total += matcher.length
				break
			}
		}
	}
	return total
}

function repeatsMatch(text: string[], check: string[]) {
	for (let index = 0; index < text.length; index++) {
		if (text[index] == "?") {
			text[index] = check[index % check.length]
		}

		if (text[index] != check[index % check.length]) {
			if (check[index % check.length] == "?") {
				check[index % check.length] = text[index]
				continue
			}

			return false
		}
	}

	return true
}
