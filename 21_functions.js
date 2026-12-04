// WAP to design a simple calculator using functions

// addition, subtraction, division, multiplications (2 numbers )

// addition
function addNumbers(num1, num2) {


  let result = num1 + num2;

  return result;
}

// subtraction
function subNumbers(num1, num2) {
  return num1 - num2;
}

// division
function divNumbers(num1, num2) {
  return num1 / num2;
}

// multiplication
function mulNumbers(num1, num2) {
  return num1 * num2;
}


// // addition
// let result = addNumbers(10, 5);
// console.log(result);

// // subtraction
// result = subNumbers(10, 5);
// console.log(result);


function calculator(n1, n2){
    // addition
let result = addNumbers(n1, n2);
console.log(result);

// subtraction
result = subNumbers(n1, n2);
console.log(result);

}


calculator(11, 4);