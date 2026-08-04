products = [
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 800 },
  { name: "Laptop", price: 50000 },
];

let product = products.find((item) => item.name === "Keyboard");

console.log(product);
