/** Grid coordinates: x is the column; y increases downward. */
export interface Point {
  x: number;
  y: number;
}

export interface Direction {
  dx: number;
  dy: number;
}

export type Cardinal = "u" | "r" | "d" | "l";

export type Diagonal = "ur" | "dr" | "dl" | "ul";

export const CARDINALS = {
  u: { dx: 0, dy: -1 },
  d: { dx: 0, dy: 1 },
  r: { dx: 1, dy: 0 },
  l: { dx: -1, dy: 0 },
} as const satisfies Record<Cardinal, Direction>;

export const DIAGONALS = {
  ul: { dx: -1, dy: -1 },
  ur: { dx: 1, dy: -1 },
  dl: { dx: -1, dy: 1 },
  dr: { dx: 1, dy: 1 },
} as const satisfies Record<Diagonal, Direction>;

export function move(point: Point, direction: Direction, steps = 1): Point {
  return {
    x: point.x + direction.dx * steps,
    y: point.y + direction.dy * steps,
  };
}

export function pointKey(point: Point): string {
  return `${point.x},${point.y}`;
}

export function parsePointKey(key: string): Point {
  const [x, y] = key.split(",").map(Number);
  return { x, y };
}
/** Adjacent coordinates, without checking bounds. Cardinal order: up, down, right, left. */

export function neighbors(point: Point, diagonal = false): Point[] {
  const directions = diagonal
    ? [...Object.values(CARDINALS), ...Object.values(DIAGONALS)]
    : Object.values(CARDINALS);
  return directions.map((direction) => move(point, direction));
}

export function turn(facing: Cardinal, rotation: "L" | "R"): Cardinal {
  const order: Cardinal[] = ["u", "r", "d", "l"];
  return order[(order.indexOf(facing) + (rotation === "R" ? 1 : 3)) % 4];
}

const ORIGIN: Point = { x: 0, y: 0 };
export function manhattan(a: Point, b: Point = ORIGIN): number {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

export function inBounds(point: Point, rows: number, cols: number): boolean {
  return (
    Number.isInteger(point.x) &&
    Number.isInteger(point.y) &&
    point.x >= 0 &&
    point.x < cols &&
    point.y >= 0 &&
    point.y < rows
  );
}
