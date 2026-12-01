function inputToArray<T>(input: string, cb: (i: string) => T): T[] {
  return input.trim().split("\n").map(cb);
}
function p1(input: string): number | string {
  const numbers = inputToArray(input, (i: string) => Number.parseInt(i, 10));
  const counts = new Map<number, number>();

  for (const n of numbers) {
    const count = counts.getOrInsert(n, 0);
    counts.set(n, count + 1);
  }

  const sortedCounts = [...counts.entries()]
    .sort(([, valueA], [, valueB]) => valueB - valueA)
    .map(([key]) => key);

  const topThree = sortedCounts.slice(0, 3);

  return sortedCounts
    .slice(0, 3)
    .reduce((previous, current) => previous * current, 1);
}

function p2(input: string): number | string {
  const numbers = inputToArray(input, (i: string) => Number.parseInt(i, 10));
  const counts = new Map<number, number>();

  for (const n of numbers) {
    const count = counts.getOrInsert(n, 0);
    counts.set(n, count + 1);
  }

  const sortedCounts = [...counts.entries()]
    .sort(([, a], [, b]) => a - b)
    .map(([key]) => key);

  const topThree = sortedCounts.slice(0, 3);

  return sortedCounts
    .slice(0, 3)
    .reduce((previous, current) => previous * current, 1);
}

export default { p1, p2 };
