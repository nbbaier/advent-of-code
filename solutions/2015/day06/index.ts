import { defineSolution, lines } from "@nbbaier/rudolph";

import { Grid, parsePointKey } from "@/utils";

const commandRegex =
  /(?<command>turn on|turn off|toggle) (?<start>\d+,\d+) through (?<end>\d+,\d+)/;

function applyCommand(
  command: string,
  start: string,
  end: string,
  grid: Grid<boolean>
) {
  const startPoint = parsePointKey(start);
  const endPoint = parsePointKey(end);
  for (let y = startPoint.y; y <= endPoint.y; y++) {
    for (let x = startPoint.x; x <= endPoint.x; x++) {
      if (command === "turn on") {
        grid.set({ x, y }, true);
      } else if (command === "turn off") {
        grid.set({ x, y }, false);
      } else if (command === "toggle") {
        grid.set({ x, y }, !grid.get({ x, y }));
      }
    }
  }
}

function p1(input: string): number | string {
  const commands = lines(input)
    .map((line) => commandRegex.exec(line)?.groups)
    .filter((g) => g !== undefined)
    .map((g) => ({ command: g.command, start: g.start, end: g.end }));

  const base = Array.from({ length: 1000 }, () =>
    Array.from({ length: 1000 }, () => false)
  );

  const grid = new Grid(base);

  for (const command of commands) {
    applyCommand(command.command, command.start, command.end, grid);
  }

  console.log(grid.findAll(true).length);
  return 0;
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });
