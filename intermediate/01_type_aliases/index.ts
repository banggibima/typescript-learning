/**
 * Lesson 01 — Type Aliases
 *
 * Apa yang dipelajari:
 * - Membuat alias untuk object, union, function, dan tuple.
 * - Perbedaan `type` alias dengan `interface`.
 * - Properti `readonly` serta readonly array/tuple.
 *
 * Output yang diharapkan:
 * - Data user, status, hasil format harga, dan produk tercetak.
 * - Pelanggaran `readonly` ditolak saat compile-time (lihat komentar).
 */

console.log("=== 1. Object type alias ===");

type User = {
  readonly id: number;
  name: string;
  email?: string;
};

const user: User = { id: 1, name: "Bima", email: "bima@example.com" };
console.log("user:", user);

// readonly hanya dicek compiler, bukan runtime.
// user.id = 99; // Error TS2540: cannot assign to 'id' because it is read-only.

console.log("=== 2. Union dan literal alias ===");

type Status = "idle" | "loading" | "success" | "error";

function statusLabel(status: Status): string {
  const labels: Record<Status, string> = {
    idle: "Menunggu",
    loading: "Memuat",
    success: "Berhasil",
    error: "Gagal",
  };
  return labels[status];
}

const statuses: readonly Status[] = ["idle", "loading", "success", "error"];
for (const status of statuses) {
  console.log(`${status} -> ${statusLabel(status)}`);
}

console.log("=== 3. Function alias ===");

type Formatter = (value: number) => string;

const formatRupiah: Formatter = (value) => {
  const digits = Math.trunc(Math.abs(value)).toString();
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${value < 0 ? "-" : ""}Rp${grouped}`;
};

console.log(formatRupiah(1_250_000));
console.log(formatRupiah(-45_000));

console.log("=== 4. Tuple dan readonly ===");

type Point = readonly [x: number, y: number];

const origin: Point = [0, 0];
const [x, y] = origin;
console.log(`origin=(${x}, ${y})`);
// origin[0] = 10; // Error: elemen tuple readonly.

type Pair<T> = readonly [first: T, second: T];
const names: Pair<string> = ["Ani", "Budi"];
console.log("names:", names.join(" & "));

console.log("=== 5. Alias vs interface ===");

interface Product {
  id: number;
  name: string;
  price: number;
}

type ProductWithStock = Product & { readonly stock: number };
type ProductSummary = Pick<Product, "id" | "name">;

const product: ProductWithStock = {
  id: 7,
  name: "Keyboard",
  price: 450_000,
  stock: 12,
};
const summary: ProductSummary = { id: product.id, name: product.name };

console.log("product:", product);
console.log("summary:", summary);

// Interface bisa di-extend dan di-merge (declaration merging).
// Type alias tidak bisa di-merge, tetapi lebih fleksibel untuk union/intersection.
interface Discounted {
  discount: number;
}
interface Discounted {
  label: string;
}
const discounted: Discounted = { discount: 0.1, label: "Promo" };
console.log("merged interface:", discounted);

export {};
