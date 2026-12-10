


                         // 0      1       2        3        4
let colorArray = new Array("blue", "red", "black", "pink", "white"); // 5 elements 

console.log(colorArray); // [ 'blue', 'red', 'black', 'pink', 'white' ]

// How to add the "yellow" color at the end of array?
colorArray.push("yellow");
console.log(colorArray); // [ 'blue', 'red', 'black', 'pink', 'white', "yellow" ]

// How to add the "violet" color at the start?
colorArray.unshift("violet");
console.log(colorArray); // [ "violet", 'blue', 'red', 'black', 'pink', 'white', "yellow" ]

// How delete/remove the array element from the end?
colorArray.pop();
console.log(colorArray); // [ "violet", 'blue', 'red', 'black', 'pink', 'white' ]

// How delete/remove the array element from the start?
colorArray.shift();
console.log(colorArray); // ['blue', 'red', 'black', 'pink', 'white' ]

// How to remove array element at specific index 2?

colorArray.splice(2,1);
console.log(colorArray); // ['blue', 'red', 'pink', 'white' ]


