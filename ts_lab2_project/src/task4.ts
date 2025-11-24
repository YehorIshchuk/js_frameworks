interface Payable { pay():void; }

abstract class Employee {
  constructor(public name:string, public age:number, public salary:number){}
  abstract getAnnualBonus():number;
}

class Developer extends Employee implements Payable {
  getAnnualBonus(){ return this.salary*0.1; }
  pay(){ console.log(this.name,"paid"); }
}

class Manager extends Employee implements Payable {
  getAnnualBonus(){ return this.salary*0.2; }
  pay(){ console.log(this.name,"paid"); }
}

const employees:Employee[]=[
  new Developer("Egor",21,3000),
  new Manager("Anna",30,5000),
  new Developer("Mark",25,3500)
];

let totalBonus=0;
employees.forEach(e=> totalBonus+=e.getAnnualBonus());
console.log("Total bonus:", totalBonus);
