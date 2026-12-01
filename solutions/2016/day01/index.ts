import { defineSolution } from "@nbbaier/rudolph";

import { arrowDirections, leftTurnMap, rightTurnMap } from "@/constants";
import type { Cardinal, Point } from "@/types";

const turns = { L: leftTurnMap, R: rightTurnMap } as const;

const headings: Record<Cardinal, string> = {
  u: "^",
  d: "v",
  r: ">",
  l: "<",
};

function p1(input: string): number | string {
  const instructions = input
    .trim()
    .split(/[,.\s]+/)
    .filter(Boolean);

  let facing: Cardinal = "u";
  let position: Point = { x: 0, y: 0 };

  for (const instruction of instructions) {
    const turn = instruction[0];
    if (turn !== "L" && turn !== "R") {
      throw new Error(`Unknown turn: ${turn}`);
    }

    const distance = Number.parseInt(instruction.slice(1), 10);
    const nextFacing = turns[turn].get(facing);
    if (!nextFacing) {
      throw new Error(`No turn from ${facing}`);
    }
    facing = nextFacing;

    const delta = arrowDirections.get(headings[facing]);
    if (!delta) {
      throw new Error(`No heading for ${facing}`);
    }
    const [dx, dy] = delta;
    position = {
      x: position.x + dx * distance,
      y: position.y + dy * distance,
    };
  }

  return Math.abs(position.x) + Math.abs(position.y);
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });
