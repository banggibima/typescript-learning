// ============================================================
// Lesson 03 — Mapped Types
// Apa yang dipelajari:
//   - mapped type dasar dan modifier `+` / `-` untuk readonly dan `?`
//   - key remapping dengan `as`
//   - deep partial / deep readonly secara rekursif
//   - kombinasi mapped type + conditional type
// Output yang diharapkan:
//   - getter otomatis dari sebuah object + hasil deep merge bertipe
// Jalankan: bun run advanced/03_mapped_types/index.ts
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
  address: { city: string; zip: string };
  tags: string[];
};

const user: User = {
  id: 1,
  name: "Bima",
  email: "bima@example.com",
  address: { city: "Bandung", zip: "40123" },
  tags: ["typescript", "bun"],
};

// 1. Mapped type dasar + modifier.
type MyPartial<T> = { [K in keyof T]?: T[K] };
type MyRequired<T> = { [K in keyof T]-?: T[K] };
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
type Mutable<T> = { -readonly [K in keyof T]: T[K] };

// 2. Rekursif: semua level jadi opsional / readonly.
type DeepPartial<T> = T extends object
  ? { [K in keyof T]?: DeepPartial<T[K]> }
  : T;
type DeepReadonly<T> = T extends object
  ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
  : T;

// 3. Key remapping: ubah nama key sekaligus menentukan tipenya.
type Getters<T> = {
  [
    K in keyof T as K extends string ? `get${Capitalize<K>}` : never
  ]: () => T[K];
};
type PickByValue<T, V> = {
  [K in keyof T as T[K] extends V ? K : never]: T[K];
};

type _1 = Expect<
  Equal<keyof Getters<{ name: string; age: number }>, "getName" | "getAge">
>;
type _2 = Expect<Equal<keyof PickByValue<User, string>, "name" | "email">>;
type _3 = Expect<Equal<MyRequired<MyPartial<User>>, User>>;
type _4 = Expect<Equal<Mutable<MyReadonly<User>>, User>>;

// 4. Mapped type + conditional: hanya key opsional yang dipertahankan.
type OptionalKeys<T> = {
  [K in keyof T]-?: {} extends Pick<T, K> ? K : never;
}[keyof T];
type _5 = Expect<Equal<OptionalKeys<{ a: string; b?: number }>, "b">>;

// Runtime helper untuk membuktikan hasil mapped type benar-benar jalan.
function makeGetters<T extends object>(source: T): Getters<T> {
  const entries = Object.entries(source).map(([key, value]) => {
    const name = `get${key.charAt(0).toUpperCase()}${key.slice(1)}`;
    return [name, () => value] as const;
  });
  return Object.fromEntries(entries) as Getters<T>;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function deepMerge<T extends object>(base: T, patch: DeepPartial<T>): T {
  const result: Record<string, unknown> = {
    ...(base as Record<string, unknown>),
  };
  for (const [key, value] of Object.entries(patch)) {
    const current = result[key];
    if (isPlainObject(current) && isPlainObject(value)) {
      result[key] = deepMerge(current, value);
    } else if (value !== undefined) {
      result[key] = value;
    }
  }
  return result as T;
}

console.log("=== 1. Mapped dasar ===");
const readonlyUser: MyReadonly<Pick<User, "id" | "name">> = {
  id: 1,
  name: "Bima",
};
console.log(readonlyUser);

console.log("=== 2. Deep partial ===");
const draft: DeepPartial<User> = {
  name: "Bima Arya",
  address: { city: "Jakarta" },
};
console.log(draft);

console.log("=== 3. Key remapping -> getter ===");
const getters = makeGetters({ name: "Bima", age: 30, city: "Bandung" });
console.log(getters.getName(), getters.getAge(), getters.getCity());

console.log("=== 4. Mapped + conditional (PickByValue) ===");
const picked: PickByValue<User, string> = {
  name: "Bima",
  email: "bima@example.com",
};
console.log(picked);

console.log("=== 5. Deep merge dengan DeepPartial ===");
const updated = deepMerge(user, {
  name: "Bima Arya",
  address: { city: "Jakarta" },
  tags: ["typescript", "bun", "mapped-types"],
});
console.log(updated);
console.log(`kota awal tetap: ${user.address.city}`);

const frozen: DeepReadonly<User> = user;
console.log(
  `deep readonly id = ${frozen.id}, tag[0] = ${frozen.tags[0] ?? "-"}`,
);

export {};
