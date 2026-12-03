import { defineSolution, lines } from "@nbbaier/rudolph";

import { chars, transpose, sum, product } from "@/utils";

function p1(input: string): number | string {
  const problems = transpose<string>(
    lines(input).map((l) => l.trim().split(/\s+/))
  );
  let total = 0;
  for (const p of problems) {
    const operation = p.pop() as string;
    const numbers = p.map(Number);
    const result = operation === "*" ? product(numbers) : sum(numbers);
    total += result;
  }

  return total;
}

function p2(input: string): number | string {
  const splitLines = lines(input);
  const maxLen = Math.max(...splitLines.map((l) => l.length));
  const paddedLines = splitLines.map((line) => line.padEnd(maxLen, " "));
  const isWhitespaceColumn: boolean[] = [];
  for (let i = 0; i < maxLen; i++) {
    isWhitespaceColumn[i] = paddedLines.every((line) => line[i] === " ");
  }
  const columnRanges: [number, number][] = [];
  let inContent = false;
  let contentStart = 0;

  for (let i = 0; i < maxLen; i++) {
    if (!isWhitespaceColumn[i] && !inContent) {
      contentStart = i;
      inContent = true;
    } else if (isWhitespaceColumn[i] && inContent) {
      columnRanges.push([contentStart, i]);
      inContent = false;
    }
  }
  if (inContent) {
    columnRanges.push([contentStart, maxLen]);
  }

  const problems = transpose<string>(
    paddedLines.map((line) =>
      columnRanges.map(([start, end]) => line.slice(start, end))
    )
  ).map((l) => ({
    operation: (l.pop() as string).trim(),
    numbers: transpose(l.map(chars))
      .map((m) => m.join("").trim())
      .map(Number),
  }));

  return problems
    .map(({ operation, numbers }) =>
      operation === "*" ? product(numbers) : sum(numbers)
    )
    .reduce((a, c) => a + c, 0);
}

export default defineSolution({ p1, p2 });
