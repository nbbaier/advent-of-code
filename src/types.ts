import type { Direction } from "./utils/point";

export type { Cardinal, Point } from "./utils/point";
export type Velocity = Direction;
export interface Board {
  rows: number;
  cols: number;
}
