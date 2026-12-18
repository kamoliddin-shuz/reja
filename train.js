// TASK K: 

// Shunday function yozing, u string qabul qilsin va string ichidagi unli harflar sonini qaytarsin.
// MASALAN: countVowels("string") return 1;

function countVowels(str) {
  const vowels = "aeiou";
  let count = 0;

  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("string")); // 1
console.log(countVowels("engineer")); // 4


// TASK F:

// Yagona string argumentga ega findDoublers nomli function tuzing
// Agar stringda bittadan ortiq bir xil harflar ishtirok etgan bo'lsa
// true yokida false natija qaytarsin.

// MASALAN: findDoublers("hello"); natija true qaytadi. Sababi ikki marotaba takrorlangan 'll' harfi mavjud!

// function findDoublers(str) {
//   return new Set(str).size !== str.length;
// }

// // Tekshirish:
// console.log(findDoublers("hello"));     // true ('l' harfi 2 marta qatnashgan)
// console.log(findDoublers("world"));     // false (barcha harflar har xil)
// console.log(findDoublers("fantastic")); // true ('a' va 't' harflari 2 martadan qatnashgan)


// TASK D : 

// Shunday function tuzing, u 2ta string parametr ega bolsin, hamda agar har ikkala string bir hil harflardan iborat bolsa true aks holda false qaytarsin

// MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;

// function checkContent(str1, str2) {
//   if (str1.length !== str2.length) {
//     return false;
//   }
//   const sorted1 = str1.split("").sort().join("");
//   const sorted2 = str2.split("").sort().join("");
//   return sorted1 === sorted2;
// }

// // Tekshirish:
// console.log(checkContent("mitgroup", "gmtiprou")); // true
// console.log(checkContent("mitgroup", "mitgrou"));  // false
// console.log(checkContent("hello", "world"));       // false


// MITASK-C 

// Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin.
// MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!

// class Shop {
//   constructor(non, lagmon, cola) {
//     this.non = non;
//     this.lagmon = lagmon;
//     this.cola = cola;
//   }

//   getTime() {
//     const now = new Date();
//     const hours = String(now.getHours()).padStart(2, "0");
//     const minutes = String(now.getMinutes()).padStart(2, "0");
//     return `${hours}:${minutes}`;
//   }

//   qoldiq() {
//     const time = this.getTime();
//     const message = `hozir ${time}da ${this.non}ta non, ${this.lagmon}ta lagmon va ${this.cola}ta cola mavjud!`;
//     console.log(message);
//     return message;
//   }
 
//   sotish(mahsulot, soni) {
//     const time = this.getTime();
//     if (this[mahsulot] === undefined) {
//       console.log(`Hozir ${time}da bunday mahsulot topilmadi!`);
//       return;
//     }
//     if (this[mahsulot] < soni) {
//       console.log(`Hozir ${time}da yetarli ${mahsulot} mavjud emas!`);
//       return;
//     }
//     this[mahsulot] -= soni;
//     console.log(`Hozir ${time}da ${soni}ta ${mahsulot} sotildi!`);
//   }

//   qabul(mahsulot, soni) {
//     const time = this.getTime();
//     if (this[mahsulot] === undefined) {
//       console.log(`Hozir ${time}da bunday mahsulot topilmadi!`);
//       return;
//     }
//     this[mahsulot] += soni;
//     console.log(`Hozir ${time}da ${soni}ta ${mahsulot} qabul qilindi!`);
//   }
// }

// // Tekshirish: 
// const shop = new Shop(4, 5, 2);
// shop.qoldiq();
// shop.sotish("non", 3);
// shop.qabul("cola", 4);
// shop.qoldiq();



// TASK B: 

// Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

// function countDigits(str) {
//     let count = 0;

//     for (let i = 0; i < str.length; i++) {
//         if (str[i] >= "0" && str[i] <= "9") {
//             count++;
//         }
//     }

//     return count;
// }

// console.log(countDigits("ad2a54y79wet0sfgb9")); // 7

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



