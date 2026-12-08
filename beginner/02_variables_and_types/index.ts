// Lesson variables_and_types: Variabel dan Tipe Dasar
//
// Apa yang dipelajari:
// - let vs const dan kapan masing-masing dipakai
// - Tipe primitif: string, number, boolean, null, undefined, bigint, symbol
// - Type inference vs anotasi eksplisit
// - Perbedaan any, unknown, dan never
// - Operator typeof untuk memeriksa tipe saat runtime
//
// Output yang diharapkan:
// Nilai tiap variabel beserta tipe runtime-nya, lalu demo any/unknown/never.

console.log("=== let dan const ===");
let counter = 0;
counter = counter + 1;
const appName = "TypeScript Learning";
console.log(`counter = ${counter}`);
console.log(`appName = ${appName}`);

console.log("=== Tipe Primitif ===");
const title: string = "Belajar TS";
const score: number = 98.5;
const isActive: boolean = true;
const empty: null = null;
const notSet: undefined = undefined;
const bigNumber: bigint = 9007199254740993n;
const uniqueId: symbol = Symbol("id");

console.log(`string    : ${title}`);
console.log(`number    : ${score}`);
console.log(`boolean   : ${isActive}`);
console.log(`null      : ${String(empty)}`);
console.log(`undefined : ${String(notSet)}`);
console.log(`bigint    : ${bigNumber}`);
console.log(`symbol    : ${uniqueId.toString()}`);

console.log("=== Type Inference ===");
const inferredNumber = 42; // number
const inferredString = "halo"; // string
const inferredArray = [1, 2, 3]; // number[]
console.log(
  `${inferredNumber} | ${inferredString} | ${inferredArray.join(",")}`,
);

console.log("=== any vs unknown vs never ===");
const loose: any = "bisa apa saja";
console.log(`any     : ${loose.toUpperCase()}`);

const safe: unknown = "harus dicek dulu";
if (typeof safe === "string") {
  console.log(`unknown : ${safe.toUpperCase()}`);
}

function fail(message: string): never {
  throw new Error(message);
}

try {
  fail("contoh error dari fungsi never");
} catch (error) {
  console.log(
    `never   : ${error instanceof Error ? error.message : String(error)}`,
  );
}

console.log("=== typeof ===");
const samples: unknown[] = [title, score, isActive, bigNumber, uniqueId];
for (const sample of samples) {
  console.log(`${String(sample)} -> ${typeof sample}`);
}
export {};
