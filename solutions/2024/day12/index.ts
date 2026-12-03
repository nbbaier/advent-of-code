import { defineSolution } from "@nbbaier/rudolph";

import { CARDINALS, connectedRegions, Grid, pointKey } from "@/utils";

function getCoordinates(side: string, direction: "h" | "v") {
  const cleanSide = side.replaceAll(/\(|\)/g, "");
  const [_, end] = cleanSide.split(" | ");
  const [x, y] = end.split(",");
  if (direction === "h") {
    return Number(y);
  }

  return Number(x);
}

function sortSegments(segments: Set<string>): {
  hSegments: Set<string>;
  vSegments: Set<string>;
} {
  const hSegments = new Set<string>();
  const vSegments = new Set<string>();

  for (const segment of segments) {
    const [start, end] = segment.replaceAll(/\(|\)/g, "").split(" | ");
    const [startX, _startY] = start.split(",").map(Number);
    const [endX, _endY] = end.split(",").map(Number);
    const isHorizontal = startX === endX;
    if (isHorizontal) {
      hSegments.add(segment);
    } else {
      vSegments.add(segment);
    }
  }

  return { hSegments, vSegments };
}

function isStraight(region: string[]) {
  const xDim = new Set<number>();
  const yDim = new Set<number>();

  for (const square of region) {
    const [x, y] = square.split(",").map(Number);
    xDim.add(x);
    yDim.add(y);
  }

  return xDim.size === 1 || yDim.size === 1;
}

function createSideCount(segments: Set<string>, direction: "h" | "v") {
  let sideCount = 0;

  const coords = [
    ...new Set([...segments].map((seg) => getCoordinates(seg, direction))),
  ];

  const toProcess = createProcessableSides(segments, coords, direction);

  const sides = createSides(
    toProcess,
    direction === "h" ? { dx: 1, dy: 0 } : { dx: 0, dy: 1 }
  );
  sideCount += sides.length;

  return { sideCount, direction };
}

function createProcessableSides(
  segments: Set<string>,
  coords: number[],
  direction: "h" | "v"
) {
  const allToProcess = []; // Store all toProcess results
  for (const value of coords) {
    const toProcess = [...segments]
      .map((side) => {
        const [start, end] = side
          .replaceAll(/\(|\)/g, "")
          .split(" | ")
          .map((s) => ({
            x: Number(s.split(",")[0]),
            y: Number(s.split(",")[1]),
          }));
        return { start, end };
      })
      .filter((s) =>
        direction === "h" ? s.end.y === value : s.end.x === value
      )
      .sort((a, b) =>
        direction === "h" ? a.start.x - b.start.x : a.start.y - b.start.y
      );
    allToProcess.push(...toProcess); // Collect toProcess results
  }

  return allToProcess; // Return the collected results
}

function createSides(
  toProcess: {
    start: { x: number; y: number };
    end: { x: number; y: number };
  }[],
  dir: { dx: number; dy: number }
): (typeof toProcess)[] {
  const visited = new Set<string>();
  const sides: (typeof toProcess)[] = [];

  for (let i = 0; i < toProcess.length; i++) {
    const nodeKey = JSON.stringify(toProcess[i]);
    if (visited.has(nodeKey)) {
      continue;
    }

    const currentSide: typeof toProcess = [];
    let currentIndex = i;

    while (currentIndex < toProcess.length) {
      const current = toProcess[currentIndex];
      const currentKey = JSON.stringify(current);

      if (visited.has(currentKey)) {
        break;
      }

      currentSide.push(current);
      visited.add(currentKey);

      const next = toProcess.find(
        (seg) =>
          seg.start.x === current.start.x + dir.dx &&
          seg.start.y === current.start.y + dir.dy &&
          seg.end.x === current.end.x + dir.dx &&
          seg.end.y === current.end.y + dir.dy
      );

      if (next) {
        currentIndex = toProcess.findIndex(
          (seg) => JSON.stringify(seg) === JSON.stringify(next)
        );
      } else {
        break;
      }
    }

    if (currentSide.length > 0) {
      sides.push(currentSide);
    }
  }

  return sides;
}

function getPerimeterSegments(region: string[]): Set<string> {
  const segments = new Set<string>();
  const members = new Set(region);

  for (const square of region) {
    const [x, y] = square.split(",").map(Number);

    for (const dir of Object.values(CARDINALS)) {
      const adjX = x + dir.dx;
      const adjY = y + dir.dy;

      if (!members.has(`${adjX},${adjY}`)) {
        segments.add(`(${x},${y}) | (${adjX},${adjY})`);
      }
    }
  }

  return segments;
}

function solve(input: string, countSides: boolean): number {
  const grid = Grid.fromInput(input);
  return connectedRegions(grid).reduce((total, points) => {
    const region = points.map(pointKey).sort();
    const area = region.length;
    const segments = getPerimeterSegments(region);
    let measure = segments.size;
    if (countSides) {
      if (area <= 2 || isStraight(region)) {
        measure = 4;
      } else {
        const { vSegments, hSegments } = sortSegments(segments);
        measure =
          createSideCount(hSegments, "h").sideCount +
          createSideCount(vSegments, "v").sideCount;
      }
    }
    return total + area * measure;
  }, 0);
}
export default defineSolution({
  p1: (input) => solve(input, false),
  p2: (input) => solve(input, true),
});
