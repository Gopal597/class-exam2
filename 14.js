const student = {
  name: "Rahul",
  marks: [90, 85, 80, 95, 80],
};

let total = student.marks.reduce((sum, mark) => sum + mark, 0);

let average = total / student.marks.length;

let grade;

if (average >= 80) {
  grade = "A";
} else if (average >= 60) {
  grade = "B";
} else if (average >= 40) {
  grade = "C";
} else {
  grade = "Fail";
}

console.log("Name :", student.name);
console.log("Total :", total);
console.log("Average :", average);
console.log("Grade :", grade);
