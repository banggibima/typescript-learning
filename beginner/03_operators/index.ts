// Lesson operators: Operator Aritmatika, Logika, dan Nullish
//
// Apa yang dipelajari:
// - Operator aritmatika dan perbandingan (=== vs ==)
// - Operator logika &&, ||, !
// - Nullish coalescing ?? dan optional chaining ?.
// - Operator bitwise
// - Nullish assignment ??=
//
// Output yang diharapkan:
// Hasil setiap operator, termasuk perbedaan ?? dengan || dan contoh bitwise.

console.log("=== Aritmatika ===");
const a = 10;
const b = 3;
console.log(`a + b  = ${a + b}`);
console.log(`a - b  = ${a - b}`);
console.log(`a * b  = ${a * b}`);
console.log(`a / b  = ${a / b}`);
console.log(`a % b  = ${a % b}`);
console.log(`a ** b = ${a ** b}`);

let counter = 5;
counter += 2;
counter *= 2;
console.log(`counter setelah += dan *= : ${counter}`);

console.log("=== Perbandingan ===");
function compareLoose(left: number | string, right: number | string): void {
  console.log(`${String(left)} == ${String(right)}  -> ${left == right}`);
  console.log(`${String(left)} === ${String(right)} -> ${left === right}`);
}
compareLoose(1, "1");
console.log(`2 >= 2    -> ${2 >= 2}`);
console.log(`"a" < "b" -> ${"a" < "b"}`);

console.log("=== Logika ===");
const isLoggedIn = true;
const isAdmin = false;
console.log(`isLoggedIn && isAdmin -> ${isLoggedIn && isAdmin}`);
console.log(`isLoggedIn || isAdmin -> ${isLoggedIn || isAdmin}`);
console.log(`!isAdmin              -> ${!isAdmin}`);

console.log("=== || vs ?? ===");
const emptyText = "";
const nullText: string | null = null;
console.log(`"" || "default"  -> ${emptyText || "default"}`);
console.log(`null ?? "default" -> ${nullText ?? "default"}`);

console.log("=== Optional Chaining ===");
type Profile = { name: string; address?: { city: string } };
const profile: Profile = { name: "Ana" };
console.log(`kota: ${profile.address?.city ?? "belum diisi"}`);

console.log("=== Bitwise ===");
const x = 5; // 0101
const y = 3; // 0011
console.log(`5 & 3      = ${x & y}`);
console.log(`5 | 3      = ${x | y}`);
console.log(`5 ^ 3      = ${x ^ y}`);
console.log(`~5         = ${~x}`);
console.log(`5 << 1     = ${x << 1}`);
console.log(`5 >> 1     = ${x >> 1}`);
console.log(`-1 >>> 28  = ${-1 >>> 28}`);

console.log("=== ??= ===");
type Config = { theme?: string; language?: string };
const config: Config = { language: "id" };
config.theme ??= "dark";
config.language ??= "en";
console.log(`theme    = ${config.theme}`);
console.log(`language = ${config.language}`);
export {};
