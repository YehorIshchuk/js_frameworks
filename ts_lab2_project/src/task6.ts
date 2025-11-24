interface LibraryItem {
  title:string;
  author:string;
  borrow():void;
}

class Book implements LibraryItem {
  borrowed=false;
  constructor(public title:string, public author:string, public pages:number){}
  borrow(){ this.borrowed=true; }
}

class Magazine implements LibraryItem {
  borrowed=false;
  constructor(public title:string, public author:string, public issue:number){}
  borrow(){ this.borrowed=true; }
}

class DVD implements LibraryItem {
  borrowed=false;
  constructor(public title:string, public author:string, public duration:number){}
  borrow(){ this.borrowed=true; }
}

class Library {
  private items:LibraryItem[]=[];
  addItem(i:LibraryItem){ this.items.push(i); }
  findItemByName(name:string){ return this.items.find(i=>i.title===name); }
  list(){ console.log(this.items); }
}

const lib=new Library();
lib.addItem(new Book("Book1","Author1",200));
lib.addItem(new Magazine("Mag1","Auth2",5));
lib.addItem(new DVD("DVD1","Auth3",120));
lib.findItemByName("Book1")?.borrow();
lib.list();
