import { defineSolution, ints } from "@nbbaier/rudolph";

function p1(input: string): number | string {
  const measurements = ints(input);

  let count = 0;

  for (let i = 1; i < measurements.length; i++) {
    const current = measurements[i];
    const previous = measurements[i - 1];
    count += current > previous ? 1 : 0;
  }
  return count;
}

function* windows<T>(items: readonly T[], size: number): Generator<T[]> {
  if (size <= 0 || size > items.length) {
    return;
  }

  for (let i = 0; i <= items.length - size; i++) {
    yield items.slice(i, i + size);
  }
}

function p2(input: string): number | string {
  const measurements = ints(input);

  const summedMeasurements = [...windows(measurements, 3)].map((win) =>
    win.reduce((a, b) => a + b, 0)
  );

  let count = 0;

  for (let i = 1; i < summedMeasurements.length; i++) {
    const current = summedMeasurements[i];
    const previous = summedMeasurements[i - 1];
    count += current > previous ? 1 : 0;
  }
  return count;
}

export default defineSolution({ p1, p2 });
