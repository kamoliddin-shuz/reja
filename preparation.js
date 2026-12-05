// console.log("Jack Ma's advice");
// const list = ["Be a good student", // 0-20
// "Choose a right boss and make a lot of mistakes", // 21-30
// "Work on yourself", // 31-40
// "Work on what you are good at", // 41-50
// "Invest in yourself", // 51-60
// "Enjoy your rest of your life", // 61
// ];

// function giveMeAdvice(a, callback) {
//     if (typeof a !== "number") callback("insert a number", null);
//     else if (a <= 20) callback(null, list[0]);
//     else if (a >= 20 && a <= 30) callback(null, list[1]);
//     else if (a >= 30 && a <= 40) callback(null, list[2]);
//     else if (a >= 40 && a <= 50) callback(null, list[3]);
//     else if (a >= 50 && a <= 60) callback(null, list[4]);
//     else {
//         callback(null, list[5]);
//     }
// }

// giveMeAdvice(54, (err, data) => {
//     if (err) console.log("ERROR:", err);
//     else {
//         console.log("Answer:", data);
//     }
// });

// let count = 0;
// while (count <= 10) {
//     console.log('executed', count);
//     count++;
// }

// for (let i = 0; i <= 10; i++) {
    // console.log('executed:', i)
// }

// for (let i = 10; i >= 0; i--){
//     console.log('executed:', i);
// }

// const fruits = ['kiwi', 'lemon'];
// fruits.map((ele, index) => {
//     console.log(`${index}: ${ele}`);
// });

// const fruits = ['kiwi', 'apple', 'lemon'];
// for(const ele of fruits) {
//     console.log(ele);
// } 

function countLetter(letter, word) {
  let count = 0;

  for (let i = 0; i < word.length; i++) {
    if (word[i] === letter) {
      count++;
    }
  }
  return count;
}

console.log(countLetter("e", "engineer")); 

  
