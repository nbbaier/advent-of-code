import { pushButton } from ".";

const btns = ["[9]", "[*9]", "[/2]", "[1->9]", "[oct]", "[bksp]"];

const reached = new Set<string>(["0"]);
const queue = ["0"];

while (queue.length > 0) {
  const current = queue.pop()!;

  for (const btn of btns) {
    const next = pushButton(current, btn);
    const display = next === "" ? "0" : next;

    if (display.length > 4 || reached.has(display)) {
      continue;
    }

    reached.add(display);
    queue.push(display);
  }
}

const sum = [...reached].reduce((total, value) => total + Number(value), 0);
console.log(reached.size, sum);
