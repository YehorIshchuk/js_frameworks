interface Shape {
  getArea(): number;
  getPerimeter(): number;
  scale(factor:number):void;
}

class Circle implements Shape {
  constructor(private r:number){}
  getArea(){ return Math.PI*this.r*this.r; }
  getPerimeter(){ return 2*Math.PI*this.r; }
  scale(factor:number){ this.r*=factor; }
}

class Rectangle implements Shape {
  constructor(private w:number, private h:number){}
  getArea(){ return this.w*this.h; }
  getPerimeter(){ return 2*(this.w+this.h); }
  scale(factor:number){ this.w*=factor; this.h*=factor; }
}

class Triangle implements Shape {
  constructor(private a:number, private b:number, private c:number){}
  getArea(){
    const p=this.getPerimeter()/2;
    return Math.sqrt(p*(p-this.a)*(p-this.b)*(p-this.c));
  }
  getPerimeter(){ return this.a+this.b+this.c; }
  scale(factor:number){ this.a*=factor; this.b*=factor; this.c*=factor; }
}

const shapes:Shape[]=[
  new Circle(5),
  new Rectangle(4,6),
  new Triangle(3,4,5)
];

let totalA=0, totalP=0;
shapes.forEach(s=>{ totalA+=s.getArea(); totalP+=s.getPerimeter(); });

console.log(totalA, totalP);
