// const fruit = ['apple', 'banana', 'orange', 'grape', 'kiwi'];
// fruit.push('mango'); // Adding an item to the end of the array
// fruit.unshift('strawberry');

// // remove the first item from the array
// fruit.shift();

// // add from the middle or remove from the middle
// fruit.splice(2, 0, 'pear'); // Adding 'pear' at index 2
// // fruit.splice(1, 1); // Removing the item at index 1
// let add_kiwi = fruit[2]; // Accessing the item at index 2
// fruit[2] = 'watermelon'; // Modifying the item at index 2

// console.log(fruit); // Output: ['strawberry', 'apple', 'watermelon', 'orange', 'grape', 'kiwi', 'mango']
// let num_fruits = fruit.length;
// let fruit_item = fruit[0]; // Accessing the first item in the array
// let last_fruit = fruit[fruit.length - 1]; // Accessing the last item in the array

// console.log(num_fruits); // Output: 5
// console.log(fruit_item); // Output: apple
// console.log(last_fruit); // Output: kiwi

// for (let i = 0; i < fruit.length; i++) {
//     console.log(fruit[i]);
// }
// let i = 0;
// while (i < fruit.length) {
//     console.log(fruit[i]);
//     i++;
// }

// for(let i=0; i<fruit.length; i++){
//     console.log(i+":" + fruit[i]);
// }

// function sumEven(numbers) {
//     let sum = 0;
//     for (let i = 0; i < numbers.length; i++) {
//         // if (numbers[i] % 2 === 0) {
//             sum += numbers[i];
//         }
//     }
//     return sum;
// }
// console.log(sumEven([1, 2, 3, 4, 5]));

// sum of all numbers from 50 and above
// function sumAbove50(numbers) {
//     let sum = 0;
//     for (let i = 0; i < numbers.length; i++) {
//         if (numbers[i] >= 50) {
//             sum += numbers[i];
//         }
//     }
//     return sum;
// }
// console.log(sumAbove50([6, 12, 50, 30, 10, 100,]));

// a refrigerator record temperature readings throughout the day.
// temperature above 80 degree celsius are considered critical. write a program to count how many reading are above 80 degree celsius.
// calculate the average temperature 
function countCriticalReadings(temperatures) {
    let count = 0;
    let sum = 0;
    for (let i = 0; i < temperatures.length; i++) {
        if (temperatures[i] > 80) {
            count++;
        }
        sum += temperatures[i];
    }
    let average = sum / temperatures.length;
    return { count, average };
}
const readings = [75, 82, 90, 78, 85, 80, 88];
const result = countCriticalReadings(readings);
console.log(`Number of critical readings: ${result.count}`);
console.log(`Average temperature: ${result.average.toFixed(2)}°C`);