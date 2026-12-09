// Sample catalogue, shaped like the JSON an API would return
const rawProducts = [
  { id: 1, name: "Wireless Mouse", category: "Accessories", price: "12.50", stock: 14 },
  { id: 2, name: "Mechanical Keyboard", category: "Accessories", price: "49.90", stock: 6 },
  { id: 3, name: "27\" Monitor", category: "Screens", price: "189.00", stock: 3 },
  { id: 4, name: "USB-C Hub", category: "Accessories", price: "24.99", stock: 0 },
  { id: 5, name: "Laptop Stand", category: "Office", price: "32.00", stock: 9 },
  { id: 6, name: "Noise-Cancelling Headset", category: "Audio", price: "79.00", stock: 5 },
];

// The API sends prices as strings. Convert them once, when the data enters the app,
// so every component receives a number and can do arithmetic with it.
const products = rawProducts.map((product) => ({ ...product, price: Number(product.price) }));

export default products;
