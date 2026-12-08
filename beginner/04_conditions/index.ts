// Lesson conditions: Percabangan dan Truthiness
//
// Apa yang dipelajari:
// - if / else if / else
// - Ternary operator untuk percabangan singkat
// - switch dengan beberapa case yang berbagi blok
// - Truthiness: nilai apa saja yang dianggap true/false
// - Exhaustive check sederhana dengan tipe never
//
// Output yang diharapkan:
// Grade dari sebuah skor, hasil ternary, nama hari, daftar truthy/falsy,
// dan status yang dipetakan lewat switch.

console.log("=== if / else if / else ===");
const score = 82;
if (score >= 85) {
  console.log("Grade A");
} else if (score >= 70) {
  console.log("Grade B");
} else if (score >= 55) {
  console.log("Grade C");
} else {
  console.log("Grade D");
}

console.log("=== Ternary ===");
const label = score >= 70 ? "lulus" : "tidak lulus";
const category = score > 90 ? "istimewa" : score > 75 ? "baik" : "cukup";
console.log(`Skor ${score} -> ${label} (${category})`);

console.log("=== switch ===");
const day: string = "Rabu";
switch (day) {
  case "Senin":
  case "Selasa":
    console.log(`${day}: awal pekan`);
    break;
  case "Rabu":
  case "Kamis":
    console.log(`${day}: pertengahan pekan`);
    break;
  case "Jumat":
    console.log(`${day}: akhir pekan kerja`);
    break;
  default:
    console.log(`${day}: akhir pekan`);
}

console.log("=== Truthiness ===");
const samples: unknown[] = [0, 1, "", "halo", null, undefined, NaN, [], {}];
for (const sample of samples) {
  const result = Boolean(sample) ? "truthy" : "falsy";
  console.log(`${String(sample)} -> ${result}`);
}

console.log("=== Exhaustive Check ===");
type Status = "idle" | "loading" | "success" | "error";

function describeStatus(status: Status): string {
  switch (status) {
    case "idle":
      return "menunggu";
    case "loading":
      return "memuat data";
    case "success":
      return "berhasil";
    case "error":
      return "gagal";
    default: {
      const unreachable: never = status;
      return unreachable;
    }
  }
}

const statuses: Status[] = ["idle", "loading", "success", "error"];
for (const status of statuses) {
  console.log(`${status} -> ${describeStatus(status)}`);
}
export {};
