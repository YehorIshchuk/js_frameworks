interface Animal {
  name: string;
  legs?: number;
  move(): void;
}

class Cat implements Animal {
  name="Cat";
  legs=4;
  move(){ console.log("Cat walks"); }
}

class Bird implements Animal {
  name="Bird";
  legs=2;
  move(){ console.log("Bird flies"); }
}

class Fish implements Animal {
  name="Fish";
  move(){ console.log("Fish swims"); }
}

new Cat().move();
new Bird().move();
new Fish().move();
