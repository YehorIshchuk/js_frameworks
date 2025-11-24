export namespace Services {
  export class Storage {
    private key: string;
    constructor(key: string) { this.key = key; }

    save<T>(items: T[]): void {
      localStorage.setItem(this.key, JSON.stringify(items));
    }

    load<T>(): T[] {
      const raw = localStorage.getItem(this.key);
      if(!raw) return [];
      try { return JSON.parse(raw) as T[]; } catch { return []; }
    }

    clear(): void {
      localStorage.removeItem(this.key);
    }
  }
}
