let myObj = {
  myName: "DD",
  myID: 22,
  myEmail : "dd@gmail.com",
  myDept: "IT",
  myRole: "QA Lead",
  mySkill: "Automation",
  isRemote: true,

  checkEmailTask: function () {
    console.log("open laptop ");
    console.log("login with : " + this.myEmail);
    console.log("open email inbox");
  },

  checkJiraBoard: function () {
    console.log("login");
    console.log("open jira board");
    console.log("select my username : " + this.myName);
  },
};

console.log(myObj.myName);
myObj.checkEmailTask();
myObj.checkJiraBoard();