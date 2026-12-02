import { charGrid } from "@nbbaier/rudolph";

import type { Point } from "@/types";
import { createGrid } from "@/utils";

export type Shape = Point[];

export interface Piece {
  id: string;
  size: number;
  shape: Shape;
  allowRotate?: boolean;
  allowFlip?: boolean;
}

function createShape(cells: string[][]): Shape {
  const points = [];
  for (let y = 0; y < cells.length; y++) {
    const row = cells[y];
    for (let x = 0; x < row.length; x++) {
      const value = row[x];
      if (value === "#") {
        points.push({ x, y });
      }
    }
  }
  return points;
}

function normalizeShape(shape: Shape): Shape {
  const minX = Math.min(...shape.map(({ x }) => x));
  const minY = Math.min(...shape.map(({ y }) => y));
  return shape
    .map(({ x, y }): Point => ({ x: x - minX, y: y - minY }))
    .sort(({ x: x1, y: y1 }, { x: x2, y: y2 }) => y1 - y2 || x1 - x2);
}

function getOrientations(piece: Piece): Shape[] {
  const seen = new Set<string>();
  const results: Shape[] = [];

  const current = piece.shape;
  const flips = piece.allowFlip ? [false, true] : [false];
  const rotations = piece.allowRotate ? 4 : 1;

  for (const flip of flips) {
    let base = flip
      ? current.map(({ x, y }): Point => ({ x: -x, y }))
      : current;
    for (let r = 0; r < rotations; r++) {
      const norm = normalizeShape(base);
      const key = JSON.stringify(norm);
      if (!seen.has(key)) {
        seen.add(key);
        results.push(norm);
      }
      // Rotate 90 degrees clockwise: (x, y) -> (-y, x)
      base = base.map(({ x, y }): Point => ({ x: -y, y: x }));
    }
  }
  return results;
}
