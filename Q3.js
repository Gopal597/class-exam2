let str = "hello";
let rev = "";
for (let char of str) {
  rev = char + rev;
}

console.log(`Reverse string : ${rev}`);
