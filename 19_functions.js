// what is function in javascript => to perform specific task
// How to create the function in Javascript ?

// WAP to find the area of rectangle

// **************** Function without parameters and return type ********************************

let length = 10; // 20
let width = 5; // 6

// create/define a function
function calculateArea() {
  // parameters
  let area = length * width;
  console.log("The area of rectangle is : " + area);
}

//   console.log("The area of rectangle is : " + area); // reference error (local variable)

// How to call the function?
calculateArea(); // arguments

// **************** Function with parameters ********************************

// WAP to find the square of given number

function getSquare(myNum) {
  // parameter

  let result = myNum * myNum;

  console.log("the square of given number is : " + result);
}

// calling the function
getSquare(10); // 10 value is the argument
getSquare(40);

// ******************function with parameters and return type *************

// WAP to find area of the given triangle

function getTriangleArea(base, height) {
  let area = 0.5 * base * height;

  return area;
}

// call the function and store the return value

let result = getTriangleArea(10, 5);
console.log("the area of triangle is : " + result);

result = getTriangleArea(20, 4);
console.log(
  "***************the area of triangle is : " + result + "*******************",
);

result = getTriangleArea(80, 4);

console.log("the area of triangle is : " + result);
