class Employee {
  constructor(empName, empID, empRole, empEmail, empPassword) {
    this.name = empName;
    this.id = empID;
    this.role = empRole;
    this.email = empEmail;
    this.password = empPassword;
  }

  // login to laptop
  loginToSystem() {
    console.log("Login Success with valid email and password ");
    console.log("The login email : " + this.email);
    console.log("The login password : " + this.password);
  }

  // check email from inbox/sendbox/draft/junk/.....

  checkEmailInbox(inputFolderName) {
    console.log("I'm going to check : " + inputFolderName);
  }
}

                        // empName, empID, empRole, empEmail, empPassword
let empObj1 = new Employee( "Ashok", 122, "QA Engineer", "ashok@gmial.com", "Pass@123456789");

console.log(empObj1);
console.log(empObj1.name);

empObj1.loginToSystem();

empObj1.checkEmailInbox("dd-index");


let empObj2 = new Employee( "Rahul", 166, "Dev Engineer", "rahul@gmial.com", "Pass@12345");

console.log(empObj2);
console.log(empObj2.name);

empObj2.loginToSystem();

empObj1.checkEmailInbox("rahul-inbox");