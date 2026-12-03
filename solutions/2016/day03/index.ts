import { defineSolution, ints, lines } from "@nbbaier/rudolph";

function p1(input: string): number | string {
  const triangles = lines(input)
    .map(ints)
    .map(([a, b, c]) => ({ a, b, c }));

  let validTriangles = 0;
  for (const triangle of triangles) {
    if (
      triangle.a + triangle.b > triangle.c &&
      triangle.a + triangle.c > triangle.b &&
      triangle.b + triangle.c > triangle.a
    ) {
      validTriangles++;
    }
  }
  return validTriangles;
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });
