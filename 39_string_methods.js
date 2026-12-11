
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

let str2 = "Welcome to Javascript for testers";

let strArray = str2.split(" ");
console.log(strArray);


// toLowerCase()

let str3 = "ABCDE";
console.log(str3.toLowerCase());


// toUpperCase()
console.log(str3.toUpperCase());

// trim() - to remove the space from start or end

let str4 = "     Welcome To the Team!!       ";

console.log(str4.length);

let str5 = str4.trim();
console.log(str5.length);



// includes()

let str6 = "abcdefghijklmnopqrstuvwxyz";

let flag = str6.includes("abcqqq");

console.log(flag);
