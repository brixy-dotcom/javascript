// let user = {
//     firstName: "princess",
//     lastName: "leo",
//     email: "princessleo@example.com",
//     password: "password123",
//     salary: 50000,
//     depth: 3000,
//     isActive: true,
//     isLoggedIn: false,
//     skills: ["html", "css", "javascript", "python", "java"],
//     role:{
//         title: "Engineer",
//         level: junior,

//     }
//     },
//     fullName: function() {
//         return this.firstName+ " " + this.lastName;
//     },
// };
// keys are name, depth and isActive
// console.log(user.name);

// user.depth = 5000;
// console.log(user);
// console.log(Object.values(user)[0]);
// user["name"] = "leo";
// // console.log(user);
// for(let key in user) {
//     console.log(key, user[key]);
// }

// const {email, password} = user;
// console.log(`email: ${email}, password: ${password}`);


    // array destructuring
const fruits = ["mango", "apple", "pears", "lemon"];
// const [first, second, third, fourth] = fruits;
// console.log(second, third, fourth);

// const [,, myFavorite] = fruits;
// console.log(myFavorite);

let a = 5;
let b = 10;
[a,b] = [b,a];    
console.log(a, b);
// const numers = [5,10];
// const [a,b] = numers;
// console.log(b,a);
