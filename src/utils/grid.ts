import { charGrid } from "@nbbaier/rudolph";

import type { Point } from "@/types";

function toPointMap(
  cells: string[][],
  fn: (cell: string) => boolean
): Map<string, string> {
  const grid = new Map<string, string>();

  for (let y = 0; y < cells.length; y++) {
    const row = cells[y];
    for (let x = 0; x < row.length; x++) {
      const value = row[x];
      if (fn(value)) {
        grid.set(`${x},${y}`, value);
      }
    }
  }

  return grid;
}

export function createGrid(
  input: string,
  fn: (cell: string) => boolean = (_cell) => true
): Map<string, string> {
  return toPointMap(charGrid(input), fn);
}

export class Grid {
  data: string;
  points: Map<string, string>;
  rows: number;
  cols: number;

  constructor(input: string) {
    const cells = charGrid(input);
    this.data = input;
    this.points = toPointMap(cells, () => true);
    this.rows = cells.length;
    this.cols = cells[0]?.length ?? 0;
  }

  clone(): Grid {
    const cloned = new Grid(this.data);
    cloned.points = new Map(this.points);
    return cloned;
  }

  private stringToPoint(key: string): Point {
    return { x: Number(key.split(",")[0]), y: Number(key.split(",")[1]) };
  }

  private pointToString(point: Point): string {
    return `${point.x},${point.y}`;
  }

  getPointValue(point: string | Point): string | undefined {
    if (typeof point === "string") {
      return this.points.get(point);
    }
    return this.points.get(this.pointToString(point));
  }

  getPointsWithValue(value: string): string[] {
    return [...this.points.entries()]
      .filter(([_, v]) => v === value)
      .map(([key]) => key);
  }

  updatePointValue(point: string, value: string): void {
    if (this.points.get(point)) {
      this.points.set(point, value);
    }
  }

  checkOutOfBounds(point: string, rows: number, cols: number): boolean {
    const { x, y } = this.stringToPoint(point);
    return x < 0 || x >= cols || y < 0 || y >= rows;
  }

  getNeighbors(point: string, diagonal: boolean = false): string[] {
    const current = this.stringToPoint(point);
    const directions = diagonal
      ? [
          [-1, -1],
          [0, -1],
          [1, -1],
          [-1, 0],
          [1, 0],
          [-1, 1],
          [0, 1],
          [1, 1],
        ]
      : [
          [0, -1],
          [0, 1],
          [1, 0],
          [-1, 0],
        ];

    return directions
      .map(([dx, dy]) => ({
        x: current.x + dx,
        y: current.y + dy,
      }))
      .map((p) => this.pointToString(p));
  }
}
