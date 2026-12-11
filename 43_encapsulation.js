// Encapsulation => Binding data and methods together.

class Account {
  constructor(name, panNo, mobNo, balance) {
    this.accountName = name;
    this.pancardNo = panNo;
    this.mobileNo = mobNo;
    this.accountBalance = balance;
  }

  // balance getter
  getBalance() {
    return this.accountBalance;
  }

  // balance setter
  updateBalance(newBalance) {
    // data control and validation

    if (newBalance <= 0) {
      console.log("invalid amount");
    } else {
      this.accountBalance = this.accountBalance + newBalance;
    }
  }
}


// Create Account 
let account1 = new Account("dd", "aaaaaaaa", 9222222222, 1000);

// check balance 
console.log( account1.accountName + " account balance is :  " + account1.getBalance() );

// update balance => 2000/-

account1.updateBalance(2000);

console.log( account1.accountName + " account balance is :  " + account1.getBalance() );
