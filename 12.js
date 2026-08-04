const students = [
  { name: "A", marks: 80 },
  { name: "B", marks: 60 },
  { name: "C", marks: 95 }
];

students.sort((a, b) => b.marks - a.marks);

console.log(students);