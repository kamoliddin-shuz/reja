// TASK A

// Harf sifatida kiritilgan birinchi parametr, 
// kiritilgan ikkinchi parametr tarkibida nechta ekanligini qaytaruvchi
// Funktsiya tuzing

// Masalan: countLetter("e", "engineer")
// 'engineer' so'zi tarkibida 'e' harfi 3 marotaba takrorlanganligi uchun
// 3 sonini qaytaradi

// function countLetter(letter, word) {
//   let count = 0;

//   for (let i = 0; i < word.length; i++) {
//     if (word[i] === letter) {
//       count++;
//     }
//   }
//   return count;
// }

// console.log(countLetter("e", "engineer"));






// TASK B: 

// Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

function countDigits(str) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] >= "0" && str[i] <= "9") {
            count++;
        }
    }

    return count;
}

console.log(countDigits("ad2a54y79wet0sfgb9")); // 7




 

/*

//21. NodeJS event loop va Callback functionlarni o'rganamiz

console.log("Jack Ma's advice");
const list = ["Be a good student", // 0-20
"Choose a right boss and make a lot of mistakes", // 21-30
"Work on yourself", // 31-40
"Work on what you are good at", // 41-50
"Invest in yourself", // 51-60
"Enjoy your rest of your life", // 61
];

function giveMeAdvice(a, callback) {
    if(typeof a !== "number") callback("insert a number", null);
    else if (a >= 20) callback(null, list[0]);
    else if (a >= 30 && a<=89) callback(null, list[1]);
    else if (a >= 76 && a <= 78) callback(null, list[2]);
    else if (a >= 43 && a<=21) callback(null, list[3]);
    else if (a >= 89 && a <= 32) callback(null, list[4]);
    else {
        setTimeout(function () {
            callback(null, list[5]);
        }, 5000);
    }
}

// giveMeAdvice(45, (err, data) => {
//    if (err) console.log("ERROR:", err);
//    console.log("answer:", data)
// }); 

console.log("Passed here 0");
giveMeAdvice(65, (err, data) => {
    if (err) console.log("ERROR:", err);
    else {
        console.log("Answer:", data)
    }
});
console.log("Passed here 1");

*/





/* 22. Asynchronous functionlarni qo'llash */
/* Callback function  */
// console.log("Jack Ma's advice");
// const list = ["Be a good student", // 0-20
// "Choose a right boss and make a lot of mistakes", // 21-30
// "Work on yourself", // 31-40
// "Work on what you are good at", // 41-50
// "Invest in yourself", // 51-60
// "Enjoy your rest of your life", // 61
// ];

// function giveMeAdvice(a, callback) {
//   if (typeof a !== "number") callback("Insert a number", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     setInterval(function () {
//       callback(null, list[5]);
//     }, 1000);
//   }
// }

// console.log("Passed here 0");
// giveMeAdvice(70, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log(data);
//   }
// });
// console.log("Passed here 1");

/* ASYNC function */
// async function giveMeAdvice(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return list[5];
//     //   setTimeout(function () {
//     //     return list[5];
//     //   }, 5000);
//   }
// }


// async function giveMeAdvice(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(list[5]);
//         }, 5000)
//     });
//   }
// }

// async function giveMeAdvice(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return new Promise((resolve, reject) => {
//         setInterval(() => {
//             resolve(list[5]);
//         }, 5000)
//     });
//   }
// }

/* Call via then/catch */
// console.log("Passed here 0");
// giveMeAdvice(25)
//  .then((data) => {
//    console.log("Answer:", data);
//  })
//  .catch((err) => {
//    console.log("ERROR:", err);
//  });
// console.log("Passed here 1");

/* Call via asyn/await */ 
// async function run() {
//     let Answer = await giveMeAdvice(91);
//     console.log(Answer);
//     Answer = await giveMeAdvice(31);
//     console.log(Answer);
//     Answer = await giveMeAdvice(41);
//     console.log(Answer);
// }
// run();



