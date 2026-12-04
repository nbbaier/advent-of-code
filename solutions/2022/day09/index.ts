import { defineSolution, lines } from "@nbbaier/rudolph";

import { move, pointKey, CARDINALS, neighbors } from "@/utils";
import type { Cardinal, Point } from "@/utils/point";

const adjacent = (head: Point, tail: Point) =>
  neighbors(head, true).some((n) => n.x === tail.x && n.y === tail.y);

function p1(input: string): number | string {
  const moves = lines(input);
  const start: Point = { x: 0, y: 0 };
  const visited = new Set<string>();
  visited.add(pointKey(start));

  let head = start;
  let tail = start;

  for (const m of moves) {
    const [dir, steps] = m.split(" ");

    for (let i = 0; i < Number(steps); i++) {
      head = move(head, CARDINALS[dir.toLowerCase() as Cardinal], 1);

      if (!adjacent(head, tail)) {
        tail = move(tail, CARDINALS[dir.toLowerCase() as Cardinal], 1);
        visited.add(pointKey(tail));
      }
    }
  }
  return visited.size + 1;
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });
