export function increment<K>(map: Map<K, number>, key: K, amount = 1): void {
  map.set(key, (map.get(key) ?? 0) + amount);
}

export function frequencies<T>(items: Iterable<T>): Map<T, number> {
  const result = new Map<T, number>();
  for (const item of items) {
    increment(result, item);
  }
  return result;
}

export function mostFrequent<T>(items: Iterable<T>): T {
  return [...frequencies(items).entries()].sort((a, b) => b[1] - a[1])[0][0];
}

export function leastFrequent<T>(items: Iterable<T>): T {
  return [...frequencies(items).entries()].sort((a, b) => a[1] - b[1])[0][0];
}

export function sum(items: Iterable<number>): number {
  let result = 0;
  for (const item of items) {
    result += item;
  }
  return result;
}

export function product(items: Iterable<number>): number {
  let result = 1;
  for (const item of items) {
    result *= item;
  }
  return result;
}

export function mapsAreEqual<K, V>(
  a: ReadonlyMap<K, V>,
  b: ReadonlyMap<K, V>
): boolean {
  if (a.size !== b.size) {
    return false;
  }
  for (const [key, value] of a) {
    if (!b.has(key) || b.get(key) !== value) {
      return false;
    }
  }
  return true;
}

export function addMaps<K>(
  base: ReadonlyMap<K, number>,
  additions: ReadonlyMap<K, number>
): Map<K, number> {
  const result = new Map(base);
  for (const [key, value] of additions) {
    increment(result, key, value);
  }
  return result;
}
