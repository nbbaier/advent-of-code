# Advent of Code

Advent of Code solutions in TypeScript, using [Rudolph](https://github.com/nbbaier/rudolph), Bun, and Vitest.

## Setup

Install [Bun](https://bun.sh/) (1.3.3 or later), then run `bun install`. Rudolph is pinned as a project dev dependency; a global installation is not required.

For downloads, add your Advent of Code session cookie to the existing root `.env`, or create one if needed:

```env
AOC_SESSION=your_session_cookie_here
```

Keep the cookie private. You can optionally set `AOC_USER_AGENT` to your email address and `AOC_YEAR` to a default year. Rudolph defaults to `./aoc`; the scripts below explicitly use that directory without changing `.env`. Do not run `rudolph init` here: it can overwrite `package.json`, `.env`, and `README.md`.

## Usage

Year and day are positional arguments (unlike the old `-y` and `-d` flags); omit them to use Rudolph's defaults. Day numbers are zero-padded in paths.

```bash
# Create a day, then fill in sample.txt and index.ts
bun run scaffold 2024 1

# Run both parts against sample.txt or input.txt; optionally append 1 or 2
bun run try 2024 1
bun run attempt 2024 1 1

# Read the cached puzzle or download it; refresh after completing part 1
bun run read 2024 1
bun run refresh 2024 1
```

Setup creates `aoc/<year>/dayNN/index.ts` and an empty `sample.txt`, and downloads `input.txt` and `puzzle.md`. It skips an existing day when `index.ts` exists. **If a day directory exists without `index.ts`, setup can overwrite its sample, input, and puzzle files.** Check the directory first; `--force` can also overwrite existing work. Downloads require `AOC_SESSION`. A failed download can leave a partially created day.

`read` prints the puzzle and uses its cache unless `--force` is supplied. `refresh` always re-downloads and overwrites the puzzle, including after a part 1 submission on the website. Rudolph's other commands, including opt-in answer submission, are available with `bun --bun ./node_modules/.bin/rudolph --help`. Pass `-o ./aoc` to commands accepting an output directory if your environment overrides `OUTPUT_DIR`.

## Tests

Rudolph does not create Vitest files. Add `aoc/<year>/dayNN/dayNN.test.ts` manually after setup, using an existing day's test as a starting point. Update its `year` and `day` constants to load the new day's sample, put sample data in `sample.txt`, and replace the example expected answers with the puzzle's values. Use `runTests` from `@nbbaier/rudolph/test` for sample assertions. Shared puzzle helpers are documented in the [toolkit catalog](docs/toolkit.md).

```bash
bun run check
bun run watch

# Test shared helpers independently of puzzle solutions
bun run check:utils
```

## Project structure

- `aoc/<year>/dayNN/`: solutions, tests, and puzzle files
- `src/`: shared types and [puzzle utilities](docs/toolkit.md)

## License

MIT
