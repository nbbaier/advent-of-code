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
