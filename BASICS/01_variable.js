const account_ID = 1234567890; // account number , const is used for values that should not change
let account_balance = 1000; // account balance, let is used for values that can change
var account_type = "savings"; // account type, var is an older way to declare variables, it has function scope and can be redeclared
let accountEmail = "john.doe@example.com";
let accountState; // account state, declared but not initialized, will be undefined
accountCity = "New York"; // This will create a global variable since it's not declared with var, let, or const
console.log("Account ID:", account_ID);
console.log("Account Balance:", account_balance);
console.log("Account Type:", account_type);
console.log("Account Email:", accountEmail);
console.log("Account City:", accountCity);
console.log("Account State:", accountState);

// Updating the account balance
account_balance += 500; // adding 500 to the existing balance
console.log("Updated Account Balance:", account_balance);

// Attempting to change the account ID will result in an error since it's a constant
// account_ID = 9876543210; // This will throw an error because account_ID is a constant
console.table([account_ID, account_balance, account_type, accountEmail, accountCity]); // Displaying the variables in a table format for better visualization