/**
 * Lesson 08 — Modules & Imports
 *
 * Apa yang dipelajari:
 * - Named export, default export, dan `export type`.
 * - Re-export lewat barrel file (`lib/index.ts`).
 * - Dynamic `import()`, namespace import, dan `import.meta`.
 *
 * Output yang diharapkan:
 * - Hasil operasi matematika, format mata uang, konstanta, dan info modul.
 */

import power, { add, formatCurrency, multiply } from "./lib/index.ts";
import { add as sum } from "./lib/math.ts";
import type { Currency, Product } from "./lib/index.ts";
import * as constants from "./lib/constants.ts";

console.log("=== 1. Named & default import ===");
console.log("add(2, 3):", add(2, 3));
console.log("multiply(4, 5):", multiply(4, 5));
console.log("power(2, 10):", power(2, 10));

console.log("=== 2. Import alias ===");
console.log("sum(10, 15):", sum(10, 15));

console.log("=== 3. Import type ===");
const currency: Currency = "IDR";
const product: Product = { id: 1, name: "Keyboard", price: 450_000 };
console.log(formatCurrency(product.price, currency));
console.log(formatCurrency(99.5, "USD"));

console.log("=== 4. Namespace import ===");
console.log(constants.APP_NAME, constants.VERSION);
console.log("fitur:", constants.FEATURES.join(", "));

console.log("=== 5. Dynamic import ===");
const formatModule = await import("./lib/format.ts");
console.log("dynamic:", formatModule.formatCurrency(250_000, "EUR"));

console.log("=== 6. import.meta ===");
console.log("file:", import.meta.file);
console.log("url:", import.meta.url);
console.log("main:", import.meta.main);
console.log("dir:", import.meta.dir);

// Barrel file `lib/index.ts` melakukan re-export:
//   export { add, multiply, default as power } from "./math.ts";
//   export type { Currency, Product } from "./types.ts";
// Sehingga satu import cukup untuk banyak modul.
// `export type` wajib dipakai agar tipe tidak ikut ke output runtime.

export {};
