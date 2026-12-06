import { defineSolution, lines } from "@nbbaier/rudolph";

import { Grid } from "@/utils";

function parse(input: string): [number, number][] {
  const pairs: [number, number][] = [];
  for (const line of lines(input)) {
    const [from, to] = line.split("-");
    for (const n of to.split(",")) {
      pairs.push([Number.parseInt(from, 10), Number.parseInt(n, 10)]);
    }
  }
  return pairs;
}

function addNeighbor(
  from: number,
  to: number,
  map: Map<number, number[]>
): void {
  const neighbors = map.get(from);

  if (neighbors === undefined) {
    map.set(from, [to]);
  } else {
    neighbors.push(to);
  }
}

function p1(input: string): number | string {
  const instructions = parse(input);
  const adj = new Map<number, number[]>();

  for (const [from, to] of instructions) {
    addNeighbor(from, to, adj);
    addNeighbor(to, from, adj);
  }

  const side = Math.sqrt([...adj.keys()].length);
  const grid = Grid.fromDimensions(side, side, () => 0);
  const placed = new Set<number>();

  const topLeft = [...adj.entries()].find(
    ([_, neighbors]) => neighbors.length === 2
  );

  if (topLeft === undefined) {
    throw new Error("No top left found");
  }

  grid.set({ x: 0, y: 0 }, topLeft[0]);
  placed.add(topLeft[0]);

  for (let x = 1; x < side; x++) {
    const prevLight = grid.get({ x: x - 1, y: 0 });

    if (prevLight === undefined) {
      throw new Error("No prevLight found");
    }

    const nextLight = adj
      .get(prevLight)
      ?.find((l) => !placed.has(l) && adj.get(l)!.length <= 3);

    grid.set({ x, y: 0 }, nextLight!);
    placed.add(nextLight!);
  }

  //  // 5. Fill remaining rows (Row 1 to sideLength - 1) top-to-bottom
  //  FOR row from 1 to sideLength - 1:
  for (let y = 1; y < side; y++) {
    for (let x = 0; x < side; x++) {
      // aboveLight = grid[row - 1][col]
      const aboveLight = grid.get({ x, y: y - 1 });

      if (aboveLight === undefined) {
        throw new Error("No aboveLight found");
      }

      const belowLight = adj.get(aboveLight)?.find((l) => !placed.has(l));

      grid.set({ x, y }, belowLight!);
      placed.add(belowLight!);
    }
  }

  const mid = grid.get({ x: Math.floor(side / 2), y: Math.floor(side / 2) });
  if (mid === undefined) {
    throw new Error("No mid found");
  }

  return mid;
}

export default defineSolution({ p1 });
