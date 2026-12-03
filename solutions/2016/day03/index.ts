import { defineSolution, ints, lines } from "@nbbaier/rudolph";

import { subarray, transpose } from "@/utils";

const isValidTriangle = ([a, b, c]: [number, number, number]): boolean =>
  a + b > c && a + c > b && b + c > a;

function p1(input: string): number | string {
  const triangles = lines(input).map(ints) as [number, number, number][];
  return triangles.filter((t) => isValidTriangle(t)).length;
}

function p2(input: string): number | string {
  const matrix = lines(input).map(ints);
  const triangles = transpose(matrix).flatMap(
    (r) => subarray(r, 3) as [number, number, number][]
  );
  return triangles.filter((t) => isValidTriangle(t)).length;
}

export default defineSolution({ p1, p2 });
