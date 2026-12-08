// Lesson objects: Object, Destructuring, dan Spread
//
// Apa yang dipelajari:
// - Object literal dengan tipe inline
// - Destructuring beserta default dan nested
// - Spread untuk menyalin dan memperbarui object
// - Optional property
// - Object.entries, Object.keys, dan Object.values
//
// Output yang diharapkan:
// Data user, hasil destructuring, object hasil spread, dan ringkasan nilai.

console.log("=== Object Literal ===");
type Address = { city: string; country: string };
type User = {
  id: number;
  name: string;
  age: number;
  email?: string;
  address: Address;
};

const user: User = {
  id: 1,
  name: "Ana",
  age: 30,
  address: { city: "Bandung", country: "Indonesia" },
};
console.log(user);

console.log("=== Destructuring ===");
const {
  name,
  age,
  email = "(belum diisi)",
  address: { city, country },
} = user;
console.log(`name  = ${name}`);
console.log(`age   = ${age}`);
console.log(`email = ${email}`);
console.log(`city  = ${city}, ${country}`);

console.log("=== Spread ===");
const older = { ...user, age: user.age + 1 };
const withEmail = { ...user, email: "ana@example.com" };
const moved = { ...user, address: { ...user.address, city: "Jakarta" } };
console.log(`older age   = ${older.age}`);
console.log(`withEmail   = ${withEmail.email}`);
console.log(`moved city  = ${moved.address.city}`);
console.log(`user asli   = ${user.address.city}`);

console.log("=== Optional Property ===");
const emailText = user.email?.toUpperCase() ?? "(belum diisi)";
console.log(`emailText = ${emailText}`);

console.log("=== Object.entries / keys / values ===");
const scores: Record<string, number> = {
  matematika: 90,
  fisika: 85,
  kimia: 88,
};
console.log(`keys   = ${Object.keys(scores).join(", ")}`);
console.log(`values = ${Object.values(scores).join(", ")}`);

let total = 0;
for (const [subject, score] of Object.entries(scores)) {
  total += score;
  console.log(`${subject}: ${score}`);
}
console.log(`rata-rata = ${(total / Object.values(scores).length).toFixed(2)}`);

console.log("=== Nested Access ===");
console.log(`Kota user: ${user.address.city}`);
console.log(`Negara user: ${user.address.country}`);
export {};
