class User {
  // to init the variables/data members
  constructor(userName, password) {
    this.userName = userName;
    this.password = password;
  }

  // actions => methods
  loginWithValidUser() {
    console.log("Login success.....");
  }
}


// outside of the class 
// create an object

const userObj = new User("DemoUser", "1234567");

// how to access the variable and methods using object
console.log(userObj.userName);
console.log(userObj.password);

userObj.loginWithValidUser();
