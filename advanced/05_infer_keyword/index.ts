// ============================================================
// Lesson 05 — Infer Keyword
// Apa yang dipelajari:
//   - `infer` di conditional type, termasuk multiple `infer`
//   - recursive conditional type (reverse, join, deep unwrap)
//   - variadic infer pada tuple (`[infer H, ...infer R]`)
//   - `ReturnType` / `Awaited` buatan sendiri dan `UnwrapPromise`
// Output yang diharapkan:
//   - pembuktian tipe via `tsc` + demo runtime promise dan tuple
// Jalankan: bun run advanced/05_infer_keyword/index.ts
// ============================================================

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;
type Expect<T extends true> = T;

// 1. infer dasar: buka Promise berlapis.
type UnwrapPromise<T> = T extends Promise<infer U> ? UnwrapPromise<U> : T;
type _1 = Expect<Equal<UnwrapPromise<Promise<Promise<number>>>, number>>;
type _2 = Expect<Equal<UnwrapPromise<string>, string>>;

// 2. Versi `Awaited` sendiri, menerima PromiseLike.
type MyAwaited<T> = T extends PromiseLike<infer U> ? MyAwaited<U> : T;
type _3 = Expect<Equal<MyAwaited<Promise<string>>, string>>;
type _4 = Expect<Equal<MyAwaited<Promise<Promise<boolean>>>, boolean>>;

// 3. Variadic infer pada tuple.
type Head<T extends readonly unknown[]> = T extends readonly [
  infer H,
  ...unknown[],
]
  ? H
  : never;
type Tail<T extends readonly unknown[]> = T extends readonly [
  unknown,
  ...infer R,
]
  ? R
  : never;
type _5 = Expect<Equal<Head<[1, 2, 3]>, 1>>;
type _6 = Expect<Equal<Tail<[1, 2, 3]>, [2, 3]>>;
type _7 = Expect<Equal<Head<[]>, never>>;

// 4. Multiple infer dalam satu pola.
type FirstTwo<T extends readonly unknown[]> = T extends readonly [
  infer A,
  infer B,
  ...unknown[],
]
  ? [A, B]
  : never;
type _8 = Expect<Equal<FirstTwo<["a", "b", "c"]>, ["a", "b"]>>;

type FunctionSignature<T> = T extends (...args: infer A) => infer R
  ? { args: A; ret: R }
  : never;
type _9 = Expect<
  Equal<FunctionSignature<(x: number, y: string) => boolean>["ret"], boolean>
>;
type _10 = Expect<
  Equal<FunctionSignature<(x: number) => void>["args"], [x: number]>
>;

// 5. Recursive conditional type.
type Reverse<T extends readonly unknown[]> = T extends readonly [
  infer H,
  ...infer R,
]
  ? [...Reverse<R>, H]
  : [];
type _11 = Expect<Equal<Reverse<[1, 2, 3]>, [3, 2, 1]>>;

type Join<
  T extends readonly string[],
  Sep extends string,
> = T extends readonly []
  ? ""
  : T extends readonly [infer Only extends string]
    ? Only
    : T extends readonly [infer H extends string, ...infer R extends string[]]
      ? `${H}${Sep}${Join<R, Sep>}`
      : never;
type _12 = Expect<
  Equal<
    Join<["typescript", "infer", "recursive"], " > ">,
    "typescript > infer > recursive"
  >
>;

// 6. Deep unwrap: Promise + array sekaligus.
type DeepUnwrap<T> =
  T extends Promise<infer U>
    ? DeepUnwrap<U>
    : T extends readonly (infer Item)[]
      ? DeepUnwrap<Item>[]
      : T;
type _13 = Expect<Equal<DeepUnwrap<Promise<Promise<number>[]>>, number[]>>;

async function fetchNumber(): Promise<number> {
  return 42;
}
const wrapped = Promise.resolve(Promise.resolve(Promise.resolve("deep value")));

function reverseRuntime<T>(values: readonly T[]): T[] {
  return [...values].reverse();
}
function joinRuntime(values: readonly string[], separator: string): string {
  return values.join(separator);
}

console.log("=== 1-2. UnwrapPromise / MyAwaited ===");
console.log(`UnwrapPromise<Promise<Promise<number>>> -> number`);
console.log(`nilai async = ${await fetchNumber()}`);

console.log("=== 3. Variadic infer ===");
const tuple: [number, string, boolean] = [1, "dua", true];
console.log(`Head -> ${tuple[0]}, Tail length -> ${tuple.length - 1}`);

console.log("=== 4. FirstTwo + FunctionSignature ===");
const [first, second] = [10, 20, 30] as const;
console.log(`FirstTwo -> [${first}, ${second}]`);
console.log(`argumen pertama bertipe number, return boolean`);

console.log("=== 5. Reverse & Join (rekursif) ===");
console.log(reverseRuntime([1, 2, 3]));
console.log(joinRuntime(["typescript", "infer", "recursive"], " > "));

console.log("=== 6. Deep unwrap (runtime) ===");
console.log(`hasil await berlapis = ${await wrapped}`);

export {};
