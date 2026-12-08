// Lesson loops: Perulangan dan Kontrol Alur
//
// Apa yang dipelajari:
// - for klasik dengan counter
// - for-of untuk array dan for-in untuk key object
// - while dan do-while
// - break dan continue
// - Label untuk menghentikan loop bersarang
//
// Output yang diharapkan:
// Deretan angka, daftar buah, stok per buah, countdown, percobaan do-while,
// serta jejak loop bersarang yang memakai label.

console.log("=== for ===");
for (let i = 1; i <= 5; i++) {
  console.log(`iterasi ${i}`);
}

console.log("=== for-of ===");
const fruits = ["apel", "jeruk", "mangga"];
for (const fruit of fruits) {
  console.log(`buah: ${fruit}`);
}

console.log("=== for-in ===");
const stock: Record<string, number> = { apel: 3, jeruk: 5, mangga: 2 };
for (const fruit in stock) {
  const quantity = stock[fruit] ?? 0;
  console.log(`${fruit} -> ${quantity}`);
}

console.log("=== while ===");
let countdown = 3;
while (countdown > 0) {
  console.log(`countdown ${countdown}`);
  countdown--;
}

console.log("=== do-while ===");
let attempts = 0;
do {
  attempts++;
  console.log(`percobaan ke-${attempts}`);
} while (attempts < 2);

console.log("=== break dan continue ===");
for (let i = 1; i <= 6; i++) {
  if (i % 2 === 0) continue;
  if (i > 5) break;
  console.log(`ganjil: ${i}`);
}

console.log("=== label ===");
outer: for (let row = 1; row <= 3; row++) {
  for (let col = 1; col <= 3; col++) {
    if (col === 2) continue outer;
    if (row === 3) break outer;
    console.log(`row=${row}, col=${col}`);
  }
}
export {};
