/**
 * Lesson 12 — tsconfig & Compiler
 *
 * Apa yang dipelajari:
 * - Membaca dan menjelaskan `tsconfig.json` milik project.
 * - Flag penting: strict, target, module, moduleResolution, noUncheckedIndexedAccess.
 * - Perbedaan compile-time vs runtime serta cara `tsc --noEmit`.
 *
 * Output yang diharapkan:
 * - Path config, daftar include, nilai flag, dan demo typecheck tercetak.
 */

import { readFileSync } from "node:fs";

console.log("=== 1. Membaca tsconfig.json ===");

const tsconfigUrl = new URL("../../tsconfig.json", import.meta.url);
const raw = readFileSync(tsconfigUrl, "utf8");

type TsConfig = {
  compilerOptions?: Record<string, unknown>;
  include?: string[];
  exclude?: string[];
};

const config = JSON.parse(raw) as TsConfig;
const options = config.compilerOptions ?? {};
console.log("path:", tsconfigUrl.pathname);
console.log("include:", config.include?.join(", "));
console.log("exclude:", config.exclude?.join(", "));

console.log("=== 2. Flag penting ===");

const importantFlags = [
  "strict",
  "target",
  "module",
  "moduleResolution",
  "noUncheckedIndexedAccess",
  "noImplicitOverride",
  "verbatimModuleSyntax",
] as const;

const explanations: Record<(typeof importantFlags)[number], string> = {
  strict: "mengaktifkan semua pemeriksaan tipe ketat",
  target: "versi JavaScript hasil kompilasi",
  module: "format modul output",
  moduleResolution: "cara resolver menemukan import",
  noUncheckedIndexedAccess: "akses index array/object bisa undefined",
  noImplicitOverride: "method override wajib memakai keyword override",
  verbatimModuleSyntax: "import/export ditulis persis tanpa transformasi",
};

for (const flag of importantFlags) {
  const value = String(options[flag] ?? "(tidak diset)");
  console.log(`${flag}: ${value} -> ${explanations[flag]}`);
}

console.log("=== 3. Compile-time vs runtime ===");
// Compile-time: tipe, generic, interface, dan pengecekan properti.
// Runtime: nilai nyata, console.log, Error, Promise, dan operasi JavaScript.
const typed: { id: number; name: string } = { id: 1, name: "Bima" };
console.log("runtime object:", typed);
console.log("typeof typed:", typeof typed);
// console.log(typed.missing); // Error compile-time: properti tidak ada.
// const wrong: number = "teks"; // Error compile-time: tipe tidak cocok.

console.log("=== 4. noUncheckedIndexedAccess ===");
const names: string[] = ["Ani", "Budi"];
const maybeName: string | undefined = names[2];
console.log("names[2]:", maybeName);
console.log("fallback:", maybeName ?? "tidak ada");

console.log("=== 5. satisfies ===");
type Lesson = { title: string; duration: number };
const lessons = [
  { title: "Type aliases", duration: 10 },
  { title: "Generics", duration: 15 },
] satisfies Lesson[];
console.log("jumlah lesson:", lessons.length);

console.log("=== 6. Cara typecheck ===");
console.log("Perintah: bun run typecheck  ->  tsc --noEmit");
console.log(
  "tsc membaca tsconfig, memeriksa tipe, tanpa menghasilkan file JS.",
);
console.log("Bun menjalankan TypeScript langsung; tsc hanya verifikasi tipe.");

export {};
