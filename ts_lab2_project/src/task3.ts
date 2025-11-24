abstract class Car {
  constructor(protected brand:string, protected model:string, protected year:number){}
  abstract info():void;
}

class BMW extends Car {
  private maxSpeed:number;
  constructor(model:string, year:number, maxSpeed:number){
    super("BMW",model,year);
    this.maxSpeed=maxSpeed;
  }
  info(){ console.log(this.brand,this.model,this.year,this.maxSpeed); }
}

class Audi extends Car {
  private engine:string;
  constructor(model:string, year:number, engine:string){
    super("Audi",model,year);
    this.engine=engine;
  }
  info(){ console.log(this.brand,this.model,this.year,this.engine); }
}

class Toyota extends Car {
  private hybrid:boolean;
  constructor(model:string, year:number, hybrid:boolean){
    super("Toyota",model,year);
    this.hybrid=hybrid;
  }
  info(){ console.log(this.brand,this.model,this.year,this.hybrid); }
}

new BMW("X5",2020,250).info();
new BMW("M3",2021,280).info();
new Audi("A6",2019,"V6").info();
new Audi("A4",2020,"V4").info();
new Toyota("Camry",2021,true).info();
new Toyota("Corolla",2018,false).info();
