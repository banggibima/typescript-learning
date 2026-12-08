/**
 * Lesson 03 — Enums
 *
 * Apa yang dipelajari:
 * - Numeric enum, string enum, dan heterogeneous enum.
 * - Reverse mapping pada enum numerik.
 * - Alternatif enum: const object + union type.
 *
 * Output yang diharapkan:
 * - Nilai enum, reverse mapping, log level, dan status order tercetak.
 */

console.log("=== 1. Numeric enum ===");

enum Direction {
  Up, // 0
  Down, // 1
  Left, // 2
  Right, // 3
}

console.log("Direction.Up =", Direction.Up);
console.log("Direction[0] =", Direction[0]); // reverse mapping
console.log("Direction.Right =", Direction.Right);

enum HttpStatus {
  Ok = 200,
  Created = 201,
  BadRequest = 400,
  NotFound = 404,
}
console.log("status:", HttpStatus.Ok, HttpStatus.NotFound);
console.log("reverse 404:", HttpStatus[404]);

console.log("=== 2. String enum ===");

enum LogLevel {
  Debug = "DEBUG",
  Info = "INFO",
  Warn = "WARN",
  Error = "ERROR",
}

function log(level: LogLevel, message: string): void {
  console.log(`[${level}] ${message}`);
}
log(LogLevel.Info, "Aplikasi dimulai");
log(LogLevel.Warn, "Koneksi lambat");

console.log("=== 3. Heterogeneous enum ===");

enum Answer {
  No = 0,
  Yes = "YES",
}

console.log("Answer.No:", Answer.No);
console.log("Answer.Yes:", Answer.Yes);
console.log("reverse Answer[0]:", Answer[0]);
// Hanya member numerik yang punya reverse mapping.
console.log(
  "reverse Answer.YES:",
  (Answer as unknown as Record<string, unknown>)["YES"],
);

console.log("=== 4. Enum vs const object + union ===");

enum OrderStatusEnum {
  Pending = "pending",
  Paid = "paid",
  Shipped = "shipped",
}

const OrderStatus = {
  Pending: "pending",
  Paid: "paid",
  Shipped: "shipped",
} as const;

type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];

const statusFromEnum: OrderStatusEnum = OrderStatusEnum.Paid;
const statusFromUnion: OrderStatus = OrderStatus.Paid;

console.log("enum:", statusFromEnum);
console.log("const object:", statusFromUnion);
console.log("semua status:", Object.values(OrderStatus).join(", "));

console.log("=== 5. Iterasi dan validasi ===");

function isOrderStatus(value: string): value is OrderStatus {
  return (Object.values(OrderStatus) as string[]).includes(value);
}

for (const value of ["paid", "unknown"]) {
  console.log(`${value} valid?`, isOrderStatus(value));
}

const labels: Record<OrderStatusEnum, string> = {
  [OrderStatusEnum.Pending]: "Menunggu pembayaran",
  [OrderStatusEnum.Paid]: "Sudah dibayar",
  [OrderStatusEnum.Shipped]: "Dikirim",
};
for (const status of Object.values(OrderStatusEnum)) {
  console.log(`${status}: ${labels[status]}`);
}

export {};
