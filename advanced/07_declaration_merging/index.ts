// ============================================================
// Lesson 07 — Declaration Merging
// Apa yang dipelajari:
//   - interface declaration merging
//   - namespace merging dan function + namespace merge
//   - class + namespace merge
//   - global augmentation (`declare global`) dan catatan module augmentation
// Output yang diharapkan:
//   - object gabungan dari beberapa deklarasi + daftar kemampuan namespace
// Jalankan: bun run advanced/07_declaration_merging/index.ts
// ============================================================

// 1. Interface merging: tiga deklarasi, satu tipe akhir.
interface Box {
  id: string;
}
interface Box {
  size: number;
}
interface Box {
  describe(): string;
}

const box: Box = {
  id: "box-1",
  size: 3,
  describe() {
    return `${this.id} berukuran ${this.size}`;
  },
};

// 2. Function + namespace merge: fungsi tetap callable, namespace menambah API.
function groupThousands(value: number): string {
  return Math.trunc(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function formatRupiah(value: number): string {
  return `Rp ${groupThousands(value)}`;
}

namespace formatRupiah {
  export const currency = "IDR";

  export function compact(value: number): string {
    return `Rp ${Math.round(value / 1000)}rb`;
  }
}

// 3. Namespace merging: dua blok dengan nama sama saling melengkapi.
namespace Geometry {
  export const unit = "cm";
}

namespace Geometry {
  export function area(width: number, height: number): number {
    return width * height;
  }

  export function perimeter(width: number, height: number): number {
    return 2 * (width + height);
  }
}

// 4. Class + namespace merge: namespace jadi tempat helper statis.
class Sequence {
  constructor(private readonly items: readonly number[]) {}

  toArray(): readonly number[] {
    return this.items;
  }
}

namespace Sequence {
  export function range(start: number, end: number): Sequence {
    const items: number[] = [];
    for (let value = start; value <= end; value += 1) items.push(value);
    return new Sequence(items);
  }
}

// 5. Global augmentation: menambah properti ke globalThis.
declare global {
  interface LessonGlobal {
    loadedAt: number;
    version: string;
  }
  var lessonGlobal: LessonGlobal | undefined;
}

globalThis.lessonGlobal = { loadedAt: 0, version: "1.0.0" };

// 6. Module augmentation (contoh, tidak dijalankan).
// Untuk menambah tipe pada modul eksternal:
//
//   declare module "bun" {
//     interface Env {
//       APP_NAME: string;
//     }
//   }
//
// File harus berupa module (`export {}`) dan modul target harus sudah di-import
// di tempat lain agar deklarasi ini benar-benar "menggabung", bukan menimpa.

console.log("=== 1. Interface merging ===");
console.log(box.describe(), `ukuran = ${box.size}`);

console.log("=== 2. Function + namespace ===");
console.log(formatRupiah(1_250_000));
console.log(`${formatRupiah.currency} -> ${formatRupiah.compact(1_250_000)}`);

console.log("=== 3. Namespace merging ===");
console.log(`unit = ${Geometry.unit}`);
console.log(`area = ${Geometry.area(4, 5)} ${Geometry.unit}²`);
console.log(`perimeter = ${Geometry.perimeter(4, 5)} ${Geometry.unit}`);

console.log("=== 4. Class + namespace ===");
console.log(Sequence.range(1, 5).toArray().join(", "));

console.log("=== 5. Global augmentation ===");
console.log(globalThis.lessonGlobal);

export {};
