import { charGrid, defineSolution, lines } from "@nbbaier/rudolph";

import type { Point } from "@/types";
import { pointToString, stringToPoint } from "@/utils";

class DirectedGridGraph<T extends number> {
  private grid: T[][];
  private adjacencyList: Map<string, { to: string; weight: number }[]>;
  private nodeValues: Map<string, number>;
  private cols: number;
  private rows: number;

  constructor(grid: T[][]) {
    this.grid = grid;
    this.rows = this.grid.length;
    this.cols = this.grid[0].length;
    this.adjacencyList = new Map<string, { to: string; weight: number }[]>();
    this.nodeValues = new Map<string, number>();
    this.buildDirectedGraph();
  }

  // Check if coordinates are within grid bounds
  private isValidCoordinate(x: number, y: number): boolean {
    return x >= 0 && x < this.cols && y >= 0 && y < this.rows;
  }

  // Build the directed graph with weighted edges
  private buildDirectedGraph(): void {
    const directions = [
      [0, 1], // right
      [0, -1], // left
      [1, 0], // down
      [-1, 0], // up
    ];

    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < this.cols; x++) {
        const currentKey = pointToString({ x, y });
        const currentValue = this.grid[y][x];

        // Ensure current vertex exists in adjacency list
        if (!this.adjacencyList.has(currentKey)) {
          this.adjacencyList.set(currentKey, []);
        }

        if (!this.nodeValues.has(currentKey)) {
          this.nodeValues.set(currentKey, currentValue);
        }

        // Check adjacent points
        for (const [dx, dy] of directions) {
          const newX = x + dx;
          const newY = y + dy;

          // Validate new coordinates
          if (this.isValidCoordinate(newX, newY)) {
            const adjacentValue = this.grid[newY][newX];
            const adjacentKey = pointToString({ x: newX, y: newY });

            if (adjacentValue === currentValue + 1) {
              this.adjacencyList.get(currentKey)?.push({
                to: adjacentKey,
                weight: adjacentValue - currentValue,
              });
            }
          }
        }
      }
    }
  }

  // Get neighbors of a specific coordinate with their edge details
  getNeighbors(x: number, y: number): { to: string; weight: number }[] {
    const key = pointToString({ x, y });
    return this.adjacencyList.get(key) ?? [];
  }

  // Print the entire graph structure
  printGraph(): void {
    for (const [key, neighbors] of this.adjacencyList) {
      const neighborStrings = neighbors.map(
        (n) => `${n.to} (weight: ${n.weight})`
      );
      console.log(`${key} -> ${neighborStrings.join(", ")}`);
    }
  }

  // Get the value at a specific coordinate
  getValue(x: number, y: number): T {
    return this.grid[y][x];
  }

  findValues(value: number): string[] {
    return [...this.nodeValues.entries()]
      .filter(([k, v]) => v === value)
      .map(([k, _]) => k);
  }

  findIncreasingPaths(start: Point): string[][] {
    const paths: string[][] = [];
    const startKey = pointToString(start);

    const dfs = (currentKey: string, currentPath: string[]) => {
      const neighbors = this.adjacencyList.get(currentKey) ?? [];

      if (neighbors.length === 0) {
        paths.push([...currentPath]);
        return;
      }

      for (const neighbor of neighbors) {
        dfs(neighbor.to, [...currentPath, neighbor.to]);
      }
    };

    dfs(startKey, [startKey]);
    return paths;
  }
}

function p1(input: string): number | string {
  const grid = lines(input).map((line) => line.split("").map(Number));
  const graph = new DirectedGridGraph(grid);
  const trailheads = graph.findValues(0);
  const scores = [];

  for (const trailhead of trailheads) {
    const endpoints = new Set(
      graph
        .findIncreasingPaths(stringToPoint(trailhead))
        .filter((p) => p.length === 10)
        .map((p) => p.at(-1))
    );
    scores.push(endpoints.size);
  }

  return scores.reduce((a, v) => a + v, 0);
}

function p2(input: string): number | string {
  const grid = lines(input).map((line) => line.split("").map(Number));
  const graph = new DirectedGridGraph(grid);
  const trailheads = graph.findValues(0);
  const scores = [];

  for (const trailhead of trailheads) {
    const endpoints = graph
      .findIncreasingPaths(stringToPoint(trailhead))
      .filter((p) => p.length === 10).length;

    scores.push(endpoints);
  }

  return scores.reduce((a, v) => a + v, 0);
}

export default defineSolution({ p1, p2 });
