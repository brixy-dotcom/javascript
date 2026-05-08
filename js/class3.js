// // write a program to check if a particulat string is a pali drone, if it's a palinedrome, return true, if not return false
// function isPalindrome(str){
//     // create a loop to look through the string and compare the first and last character, then move inward until the middle of the string is reached
//     // change input to lower case to make it case insensitive
//     let input = str.toLowerCase();
//     let result = "";
//     for( let i = input.length-1; i >= 0; i--) {
//         result += input[i];
//     }
//     // return result === str;
//     return result === input;
//     // return( sr)
// }
// console.log(isPalindrome("Ebube"));


/* An atm has 100, 20, 9, and 1 Naira bills (NGN) available to be dispensed.  
    Given an amount between 0 and 10,000 Naira (inclusive) and asaiming that the ATM wants to use as few bills as possible, 
    determine  the minimal number of 100, 20, 9, and 1 dollar bills the ATM needs to dispense (in that order).
    Here's the specification for the withdraw method you'll complete. 
*/

// Withdraw  (amount) 

// Parameters 
// Amount: Number - amount of money to withdraw. Assume that the amount is always divisible into 100, 20, 9, and 1 bills.

// Return value
// Array  <Number> An array of 4 integers representing the number of 100, 20, 9, and 1 Naira bills needed to complete the withdraw  (in that order). Constraints: 0《amount《10,000.

// Examples 
// Amount         return value
// 1049              [10,2,1,0]
// 130                [1,1,1,1]
function withdraw(amount) {
    let bills = [100, 20, 9, 1];
    let result = "";
    for (let i = 0; i < bills.length; i += 1) {
        result += Math.floor(amount / bills[i]) + ",";
        amount %= bills[i];
    }
    return result.slice(0, -1).split(",").map(Number);
}
console.log(withdraw(1049));