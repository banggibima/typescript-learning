// ============================================================
// Lesson 01 — Advanced Generics
// Apa yang dipelajari:
//   - generic constraint (`extends`) dan default type parameter
//   - generic class dan higher-order generic function
//   - variadic tuple types dan `const` type parameter
//   - `keyof` / `typeof` untuk menurunkan tipe dari sebuah nilai
// Output yang diharapkan:
//   - tiap bagian mencetak data hasil olahan generik + tipe yang di-infer
// Jalankan: bun run advanced/01_advanced_generics/index.ts
// ============================================================

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;
type Expect<T extends true> = T;

type User = {
  id: number;
  name: string;
  email: string;
  active: boolean;
};

const user: User = {
  id: 1,
  name: "Bima",
  email: "bima@example.com",
  active: true,
};

// 1. Constraint: K dijamin salah satu key milik T, hasilnya T[K].
function get<T extends object, K extends keyof T>(source: T, key: K): T[K] {
  return source[key];
}

// 2. Default type parameter: meta punya bentuk default, tetap bisa diganti.
type ApiResponse<T, M = { total: number; page: number }> = {
  data: T[];
  meta: M;
};

const response: ApiResponse<User> = {
  data: [user],
  meta: { total: 1, page: 1 },
};

// 3. Generic class: satu implementasi untuk semua tipe elemen.
class Stack<T> {
  #items: T[] = [];

  push(...items: T[]): number {
    this.#items.push(...items);
    return this.#items.length;
  }

  pop(): T | undefined {
    return this.#items.pop();
  }

  get size(): number {
    return this.#items.length;
  }

  toArray(): readonly T[] {
    return [...this.#items];
  }
}

// 4. Higher-order generic: fungsi yang mengembalikan fungsi bertipe.
function mapper<T, U>(transform: (value: T) => U) {
  return (values: readonly T[]): U[] => values.map(transform);
}

// 5. Variadic tuple: tipe tuple mengikuti jumlah & urutan argumen.
function tuple<T extends readonly unknown[]>(...args: T): T {
  return args;
}

// 6. `const` type parameter: literal dipertahankan, tidak dilebarkan.
function withoutConst<T extends readonly string[]>(values: T): T {
  return values;
}
function withConst<const T extends readonly string[]>(values: T): T {
  return values;
}

const wide = withoutConst(["a", "b"]);
const narrow = withConst(["a", "b"]);

type _wide = Expect<Equal<typeof wide, string[]>>;
type _narrow = Expect<Equal<typeof narrow, readonly ["a", "b"]>>;
type _variadic = Expect<Equal<ReturnType<typeof tuple<[1, "x"]>>, [1, "x"]>>;

// 7. keyof + typeof: tipe diturunkan langsung dari nilai `as const`.
const settings = {
  theme: "dark",
  locale: "id-ID",
  pageSize: 20,
} as const;

type Settings = typeof settings;
type SettingKey = keyof Settings;

function readSetting<K extends SettingKey>(key: K): Settings[K] {
  return settings[key];
}

type _keys = Expect<Equal<SettingKey, "theme" | "locale" | "pageSize">>;

console.log("=== 1. Constraint + keyof ===");
console.log(`name = ${get(user, "name")}, active = ${get(user, "active")}`);

console.log("=== 2. Default type parameter ===");
console.log(response.meta, `jumlah data = ${response.data.length}`);

console.log("=== 3. Generic class ===");
const stack = new Stack<number>();
stack.push(1, 2, 3);
stack.pop();
console.log(`size = ${stack.size}, isi = [${stack.toArray().join(", ")}]`);

console.log("=== 4. Higher-order generic ===");
const countLetters = mapper((word: string) => word.length);
console.log(countLetters(["typescript", "generic", "const"]));

console.log("=== 5. Variadic tuple ===");
const pair = tuple("umur", 21);
console.log(pair, `panjang tuple = ${pair.length}`);

console.log("=== 6. const type parameter ===");
console.log(`tanpa const -> ${JSON.stringify(wide)}`);
console.log(`dengan const -> ${JSON.stringify(narrow)}`);

console.log("=== 7. keyof & typeof ===");
console.log(
  `theme = ${readSetting("theme")}, pageSize = ${readSetting("pageSize")}`,
);

export {}; // membuat file ini module, bukan script global
