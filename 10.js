const products = [
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 800 },
  { name: "Laptop", price: 50000 },
];

let result = products.reduce((item, product) => {
  return item + product.price;
},0);
console.log(result);
