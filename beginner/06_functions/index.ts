// Lesson functions: Fungsi dan Parameter
//
// Apa yang dipelajari:
// - Function declaration dan arrow function
// - Parameter optional, default, dan rest
// - Return type eksplisit
// - Function overload
// - Callback sebagai parameter
//
// Output yang diharapkan:
// Hasil pemanggilan tiap jenis fungsi, termasuk overload dan callback.

console.log("=== Function Declaration ===");
function greet(name: string): string {
  return `Halo, ${name}!`;
}
console.log(greet("Ana"));

console.log("=== Arrow Function ===");
const square = (value: number): number => value * value;
const multiply = (a: number, b: number) => a * b;
console.log(`square(4)       = ${square(4)}`);
console.log(`multiply(3, 5)  = ${multiply(3, 5)}`);

console.log("=== Parameter Optional dan Default ===");
function formatPrice(value: number, currency?: string): string {
  return `${currency ?? "IDR"} ${value.toFixed(2)}`;
}
console.log(formatPrice(15000));
console.log(formatPrice(15000, "USD"));

function createUser(name: string, role = "member", ...tags: string[]): string {
  const suffix = tags.length > 0 ? ` [${tags.join(", ")}]` : "";
  return `${name} (${role})${suffix}`;
}
console.log(createUser("Budi"));
console.log(createUser("Citra", "admin", "backend", "typescript"));

console.log("=== Overload ===");
function describe(value: string): string;
function describe(value: number): string;
function describe(value: boolean): string;
function describe(value: string | number | boolean): string {
  if (typeof value === "string") {
    return `string "${value}"`;
  }
  if (typeof value === "number") {
    return `number ${value}`;
  }
  return `boolean ${String(value)}`;
}
console.log(describe("halo"));
console.log(describe(42));
console.log(describe(true));

console.log("=== Callback ===");
function applyTwice(value: number, transform: (n: number) => number): number {
  return transform(transform(value));
}
console.log(`applyTwice(3, +5)   = ${applyTwice(3, (n) => n + 5)}`);
console.log(`applyTwice(3, square) = ${applyTwice(3, square)}`);

const numbers = [1, 2, 3, 4];
const doubled = numbers.map((n) => n * 2);
console.log(`map dengan callback   = ${doubled.join(", ")}`);
export {};
