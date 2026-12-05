/** Unordered selections without replacement, identified by input index. */
export function* combinations<T>(
  items: readonly T[],
  size: number
): Generator<T[]> {
  if (!Number.isInteger(size) || size < 0) {
    throw new RangeError("Combination size must be a nonnegative integer");
  }
  function* select(start: number, selected: T[]): Generator<T[]> {
    if (selected.length === size) {
      yield [...selected];
      return;
    }
    for (let i = start; i <= items.length - (size - selected.length); i++) {
      selected.push(items[i]);
      yield* select(i + 1, selected);
      selected.pop();
    }
  }
  yield* select(0, []);
}

/** Ordered selections from each pool. Zero pools yield one empty selection. */
export function* cartesianProduct<T>(
  pools: readonly (readonly T[])[]
): Generator<T[]> {
  function* select(index: number, selected: T[]): Generator<T[]> {
    if (index === pools.length) {
      yield [...selected];
      return;
    }
    for (const item of pools[index]) {
      selected.push(item);
      yield* select(index + 1, selected);
      selected.pop();
    }
  }
  yield* select(0, []);
}

export function orderedCombinations<T>(items: readonly T[], n: number): T[][] {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError("n must be a non-negative integer");
  }
  if (n > items.length) {
    return [];
  }

  const results: T[][] = [];
  const current: T[] = [];
  const used = Array.from({ length: items.length }, () => false);

  function visit(): void {
    if (current.length === n) {
      results.push([...current]);
      return;
    }

    // Skip equal values at this position in the result.
    const seen = new Set<T>();

    for (const [i, value] of items.entries()) {
      if (used[i] || seen.has(value)) {
        continue;
      }

      seen.add(value);
      used[i] = true;
      current.push(value);

      visit();

      current.pop();
      used[i] = false;
    }
  }

  visit();
  return results;
}
