let str = "madam";
let rev = "";
for (let cha of str) {
  rev = cha + rev;
}

if (str === rev) {
  console.log("palindrome");
} else {
  console.log("not palindrome");
}
