export class Queue<T> {
  private storage: T[];
  private head = 0;
  private capacity: number;

  constructor(options: { capacity?: number; initialState?: T[] } = {}) {
    this.capacity = options.capacity ?? Infinity;
    this.storage = [...(options.initialState ?? [])];
  }

  enqueue(item: T): void {
    if (this.size() >= this.capacity) {
      throw new Error(
        "Queue has reached max capacity, you cannot add more items"
      );
    }
    this.storage.push(item);
  }

  dequeue(): T | undefined {
    if (this.size() === 0) {
      return undefined;
    }
    const item = this.storage[this.head++];
    if (this.head > 1024 && this.head * 2 > this.storage.length) {
      this.storage = this.storage.slice(this.head);
      this.head = 0;
    }
    return item;
  }

  size(): number {
    return this.storage.length - this.head;
  }

  getState(): { size: number; storage: T[] } {
    return { size: this.size(), storage: this.storage.slice(this.head) };
  }
}
