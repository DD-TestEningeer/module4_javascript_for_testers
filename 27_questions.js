// sir some questions:
// Q. Is webpage and webapplication same?

// Q.What is the difference between const variable value and value under symbol data type?


// Q.In this line “console.log("The addition:   " + (num1 + num2) )” here js is only converting the result into stri

// Q. If we declare object with const , let or var. What will the difference between these objects?


const myObj1  = {

    stdName : "Rahul",
    stdID : 11
}

console.log(myObj1);

myObj1 = {

    empName : "DD",
    empDept : "HR"
}

console.log(myObj1);




// const myObj2 = {}



// Q. Please explain function expression again?


function getScore(){

    return 100;

}

let result = getScore();


// arrow function

let myFunc =  ()=>{

    let a = 10;
    let b = 20
    let c = a+b; 

    return c;
  }

 let data =  myFunc();

 console.log(data);