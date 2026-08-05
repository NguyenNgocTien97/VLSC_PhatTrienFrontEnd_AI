// console.log("Hello World");
// alert("welcom to javascript");

//Vòng Lập?
// for (let i = 1; i <= 100; i++) {
//     console.log(i);
// }

// while in ra các số chẵn từ 0 - 20
// let i = 0;
// while (i <= 20) {
//     if (i % 2 == 0) {
//         console.log(i);
//         i += 2;
//     }
// }

// let i = 1;
// do {
//     console.log(i);
//     i++;
// } while (i <= 5);

// array?
// let score1 = 69;
// let score2 = 53;
// let score3 = 71;
// let score4 = 45;

let score = [69, 53, 71, 45, 88];
let fruits = ["Apple", "Banana", "Orange", "Mango", "Pineapple"];

//arrow function
fruits.forEach(function (item) {
    console.log(item);
});

fruits.forEach(item => console.log(item));

// Lập theo tuần tự
// for (let fruit of fruits) {
//     console.log(fruit);
// }

// lập theo chữ số index
// for(let i = 0; i < score.length; i++){
//     console.log(score[i])
// }

// console.log(score[0]);
// console.log(score.length);
// console.log(score[score.length - 1]);