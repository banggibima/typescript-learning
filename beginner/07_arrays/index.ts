// Lesson arrays: Array, Method, dan Tuple
//
// Apa yang dipelajari:
// - Array literal dan anotasi number[]
// - Method map, filter, reduce, find, some, every, dan sort
// - Readonly array agar tidak bisa diubah
// - Tuple untuk pasangan nilai dengan tipe tetap
//
// Output yang diharapkan:
// Hasil setiap method array, isi readonly array, dan nilai tuple.

console.log("=== Array Literal ===");
const numbers: number[] = [5, 3, 8, 1, 9, 2];
console.log(`numbers = [${numbers.join(", ")}]`);
console.log(`panjang = ${numbers.length}`);
console.log(`numbers[0] = ${numbers[0] ?? "tidak ada"}`);

console.log("=== map dan filter ===");
const doubled = numbers.map((n) => n * 2);
const even = numbers.filter((n) => n % 2 === 0);
console.log(`map    -> [${doubled.join(", ")}]`);
console.log(`filter -> [${even.join(", ")}]`);

console.log("=== reduce ===");
const total = numbers.reduce((sum, n) => sum + n, 0);
const average = total / numbers.length;
console.log(`total   = ${total}`);
console.log(`average = ${average.toFixed(2)}`);

console.log("=== find, some, every ===");
const found = numbers.find((n) => n > 7);
console.log(`find(n > 7)     = ${found ?? "tidak ditemukan"}`);
console.log(`some(n < 0)     = ${numbers.some((n) => n < 0)}`);
console.log(`every(n > 0)    = ${numbers.every((n) => n > 0)}`);

console.log("=== sort ===");
const ascending = [...numbers].sort((a, b) => a - b);
const descending = [...numbers].sort((a, b) => b - a);
console.log(`ascending  = [${ascending.join(", ")}]`);
console.log(`descending = [${descending.join(", ")}]`);
console.log(`numbers tetap = [${numbers.join(", ")}]`);

console.log("=== Readonly Array ===");
const weekdays: readonly string[] = ["Senin", "Selasa", "Rabu"];
const uppercased = weekdays.map((day) => day.toUpperCase());
console.log(`weekdays = [${weekdays.join(", ")}]`);
console.log(`uppercased = [${uppercased.join(", ")}]`);
// weekdays.push("Kamis"); // error: readonly array tidak punya push

console.log("=== Tuple ===");
const point: [number, number] = [3, 4];
const [x, y] = point;
console.log(`point = (${x}, ${y})`);
const labeled: [label: string, value: number] = ["umur", 30];
console.log(`${labeled[0]} = ${labeled[1]}`);
const people: [string, number][] = [
  ["Ana", 30],
  ["Budi", 25],
];
for (const [personName, personAge] of people) {
  console.log(`${personName} berumur ${personAge}`);
}
export {};
