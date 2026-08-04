const products = [
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 800 },
  { name: "Laptop", price: 50000 },
];

let result = products.map((item) => {
  console.log(item.name);
});
