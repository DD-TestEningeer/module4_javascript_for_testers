// create the employee object in JS

let empObj = {
  compName: "ABC Tech",
  empName: "Rahul",
  empID: 1234,
  isFullTime: true,
  empDept: "IT",
  empDesg: "QA Automation Engineer",
  empLevel: "Senior",
  empSkill: {
    empManualSkill: "Jira",
    empAutomationSkill: "Selenium",
    empLang: "Java",
  },
};

// data type

console.log(typeof empObj);
console.log(typeof empObj.isFullTime);
console.log(typeof empObj.empSkill);

// how to access the object  and inner object
console.log(empObj);
console.log(empObj.empSkill);
console.log(empObj.empSkill.empManualSkill);

// let empSkill = {
//      empManualSkill : "Jira",
//      empAutomationSkill: "Selenium"
// }
