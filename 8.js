const products = [
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 800 },
  { name: "Laptop", price: 50000 },
];

for (let item of products) {
  if (item.price > 500) {
    console.log(item.price);
  }
}
