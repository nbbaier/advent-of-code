import { defineSolution, lines } from "@nbbaier/rudolph";

import { Grid, parsePointKey } from "@/utils";

const commandRegex =
  /(?<command>turn on|turn off|toggle) (?<start>\d+,\d+) through (?<end>\d+,\d+)/;

function p1(input: string): number | string {
  const commands = lines(input)
    .map((line) => commandRegex.exec(line)?.groups)
    .filter((g) => g !== undefined)
    .map((g) => ({ command: g.command, start: g.start, end: g.end }));

  const grid = Grid.fromDimensions(1000, 1000, () => false);

  for (const command of commands) {
    const startPoint = parsePointKey(command.start);
    const endPoint = parsePointKey(command.end);
    for (let y = startPoint.y; y <= endPoint.y; y++) {
      for (let x = startPoint.x; x <= endPoint.x; x++) {
        if (command.command === "turn on") {
          grid.set({ x, y }, true);
        } else if (command.command === "turn off") {
          grid.set({ x, y }, false);
        } else if (command.command === "toggle") {
          grid.set({ x, y }, !grid.get({ x, y }));
        }
      }
    }
  }

  return grid.findAll((v) => v).length;
}

function p2(input: string): number | string {
  const commands = lines(input)
    .map((line) => commandRegex.exec(line)?.groups)
    .filter((g) => g !== undefined)
    .map((g) => ({ command: g.command, start: g.start, end: g.end }));

  const grid = Grid.fromDimensions(1000, 1000, () => 0);

  for (const command of commands) {
    const startPoint = parsePointKey(command.start);
    const endPoint = parsePointKey(command.end);
    for (let y = startPoint.y; y <= endPoint.y; y++) {
      for (let x = startPoint.x; x <= endPoint.x; x++) {
        const point = { x, y };
        const value = grid.get(point) ?? 0;
        if (command.command === "turn on") {
          grid.set(point, value + 1);
        } else if (command.command === "turn off") {
          grid.set(point, Math.max(value - 1, 0));
        } else if (command.command === "toggle") {
          grid.set(point, value + 2);
        }
      }
    }
  }
  return grid
    .entries()
    .map(([point, value]) => value)
    .reduce((acc, curr) => acc + curr, 0);
}

export default defineSolution({ p1, p2 });
