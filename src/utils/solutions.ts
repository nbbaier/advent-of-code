import { lines } from "@nbbaier/rudolph";

import type { Point } from "@/types";

const TRAILING_NEWLINES = /(?:\r?\n)+$/;

/**
 * Generates an array of arrays, each missing one element from the original array.
 *
 * @template T - The type of elements in the array.
 * @param {T[]} arr - The input array.
 * @returns {T[][]} An array of arrays, each with one element removed from the original array.
 */
export function dropOne<T>(arr: T[]): T[][] {
  return arr.map((_, index) =>
    arr.filter((_, filterIndex) => filterIndex !== index)
  );
}

/**
 * Returns the middle index of an array. If the array is empty, returns null.
 *
 * @template T - The type of elements in the array.
 * @param {T[]} arr - The array to find the middle index of.
 * @returns {number | null} The middle index of the array, or null if the array is empty.
 */
export function getMiddleIndex<T>(arr: T[]): number | null {
  if (arr.length === 0) {
    return null;
  }
  return Math.floor(arr.length / 2);
}

/**
 * Checks if an array contains an object matching specific keys.
 *
 * @template T - The type of objects in the array.
 * @param arr - The array to search.
 * @param obj - The object to find.
 * @param keys - The keys to compare (defaults to all keys of obj).
 * @returns True if a matching object is found.
 */
export function includesObject<T extends object>(
  arr: T[],
  obj: T,
  keys: (keyof T)[] = Object.keys(obj) as (keyof T)[]
): boolean {
  return arr.some((item) => keys.every((key) => item[key] === obj[key]));
}

/**
 * Generates an array of numbers from start to end.
 *
 * @param {number} start - The starting number.
 * @param {number} end - The ending number.
 * @returns {number[]} An array of numbers from start to end.
 */
export function range(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

/**
 * Checks if a string is a repeated substring.
 *
 * @param {string} s - The string to check.
 * @returns {boolean} True if the string is a repeated substring.
 */
export function repeatedSubstring(s: string): boolean {
  return (s + s).slice(1, -1).includes(s);
}

/**
 * Checks if the given coordinates (x, y) are out of the bounds of a grid.
 *
 * @param x - The x-coordinate to check.
 * @param y - The y-coordinate to check.
 * @param rows - The number of rows in the grid.
 * @param cols - The number of columns in the grid.
 * @returns {boolean} `true` if the coordinates are out of bounds, `false` otherwise.
 */
export function checkOutOfBounds(
  x: number,
  y: number,
  rows: number,
  cols: number
): boolean {
  return x < 0 || x >= cols || y < 0 || y >= rows;
}

export function getNeighbors(
  current: Point,
  diagonal: boolean = false
): Point[] {
  const directions = diagonal
    ? [
        [-1, -1],
        [0, -1],
        [1, -1],
        [-1, 0],
        [1, 0],
        [-1, 1],
        [0, 1],
        [1, 1],
      ]
    : [
        [0, -1],
        [0, 1],
        [1, 0],
        [-1, 0],
      ];

  return directions.map(([dx, dy]) => ({
    x: current.x + dx,
    y: current.y + dy,
  }));
}

export function inputToArray<T>(input: string, cb: (s: string) => T): T[] {
  return lines(input).map(cb);
}

export function* createPairs<T>(arr: T[]): Generator<[T, T]> {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      yield [arr[i], arr[j]];
    }
  }
}

/**
 * Creates an iterator that returns consecutive, overlapping pairs from an iterable.
 *
 * @param {Iterable<T>} iterable - The input array or iterable to pair up.
 * @returns A generator that yields [T, T] tuples (arrays).
 */
export function* pairwise<T>(iterable: Iterable<T>): Generator<[T, T]> {
  const iterator = iterable[Symbol.iterator]();
  let prev = iterator.next();

  if (prev.done) {
    // If the input is empty, return immediately
    return;
  }

  let curr = iterator.next();
  while (!curr.done) {
    // Yield the pair of [previous, current]
    yield [prev.value, curr.value];

    // Shift values for the next iteration
    prev = curr;
    curr = iterator.next();
  }
}

export function chars(input: string) {
  const body = input.replace(TRAILING_NEWLINES, "");
  return body.split("");
}

export function counts<T extends string | number | symbol>(
  items: readonly T[]
): Record<T, number> {
  return items.reduce(
    (acc, item) => {
      acc[item] = (acc[item] || 0) + 1;
      return acc;
    },
    {} as Record<T, number>
  );
}
