

// Arrow functions 

// How to define 

// consise in syntax and it used for writing test in automation
let myArrowFunction = ()=>{
 console.log("Arrow function without parameters and without return type");
}


// calling arrow function 
myArrowFunction();

// arrow function to add 2 numbers 


let addTwoNumbers = (num1, num2)=>{

    let result =  (num1 + num2);

    console.log("the addition is : "  + result );

}

addTwoNumbers(10, 20);


// arrow function with parameters and return type 

let getSquare = (num1)=>{

    let result = num1*num1;

    return result;
}



let squareOfNumber = getSquare(10);

console.log(squareOfNumber);