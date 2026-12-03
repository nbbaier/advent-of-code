import { defineSolution, lines } from "@nbbaier/rudolph";

class Fish {
  timer: number;
  constructor(timer: number = 8) {
    this.timer = timer;
  }

  tick() {
    this.timer--;
    if (this.timer < 0) {
      this.timer = 6;
      return new Fish();
    }
    return null;
  }
}

function p1(input: string): number | string {
  const fish = input.trim().split(",").map(Number);
  const fishList = fish.map((timer) => new Fish(timer));

  for (let i = 0; i < 80; i++) {
    const count = fishList.length;
    for (let j = 0; j < count; j++) {
      const newFish = fishList[j].tick();
      if (newFish) {
        fishList.push(newFish);
      }
    }
  }

  return fishList.length;
}

function p2(_input: string): number | string {
  return 0;
}

export default defineSolution({ p1, p2 });
