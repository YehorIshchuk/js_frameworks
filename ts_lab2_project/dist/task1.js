"use strict";
class Cat {
    constructor() {
        this.name = "Cat";
        this.legs = 4;
    }
    move() { console.log("Cat walks"); }
}
class Bird {
    constructor() {
        this.name = "Bird";
        this.legs = 2;
    }
    move() { console.log("Bird flies"); }
}
class Fish {
    constructor() {
        this.name = "Fish";
    }
    move() { console.log("Fish swims"); }
}
new Cat().move();
new Bird().move();
new Fish().move();
