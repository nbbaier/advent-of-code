import { defineSolution, charGrid } from "@nbbaier/rudolph";

import { rightTurnMap } from "@/constants";
import type { Cardinal, DirectionSet, Point } from "@/types";
import { pointToString } from "@/utils";

const moves: Omit<DirectionSet, "ur" | "dl" | "dr" | "ul"> = {
  r: { dx: 1, dy: 0 }, // Move right: increase x by 1
  l: { dx: -1, dy: 0 }, // Move left: decrease x by 1
  d: { dx: 0, dy: 1 }, // Move down: increase y by 1
  u: { dx: 0, dy: -1 }, // Move up: decrease y by 1
};

interface GuardState {
  position: Point;
  facing: Cardinal;
  visited: Point[];
}

interface Cell {
  coord: Point;
  obstacle: boolean;
  raw: string;
}

interface Lab {
  cells: Map<string, Cell>;
}

/**
 * Creates a Lab object from a given grid.
 *
 * @param {Object} param - The parameter object.
 * @param {string[][]} param.grid - A 2D array representing the grid of the lab.
 * @returns {Lab} The created Lab object.
 */
function createLab({ grid }: { grid: string[][] }): Lab {
  const lab: Lab = {
    cells: new Map<string, Cell>(),
  };
  for (let y = 0; y < grid.length; y++) {
    const row = grid[y];
    for (let x = 0; x < row.length; x++) {
      const key = `${x},${y}`;
      lab.cells.set(key, {
        coord: { x, y },
        obstacle: row[x] === "#",
        raw: row[x],
      });
    }
  }
  return lab;
}

/**
 * Initializes the guard's state in the lab.
 *
 * This function locates the starting position of the guard, which is marked by the "^" symbol
 * in the lab's cells. It then sets the guard's initial position, an empty list of visited cells,
 * and the initial facing direction to "up".
 *
 * @param {Lab} lab - The lab object containing the cells and their states.
 * @returns {GuardState} The initial state of the guard, including position, visited cells, and facing direction.
 */
function initializeGuard(lab: Lab): GuardState {
  const [key, _] = [...lab.cells.entries()].find(
    ([_, cell]) => cell.raw === "^"
  ) as [string, Cell];
  const [x, y] = key.split(",").map(Number);
  const startPoint = { x, y };
  return { position: startPoint, visited: [], facing: "u" };
}

/**
 * Simulates a guard taking a turn in the lab.
 *
 * @param guard - The current state of the guard.
 * @param lab - The current state of the lab.
 * @returns An object containing the updated guard state, lab state, and a boolean indicating if the guard is still on.
 *
 * The function handles three scenarios:
 * 1. If the guard would move off the lab, it updates the guard's visited cells and returns with `on` set to false.
 * 2. If the next cell is empty, it moves the guard forward, updates the visited cells, and returns with `on` set to true.
 * 3. If the guard hits an obstacle, it rotates the guard 90 degrees clockwise and returns with `on` set to true.
 *
 * @throws Will throw an error if the guard's facing direction is invalid.
 */
function takeTurn(
  guard: GuardState,
  lab: Lab
): {
  guard: GuardState;
  lab: Lab;
  on: boolean;
} {
  const startPoint = guard.position;
  const startKey = `${startPoint.x},${startPoint.y}`;
  const startCell = lab.cells.get(startKey) as Cell;
  const direction = moves[guard.facing as keyof typeof moves];

  if (!direction) {
    throw new Error(`Invalid facing direction: ${guard.facing}`);
  }

  const newPoint: Point = {
    x: startPoint.x + direction.dx,
    y: startPoint.y + direction.dy,
  };

  const newKey = pointToString(newPoint);
  const nextCell = lab.cells.get(newKey);

  if (nextCell === undefined) {
    guard.visited.push(startCell.coord);
    return { guard, lab, on: false };
  }

  if (!nextCell.obstacle) {
    guard.visited.push(startCell.coord);
    guard.position = newPoint;
    return { guard, lab, on: true };
  }

  guard.facing = rightTurnMap.get(guard.facing) as Cardinal;
  return { guard, lab, on: true };
}

function p1(input: string): number | string {
  const grid = charGrid(input);

  let labState = createLab({ grid });
  let guardState = initializeGuard(labState);
  let onState = true;

  while (onState) {
    const { lab, guard, on } = takeTurn(guardState, labState);
    labState = lab;
    guardState = guard;
    onState = on;
  }

  return new Set(guardState.visited.map((p) => pointToString(p))).size;
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });
