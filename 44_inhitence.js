class Parent {
  constructor(car) {
    this.parentCar = car;
  }

  parentMethod() {
    console.log("This is parent method");
  }
}

let parentObj = new Parent("BMW");

console.log(parentObj.parentCar);

parentObj.parentMethod();

class Child extends Parent {
  childMethod() {
    console.log("This is child method");
  }
}

let childObj = new Child("Bajaj CT 100");

childObj.childMethod();
console.log(childObj.parentCar);
childObj.parentMethod();
