import { Graph } from "@dagrejs/graphlib";
import { defineSolution, lines } from "@nbbaier/rudolph";

import { countPaths } from "@/utils";

function parse(input: string, trimEdges: boolean): Graph {
  const graph = new Graph({ directed: true });
  for (const line of lines(input)) {
    const [node, edges] = line.split(":");
    for (const edge of (trimEdges ? edges.trim() : edges).split(" ")) {
      graph.setEdge(node, edge);
    }
  }
  return graph;
}
function p1(input: string): number {
  const graph = parse(input, true);
  return countPaths(
    "you",
    (node) => graph.successors(node) ?? [],
    (node) => node === "out",
    (node) => node
  );
}
function p2(input: string): number {
  const graph = parse(input, false);
  interface Visit {
    node: string;
    dac: boolean;
    fft: boolean;
  }
  const next = ({ node, dac, fft }: Visit): Visit[] =>
    (graph.successors(node) ?? []).map((successor) => ({
      node: successor,
      dac: dac || successor === "dac",
      fft: fft || successor === "fft",
    }));
  // Reaching out ends a path even if its required nodes were not visited.
  const successors = (visit: Visit) =>
    visit.node === "out" ? [] : next(visit);
  return countPaths(
    { node: "svr", dac: false, fft: false },
    successors,
    (visit) => visit.node === "out" && visit.dac && visit.fft,
    ({ node, dac, fft }) => JSON.stringify([node, dac, fft])
  );
}
export default defineSolution({ p1, p2 });
