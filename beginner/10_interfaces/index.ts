// Lesson interfaces: Interface dan Bentuk Object
//
// Apa yang dipelajari:
// - Mendefinisikan interface untuk bentuk object
// - Property optional dan readonly
// - Interface extends interface lain
// - Index signature untuk object dinamis
// - Method signature
// - Perbedaan interface dengan type alias
//
// Output yang diharapkan:
// Data person dan employee, isi map konfigurasi, hasil kalkulator,
// serta contoh perbedaan interface dan type.

console.log("=== Interface Dasar ===");
interface Person {
  readonly id: number;
  name: string;
  nickname?: string;
}

const person: Person = { id: 1, name: "Ana" };
console.log(person);
// person.id = 2; // error: id readonly

console.log("=== Interface extends ===");
interface Employee extends Person {
  department: string;
}

const employee: Employee = {
  id: 2,
  name: "Budi",
  nickname: "Bud",
  department: "Engineering",
};
console.log(employee);
console.log(`nickname = ${employee.nickname ?? "(tidak ada)"}`);

console.log("=== Index Signature ===");
interface StringMap {
  [key: string]: string;
}

const env: StringMap = {
  API_URL: "https://example.com",
  MODE: "development",
};
const modeKey = "MODE";
console.log(`env[MODE] = ${env[modeKey] ?? "(tidak ada)"}`);
const entries = Object.entries(env);
for (const [key, value] of entries) {
  console.log(`${key} = ${value}`);
}

console.log("=== Method Signature ===");
interface Calculator {
  readonly label: string;
  add(a: number, b: number): number;
  multiply(a: number, b: number): number;
}

const calculator: Calculator = {
  label: "kalkulator sederhana",
  add: (a, b) => a + b,
  multiply: (a, b) => a * b,
};
console.log(`${calculator.label}: 3 + 4 = ${calculator.add(3, 4)}`);
console.log(`${calculator.label}: 3 * 4 = ${calculator.multiply(3, 4)}`);

console.log("=== Interface vs Type ===");
// Interface bisa digabung lewat declaration merging.
interface Box {
  width: number;
}
interface Box {
  height: number;
}
const box: Box = { width: 10, height: 20 };
console.log(`box = ${box.width} x ${box.height}`);

// Type alias lebih cocok untuk union dan nama tipe yang kompleks.
type Id = string | number;
const userId: Id = 123;
const orderId: Id = "ORD-1";
console.log(`userId = ${userId}, orderId = ${orderId}`);
export {};
