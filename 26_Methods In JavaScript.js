// Methods In JavaScript

// if we are going to define function inside the object

let carObj = {
  carType: "SUV",
  carColor: "while",
  carCapacity: 5,
  fuelType: "CNG + Petrol",
  carTrans: "Auto",

  carFunc: function () {
    console.log("I'm driving car.........");
  }
};


// How to access 

console.log(carObj);

carObj.carFunc();

console.log(typeof (carObj.carFunc));
