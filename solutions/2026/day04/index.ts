import { defineSolution, lines } from "@nbbaier/rudolph";

function getInstruction(barcode: string): number {
  const colors = barcode.split("");
  for (let p = 1; p <= colors.length; p++) {
    let validP = true;
    const seen = new Map<number, string>();
    for (let i = 0; i < colors.length; i++) {
      if (colors[i] !== "?") {
        if (seen.has(i % p) && seen.get(i % p) !== colors[i]) {
          validP = false;
          break;
        }
        seen.set(i % p, colors[i]);
      }
    }
    if (validP) {
      return p;
    }
  }
  return 0;
}

function p1(input: string): number | string {
  return lines(input)
    .map(getInstruction)
    .reduce((a, b) => a + b, 0);
}

function p2(input: string): number | string {
  const barcode = input.trim().replaceAll("\n", "");
  return getInstruction(barcode);
}

export default defineSolution({ p1, p2 });
