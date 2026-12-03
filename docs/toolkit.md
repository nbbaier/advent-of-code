# Shared puzzle toolkit

Import helpers from `@/utils`, or import a focused module directly. Use Rudolph's
`lines`, `ints`, `blocks`, and `charGrid` for input parsing. Keep puzzle-specific
rules in the day's directory.

Run toolkit tests independently of puzzle solutions:

```sh
bun run check:utils
```

## Helper catalog

| Module | Helpers | Use |
| --- | --- | --- |
| `point` | `Point`, `Direction`, `CARDINALS`, `DIAGONALS`, `move`, `turn`, `manhattan` | Coordinate calculations and movement |
| `point` | `pointKey`, `parsePointKey`, `neighbors`, `inBounds` | Map/set identity, adjacency, and rectangular bounds |
| `grid` | `Grid<T>`, `Grid.fromInput` | Rectangular cells with point-based access |
| `collections` | `frequencies`, `increment`, `sum`, `product` | Counts and numeric aggregation |
| `collections` | `mapsAreEqual`, `addMaps` | Compare maps or merge counts without changing inputs |
| `sequences` | `pairs`, `pairwise`, `windows`, `dropOne`, `range`, `getMiddleIndex` | Index pairs, adjacent elements, and subsequences |
| `combinatorics` | `combinations`, `cartesianProduct` | Lazy candidate generation |
| `matrix` | `transpose`, `rotateClockwise`, `rotateCounterClockwise`, `flipHorizontal`, `flipVertical` | Pure rectangular matrix transforms |
| `regions` | `connectedRegions` | Discover each cardinal connected region once |
| `graph` | `reachable`, `countPaths` | Distinct reachable nodes or acyclic path counts |
| `queue` | `Queue` | FIFO storage with amortized constant-time dequeue |
| `text` | `chars`, `repeatedSubstring` | Character input and repetition checks |

## Coordinates and grids

`x` is the column; `y` is the row, increasing downward. Calculate with `Point`
objects. Convert to `pointKey(point)` when storing coordinate identity in a
`Set` or `Map`; newly created point objects are not equal by identity.
`parsePointKey` expects a key created by `pointKey`.

```ts
import { CARDINALS, Grid, move, pointKey } from "@/utils";

const grid = Grid.fromInput(input);
const start = grid.findAll("S")[0];
if (!start) throw new Error("Missing start");
const next = move(start, CARDINALS.r);
const visited = new Set([pointKey(start)]);
if (grid.inBounds(next) && grid.get(next) === ".") {
  visited.add(pointKey(next));
}
```

- `new Grid(cells)` accepts any rectangular matrix; `Grid.fromInput(input)`
  parses characters, accepting CRLF and removing trailing line endings.
  Significant spaces are preserved. Ragged rows throw.
- `get` returns `undefined` outside the grid; `set` throws there. Bounds require
  integer coordinates.
- `entries()` yields `[point, value]` in row-major order. `findAll(value)` uses
  `Object.is` equality and returns points in that order.
- Standalone `neighbors(point)` is **unbounded**. `grid.neighbors(point)` includes
  only valid cells. Both accept `true` to include diagonals. Cardinal order is
  up, down, right, left; diagonal order is upper-left, upper-right, lower-left,
  lower-right. Neither includes the original point.
- Construction and cloning copy the rows. A clone includes current edits.
  Object-valued cells are shallowly copied; the objects remain shared.
- `connectedRegions(grid)` uses equal cell values and cardinal adjacency. Its
  optional `(a, b) => boolean` predicate must be an equivalence relation.
  It returns `Point[][]`, discovers regions in row-major order, and leaves
  the grid unchanged. Point order within a region is traversal order.

## Collections and sequences

```ts
import { frequencies, product, windows, sum } from "@/utils";

const counts = frequencies([4, 4, 7]); // Map { 4 => 2, 7 => 1 }
const totals = [...windows([1, 2, 3, 4], 3)].map(sum); // [6, 9]
const answer = product(totals); // 54
```

`frequencies` supports arbitrary map keys and preserves first-seen order.
`increment(map, key, amount = 1)` adds a weight in place. `sum` and `product`
accept iterables; empty inputs return `0` and `1` respectively. They operate
on JavaScript numbers, as do graph path counts.

- `pairs([a,b,c])` yields `[a,b]`, `[a,c]`, `[b,c]`: unordered pairs of indices.
- `pairwise([a,b,c])` yields `[a,b]`, `[b,c]`: adjacent overlapping pairs.
- `windows(items, size)` yields full overlapping windows. Size must be a
  positive integer; an oversized window yields nothing.
- `combinations(items, size)` selects without replacement by index; size must
  be a nonnegative integer. Size zero yields one empty selection.
- `cartesianProduct(pools)` selects one value from each pool. Zero pools yield
  one empty selection; any empty pool yields none.
- Candidate generators are lazy, so a caller can stop at the first match.
  Yielded arrays are independent. `range(start, end)` is an inclusive ascending
  integer range; reversed endpoints produce an empty array.

## Matrix transforms

Matrix operations return new arrays without changing the source. They support
rectangular matrices and reject ragged rows. Empty inputs yield empty arrays.
Do not trim input spaces before a transform if the puzzle uses column alignment.

## Graph traversal

```ts
import { countPaths } from "@/utils";

const answer = countPaths(
  start,
  node => graph.successors(node) ?? [],
  node => node === target,
  node => node,
);
```

`reachable(start, neighbors, key)` yields each distinct reachable node, including
`start`, once. It tolerates cycles and uses an iterative traversal.

`countPaths(start, neighbors, isEnd, key)` memoizes counts in an **acyclic state
graph**. It stops at terminal states, counts a terminal start as one path, and
returns zero for a nonterminal dead end. A reachable nonterminal cycle throws.
The implementation is recursive; extremely deep graphs may exceed the runtime's
call-stack limit.

The key must include every piece of state that affects future paths. For example,
a required-waypoint puzzle needs a key containing both the current node and the
waypoints already visited. A coordinate alone is insufficient when facing affects
movement costs. Weighted shortest paths and general cyclic simple-path counting
remain separate puzzle algorithms.

## Migration notes

The old catch-all `solutions.ts` has been replaced by focused modules.
`createPairs` is now `pairs`; `pointToString` / `stringToPoint` are now
`pointKey` / `parsePointKey`. Replace `inputToArray(input, fn)` with
`lines(input).map(fn)`, and record-based `counts` with map-based `frequencies`.
Map helpers formerly in `queue.ts` now live in `collections.ts`.

Grid storage is private. Replace `grid.points` traversal with `grid.entries()`,
`getPointValue` / `updatePointValue` with `get` / `set`, and
`getPointsWithValue` with `findAll`. All accept or return points rather than keys.
Use `Grid.fromInput(input)` instead of `new Grid(input)`.

`src/types.ts` retains re-exports for historical type imports. Arrow and turn
maps in `src/constants.ts` derive from the same coordinate definitions.
