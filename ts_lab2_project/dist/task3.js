"use strict";
class Car {
    constructor(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
}
class BMW extends Car {
    constructor(model, year, maxSpeed) {
        super("BMW", model, year);
        this.maxSpeed = maxSpeed;
    }
    info() { console.log(this.brand, this.model, this.year, this.maxSpeed); }
}
class Audi extends Car {
    constructor(model, year, engine) {
        super("Audi", model, year);
        this.engine = engine;
    }
    info() { console.log(this.brand, this.model, this.year, this.engine); }
}
class Toyota extends Car {
    constructor(model, year, hybrid) {
        super("Toyota", model, year);
        this.hybrid = hybrid;
    }
    info() { console.log(this.brand, this.model, this.year, this.hybrid); }
}
new BMW("X5", 2020, 250).info();
new BMW("M3", 2021, 280).info();
new Audi("A6", 2019, "V6").info();
new Audi("A4", 2020, "V4").info();
new Toyota("Camry", 2021, true).info();
new Toyota("Corolla", 2018, false).info();
