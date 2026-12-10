

// 1- Dimensional array 
const array1 = [1, 2, 3]; 
console.log(array1[0])

// 2 - Dimensional array 

const array2 = [ [11, 22], [33, 33]  ];
console.log(array2);

const ar1 = [4, 5, 6];
const ar2 = [8, 9 , 10];


const array22 = [ar1 , ar2];
console.log(array22);

console.log(array22[0]); // arr1
console.log(array22[1]); // arr2


console.log(array22[0][0]); // arr1[0] => 4
console.log(array22[0][1]); // arr1[1] => 5
console.log(array22[0][2]); // arr1[2] => 6


console.log(array22[1][0]); // arr2[0] => 8
console.log(array22[1][1]); // arr2[1] => 9
console.log(array22[1][2]); // arr2[2] => 10