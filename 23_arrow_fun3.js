// 6. Write a program to swap two variable using arrow function

let swapTwoNumFunction = (num1, num2) => {
  let temp = 0;
  let varA = num1;
  let varB = num2;

  console.log("variable A value before swapping : " + varA);
  console.log("variable B value before swapping : " + varB);

  temp = varA;

  varA = varB;

  varB = temp;

  console.log("variable A value after swapping : " + varA);
  console.log("variable B value after swapping : " + varB);
};


swapTwoNumFunction(11, 22);