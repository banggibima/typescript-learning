// Lesson hello_world: Hello World dan Menjalankan Script
//
// Apa yang dipelajari:
// - Menulis output ke terminal dengan console.log
// - Memakai template literal untuk menyisipkan nilai ke dalam string
// - Membaca versi Bun dari process.versions.bun
// - Cara menjalankan lesson ini dengan Bun
//
// Output yang diharapkan:
// Sapaan, contoh template literal, info runtime Bun, dan perintah untuk
// menjalankan file ini.

console.log("=== Hello, World ===");
console.log("Halo, dunia!");

const greeting: string = "Selamat datang";
console.log(`${greeting} di lesson pertama.`);

console.log("=== Template Literal ===");
const name: string = "Bima";
const language = "TypeScript";
const year = 2026;
console.log(`Halo, ${name}! Selamat belajar ${language} di tahun ${year}.`);
console.log(`Dua ditambah tiga sama dengan ${2 + 3}.`);

console.log("=== Info Runtime ===");
const bunVersion = process.versions.bun ?? "tidak terdeteksi";
console.log(`Bun version : ${bunVersion}`);
console.log(`Platform    : ${process.platform} (${process.arch})`);
console.log(`File lesson : ${import.meta.path}`);

console.log("=== Beberapa Cara Log ===");
console.info("info: pesan informatif");
console.warn("warn: hanya peringatan, program tetap berjalan");

console.log("=== Cara Menjalankan ===");
console.log("bun run beginner/01_hello_world/index.ts");
console.log("atau: bun run lesson beginner/01_hello_world/index.ts");

console.log("=== Selesai ===");
console.log("Lesson hello_world selesai tanpa error.");
export {};
