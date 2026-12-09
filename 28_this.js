// this keyword

let studentObj = {
  stdName: "Akshay",
  stdID: 123,

  abc: function () {
    console.log("My Name is : " + this.stdName);
    console.log("My ID  is : " + this.stdID);
  },
};


studentObj.study();