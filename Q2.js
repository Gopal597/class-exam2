// function Check_vowels(str) {
//   let vowels = 0;
//   for (let i = 0; i < str.length; i++) {
//     if (
//       str[i] === "a" ||
//       str[i] === "e" ||
//       str[i] === "i" ||
//       str[i] === "o" ||
//       str[i] === "u" ||
//       str[i] === "A" ||
//       str[i] === "E" ||
//       str[i] === "I" ||
//       str[i] === "O" ||
//       str[i] === "U"
//     ) {
//       vowels++;
//     }
//   }
//   return vowels;
// }
// console.log(Check_vowels("gopal"));

let str = "JavaScript";
let count = 0;
for (let val of str) {
  if (val === "a" || val === "e" || val === "i" || val === "o" || val === "u") {
    count++;
  }
}

console.log(`number of vowels: ${count}`);
