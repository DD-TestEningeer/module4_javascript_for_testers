
// String Methods In Javascript


let stringData = "Welcome to Javascript";

// charAt() - return the specific index char
console.log(stringData.charAt(1));

// concat() - join 2 or more strings // use + operator 

let newString = stringData.concat(" DD");
console.log(newString)


// replace() - replace the string 

let myString = "ABCDE";

 let modifiedString =    myString.replace("DE", "TEST"); // what part need to replace , value

 console.log(modifiedString);
  console.log(myString);

  let str = myString.replaceAll("ABCDE", "DD");
    console.log(str);



// split()
// toLowerCase()
// toUpperCase()
// trim()
// includes()
