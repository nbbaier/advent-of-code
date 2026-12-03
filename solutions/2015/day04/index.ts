import crypto from "node:crypto";

import { defineSolution } from "@nbbaier/rudolph";

function mine(input: string, leadingZeroCount: number): number {
  const prefix = "0".repeat(leadingZeroCount);
  let n = 1;
  while (true) {
    const hash = crypto.createHash("md5").update(`${input}${n}`).digest("hex");
    if (hash.startsWith(prefix)) {
      return n;
    }
    n++;
  }
}
export default defineSolution({
  p1: (input) => mine(input, 5),
  p2: (input) => mine(input, 6),
});
