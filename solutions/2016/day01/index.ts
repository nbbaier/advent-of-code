import { defineSolution } from "@nbbaier/rudolph";

import { CARDINALS, manhattan, move, turn } from "@/utils";
import type { Cardinal } from "@/utils";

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
function p2(_input: string): number {
  return 0;
}
export default defineSolution({ p1, p2 });
