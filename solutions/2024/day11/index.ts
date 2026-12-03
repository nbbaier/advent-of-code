import { defineSolution, ints } from "@nbbaier/rudolph";

function mutate(
  stone: number,
  steps: number,
  cache: Map<string, number>
): number {
  const cacheKey = `${stone}-${steps}`;

  if (cache.has(cacheKey)) {
    return cache.get(cacheKey) as number;
  }

  if (steps === 0) {
    return 1;
  }

  if (stone === 0) {
    const result: number = mutate(1, steps - 1, cache);
    cache.set(cacheKey, result);
    return result;
  }

  const str = stone.toString();
  const length = str.length;
  let result: number;

  if (length % 2 === 0) {
    const left = Number.parseInt(str.slice(0, length / 2), 10);
    const right = Number.parseInt(str.slice(length / 2), 10);
    result = mutate(left, steps - 1, cache) + mutate(right, steps - 1, cache);
  } else {
    result = mutate(stone * 2024, steps - 1, cache);
  }

  cache.set(cacheKey, result);
  return result;
}

function p1(input: string): number | string {
  const stones = ints(input);
  const cache = new Map<string, number>();
  return stones
    .map((stone) => mutate(stone, 25, cache))
    .reduce((a, v) => a + v, 0);
}

function p2(input: string): number | string {
  const stones = ints(input);
  const cache = new Map<string, number>();
  return stones
    .map((stone) => mutate(stone, 75, cache))
    .reduce((a, c) => a + c, 0);
}

export default defineSolution({ p1, p2 });
