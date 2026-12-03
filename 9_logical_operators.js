// logical AND => if both exp are true then o/p true
console.log("************* Logical AND ****************")

let flag1 = true;
let flag2 = true;
console.log(flag1 && flag2); // true

flag1 = true;
flag2 = false;
console.log(flag1 && flag2); // false

flag1 = false;
flag2 = false;
console.log(flag1 && flag2); // false

flag1 = false;
flag2 = true;
console.log(flag1 && flag2); // false


// logical OR => if any input/exp is true then o/p true

console.log("************* Logical OR ****************")

flag1 = true;
flag2 = false;
console.log(flag1 || flag2); // true

flag1 = true;
flag2 = true;
console.log(flag1 || flag2); // true

flag1 = false;
flag2 = true;
console.log(flag1 || flag2); // true

flag1 = false;
flag2 = false;
console.log(flag1 || flag2); // false


// Logical NOT !

console.log("*************Logical NOT****************")

let flag3 = true;

console.log( flag3 );  // true
console.log( !flag3 );  // false


