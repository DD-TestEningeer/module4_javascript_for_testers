

// JavaScript Constructor Function

const { elementDisplayed } = require("appium-uiautomator2-driver/build/lib/commands/element")


// to create and  init the Objects 

 function Employee (){
    this.empName = "DD";
    this.empId = 23,
    this.empDept = "IT"
}


// create Object
const obj1 = new Employee(); // no parameters 

console.log(obj1.empName);
console.log(obj1.empId);
console.log(obj1.empDept);







// // define
// let myObj = {

//     myName : "dd"
// }

// //access
// myObj.myName;