// WAP to print the grades for student based on the percentage

// 90+ A grade
// 80+ B grade
// 70+ C grade
// below 70 - F grade

// 3 students

// student1  85
// student2  77
// student3  55

function printGrades(stdName, stdPercentage) {
  // 90+ A grade
  // 80+ B grade
  // 70+ C grade
  // below 70 - F grade

  if (stdPercentage >= 90) {
    console.log("The " + stdName + " grade is : A grade");
    
  } else if (stdPercentage >= 80) {
    console.log("The " + stdName + " grade is : B grade");
  } else if (stdPercentage >= 70) {
    console.log("The " + stdName + " grade is : C grade");
  } else {
    console.log("The " + stdName + " grade is : F grade");
  }
}

// 3 students

// student1  85
printGrades("Ramesh", 85);

// student2  77
printGrades("Amit", 77);

// student3  55
printGrades("Anisha", 55);
