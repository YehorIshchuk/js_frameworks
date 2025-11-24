"use strict";
var _a;
class Book {
    constructor(title, author, pages) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.borrowed = false;
    }
    borrow() { this.borrowed = true; }
}
class Magazine {
    constructor(title, author, issue) {
        this.title = title;
        this.author = author;
        this.issue = issue;
        this.borrowed = false;
    }
    borrow() { this.borrowed = true; }
}
class DVD {
    constructor(title, author, duration) {
        this.title = title;
        this.author = author;
        this.duration = duration;
        this.borrowed = false;
    }
    borrow() { this.borrowed = true; }
}
class Library {
    constructor() {
        this.items = [];
    }
    addItem(i) { this.items.push(i); }
    findItemByName(name) { return this.items.find(i => i.title === name); }
    list() { console.log(this.items); }
}
const lib = new Library();
lib.addItem(new Book("Book1", "Author1", 200));
lib.addItem(new Magazine("Mag1", "Auth2", 5));
lib.addItem(new DVD("DVD1", "Auth3", 120));
(_a = lib.findItemByName("Book1")) === null || _a === void 0 ? void 0 : _a.borrow();
lib.list();
