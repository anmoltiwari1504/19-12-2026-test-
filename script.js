const products = [
  { name: "Keyboard", price: 45, inStock: true },
  { name: "Mouse", price: 20, inStock: false },
  { name: "Monitor", price: 180, inStock: true }
];

function getProducts(products) {
  return products
    .filter(product => product.inStock && product.price < 100)
    .map(product => product.name);
}

console.log(getProducts(products));

function countWords(words) {
  return words.reduce((acc, word) => {
    acc[word] = (acc[word] || 0) + 1;
    return acc;
  }, {});
}

console.log(countWords(["red", "blue", "red"]));