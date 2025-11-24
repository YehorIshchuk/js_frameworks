export interface IUser {
  id: string;
  name: string;
  borrowedCount: number;
  borrowedIds: string[]; // book ids
}

export class User implements IUser {
  id: string;
  name: string;
  borrowedCount: number = 0;
  borrowedIds: string[] = [];

  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
  }
}
