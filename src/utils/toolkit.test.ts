import { describe, expect, it } from "vitest";

import {
  addMaps,
  CARDINALS,
  cartesianProduct,
  chars,
  combinations,
  connectedRegions,
  countPaths,
  dropOne,
  flipHorizontal,
  flipVertical,
  frequencies,
  Grid,
  increment,
  inBounds,
  manhattan,
  mapsAreEqual,
  move,
  neighbors,
  pairs,
  pairwise,
  parsePointKey,
  pointKey,
  product,
  Queue,
  range,
  reachable,
  rotateClockwise,
  rotateCounterClockwise,
  sum,
  transpose,
  turn,
  windows,
} from "./index";

describe("coordinates", () => {
  it("round-trips negative coordinate keys", () => {
    expect(parsePointKey(pointKey({ x: -12, y: 30 }))).toStrictEqual({
      x: -12,
      y: 30,
    });
  });

  it("moves by signed steps without mutating a point", () => {
    const point = { x: 2, y: 3 };
    expect(move(point, CARDINALS.u, 3)).toStrictEqual({ x: 2, y: 0 });
    expect(move(point, CARDINALS.r, -2)).toStrictEqual({ x: 0, y: 3 });
    expect(point).toStrictEqual({ x: 2, y: 3 });
  });

  it("turns across the end of the heading order", () => {
    expect(turn("u", "L")).toBe("l");
    expect(turn("l", "R")).toBe("u");
    expect(turn(turn("d", "L"), "R")).toBe("d");
  });

  it("measures Manhattan distance from any origin", () => {
    expect(manhattan({ x: -2, y: 3 })).toBe(5);
    expect(manhattan({ x: -2, y: 3 }, { x: 2, y: -1 })).toBe(8);
  });

  it("keeps standalone neighbors unbounded and preserves cardinal order", () => {
    expect(neighbors({ x: 0, y: 0 })).toStrictEqual([
      { x: 0, y: -1 },
      { x: 0, y: 1 },
      { x: 1, y: 0 },
      { x: -1, y: 0 },
    ]);
    const all = neighbors({ x: 0, y: 0 }, true);
    expect(new Set(all.map(pointKey)).size).toBe(8);
    expect(all).not.toContainEqual({ x: 0, y: 0 });
  });

  it("checks integer coordinates against rectangular bounds", () => {
    expect(inBounds({ x: 2, y: 1 }, 2, 3)).toBeTruthy();
    for (const point of [
      { x: 3, y: 0 },
      { x: 0, y: 2 },
      { x: -1, y: 0 },
      { x: 0.5, y: 0 },
    ]) {
      expect(inBounds(point, 2, 3)).toBeFalsy();
    }
  });
});

describe("rectangular grids", () => {
  it("parses CRLF and trailing newlines without discarding spaces", () => {
    const grid = Grid.fromInput(" a \r\nb c\r\n\r\n");
    expect([grid.rows, grid.cols]).toStrictEqual([2, 3]);
    expect(grid.get({ x: 0, y: 0 })).toBe(" ");
    expect(grid.get({ x: 2, y: 1 })).toBe("c");
    expect(grid.findAll(" ")).toStrictEqual([
      { x: 0, y: 0 },
      { x: 2, y: 0 },
      { x: 1, y: 1 },
    ]);
  });

  it("handles empty grids and rejects ragged rows", () => {
    const grid = Grid.fromInput("");
    expect([grid.rows, grid.cols]).toStrictEqual([0, 0]);
    expect([...grid.entries()]).toStrictEqual([]);
    expect(grid.neighbors({ x: 0, y: 0 }, true)).toStrictEqual([]);
    expect(() => new Grid([[1], [2, 3]])).toThrow("equal lengths");
  });

  it("returns only valid neighbors at edges and corners", () => {
    const grid = new Grid([
      [1, 2, 3],
      [4, 5, 6],
    ]);
    expect(grid.neighbors({ x: 0, y: 0 })).toStrictEqual([
      { x: 0, y: 1 },
      { x: 1, y: 0 },
    ]);
    expect(grid.neighbors({ x: 0, y: 0 }, true)).toHaveLength(3);
    expect(grid.get({ x: 3, y: 0 })).toBeUndefined();
    expect(() => grid.set({ x: -1, y: 0 }, 5)).toThrow(RangeError);
  });

  it("copies source rows and clones the current edited cells independently", () => {
    const cells = [
      [0, 1],
      [2, 3],
    ];
    const grid = new Grid(cells);
    cells[0][0] = 9;
    grid.set({ x: 1, y: 0 }, 0);
    const clone = grid.clone();
    clone.set({ x: 0, y: 0 }, 8);
    expect(grid.get({ x: 0, y: 0 })).toBe(0);
    expect(clone.get({ x: 1, y: 0 })).toBe(0);
    expect([...grid.entries()]).toStrictEqual([
      [{ x: 0, y: 0 }, 0],
      [{ x: 1, y: 0 }, 0],
      [{ x: 0, y: 1 }, 2],
      [{ x: 1, y: 1 }, 3],
    ]);
  });
});

describe("collections", () => {
  it("counts arbitrary keys without object-property collisions", () => {
    const key = {};
    expect([...frequencies([key, key])]).toStrictEqual([[key, 2]]);
    expect(
      frequencies(["__proto__", "constructor", "__proto__"]).get("__proto__")
    ).toBe(2);
    expect(frequencies([]).size).toBe(0);
  });

  it("increments counts by positive, zero, and negative weights", () => {
    const counts = new Map<string, number>();
    increment(counts, "a");
    increment(counts, "a", 3);
    increment(counts, "a", -4);
    increment(counts, "b", 0);
    expect([...counts]).toStrictEqual([
      ["a", 0],
      ["b", 0],
    ]);
  });

  it("aggregates iterables with identities for empty input", () => {
    expect(sum(new Set([2, 3, 4]))).toBe(9);
    expect(product(new Set([2, 3, 4]))).toBe(24);
    expect(sum([])).toBe(0);
    expect(product([])).toBe(1);
  });

  it("compares maps independently of insertion order and distinguishes missing keys", () => {
    expect(
      mapsAreEqual(
        new Map([
          [1, "a"],
          [2, "b"],
        ]),
        new Map([
          [2, "b"],
          [1, "a"],
        ])
      )
    ).toBeTruthy();
    expect(
      mapsAreEqual(new Map([[1, undefined]]), new Map([[2, undefined]]))
    ).toBeFalsy();
    expect(mapsAreEqual(new Map([[1, "a"]]), new Map())).toBeFalsy();
  });

  it("merges map counts without mutating either source", () => {
    const base = new Map([["a", 2]]);
    const additions = new Map([
      ["a", -2],
      ["b", 3],
    ]);
    expect([...addMaps(base, additions)]).toStrictEqual([
      ["a", 0],
      ["b", 3],
    ]);
    expect([...base]).toStrictEqual([["a", 2]]);
    expect(additions.get("a")).toBe(-2);
  });
});

describe("sequences and combinations", () => {
  it("distinguishes unordered index pairs from adjacent pairs", () => {
    expect([...pairs([1, 2, 3])]).toStrictEqual([
      [1, 2],
      [1, 3],
      [2, 3],
    ]);
    expect([...pairs([1, 1])]).toStrictEqual([[1, 1]]);
    expect([...pairwise(new Set([1, 2, 3]))]).toStrictEqual([
      [1, 2],
      [2, 3],
    ]);
    expect([...pairs([])]).toStrictEqual([]);
    expect([...pairwise([1])]).toStrictEqual([]);
  });

  it("supports undefined as an element rather than an end marker", () => {
    expect([...pairwise([undefined, 1, undefined])]).toStrictEqual([
      [undefined, 1],
      [1, undefined],
    ]);
  });

  it("yields independent full overlapping windows", () => {
    const source = [1, 2, 3, 4];
    const result = [...windows(source, 3)];
    expect(result).toStrictEqual([
      [1, 2, 3],
      [2, 3, 4],
    ]);
    result[0][0] = 9;
    expect(source[0]).toBe(1);
    expect([...windows(source, 5)]).toStrictEqual([]);
    expect([...windows([], 1)]).toStrictEqual([]);
  });

  it.each([0, -1, 1.5])("rejects invalid window size %s", (size) => {
    expect(() => [...windows([1, 2], size)]).toThrow(RangeError);
  });

  it("selects combinations without replacement, including the empty selection", () => {
    expect([...combinations([1, 2, 3], 2)]).toStrictEqual([
      [1, 2],
      [1, 3],
      [2, 3],
    ]);
    expect([...combinations([], 0)]).toStrictEqual([[]]);
    expect([...combinations([1], 2)]).toStrictEqual([]);
    expect(() => [...combinations([1], -1)]).toThrow(RangeError);
  });

  it("yields Cartesian selections lazily in pool order", () => {
    const iterator = cartesianProduct([
      [1, 2],
      [3, 4],
    ]);
    expect(iterator.next().value).toStrictEqual([1, 3]);
    expect([...iterator]).toStrictEqual([
      [1, 4],
      [2, 3],
      [2, 4],
    ]);
    expect([...cartesianProduct([])]).toStrictEqual([[]]);
    expect([...cartesianProduct([[1], []])]).toStrictEqual([]);
    // There are 2^50 possibilities: asking for the first must not materialize them.
    expect(
      cartesianProduct(Array.from({ length: 50 }, () => [0, 1])).next().value
    ).toHaveLength(50);
  });

  it("drops by index and generates inclusive ranges", () => {
    expect(dropOne([1, 1, 2])).toStrictEqual([
      [1, 2],
      [1, 2],
      [1, 1],
    ]);
    expect(range(-1, 1)).toStrictEqual([-1, 0, 1]);
    expect(range(2, 1)).toStrictEqual([]);
  });

  it("preserves spaces when extracting characters", () => {
    expect(chars(" a \r\n")).toStrictEqual([" ", "a", " "]);
    expect(chars("a\nb")).toStrictEqual(["a", "\n", "b"]);
  });
});

describe("matrix operations", () => {
  const matrix = [
    [1, 2, 3],
    [4, 5, 6],
  ];

  it("transposes and rotates rectangular matrices", () => {
    expect(transpose(matrix)).toStrictEqual([
      [1, 4],
      [2, 5],
      [3, 6],
    ]);
    expect(rotateClockwise(matrix)).toStrictEqual([
      [4, 1],
      [5, 2],
      [6, 3],
    ]);
    expect(rotateCounterClockwise(matrix)).toStrictEqual([
      [3, 6],
      [2, 5],
      [1, 4],
    ]);
  });

  it("reflects without mutating source rows", () => {
    expect(flipHorizontal(matrix)).toStrictEqual([
      [3, 2, 1],
      [6, 5, 4],
    ]);
    expect(flipVertical(matrix)).toStrictEqual([
      [4, 5, 6],
      [1, 2, 3],
    ]);
    expect(matrix).toStrictEqual([
      [1, 2, 3],
      [4, 5, 6],
    ]);
  });

  it("satisfies inverse and full-turn identities", () => {
    expect(rotateCounterClockwise(rotateClockwise(matrix))).toStrictEqual(
      matrix
    );
    expect(
      rotateClockwise(rotateClockwise(rotateClockwise(rotateClockwise(matrix))))
    ).toStrictEqual(matrix);
    expect(transpose(transpose(matrix))).toStrictEqual(matrix);
  });

  it.each([
    transpose,
    rotateClockwise,
    rotateCounterClockwise,
    flipHorizontal,
    flipVertical,
  ])("handles empty input and rejects ragged matrices", (operation) => {
    expect(operation([])).toStrictEqual([]);
    expect(() => operation([[1], [2, 3]])).toThrow("equal lengths");
  });
});

describe("connected regions", () => {
  it("discovers disconnected equal values separately and never joins diagonals", () => {
    const grid = Grid.fromInput("ABA\nBBA");
    const regions = connectedRegions(grid).map((region) =>
      region.map(pointKey).sort()
    );
    expect(regions).toStrictEqual([
      ["0,0"],
      ["0,1", "1,0", "1,1"],
      ["2,0", "2,1"],
    ]);
    expect(new Set(regions.flat()).size).toBe(grid.rows * grid.cols);
  });

  it("supports an equivalence predicate and an empty grid", () => {
    expect(
      connectedRegions(
        new Grid([
          [1, 3, 2],
          [5, 7, 4],
        ]),
        (a, b) => a % 2 === b % 2
      ).map((r) => r.length)
    ).toStrictEqual([4, 2]);
    expect(connectedRegions(new Grid([]))).toStrictEqual([]);
  });

  it("handles a large single region without recursive flood fill", () => {
    expect(
      connectedRegions(new Grid([Array(10_000).fill("A")]))[0]
    ).toHaveLength(10_000);
  });
});

const key = (node: string) => node;

describe("graph traversal and path counts", () => {
  it("visits each reachable node once despite cycles and converging edges", () => {
    const graph: Record<string, string[]> = {
      a: ["b", "c"],
      b: ["a", "d"],
      c: ["d"],
      d: [],
    };
    expect(
      [...reachable<string>("a", (node) => graph[node], key)].sort()
    ).toStrictEqual(["a", "b", "c", "d"]);
  });

  it("counts converging paths without enumerating them", () => {
    const graph: Record<string, string[]> = {
      a: ["b", "c"],
      b: ["d"],
      c: ["d"],
      d: ["e"],
      e: [],
    };
    const expansions = new Map<string, number>();
    const next = (node: string) => {
      increment(expansions, node);
      return graph[node];
    };
    expect(countPaths<string>("a", next, (node) => node === "e", key)).toBe(2);
    expect(expansions.get("d")).toBe(1);
  });

  it("returns zero for dead ends and stops at terminal nodes", () => {
    expect(
      countPaths<string>(
        "a",
        () => [],
        (node) => node === "z",
        key
      )
    ).toBe(0);
    expect(
      countPaths<string>(
        "a",
        () => {
          throw new Error("should not expand");
        },
        () => true,
        key
      )
    ).toBe(1);
  });

  it("rejects nonterminal cycles explicitly", () => {
    expect(() =>
      countPaths<string>(
        "a",
        () => ["a"],
        () => false,
        key
      )
    ).toThrow("acyclic");
  });

  it("keeps distinct state at the same node separate", () => {
    interface Visit {
      node: string;
      allowed: boolean;
    }
    const next = (visit: Visit): Visit[] =>
      visit.node === "s"
        ? [
            { node: "end", allowed: false },
            { node: "end", allowed: true },
          ]
        : [];
    expect(
      countPaths(
        { node: "s", allowed: false },
        next,
        (visit) => visit.node === "end" && visit.allowed,
        (visit) => JSON.stringify(visit)
      )
    ).toBe(1);
  });
});

describe("FIFO queue", () => {
  it("preserves FIFO order across compaction and reuse", () => {
    const queue = new Queue<number>();
    for (let i = 0; i < 3000; i++) {
      queue.enqueue(i);
    }
    for (let i = 0; i < 3000; i++) {
      expect(queue.dequeue()).toBe(i);
    }
    expect(queue.size()).toBe(0);
    expect(queue.dequeue()).toBeUndefined();
    queue.enqueue(8);
    expect(queue.dequeue()).toBe(8);
  });

  it("copies initial storage and returns snapshots", () => {
    const initial = [1, 2];
    const queue = new Queue({ initialState: initial });
    initial.push(3);
    queue.getState().storage.push(4);
    expect(queue.size()).toBe(2);
    expect(queue.dequeue()).toBe(1);
    expect(queue.getState()).toStrictEqual({ size: 1, storage: [2] });
  });

  it("enforces capacity on active items", () => {
    const queue = new Queue({ capacity: 1, initialState: [1] });
    expect(() => queue.enqueue(2)).toThrow("capacity");
    queue.dequeue();
    queue.enqueue(2);
    expect(queue.dequeue()).toBe(2);
  });
});
