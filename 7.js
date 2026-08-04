let arr = [20, 10, 50, 80, 30];

let largest = arr[0];
let secondLargest = arr[0];

for (let num of arr) {
    if (num > largest) {
        secondLargest = largest;
        largest = num;
    } else if (num > secondLargest && num != largest) {
        secondLargest = num;
    }
}

console.log("Second Largest Number:", secondLargest);