import { CARDINALS, turn } from "./utils/point";
import type { Cardinal } from "./utils/point";

export const arrowDirections = new Map<string, [number, number]>(
  (
    [
      ["^", "u"],
      ["v", "d"],
      [">", "r"],
      ["<", "l"],
    ] as const
  ).map(([arrow, label]) => {
    const { dx, dy } = CARDINALS[label];
    return [arrow, [dx, dy]];
  })
);

export const rightTurnMap = new Map<Cardinal, Cardinal>(
  (Object.keys(CARDINALS) as Cardinal[]).map((facing) => [
    facing,
    turn(facing, "R"),
  ])
);

export const leftTurnMap = new Map<Cardinal, Cardinal>(
  (Object.keys(CARDINALS) as Cardinal[]).map((facing) => [
    facing,
    turn(facing, "L"),
  ])
);
