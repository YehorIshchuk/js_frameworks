import { Book } from '../models/book';
import { User } from '../models/user';

export namespace Services {
  // Generic collection manager
  export class Library<T extends { id: string }> {
    private items: T[] = [];
    constructor(items?: T[]) { if(items) this.items = items; }

    add(item: T) {
      this.items.push(item);
    }

    removeById(id: string) {
      this.items = this.items.filter(x => x.id !== id);
    }

    findById(id: string): T | undefined {
      return this.items.find(x => x.id === id);
    }

    list(): T[] { return this.items.slice(); }

    search(predicate: (item: T) => boolean): T[] {
      return this.items.filter(predicate);
    }
  }

  // Borrow / return logic specific to library
  export class BorrowService {
    private booksLib: Library<Book>;
    private usersLib: Library<User>;

    constructor(booksLib: Library<Book>, usersLib: Library<User>) {
      this.booksLib = booksLib;
      this.usersLib = usersLib;
    }

    borrowBook(bookId: string, userId: string): { success: boolean, message: string } {
      const book = this.booksLib.findById(bookId);
      const user = this.usersLib.findById(userId);
      if(!book) return { success:false, message: 'Book not found' };
      if(!user) return { success:false, message: 'User not found' };
      if(book.isBorrowed) return { success:false, message: 'Book already borrowed' };
      if(user.borrowedCount >= 3) return { success:false, message: 'User already has 3 books' };

      book.isBorrowed = true;
      book.borrowedBy = user.id;
      user.borrowedCount += 1;
      user.borrowedIds.push(book.id);
      return { success:true, message: 'Book borrowed successfully' };
    }

    returnBook(bookId: string, userId: string): { success: boolean, message: string } {
      const book = this.booksLib.findById(bookId);
      const user = this.usersLib.findById(userId);
      if(!book) return { success:false, message: 'Book not found' };
      if(!user) return { success:false, message: 'User not found' };
      if(!book.isBorrowed || book.borrowedBy !== user.id) return { success:false, message: 'Book not borrowed by this user' };

      book.isBorrowed = false;
      book.borrowedBy = undefined;
      user.borrowedCount = Math.max(0, user.borrowedCount - 1);
      user.borrowedIds = user.borrowedIds.filter(id => id !== book.id);
      return { success:true, message: 'Book returned successfully' };
    }
  }
}
