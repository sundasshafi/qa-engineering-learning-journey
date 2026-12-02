
const username: string = "qa_tester";
const accountBalance: number = 500;
const isLoggedIn: boolean = true;

let failedLoginAttempts: number = 0;

console.log("Username: " + username);
console.log("Account balance: " + accountBalance);
console.log("Is the user logged in? " + isLoggedIn);

failedLoginAttempts = failedLoginAttempts + 1;

console.log("Failed login attempts: " + failedLoginAttempts);

