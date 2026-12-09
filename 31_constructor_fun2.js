

// Need of Object?



// let emp1 = "ram";
// let emp2 = "shyam";

// creating a construction function 

function Employee(empName, empId, empDept){ // with parameters 

    this.empName = empName;
    this.empId = empId;
    this.empDept = empDept;

}

// to init the property values

const empObj1  = new Employee("dd1", 100, "IT");
console.log(empObj1);
console.log(empObj1.empName);

const empObj2  = new Employee("dd2", 101, "HR");
console.log(empObj2);
console.log(empObj2.empName);


