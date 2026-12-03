/** Every unordered pair of distinct indices, in input order. */
export function* pairs<T>(items: readonly T[]): Generator<[T, T]> {
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      yield [items[i], items[j]];
    }
  }
}

/** Consecutive overlapping pairs; consumes an iterable once. */
export function* pairwise<T>(items: Iterable<T>): Generator<[T, T]> {
  let previous: T;
  let first = true;
  for (const item of items) {
    if (!first) {
      yield [previous!, item];
    }
    previous = item;
    first = false;
  }
}

/** Full overlapping windows only. Size must be a positive integer. */
export function* windows<T>(items: readonly T[], size: number): Generator<T[]> {
  if (!Number.isInteger(size) || size <= 0) {
    throw new RangeError("Window size must be a positive integer");
  }
  for (let i = 0; i <= items.length - size; i++) {
    yield items.slice(i, i + size);
  }
}

export function dropOne<T>(items: readonly T[]): T[][] {
  return items.map((_, index) => items.filter((_, other) => other !== index));
}

export function getMiddleIndex(items: readonly unknown[]): number | null {
  return items.length === 0 ? null : Math.floor(items.length / 2);
}

/** Inclusive ascending range; reversed endpoints produce an empty array. */
export function range(start: number, end: number): number[] {
  return Array.from(
    { length: Math.max(0, end - start + 1) },
    (_, i) => start + i
  );
}

export function subarray<T>(array: T[], n: number): T[][] {
  return Array.from({ length: Math.ceil(array.length / n) }, (_, i) =>
    array.slice(i * n, (i + 1) * n)
  );
}
