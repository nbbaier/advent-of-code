import type { Cardinal, Diagonal, Direction } from "./utils/point";

export type { Cardinal, Direction, Point } from "./utils/point";
export type Velocity = Direction;
export interface Board {
  rows: number;
  cols: number;
}
export type DirectionSet = Partial<Record<Cardinal | Diagonal, Direction>>;
