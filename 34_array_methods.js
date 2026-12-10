


// How to add the elements to array ?

// let myNumArray = [11, 22, 33];

let myNumArray = new Array(11, 22, 33);

console.log(myNumArray);

myNumArray.push(44); // added to end 
console.log(myNumArray);

myNumArray.unshift(99); // added to start
console.log(myNumArray);

// [ 99, 11, 22, 33, 44 ]

myNumArray.pop();
console.log(myNumArray); // [ 99, 11, 22, 33 ]

myNumArray.shift();
console.log(myNumArray);// [ 11, 22, 33 ]

console.log(myNumArray.length);

myNumArray.splice(1,2); // starting index , count of elements need to remove 
console.log(myNumArray);// [ 11]





