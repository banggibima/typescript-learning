// ============================================================
// Lesson 02 — Conditional Types
// Apa yang dipelajari:
//   - `T extends U ? X : Y` dan distributive conditional type
//   - cara mematikan distribusi dengan `[T] extends [U]`
//   - `infer` dasar untuk mengekstrak tipe elemen
//   - `Exclude`, `Extract`, `ReturnType`, `Parameters` versi buatan sendiri
// Output yang diharapkan:
//   - hasil klasifikasi nilai saat runtime berdasarkan tipe statis
// Jalankan: bun run advanced/02_conditional_types/index.ts
// ============================================================

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;
type Expect<T extends true> = T;

// 1. Conditional paling dasar.
type IsString<T> = T extends string ? true : false;
type _1 = Expect<Equal<IsString<"a">, true>>;
type _2 = Expect<Equal<IsString<42>, false>>;

// 2. Distributive: union "dipecah" satu per satu.
type ToArray<T> = T extends unknown ? T[] : never;
type _3 = Expect<Equal<ToArray<string | number>, string[] | number[]>>;

// 3. Non-distributive: bungkus dengan tuple supaya union tetap utuh.
type ToArrayAll<T> = [T] extends [unknown] ? T[] : never;
type _4 = Expect<Equal<ToArrayAll<string | number>, (string | number)[]>>;

// 4. infer dasar: ambil tipe elemen dari array.
type ElementOf<T> = T extends readonly (infer U)[] ? U : never;
type _5 = Expect<Equal<ElementOf<readonly number[]>, number>>;
type _6 = Expect<Equal<ElementOf<string>, never>>;

// 5. Exclude & Extract manual.
type MyExclude<T, U> = T extends U ? never : T;
type MyExtract<T, U> = T extends U ? T : never;
type _7 = Expect<Equal<MyExclude<"a" | "b" | "c", "a" | "c">, "b">>;
type _8 = Expect<Equal<MyExtract<"a" | "b" | "c", "a" | "c">, "a" | "c">>;

// 6. ReturnType & Parameters versi sendiri.
type MyReturnType<T extends (...args: any[]) => any> = T extends (
  ...args: any[]
) => infer R
  ? R
  : never;
type MyParameters<T extends (...args: any[]) => any> = T extends (
  ...args: infer P
) => any
  ? P
  : never;

type _9 = Expect<Equal<MyReturnType<() => "ok">, "ok">>;
type _10 = Expect<
  Equal<MyParameters<(a: number, b: string) => void>["length"], 2>
>;

// 7. Conditional berantai untuk memilih tipe field.
type FieldKind<T> = T extends string
  ? "text"
  : T extends number
    ? "number"
    : T extends boolean
      ? "boolean"
      : "unknown";

type _11 = Expect<Equal<FieldKind<"x">, "text">>;
type _12 = Expect<Equal<FieldKind<number>, "number">>;
type _13 = Expect<Equal<FieldKind<boolean>, "boolean">>;

// Runtime: satu fungsi, hasil tipe ditentukan conditional type.
function fieldKind<T>(sample: T): FieldKind<T> {
  if (typeof sample === "string") return "text" as FieldKind<T>;
  if (typeof sample === "number") return "number" as FieldKind<T>;
  if (typeof sample === "boolean") return "boolean" as FieldKind<T>;
  return "unknown" as FieldKind<T>;
}

// Distribusi juga bisa menghasilkan template literal per anggota union.
type Normalize<T> = T extends string
  ? `str:${T}`
  : T extends number
    ? `num:${T}`
    : never;

function normalize<T extends string | number>(value: T): Normalize<T> {
  const result = typeof value === "string" ? `str:${value}` : `num:${value}`;
  return result as Normalize<T>;
}

console.log("=== 1-3. Dasar, distribusi, non-distribusi ===");
console.log(`IsString<"a"> = ${String(true)} (dicek oleh tsc)`);
console.log(`ToArray<string | number> -> string[] | number[]`);

console.log("=== 4-6. infer, Exclude, Extract ===");
console.log(`ElementOf<readonly number[]> -> number`);
console.log(`MyExclude<"a" | "b" | "c", "a" | "c"> -> "b"`);

console.log("=== 7. Conditional berantai (runtime) ===");
const samples: unknown[] = ["typescript", 2026, true, { x: 1 }, null];
for (const sample of samples) {
  console.log(`${JSON.stringify(sample)} -> ${fieldKind(sample)}`);
}

console.log("=== 8. Distribusi ke template literal ===");
console.log(normalize("halo"));
console.log(normalize(7));

export {};
