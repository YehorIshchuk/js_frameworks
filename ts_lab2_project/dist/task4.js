"use strict";
class Employee {
    constructor(name, age, salary) {
        this.name = name;
        this.age = age;
        this.salary = salary;
    }
}
class Developer extends Employee {
    getAnnualBonus() { return this.salary * 0.1; }
    pay() { console.log(this.name, "paid"); }
}
class Manager extends Employee {
    getAnnualBonus() { return this.salary * 0.2; }
    pay() { console.log(this.name, "paid"); }
}
const employees = [
    new Developer("Egor", 21, 3000),
    new Manager("Anna", 30, 5000),
    new Developer("Mark", 25, 3500)
];
let totalBonus = 0;
employees.forEach(e => totalBonus += e.getAnnualBonus());
console.log("Total bonus:", totalBonus);
