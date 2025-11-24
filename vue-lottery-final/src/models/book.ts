export interface IBook {
  id: string;
  title: string;
  author: string;
  year: number;
  isBorrowed: boolean;
  borrowedBy?: string; // user id
}

export class Book implements IBook {
  id: string;
  title: string;
  author: string;
  year: number;
  isBorrowed: boolean;
  borrowedBy?: string;

  constructor(id: string, title: string, author: string, year: number){
    this.id = id;
    this.title = title;
    this.author = author;
    this.year = year;
    this.isBorrowed = false;
  }

  getSummary(): string {
    return `${this.title} — ${this.author} (${this.year})`;
  }
}
