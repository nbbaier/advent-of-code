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
        const tailDirection = {
          dx: Math.sign(head.x - tail.x),
          dy: Math.sign(head.y - tail.y),
        };
        tail = move(tail, tailDirection, 1);
        visited.add(pointKey(tail));
      }
    }
  }
  return visited.size;
}

const createRope = (length: number) => {
  const rope = Array.from({ length }, () => ({ x: 0, y: 0 }));
  const visited = new Set<string>();
  visited.add(pointKey(rope[0]));
  return { rope, visited };
};

function p2(input: string): number | string {
  const moves = lines(input);
  const { rope, visited } = createRope(10);

  for (const m of moves) {
    const [dir, steps] = m.split(" ");

    for (let step = 0; step < Number(steps); step++) {
      rope[0] = move(rope[0], CARDINALS[dir.toLowerCase() as Cardinal], 1);

      for (let i = 1; i < rope.length; i++) {
        const ahead = rope[i - 1];
        const knot = rope[i];
        if (!adjacent(ahead, knot)) {
          rope[i] = move(knot, {
            dx: Math.sign(ahead.x - knot.x),
            dy: Math.sign(ahead.y - knot.y),
          });
        }
      }

      visited.add(pointKey(rope.at(-1)!));
    }
  }

  return visited.size;
}

export default defineSolution({ p1, p2 });
