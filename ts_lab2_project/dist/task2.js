"use strict";
class Circle {
    constructor(r) {
        this.r = r;
    }
    getArea() { return Math.PI * this.r * this.r; }
    getPerimeter() { return 2 * Math.PI * this.r; }
    scale(factor) { this.r *= factor; }
}
class Rectangle {
    constructor(w, h) {
        this.w = w;
        this.h = h;
    }
    getArea() { return this.w * this.h; }
    getPerimeter() { return 2 * (this.w + this.h); }
    scale(factor) { this.w *= factor; this.h *= factor; }
}
class Triangle {
    constructor(a, b, c) {
        this.a = a;
        this.b = b;
        this.c = c;
    }
    getArea() {
        const p = this.getPerimeter() / 2;
        return Math.sqrt(p * (p - this.a) * (p - this.b) * (p - this.c));
    }
    getPerimeter() { return this.a + this.b + this.c; }
    scale(factor) { this.a *= factor; this.b *= factor; this.c *= factor; }
}
const shapes = [
    new Circle(5),
    new Rectangle(4, 6),
    new Triangle(3, 4, 5)
];
let totalA = 0, totalP = 0;
shapes.forEach(s => { totalA += s.getArea(); totalP += s.getPerimeter(); });
console.log(totalA, totalP);
