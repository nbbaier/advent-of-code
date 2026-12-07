import { charGrid } from "@nbbaier/rudolph";

import { inBounds, neighbors } from "./point";
import type { Point } from "./point";

/** A rectangular grid. Rows are copied; object-valued cells retain their identity. */
export class Grid<T = string> {
  readonly rows: number;
  readonly cols: number;
  private readonly cells: T[][];

  constructor(cells: readonly (readonly T[])[]) {
    this.rows = cells.length;
    this.cols = cells[0]?.length ?? 0;
    if (cells.some((row) => row.length !== this.cols)) {
      throw new Error("Grid rows must have equal lengths");
    }
    this.cells = cells.map((row) => [...row]);
  }

  static fromInput(input: string): Grid<string> {
    return new Grid(charGrid(input));
  }

  static fromDimensions<T>(rows: number, cols: number, fn: () => T): Grid<T> {
    return new Grid(
      Array.from({ length: rows }, () => Array.from({ length: cols }, fn))
    );
  }

  inBounds(point: Point): boolean {
    return inBounds(point, this.rows, this.cols);
  }

  get(point: Point): T | undefined {
    return this.inBounds(point) ? this.cells[point.y][point.x] : undefined;
  }

  /** Setting a cell outside the grid is an error. */
  set(point: Point, value: T): void {
    if (!this.inBounds(point)) {
      throw new RangeError("Point is outside the grid");
    }
    this.cells[point.y][point.x] = value;
  }

  /** Only in-bounds neighbors, unlike the standalone coordinate helper. */
  neighbors(point: Point, diagonal = false): Point[] {
    return neighbors(point, diagonal).filter((p) => this.inBounds(p));
  }

  getCells(): T[][] {
    return this.cells;
  }

  getPoints(): Point[] {
    return this.cells.flatMap((row, y) => row.map((_, x) => ({ x, y })));
  }

  getCellMap(): Map<Point, T> {
    return new Map(this.entries());
  }

  *entries(): Generator<[Point, T]> {
    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < this.cols; x++) {
        yield [{ x, y }, this.cells[y][x]];
      }
    }
  }

  findAll(predicate: (value: T) => boolean): Point[] {
    return [...this.entries()]
      .filter(([, cell]) => predicate(cell))
      .map(([point]) => point);
  }

  draw(sep: string = ""): string {
    return this.cells.map((row) => row.join(sep)).join("\n");
  }

  clone(): Grid<T> {
    return new Grid(this.cells);
  }
}
