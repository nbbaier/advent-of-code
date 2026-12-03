import { defineSolution, lines } from "@nbbaier/rudolph";

import { move, parsePointKey, pointKey } from "@/utils";
import type { Point } from "@/utils";

interface Vent {
  start: Point;
  end: Point;
}

function parse(input: string): Vent[] {
  return lines(input).map((vent) => {
    const [start, end] = vent.split(" -> ");
    return {
      start: parsePointKey(start),
      end: parsePointKey(end),
    };
  });
}

const isHorizontal = (vent: Vent): boolean => vent.start.y === vent.end.y;
const isVertical = (vent: Vent): boolean => vent.start.x === vent.end.x;
const isDiagonal = (vent: Vent): boolean =>
  vent.start.x !== vent.end.x && vent.start.y !== vent.end.y;

function p1(input: string): number | string {
  const vents = parse(input);
  const linePoints = new Map<string, number>();
  const horizontalVents = vents.filter(isHorizontal);
  const verticalVents = vents.filter(isVertical);

  for (const vent of horizontalVents) {
    const y = vent.start.y;
    const from = Math.min(vent.start.x, vent.end.x);
    const to = Math.max(vent.start.x, vent.end.x);
    for (let x = from; x <= to; x++) {
      const key = pointKey({ x, y });
      linePoints.set(key, (linePoints.get(key) ?? 0) + 1);
    }
  }

  for (const vent of verticalVents) {
    const x = vent.start.x;
    const from = Math.min(vent.start.y, vent.end.y);
    const to = Math.max(vent.start.y, vent.end.y);
    for (let y = from; y <= to; y++) {
      const key = pointKey({ x, y });
      linePoints.set(key, (linePoints.get(key) ?? 0) + 1);
    }
  }

  return [...linePoints.values()].filter((value) => value > 1).length;
}

function p2(input: string): number | string {
  const vents = parse(input);
  const linePoints = new Map<string, number>();
  const horizontalVents = vents.filter(isHorizontal);
  const verticalVents = vents.filter(isVertical);
  const diagonalVents = vents.filter(isDiagonal);

  for (const vent of horizontalVents) {
    const y = vent.start.y;
    const from = Math.min(vent.start.x, vent.end.x);
    const to = Math.max(vent.start.x, vent.end.x);
    for (let x = from; x <= to; x++) {
      const key = pointKey({ x, y });
      linePoints.set(key, (linePoints.get(key) ?? 0) + 1);
    }
  }

  for (const vent of verticalVents) {
    const x = vent.start.x;
    const from = Math.min(vent.start.y, vent.end.y);
    const to = Math.max(vent.start.y, vent.end.y);
    for (let y = from; y <= to; y++) {
      const key = pointKey({ x, y });
      linePoints.set(key, (linePoints.get(key) ?? 0) + 1);
    }
  }

  for (const vent of diagonalVents) {
    const steps = Math.abs(vent.end.x - vent.start.x);
    const direction = {
      dx: Math.sign(vent.end.x - vent.start.x),
      dy: Math.sign(vent.end.y - vent.start.y),
    };
    for (let i = 0; i <= steps; i++) {
      const key = pointKey(move(vent.start, direction, i));
      linePoints.set(key, (linePoints.get(key) ?? 0) + 1);
    }
  }
  return [...linePoints.values()].filter((value) => value > 1).length;
}

export default defineSolution({ p1, p2 });
