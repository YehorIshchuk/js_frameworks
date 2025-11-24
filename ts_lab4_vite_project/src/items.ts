import type { LibraryItem, LibraryItemType } from './libraryItem';

export abstract class BaseItem implements LibraryItem {
  public borrowed = false;

  constructor(
    public id: string,
    public type: LibraryItemType,
    public title: string,
    public author: string,
  ) {
    if (!title.trim()) {
      throw new Error('Title is required');
    }
    if (!author.trim()) {
      throw new Error('Author is required');
    }
  }

  abstract getInfo(): string;
}

export class Book extends BaseItem {
  constructor(
    id: string,
    title: string,
    author: string,
    public pages: number,
  ) {
    super(id, 'book', title, author);
  }

  getInfo(): string {
    return `Book: ${this.title} by ${this.author}, ${this.pages} pages`;
  }
}

export class Magazine extends BaseItem {
  constructor(
    id: string,
    title: string,
    author: string,
    public issueNumber: number,
  ) {
    super(id, 'magazine', title, author);
  }

  getInfo(): string {
    return `Magazine: ${this.title} (Issue #${this.issueNumber}) by ${this.author}`;
  }
}

export class Dvd extends BaseItem {
  constructor(
    id: string,
    title: string,
    author: string,
    public durationMinutes: number,
  ) {
    super(id, 'dvd', title, author);
  }

  getInfo(): string {
    return `DVD: ${this.title} (${this.durationMinutes} min) by ${this.author}`;
  }
}
