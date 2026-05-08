// const nameWithouspace = "ri ce";

// let nameWithouspace =checkName.replace(" ", "");
// // console.log(nameWithouspace); // Output: "rice"

// let outcome = nameWiththouspace.toUpperCase();

// let outcome = nameWiththouSpace.includes("d");
// console.log(outcome); // Output: true

// const thirtyAndAbove = (numbers)=>{
//     return numbers.filter((numbers) =>30);
    
// }
// // console.log(thirtyAndAbove([12,45,12,60,2,4,10]))  

// let username ="delight, is a beauty late comer";
// let usernameTrim = username.trim();
// console.log(usernameTrim.length); // Output: 'delight, is a beauty late comer'

// let moddifiedUsername = username.split(",");
// console.log(moddifiedUsername); // Output: ['delight', ' is a beauty late comer']
// let modifiedUsername2 = username.join(" ");
// console.log(modifiedUsername2); // Output: 'delight is a beauty late comer'

// console.log(username.length);

// function validUsername(){
//     let username = document.querySelector("#username").value;
//     let error =document.querySelector(".errortext");

//     if(username.length < 5){
//         error.textContent = "Username must be at least 5 characters long";
//     }else{
//         error.textContent = "";
//     }
// }

// let btn_send = document.querySelector("#btnSubmit");
// btn_send.addEventListener("click",()=>{
//     validUsername();
// })

// function countVowelAndConsonant(str){
//     let vowels = "aeiouAEIOU";
//     let vowelCount = 0;
//     let consonantCount = 0;
//     for(let i = 0; i < str.length; i++){
//         let charater = str. charAt(i);
//         if(vowels.includes(charater)){
//             vowelCount++;
//         }else{
//             consonantCount++;
//         }
//     }
//     return { vowels: vowelCount, consonants: consonantCount };
// }

// console.log(countVowelAndConsonant("ebube")); // Output: { vowels: 2, consonants: 2 }

// function countUpperAndLowerCase(str){
//     let upperCaseCount = 0;
//     let lowerCaseCount = 0;
//     for(let i = 0; i < str.length; i++){
//         let charater = str.charAt(i);
//         if(charater >= "A" && charater <= "Z"){
//             upperCaseCount++;
//         }else{
//             lowerCaseCount++;
//         }
//         }
//     return { upper: upperCaseCount, lower: lowerCaseCount };
// }
// console.log(countUpperAndLowerCase("MIKe")); // Output: { upper: 2, lower: 8 }

// function swapCase(str){
//     let swapped = "";
//     for(let i=0; i<str.length; i++){
//      let charater = str.charAt(i);
//     //  if(character = "abcdefghijklmnopqrstuvwxyz")
//         let swapCase = checkName.replace "abcdefghijklmnopqrstuvwxyz","ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//     }
//     }
// console.log(swapCase("Mike"));

function swapCase(str=""){
    let result ="";
    for(let i=0; i<str.length; i++){
        let chara =str.charAt(i);
        if(chara ==chara.toUpperCase()){
            results+=chara.toLowerCase();
        }else{
            result+=chara.toUpperCase();
        }
            }
        }

        return result;
    

    console.log(swapCase("EBuBe"))