const users = [
  {
    name: "Rahul",
    age: 22,
    isActive: true,
  },
  {
    name: "Amit",
    age: 18,
    isActive: false,
  },
  {
    name: "Priya",
    age: 24,
    isActive: true,
  },
];

const activeUsers = users.filter(user => user.isActive);

console.log(activeUsers);

