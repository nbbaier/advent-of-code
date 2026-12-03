import { defineSolution } from "@nbbaier/rudolph";
import { DefaultDictionary as DDict } from "typescript-collections";

import { leftTurnMap, rightTurnMap } from "@/constants";
import type { Cardinal, Point } from "@/types";
import { Grid, pointKey, manhattan, CARDINALS } from "@/utils";

function p1(input: string): number | string {
  const grid = Grid.fromInput(input);
  const startEntry = grid.findAll("S")[0];
  const endEntry = grid.findAll("E")[0];

  if (!startEntry || !endEntry) {
    throw new Error("Start point or end point not found in the grid");
  }
  grid.set(startEntry, ".");
  grid.set(endEntry, ".");

  const start = startEntry;
  const target = endEntry;

  const shortestPath = findShortestPath(start, target, grid, "r");

  return shortestPath ? shortestPath.score : 0;
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });

type State = [Point, Cardinal];

function smallestFScore(
  fScore: DDict<State, number>,
  openSet: Set<string>
): State {
  let smallestState = "";
  let smallest = Number.POSITIVE_INFINITY;

  for (const stateString of openSet) {
    const state = JSON.parse(stateString) as State;
    const score = fScore.getValue(state);
    if (score < smallest) {
      smallest = score;
      smallestState = stateString;
    }
  }

  openSet.delete(smallestState);
  return JSON.parse(smallestState) as State;
}

function rotationCost(from: Cardinal, to: Cardinal): number {
  if (from === to) {
    return 0;
  }
  if (leftTurnMap.get(from) === to || rightTurnMap.get(from) === to) {
    return 1000;
  }
  return 2000;
}

function getNextDirection(current: Point, neighor: Point) {
  return (Object.keys(CARDINALS) as Cardinal[]).find((label) => {
    const { dx, dy } = CARDINALS[label];
    return neighor.x - current.x === dx && neighor.y - current.y === dy;
  })!;
}

function findShortestPath(
  start: Point,
  target: Point,
  grid: Grid,
  direction: Cardinal
): { path: State[]; score: number } | undefined {
  const openSet = new Set<string>();
  openSet.add(JSON.stringify([start, direction]));
  const cameFrom = new Map<string, string>();

  const gScore = new DDict<State, number>(
    () => Number.POSITIVE_INFINITY,
    JSON.stringify
  );
  const fScore = new DDict<State, number>(
    () => Number.POSITIVE_INFINITY,
    JSON.stringify
  );

  gScore.setValue([start, direction], 0);
  fScore.setValue([start, direction], manhattan(start, target));
  while (openSet.size > 0) {
    const [current, direction] = smallestFScore(fScore, openSet);
    if (JSON.stringify(current) === JSON.stringify(target)) {
      const score = gScore.getValue([current, direction]);

      return {
        path: [
          ...reconstructPath(cameFrom, [current, direction]),
          [current, direction],
        ],
        score,
      };
    }
    const path = reconstructPath(cameFrom, [current, direction]);
    for (const neighbor of getValidNeighbors(current, grid, path)) {
      const nextDirection = getNextDirection(current, neighbor);
      const tentativeGScore =
        gScore.getValue([current, direction]) +
        1 +
        rotationCost(direction, nextDirection);

      if (tentativeGScore < gScore.getValue([neighbor, nextDirection])) {
        cameFrom.set(
          JSON.stringify([neighbor, nextDirection]),
          JSON.stringify([current, direction])
        );
        gScore.setValue([neighbor, nextDirection], tentativeGScore);
        fScore.setValue(
          [neighbor, nextDirection],
          tentativeGScore + manhattan(neighbor, target)
        );
        openSet.add(JSON.stringify([neighbor, nextDirection]));
      }
    }
  }

  return undefined;
}

function reconstructPath(cameFrom: Map<string, string>, _item: State): State[] {
  const path: State[] = [];
  let item = _item;

  while (cameFrom.has(JSON.stringify(item))) {
    const nextItem = cameFrom.get(JSON.stringify(item));
    if (nextItem) {
      item = JSON.parse(nextItem);
    } else {
      break;
    }
    path.push(item);
  }

  return path.reverse();
}

function getValidNeighbors(current: Point, grid: Grid, path: State[]): Point[] {
  const adjacent = grid.neighbors(current);
  const _path = path.map(([coord, _]) => coord);

  return adjacent.filter((neighbor) => {
    const value = grid.get(neighbor);
    return (
      value === "." && !_path.some((p) => pointKey(p) === pointKey(neighbor))
    );
  });
}
