let arr = [20, 10, 50, 80, 30];
let largest = arr[0];
for (let num of arr) {
  if (num > largest) {
    largest = num;
  }
}
console.log(largest);
