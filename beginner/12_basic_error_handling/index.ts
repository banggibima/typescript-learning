// Lesson basic_error_handling: Menangani Error
//
// Apa yang dipelajari:
// - try / catch / finally
// - Error di catch bertipe unknown dan harus di-narrow
// - instanceof Error untuk membaca message
// - Custom Error class
// - Pola Result sebagai alternatif throw
//
// Output yang diharapkan:
// Pesan error yang tertangkap, info field dari custom error, pesan bahwa
// finally selalu jalan, dan hasil parsing umur yang sukses maupun gagal.

console.log("=== Custom Error Class ===");
class ValidationError extends Error {
  constructor(
    message: string,
    readonly field: string,
  ) {
    super(message);
    this.name = "ValidationError";
  }
}

function assertPositive(value: number, field: string): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new ValidationError(`${field} harus bilangan positif`, field);
  }
}

console.log("=== try / catch / finally ===");
try {
  assertPositive(0, "umur");
} catch (error: unknown) {
  if (error instanceof ValidationError) {
    console.log(`validasi gagal di field "${error.field}": ${error.message}`);
  } else if (error instanceof Error) {
    console.log(`error biasa: ${error.message}`);
  } else {
    console.log(`nilai error tidak dikenal: ${String(error)}`);
  }
} finally {
  console.log("finally: blok ini selalu dijalankan");
}

console.log("=== Error Non-Error ===");
try {
  throw "terjadi masalah";
} catch (error: unknown) {
  if (error instanceof Error) {
    console.log(error.message);
  } else {
    console.log(`bukan Error, melainkan: ${String(error)}`);
  }
}

console.log("=== Result Pattern ===");
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function parseAge(raw: string): Result<number> {
  const value = Number(raw);
  if (Number.isNaN(value)) {
    return { ok: false, error: `"${raw}" bukan angka` };
  }
  if (value < 0) {
    return { ok: false, error: "umur tidak boleh negatif" };
  }
  return { ok: true, value };
}

const inputs = ["30", "abc", "-5"];
for (const input of inputs) {
  const result = parseAge(input);
  if (result.ok) {
    console.log(`"${input}" -> sukses: ${result.value}`);
  } else {
    console.log(`"${input}" -> gagal: ${result.error}`);
  }
}

console.log("=== Selesai ===");
console.log("Semua error tertangani tanpa menghentikan program.");
export {};
