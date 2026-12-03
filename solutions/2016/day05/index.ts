import crypto from "node:crypto";

import { defineSolution } from "@nbbaier/rudolph";

function findPassword(doorId: string): string {
  const password: string[] = [];
  let index = 0;

  while (password.length < 8) {
    const candidate = `${doorId}${index}`;
    const hash = crypto.createHash("md5").update(candidate).digest("hex");
    if (hash.startsWith("00000")) {
      password.push(hash[5]);
    }
    index += 1;
  }
  return password.join("");
}

function p1(input: string): number | string {
  return findPassword(input);
}

function p2(input: string): number | string {
  return findPassword(input);
}

export default defineSolution({ p1, p2 });
