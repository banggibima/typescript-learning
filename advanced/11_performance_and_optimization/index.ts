// ============================================================
// Lesson 11 — Performance & Optimization
// Apa yang dipelajari:
//   - benchmark kecil dengan Bun.nanoseconds / performance.now
//   - membandingkan map+reduce vs loop biasa
//   - precompute lookup table vs menghitung ulang
//   - `as const` + memoization, dan biaya type-level saat compile
// Output yang diharapkan:
//   - hasil komputasi yang sama dari beberapa pendekatan + waktu relatif
// Catatan:
//   - angka waktu selalu bervariasi antar mesin/run; yang dibandingkan
//     adalah tren, bukan nilai absolut.
//   - biaya type-level tidak terlihat saat runtime. Gunakan
//     `tsc --extendedDiagnostics` atau `tsc --generateTrace trace` untuk
//     melihat `Instantiations`, `Types`, dan `Check time`.
// Jalankan: bun run advanced/11_performance_and_optimization/index.ts
// ============================================================

const SIZE = 200_000;
const data: number[] = Array.from(
  { length: SIZE },
  (_, index) => (index * 7919) % 1000,
);

type BenchResult = { label: string; value: number; ms: number };

function bench(label: string, run: () => number): BenchResult {
  const start = Bun.nanoseconds();
  const value = run();
  const ms = (Bun.nanoseconds() - start) / 1_000_000;
  return { label, value, ms };
}

// 1. map + reduce vs loop satu lintasan.
function doubleThenSumFunctional(values: readonly number[]): number {
  return values
    .map((value) => value * 2)
    .reduce((total, value) => total + value, 0);
}

function doubleThenSumLoop(values: readonly number[]): number {
  let total = 0;
  for (const value of values) total += value * 2;
  return total;
}

// 2. Hitung ulang vs precompute tabel kuadrat.
const squares = Array.from({ length: 10_000 }, (_, index) => index * index);

function sumOfSquaresRecompute(limit: number): number {
  let total = 0;
  for (let value = 0; value < limit; value += 1) total += value ** 2;
  return total;
}

function sumOfSquaresPrecomputed(limit: number): number {
  let total = 0;
  for (let value = 0; value < limit; value += 1) total += squares[value] ?? 0;
  return total;
}

// 3. Lookup table `as const` vs switch bercabang.
const STATUS_LABEL = {
  200: "OK",
  201: "Created",
  404: "Not Found",
  500: "Internal Server Error",
} as const;

type StatusCode = keyof typeof STATUS_LABEL;

function labelBySwitch(code: number): string {
  switch (code) {
    case 200:
      return "OK";
    case 201:
      return "Created";
    case 404:
      return "Not Found";
    case 500:
      return "Internal Server Error";
    default:
      return "Unknown";
  }
}

function labelByLookup(code: StatusCode): string {
  return STATUS_LABEL[code];
}

// 4. Map sebagai lookup table alternatif object literal.
const labelMap = new Map<StatusCode, string>([
  [200, "OK"],
  [404, "Not Found"],
]);

function labelByMap(code: StatusCode): string {
  return labelMap.get(code) ?? "Unknown";
}

// Warmup supaya JIT tidak mengukur kompilasi awal.
doubleThenSumFunctional(data.slice(0, 1000));
doubleThenSumLoop(data.slice(0, 1000));

const results: BenchResult[] = [
  bench("map + reduce", () => doubleThenSumFunctional(data)),
  bench("loop satu lintasan", () => doubleThenSumLoop(data)),
  bench("precompute kuadrat", () => sumOfSquaresPrecomputed(10_000)),
  bench("recompute kuadrat", () => sumOfSquaresRecompute(10_000)),
  bench("lookup object", () => labelByLookup(404).length),
  bench("lookup Map.get", () => labelByMap(404).length),
];

console.log("=== 1. Hasil komputasi (harus konsisten) ===");
console.log(`functional = ${doubleThenSumFunctional(data)}`);
console.log(`loop       = ${doubleThenSumLoop(data)}`);
console.log(
  `sama? ${doubleThenSumFunctional(data) === doubleThenSumLoop(data)}`,
);

console.log("=== 2. Lookup vs switch ===");
const codes: StatusCode[] = [200, 201, 404, 500];
console.log(codes.map((code) => `${code}:${labelByLookup(code)}`).join(", "));
console.log(`switch(418) = ${labelBySwitch(418)}`);
console.log(`Map 404 = ${labelByMap(404)}`);

console.log("=== 3. Benchmark (ms, bervariasi) ===");
for (const result of results) {
  console.log(
    `${result.label.padEnd(22)} ${result.ms.toFixed(3)} ms -> ${result.value}`,
  );
}

console.log("=== 4. Catatan type-level ===");
console.log("deep recursive type memperbanyak Instantiations saat tsc");
console.log("ukur dengan: tsc --extendedDiagnostics");

// `performance.now()` tersedia sebagai pembanding resolusi tinggi bila perlu.

// `as const` membuat label tidak melebar jadi string dan tabel tetap ringkas.
const config = { retries: 3, timeoutMs: 500 } as const;
type Config = typeof config;
const retries: Config["retries"] = 3;
console.log(`config retries = ${retries}, timeout = ${config.timeoutMs}`);

export {};
