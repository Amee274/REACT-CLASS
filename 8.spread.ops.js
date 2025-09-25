/* 
this(...) is used to spread all elements in an array out so that we can copy,combine and paste them together as a 
new values
 */

let oddNumbers = [11, 37, 59];
let evenNumbers = [28, 48, 62];

// Combine into one array
let allNumbers = [...oddNumbers, ...evenNumbers];

console.log(allNumbers);