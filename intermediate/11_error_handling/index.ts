/**
 * Lesson 11 — Error Handling
 *
 * Apa yang dipelajari:
 * - Custom error hierarchy dengan `extends Error` dan `cause`.
 * - `AggregateError` serta penanganan `unknown` di `catch`.
 * - Pola Result/Either sebagai alternatif `throw`.
 *
 * Output yang diharapkan:
 * - Nama error, rantai cause, hasil validasi, dan agregasi error tercetak.
 */

console.log("=== 1. Custom error hierarchy ===");

class AppError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = new.target.name;
  }
}

class ValidationError extends AppError {
  constructor(
    public readonly field: string,
    message: string,
  ) {
    super(`[${field}] ${message}`);
  }
}

class DatabaseError extends AppError {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
  }
}

const validation = new ValidationError("email", "format tidak valid");
console.log(validation.name, "->", validation.message);
console.log("instanceof Error:", validation instanceof Error);
console.log("instanceof AppError:", validation instanceof AppError);

console.log("=== 2. Error cause ===");
const rootCause = new Error("koneksi reset");
const dbError = new DatabaseError("gagal menyimpan user", { cause: rootCause });
console.log("message:", dbError.message);
const cause = dbError.cause;
console.log("cause:", cause instanceof Error ? cause.message : cause);

console.log("=== 3. unknown handling ===");
function describeError(error: unknown): string {
  if (error instanceof ValidationError) return `validasi ${error.field}`;
  if (error instanceof DatabaseError) {
    const cause =
      error.cause instanceof Error ? ` (${error.cause.message})` : "";
    return `database${cause}`;
  }
  if (error instanceof Error) return `umum: ${error.message}`;
  return `bukan Error: ${String(error)}`;
}
for (const error of [validation, dbError, new Error("lain"), "teks"]) {
  console.log(describeError(error));
}

console.log("=== 4. AggregateError ===");
const aggregate = new AggregateError(
  [
    new ValidationError("name", "wajib diisi"),
    new ValidationError("age", "harus angka"),
  ],
  "2 field tidak valid",
);
console.log(aggregate.message);
for (const item of aggregate.errors) {
  console.log("-", item instanceof Error ? item.message : item);
}

console.log("=== 5. Result / Either ===");
type Result<T, E = AppError> = { ok: true; value: T } | { ok: false; error: E };

function parseAge(input: string): Result<number, ValidationError> {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 0) {
    return {
      ok: false,
      error: new ValidationError("age", `"${input}" bukan umur valid`),
    };
  }
  return { ok: true, value };
}

for (const input of ["30", "-1", "abc"]) {
  const result = parseAge(input);
  if (result.ok) console.log(`${input} -> ${result.value}`);
  else console.log(`${input} -> ${result.error.message}`);
}

console.log("=== 6. Throw & catch ===");
function saveAge(input: string): number {
  const result = parseAge(input);
  if (!result.ok) throw result.error;
  return result.value;
}
try {
  saveAge("x");
} catch (error) {
  console.log("ditangkap:", describeError(error));
}
console.log('saveAge("20"):', saveAge("20"));

export {};
