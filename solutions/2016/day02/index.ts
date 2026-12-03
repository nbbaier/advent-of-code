import { charGrid, defineSolution, lines } from "@nbbaier/rudolph";

import { CARDINALS, chars, Grid, move } from "@/utils";
import type { Direction } from "@/utils";

const instructonDirections: Record<string, Direction> = {
  U: CARDINALS.u,
  D: CARDINALS.d,
  L: CARDINALS.l,
  R: CARDINALS.r,
};

function p1(input: string): number | string {
  const instructions = lines(input).map(chars);

  const KEYPAD = new Grid(
    charGrid(`1 2 3\n4 5 6\n7 8 9`).map((r) => r.filter((c) => c !== " "))
  );

  let position = { x: 1, y: 1 };
  const buttons: string[] = [];
  for (const instruction of instructions) {
    for (const direction of instruction) {
      const newPosition = move(position, instructonDirections[direction]);
      if (KEYPAD.inBounds(newPosition)) {
        position = newPosition;
      }
    }
    buttons.push(KEYPAD.get(position)!);
  }
  return Number.parseInt(buttons.join(""), 10);
}

function p2(input: string): number | string {
  const instructions = lines(input).map(chars);

  const keypadString = `1
  2 3 4
5 6 7 8 9
  A B C
    D
`;

  const baseKeypad = charGrid(keypadString).map((r) =>
    r.filter((c) => c !== " ")
  );

  const longestRow = Math.max(...baseKeypad.map((r) => r.length));
  const KEYPAD = new Grid(
    baseKeypad.map((r) => {
      const padding = (longestRow - r.length) / 2;
      return [...Array(padding).fill("."), ...r, ...Array(padding).fill(".")];
    })
  );

  let position = KEYPAD.findAll("5")[0];
  const buttons: string[] = [];

  for (const instruction of instructions) {
    for (const direction of instruction) {
      const newPosition = move(position, instructonDirections[direction]);
      if (KEYPAD.inBounds(newPosition) && KEYPAD.get(newPosition) !== ".") {
        position = newPosition;
      }
    }
    buttons.push(KEYPAD.get(position)!);
  }
  return buttons.join("");
}

export default defineSolution({ p1, p2 });
