import { defineSolution, lines } from "@nbbaier/rudolph";

function p1(input: string): number | string {
  const barcodes = lines(input);
  let total = 0;
  for (const barcode of barcodes) {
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
        total += p;
        break;
      }
    }
  }
  return total;
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });
