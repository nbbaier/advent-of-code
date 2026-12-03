import { defineSolution } from "@nbbaier/rudolph";

import { CARDINALS, manhattan, move, pointKey, turn } from "@/utils";
import type { Cardinal, Point } from "@/utils";

function p1(input: string): number {
  const instructions = input
    .trim()
    .split(/[,.\s]+/)
    .filter(Boolean);
  let facing: Cardinal = "u";
  let position = { x: 0, y: 0 };
  for (const instruction of instructions) {
    const rotation = instruction[0];
    if (rotation !== "L" && rotation !== "R") {
      throw new Error(`Unknown turn: ${rotation}`);
    }
    facing = turn(facing, rotation);
    position = move(
      position,
      CARDINALS[facing],
      Number.parseInt(instruction.slice(1), 10)
    );
  }
  return manhattan(position);
}
function p2(input: string): number {
  const instructions = input
    .trim()
    .split(/[,.\s]+/)
    .filter(Boolean);

  let facing: Cardinal = "u";
  let position: Point = { x: 0, y: 0 };
  const visited = new Set<string>([pointKey(position)]);

  for (const instruction of instructions) {
    const rotation = instruction[0];
    if (rotation !== "L" && rotation !== "R") {
      throw new Error(`Unknown turn: ${rotation}`);
    }
    facing = turn(facing, rotation);
    const steps = Number.parseInt(instruction.slice(1), 10);

    for (let i = 0; i < steps; i++) {
      position = move(position, CARDINALS[facing]);
      const positionKey = pointKey(position);

      if (visited.has(positionKey)) {
        return manhattan(position);
      }
      visited.add(positionKey);
    }
  }

  throw new Error("No location visited twice");
}
export default defineSolution({ p1, p2 });
