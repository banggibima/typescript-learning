// ============================================================
// Lesson 12 — Library Development
// Apa yang dipelajari:
//   - struktur `src/` + barrel export + pemisahan API publik/internal
//   - `export type` vs `export` (penting untuk `verbatimModuleSyntax`)
//   - field `exports` & `types` di package.json (contoh di komentar)
//   - test dengan `bun test` dan deklarasi tipe via `tsc --emitDeclarationOnly`
// Output yang diharapkan:
//   - demo seluruh API publik hasil import dari barrel `src/index.ts`
// Jalankan: bun run advanced/12_library_development/index.ts
// Test   : bun test
// ============================================================

// Struktur folder lesson ini:
//
//   advanced/12_library_development/
//   ├── index.ts          <- demo (file ini)
//   ├── library.test.ts   <- test bun:test
//   └── src/
//       ├── index.ts      <- barrel, satu-satunya pintu masuk publik
//       ├── math.ts       <- internal
//       ├── string.ts     <- internal
//       ├── result.ts     <- internal
//       └── types.ts      <- tipe publik murni
//
// Contoh konfigurasi paket bila folder ini dipublikasikan:
//
//   {
//     "name": "@bima/kit",
//     "type": "module",
//     "exports": {
//       ".": {
//         "types": "./dist/index.d.ts",
//         "import": "./dist/index.js"
//       }
//     },
//     "files": ["dist"]
//   }
//
// Deklarasi tipe dibuat tanpa menjalankan ulang logika:
//   tsc --emitDeclarationOnly --declaration --outDir dist
// File `.d.ts` hanya berisi signature publik; implementasi internal tidak
// ikut terekspos asalkan tidak di-export dari barrel.

import {
  clamp,
  err,
  isOk,
  ok,
  slugify,
  sum,
  titleCase,
  unwrapOr,
} from "./src/index.ts";
import type { Result } from "./src/index.ts";

// API publik dipakai seperti konsumen library biasa.
type ServerConfig = { host: string; port: number; retries: number };

function parsePort(raw: string): Result<number> {
  const port = Number(raw);
  if (!Number.isInteger(port)) return err(`port bukan integer: ${raw}`);
  if (port < 1 || port > 65_535) return err(`port di luar rentang: ${port}`);
  return ok(port);
}

function parseConfig(raw: Record<string, string>): Result<ServerConfig> {
  const host = raw.host;
  if (host === undefined || host.length === 0) return err("host wajib diisi");

  const portResult = parsePort(raw.port ?? "");
  if (!isOk(portResult)) return portResult;

  const retries = clamp(Number(raw.retries ?? "3"), 0, 10);
  return ok({ host, port: portResult.value, retries });
}

const inputs: Record<string, string>[] = [
  { host: "localhost", port: "3000", retries: "5" },
  { host: "localhost", port: "abc" },
  { host: "", port: "8080" },
  { host: "api.local", port: "70000" },
];

console.log("=== 1. Barrel export: math + string ===");
console.log(`clamp(120, 0, 100) = ${clamp(120, 0, 100)}`);
console.log(`sum([1, 2, 3, 4]) = ${sum([1, 2, 3, 4])}`);
console.log(
  `slugify("  Hello, TypeScript Library! ") = ${slugify("  Hello, TypeScript Library! ")}`,
);
console.log(
  `titleCase("advanced type patterns") = ${titleCase("advanced type patterns")}`,
);

console.log("=== 2. Result<T> sebagai error handling eksplisit ===");
for (const input of inputs) {
  const result = parseConfig(input);
  if (isOk(result)) {
    console.log(`valid: ${JSON.stringify(result.value)}`);
  } else {
    console.log(`invalid: ${result.error}`);
  }
}

console.log("=== 3. unwrapOr untuk nilai default ===");
const failed = parsePort("99999");
const safePort = unwrapOr(failed, 8080);
console.log(`port default = ${safePort}`);

console.log("=== 4. Tipe publik tetap terpisah dari implementasi ===");
const okResult: Result<string> = ok("selesai");
console.log(okResult);

// Test di `library.test.ts` mengimpor dari barrel yang sama, sehingga
// kontrak publik dan implementasi selalu diuji lewat jalur konsumen.
console.log("=== 5. Jalankan `bun test` untuk suite lesson ini ===");
