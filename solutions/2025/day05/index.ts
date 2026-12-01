import { blocks, defineSolution, ints, lines } from "@nbbaier/rudolph";

function mergeRanges(ranges: number[][]): number[][] {
  if (ranges.length === 0) {
    return [];
  }
  const sorted = ranges.sort((a, b) => a[0] - b[0]);
  const merged: [number, number][] = [];
  for (const [start, end] of sorted) {
    const last = merged.at(-1);
    if (last && start <= last[1] + 1) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }

  return merged;
}

function p1(input: string): number | string {
  const [rangeStrings, ingredients] = blocks(input).map(lines);

  const ranges = rangeStrings.map(ints);
  const fresh = ingredients.map((i) => {
    const n = Number(i);
    return ranges.map((r) => n >= r[0] && n <= r[1]).some(Boolean);
  });

  return fresh.filter(Boolean).length;
}

function p2(input: string): number | string {
  const [rangeStrings] = blocks(input).map(lines);
  const ranges = rangeStrings
    .map((r) => r.trim())
    .filter(Boolean)
    .map(ints);
  const merged = mergeRanges(ranges);
  const totalUnique = merged.reduce<bigint>(
    (sum, [start, end]) => sum + (BigInt(end) - BigInt(start) + 1n),
    0n
  );
  return Number(totalUnique);
}

export default defineSolution({ p1, p2 });
