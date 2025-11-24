export type LibraryItemType = 'book' | 'magazine' | 'dvd';

export interface LibraryItem {
  id: string;
  type: LibraryItemType;
  title: string;
  author: string;
  borrowed: boolean;
  getInfo(): string;
}
