import { defineSolution, lines } from "@nbbaier/rudolph";

function rotate(
  pos: number,
  r: string
): { position: number; crossings: number } {
  const direction = r.at(0) === "R" ? 1 : -1;
  const shift = direction * Number(r.slice(1));
  const newPos = pos + (shift % 100);

  const crossings =
    (Math.abs(shift) - Math.abs(shift % 100)) / 100 +
    ((newPos < 0 || newPos > 100) && pos !== 0 ? 1 : 0);

  return newPos < 0
    ? { position: newPos + 100, crossings }
    : newPos >= 100
      ? { position: newPos - 100, crossings }
      : { position: newPos, crossings };
}

function p1(input: string): number | string {
  const rotations = lines(input);

  let currentPos = 50;
  let total = 0;

  for (const r of rotations) {
    const { position } = rotate(currentPos, r);
    currentPos = position;
    if (position === 0) {
      total += 1;
    }
  }

  return total;
}

function p2(input: string): number | string {
  const rotations = lines(input);

  let currentPos = 50;
  let total = 0;

  for (const r of rotations) {
    const { position, crossings } = rotate(currentPos, r);
    currentPos = position;
    if (position === 0) {
      total += 1;
    }
    total += crossings;
  }
  return total;
}
export default defineSolution({ p1, p2 });
