import type { LibraryItem, LibraryItemType } from './libraryItem';
import { Book, Magazine, Dvd } from './items';

let idCounter = 0;

export class Library {
  private items: LibraryItem[] = [];

  private static nextId(): string {
    idCounter += 1;
    return String(idCounter);
  }

  getAll(): LibraryItem[] {
    return [...this.items];
  }

  getAvailable(): LibraryItem[] {
    return this.items.filter((item) => !item.borrowed);
  }

  addItem(
    type: LibraryItemType,
    title: string,
    author: string,
    extra: number,
  ): LibraryItem {
    const id = Library.nextId();
    let item: LibraryItem;

    if (type === 'book') {
      item = new Book(id, title, author, extra);
    } else if (type === 'magazine') {
      item = new Magazine(id, title, author, extra);
    } else {
      item = new Dvd(id, title, author, extra);
    }

    this.items.push(item);
    return item;
  }

  findById(id: string): LibraryItem | undefined {
    return this.items.find((i) => i.id === id);
  }

  borrow(id: string): boolean {
    const item = this.findById(id);
    if (!item || item.borrowed) {
      return false;
    }
    item.borrowed = true;
    return true;
  }

  returnItem(id: string): boolean {
    const item = this.findById(id);
    if (!item || !item.borrowed) {
      return false;
    }
    item.borrowed = false;
    return true;
  }
}

// Helper to create demo library with initial data
export function createDemoLibrary(): Library {
  const lib = new Library();
  lib.addItem('book', 'Clean Code', 'Robert C. Martin', 464);
  lib.addItem('magazine', 'JS Monthly', 'Dev Media', 42);
  lib.addItem('dvd', 'TypeScript Deep Dive', 'Tech Films', 120);
  lib.addItem('book', 'You Don\'t Know JS', 'Kyle Simpson', 320);
  return lib;
}
