/**
 * Lesson 10 — Promises
 *
 * Apa yang dipelajari:
 * - Membuat Promise, rantai `then/catch/finally`.
 * - `Promise.all`, `allSettled`, `race`, dan `any`.
 * - Pola promisify serta urutan microtask vs macrotask.
 *
 * Output yang diharapkan:
 * - Hasil chain, semua promise, race, any, dan urutan log A–E tercetak.
 */

function delay(ms: number, value: string): Promise<string> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function fail(ms: number, message: string): Promise<never> {
  return new Promise((_resolve, reject) => {
    setTimeout(() => reject(new Error(message)), ms);
  });
}

console.log("=== 1. new Promise + then/catch/finally ===");
const chained = await delay(5, "data")
  .then((value) => {
    console.log("then:", value);
    return value.toUpperCase();
  })
  .catch((error: unknown) => {
    console.log("catch:", error instanceof Error ? error.message : error);
    return "fallback";
  })
  .finally(() => console.log("finally dijalankan"));
console.log("hasil chain:", chained);

console.log("=== 2. Promise.all ===");
const all = await Promise.all([delay(5, "a"), delay(10, "b")]);
console.log("all:", all.join(", "));

console.log("=== 3. Promise.allSettled ===");
const settled = await Promise.allSettled([delay(5, "ok"), fail(5, "rusak")]);
for (const item of settled) {
  if (item.status === "fulfilled") console.log("fulfilled:", item.value);
  else console.log("rejected:", String(item.reason));
}

console.log("=== 4. Promise.race ===");
const race = await Promise.race([delay(5, "cepat"), delay(20, "lambat")]);
console.log("race:", race);

console.log("=== 5. Promise.any ===");
function errorCount(error: unknown): number {
  return error instanceof AggregateError ? error.errors.length : 0;
}
try {
  const any = await Promise.any([fail(5, "gagal 1"), delay(10, "berhasil")]);
  console.log("any:", any);
} catch (error) {
  console.log("any gagal:", errorCount(error));
}

try {
  await Promise.any([fail(5, "gagal 1"), fail(10, "gagal 2")]);
} catch (error) {
  console.log("semua gagal:", errorCount(error));
}

console.log("=== 6. Promisify pola ===");
type Callback<T> = (error: Error | null, value?: T) => void;

function legacyRead(key: string, callback: Callback<string>): void {
  setTimeout(() => {
    if (key === "missing") callback(new Error("Key tidak ditemukan"));
    else callback(null, `value:${key}`);
  }, 0);
}

function promisify<T>(
  fn: (arg: string, callback: Callback<T>) => void,
): (arg: string) => Promise<T> {
  return (arg) =>
    new Promise<T>((resolve, reject) => {
      fn(arg, (error, value) => {
        if (error) reject(error);
        else if (value === undefined) reject(new Error("Nilai kosong"));
        else resolve(value);
      });
    });
}

const read = promisify(legacyRead);
console.log(await read("token"));
try {
  await read("missing");
} catch (error) {
  console.log("promisify error:", String(error));
}

console.log("=== 7. Microtask vs macrotask ===");
console.log("A sync");
setTimeout(() => console.log("E macrotask"), 0);
queueMicrotask(() => console.log("C microtask"));
Promise.resolve().then(() => console.log("D promise.then"));
console.log("B sync end");
await Bun.sleep(5);

export {};
