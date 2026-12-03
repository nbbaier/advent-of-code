import { blocks, defineSolution } from "@nbbaier/rudolph";

import { arrowDirections as directions } from "@/constants";
import { chars, Grid, pointKey } from "@/utils";

type Board = Map<string, string>;

function _drawBoard(board: Board): string {
  const result = Array(8)
    .fill("")
    .map(() => Array(8).fill(""));

  for (const [coords, value] of [...board.entries()]) {
    const [x, y] = coords.split(",").map(Number);
    result[y][x] = value;
  }
  return result.map((line) => line.join("")).join("\n");
}

function getGPS(board: Board) {
  return [...board.entries()]
    .filter((cell) => cell[1] === "O")
    .map(([coords, _]) => coords.split(",").map(Number))
    .map(([x, y]) => x + y * 100);
}

function moveRobot(
  robot: number[],
  board: Board,
  dir: string
): { robot: number[]; board: Board } {
  const [dx, dy] = directions.get(dir) as number[];
  const [newX, newY] = [robot[0] + dx, robot[1] + dy];
  const oldKey = `${robot[0]},${robot[1]}`;
  const newKey = `${newX},${newY}`;

  function canMoveChain(
    x: number,
    y: number,
    visited = new Set<string>()
  ): boolean {
    const key = `${x},${y}`;
    if (visited.has(key)) {
      return false;
    }
    visited.add(key);

    const space = board.get(key);

    if (space === "." || space === undefined) {
      return true;
    }

    if (space === "#") {
      return false;
    }

    if (space === "O") {
      return canMoveChain(x + dx, y + dy, visited);
    }
    return true;
  }

  if (!canMoveChain(newX, newY)) {
    return { robot, board };
  }

  function moveChain(x: number, y: number, visited = new Set<string>()): void {
    const key = `${x},${y}`;
    if (visited.has(key)) {
      return;
    }
    visited.add(key);

    const space = board.get(key);
    if (space === "O") {
      moveChain(x + dx, y + dy, visited);

      board.set(`${x + dx},${y + dy}`, "O");
      board.set(key, ".");
    }
  }

  if (board.get(newKey) === "O") {
    moveChain(newX, newY);
  }

  board.set(newKey, "@");
  board.set(oldKey, ".");

  return { robot: [newX, newY], board };
}

function p1(input: string): number | string {
  const [g, s] = blocks(input);
  const sequence = chars(s.replaceAll("\n", ""));
  let board = new Map(
    [...Grid.fromInput(g).entries()].map(([point, value]) => [
      pointKey(point),
      value,
    ])
  );
  const robotKey = [...board.entries()].find(([, type]) => type === "@")?.[0];
  let robot = robotKey?.split(",").map(Number) ?? [0, 0];

  for (const instruction of sequence) {
    const { robot: r, board: b } = moveRobot(robot, board, instruction);
    robot = r;
    board = b;
  }

  return getGPS(board).reduce((a, c) => a + c, 0);
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });
