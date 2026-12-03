/** Distinct reachable nodes, including start. Key must capture node identity. */
export function* reachable<T>(
  start: T,
  neighbors: (node: T) => Iterable<T>,
  key: (node: T) => string
): Generator<T> {
  const seen = new Set<string>([key(start)]);
  const stack = [start];
  while (stack.length > 0) {
    const node = stack.pop()!;
    yield node;
    for (const next of neighbors(node)) {
      const id = key(next);
      if (!seen.has(id)) {
        seen.add(id);
        stack.push(next);
      }
    }
  }
}

/** Counts paths to terminal nodes in an acyclic state graph.
 * Terminal nodes stop traversal. Key must include all state affecting future paths.
 * A reachable nonterminal cycle throws; counts use JavaScript numbers.
 */
export function countPaths<T>(
  start: T,
  neighbors: (node: T) => Iterable<T>,
  isEnd: (node: T) => boolean,
  key: (node: T) => string
): number {
  const memo = new Map<string, number>();
  const active = new Set<string>();
  function visit(node: T): number {
    if (isEnd(node)) {
      return 1;
    }
    const id = key(node);
    if (memo.has(id)) {
      return memo.get(id)!;
    }
    if (active.has(id)) {
      throw new Error("Path counting requires an acyclic state graph");
    }
    active.add(id);
    let total = 0;
    for (const next of neighbors(node)) {
      total += visit(next);
    }
    active.delete(id);
    memo.set(id, total);
    return total;
  }
  return visit(start);
}
