class Test {
  run() {
    console.log("Running test");
  }

//     run() {
//     console.log("Running teste   test");
//   }
}

class ApiTest extends Test {
  run() {
    console.log("Running API test");
  }
}


let obj = new ApiTest();

obj.run();