// write a js function to find the missing number between 0-9
// function findMissingNumber(arr) {
    
//     let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
//     let findMissingNum = null;
//     for (let i = 1; i <= 9; i++){
//         if (!arr.includes(numbers[i])){ {
//             findMissingNum = numbers[i];
//         }
//     }
//     return findMissingNum;
  
// }
//   console.log(findMissingNumber([1, 2, 3, 4, 5, 6, 7, 8])); 

// function findMissingLetter(str) {
//     let alphabet = "123456789";
//     for (let i = 0; i < alphabet.length; i++) {
//         if (!str.includes(alphabet[i])) {
//             findMissing = alphabet[i];
//         }
//     }
//       return alphabet;  
    //  find missing numbers between 0-9
// function findMissingNumber(arr) {
//     let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];      
//     let findMissingNum = "";
//     for (let i = 0; i <= 9; i++){
//         if (!arr.includes(numbers[i])){ 
//             findMissingNum = numbers[i];
//         }
//     }
//     return findMissingNum;
  
// }
//   console.log(findMissingNumber([1, 2, 3, 4, 5, 6, 7, 8])); 

// function findMissingNumber(arr) {
//     for (let i = 1; i <= 9; i++) {
//         if (!arr.includes(i)) {
//             return i;
//         }
//     }
// }

// console.log(findMissingNumber([1,2,3,4,5,6,7,8]));

function findMissingAlpha(arr) {
    let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (let i = 0; i < alphabet.length; i++) {
        if (!arr.includes(alphabet[i])){
            
            return alphabet[i];
        }
    }   
 }
    

console.log(findMissingAlpha(["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y"]));