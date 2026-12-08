// ============================================================
// Lesson 06 — Type Guards
// Apa yang dipelajari:
//   - type predicate `value is T` dan assertion function `asserts`
//   - komposisi guard dan narrowing pada generic
//   - guard untuk discriminated union
//   - validasi runtime sederhana yang menghasilkan tipe aman
// Output yang diharapkan:
//   - nilai mentah berhasil dipersempit / ditolak dengan pesan jelas
// Jalankan: bun run advanced/06_type_guards/index.ts
// ============================================================

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;
type Expect<T extends true> = T;

// 1. Guard primitif.
function isString(value: unknown): value is string {
  return typeof value === "string";
}
function isNumber(value: unknown): value is number {
  return typeof value === "number" && !Number.isNaN(value);
}
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// 2. Guard generic: null/undefined dibuang dari union.
function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

type _1 = Expect<Equal<ReturnType<typeof isString>, boolean>>;
type _2 = Expect<Equal<Extract<Shape, { kind: "circle" }>["radius"], number>>;

// 3. Komposisi guard: dua predicate digabung jadi satu.
type Validator<T> = (value: unknown) => value is T;

const isNonEmptyString: Validator<string> = (value): value is string =>
  isString(value) && value.trim().length > 0;

const isIdentifier: Validator<string> = (value): value is string =>
  isString(value) && /^[a-z_][a-z0-9_]*$/.test(value);

function both<A, B>(
  first: Validator<A>,
  second: Validator<B>,
): Validator<A & B> {
  return (value): value is A & B => first(value) && second(value);
}

const isUsableIdentifier = both(isNonEmptyString, isIdentifier);

// 4. Assertion function: kalau lolos, tipe langsung menyempit.
function assertIsNumber(value: unknown): asserts value is number {
  if (!isNumber(value)) {
    throw new TypeError(`bukan number yang valid: ${String(value)}`);
  }
}

function average(values: readonly unknown[]): number {
  if (values.length === 0) throw new Error("array kosong");
  let total = 0;
  for (const value of values) {
    assertIsNumber(value);
    total += value;
  }
  return total / values.length;
}

// 5. Guard untuk discriminated union.
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number }
  | { kind: "rect"; width: number; height: number };

function isCircle(shape: Shape): shape is Extract<Shape, { kind: "circle" }> {
  return shape.kind === "circle";
}

function area(shape: Shape): number {
  if (isCircle(shape)) return Math.PI * shape.radius ** 2;
  return shape.kind === "square" ? shape.side ** 2 : shape.width * shape.height;
}

// 6. Validasi runtime -> tipe UserInput.
type UserInput = { name: string; age: number };

function parseUserInput(value: unknown): UserInput {
  if (!isRecord(value)) throw new Error("input harus object");
  const { name, age } = value;
  if (!isNonEmptyString(name))
    throw new Error("name harus string tidak kosong");
  assertIsNumber(age);
  if (age < 0) throw new Error("age tidak boleh negatif");
  return { name, age };
}

const mixed: (number | null | undefined)[] = [1, null, 2, undefined, 3];
const clean = mixed.filter(isDefined);
type _3 = Expect<Equal<typeof clean, number[]>>;

console.log("=== 1. Guard primitif ===");
console.log(
  `isString("halo") = ${isString("halo")}, isNumber(42) = ${isNumber(42)}`,
);
console.log(`isRecord({}) = ${isRecord({})}, isRecord([]) = ${isRecord([])}`);

console.log("=== 2. Guard generic + filter ===");
console.log(mixed, "->", clean);

console.log("=== 3. Komposisi guard ===");
for (const candidate of ["nama_1", "Nama", "", 42]) {
  console.log(
    `${JSON.stringify(candidate)} -> ${isUsableIdentifier(candidate)}`,
  );
}

console.log("=== 4. Assertion function ===");
console.log(`rata-rata = ${average([10, 20, 30])}`);
try {
  average([10, "20"]);
} catch (error) {
  console.log(`ditolak: ${(error as Error).message}`);
}

console.log("=== 5. Discriminated union ===");
const shapes: Shape[] = [
  { kind: "circle", radius: 2 },
  { kind: "square", side: 3 },
  { kind: "rect", width: 4, height: 5 },
];
for (const shape of shapes) {
  console.log(`${shape.kind} -> luas ${area(shape).toFixed(2)}`);
}

console.log("=== 6. Validasi runtime ===");
console.log(parseUserInput({ name: "Bima", age: 30 }));
try {
  parseUserInput({ name: "", age: 30 });
} catch (error) {
  console.log(`ditolak: ${(error as Error).message}`);
}

export {};
