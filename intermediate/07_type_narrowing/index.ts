/**
 * Lesson 07 — Type Narrowing
 *
 * Apa yang dipelajari:
 * - Guard `typeof`, `in`, dan `instanceof`.
 * - Discriminated union dan pengecekan `never` untuk exhaustiveness.
 * - Custom type guard (`value is T`) dan assertion function (`asserts`).
 *
 * Output yang diharapkan:
 * - Nilai terformat, kontak, error, luas bentuk, dan validasi user tercetak.
 */

console.log("=== 1. typeof guard ===");
function formatValue(value: string | number | boolean): string {
  if (typeof value === "string") return value.toUpperCase();
  if (typeof value === "number") return value.toFixed(2);
  return value ? "BENAR" : "SALAH";
}

for (const value of ["bun", 3.14159, true] as const) {
  console.log(`${typeof value} -> ${formatValue(value)}`);
}

console.log("=== 2. Operator in ===");
type EmailContact = { email: string };
type PhoneContact = { phone: string };
type Contact = EmailContact | PhoneContact;

function contactLabel(contact: Contact): string {
  if ("email" in contact) return `Email: ${contact.email}`;
  return `Telepon: ${contact.phone}`;
}
console.log(contactLabel({ email: "a@example.com" }));
console.log(contactLabel({ phone: "0812" }));

console.log("=== 3. instanceof ===");

class NetworkError extends Error {}
class ValidationError extends Error {}

function explain(error: unknown): string {
  if (error instanceof NetworkError) return `Jaringan: ${error.message}`;
  if (error instanceof ValidationError) return `Validasi: ${error.message}`;
  if (error instanceof Error) return `Umum: ${error.message}`;
  return `Tidak dikenal: ${String(error)}`;
}
console.log(explain(new NetworkError("timeout")));
console.log(explain(new ValidationError("email salah")));
console.log(explain("teks biasa"));

console.log("=== 4. Discriminated union + never ===");
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number }
  | { kind: "rectangle"; width: number; height: number };

function assertNever(value: never): never {
  throw new Error(`Bentuk tidak dikenal: ${JSON.stringify(value)}`);
}

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.side ** 2;
    case "rectangle":
      return shape.width * shape.height;
    default:
      return assertNever(shape);
  }
}
console.log("circle:", area({ kind: "circle", radius: 2 }).toFixed(2));
console.log("square:", area({ kind: "square", side: 3 }));
console.log("rectangle:", area({ kind: "rectangle", width: 2, height: 5 }));

console.log("=== 5. Custom type guard ===");
type User = { id: number; name: string };

function isUser(value: unknown): value is User {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return typeof record.id === "number" && typeof record.name === "string";
}

for (const candidate of [{ id: 1, name: "Bima" }, { id: "1" }, null]) {
  if (isUser(candidate)) console.log("user valid:", candidate.name);
  else console.log("bukan user:", candidate);
}

console.log("=== 6. Assertion function ===");

function assertIsNumber(value: unknown): asserts value is number {
  if (typeof value !== "number" || Number.isNaN(value)) {
    throw new TypeError("Nilai harus angka valid");
  }
}

function double(value: unknown): number {
  assertIsNumber(value);
  return value * 2;
}
console.log("double(21):", double(21));
try {
  double("21");
} catch (error) {
  console.log("gagal:", error instanceof Error ? error.message : error);
}

export {};
