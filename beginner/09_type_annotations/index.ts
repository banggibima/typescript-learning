// Lesson type_annotations: Anotasi Tipe
//
// Apa yang dipelajari:
// - Anotasi pada variabel, parameter, dan return type
// - Kapan mengandalkan inference dan kapan menulis tipe eksplisit
// - Tipe object inline
// - Tipe array of objects
// - Return type void
//
// Output yang diharapkan:
// Nilai variabel beranotasi, hasil fungsi bertipe, dan total belanja.

console.log("=== Anotasi Variabel ===");
let username: string = "ana";
let age: number = 30;
let isActive: boolean = true;
const tags: string[] = ["typescript", "bun"];
const pair: [string, number] = ["umur", age];
console.log(`username = ${username}`);
console.log(`age      = ${age}`);
console.log(`isActive = ${isActive}`);
console.log(`tags     = ${tags.join(", ")}`);
console.log(`pair     = ${pair[0]}: ${pair[1]}`);

console.log("=== Inference vs Explicit ===");
const inferred = "halo"; // string, disimpulkan otomatis
const explicit: string = "halo"; // string, ditulis manual
let flexible = 10; // number
flexible = 20;
console.log(`inferred = ${inferred}`);
console.log(`explicit = ${explicit}`);
console.log(`flexible = ${flexible}`);

console.log("=== Anotasi Fungsi ===");
function add(a: number, b: number): number {
  return a + b;
}
const multiply = (a: number, b: number): number => a * b;
console.log(`add(2, 3)      = ${add(2, 3)}`);
console.log(`multiply(4, 5) = ${multiply(4, 5)}`);

function greet(name: string, greeting?: string): string {
  return `${greeting ?? "Halo"}, ${name}!`;
}
console.log(greet("Budi"));
console.log(greet("Citra", "Selamat pagi"));

console.log("=== Object Type Inline ===");
const product: {
  id: number;
  name: string;
  price: number;
  discount?: number;
} = {
  id: 101,
  name: "Keyboard",
  price: 350000,
  discount: 50000,
};
console.log(product);

function totalPrice(item: { price: number; discount?: number }): number {
  return item.price - (item.discount ?? 0);
}
console.log(`totalPrice = ${totalPrice(product)}`);

console.log("=== Array of Objects Inline ===");
const cart: { name: string; quantity: number }[] = [
  { name: "Mouse", quantity: 2 },
  { name: "Monitor", quantity: 1 },
];
const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
console.log(`jumlah item = ${itemCount}`);

console.log("=== Return Type void ===");
function logMessage(message: string): void {
  console.log(`log: ${message}`);
}
logMessage("anotasi void menandakan fungsi tidak mengembalikan nilai");
export {};
