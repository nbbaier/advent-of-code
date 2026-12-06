const adjacencyMap = new Map<number, number[]>();

function addNeighbor(from: number, to: number): void {
  const neighbors = adjacencyMap.get(from);

  if (neighbors === undefined) {
    adjacencyMap.set(from, [to]);
  } else {
    neighbors.push(to);
  }
}

for (const [from, to] of pairs) {
  addNeighbor(from, to);
  addNeighbor(to, from);
}

console.log(adjacencyMap);
