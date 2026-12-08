// ============================================================
// Lesson 08 — Decorators (legacy)
// Apa yang dipelajari:
//   - class, method, property, dan parameter decorator (legacy)
//   - decorator factory + metadata registry sederhana
//   - perbedaan legacy decorator vs standard decorator (TC39 stage 3)
// Output yang diharapkan:
//   - metadata hasil dekorasi + hasil pemanggilan method yang di-log
// Catatan:
//   - tsconfig memakai `experimentalDecorators: true` dan
//     `useDefineForClassFields: false`, jadi sintaks di bawah adalah legacy.
//   - `emitDecoratorMetadata` TIDAK aktif, sehingga `design:type` /
//     `design:paramtypes` tidak tersedia (butuh reflect-metadata).
//   - Standard decorator (TS 5+, tanpa experimentalDecorators) memakai
//     `(value, context)` dan tidak mendukung parameter decorator.
// Jalankan: bun run advanced/08_decorators/index.ts
// ============================================================

type MetadataEntry = {
  kind: "class" | "method" | "property" | "parameter";
  target: string;
  detail: string;
};

const metadata: MetadataEntry[] = [];

type AnyClass = new (...args: any[]) => object;

// 1. Class decorator + factory.
function entity(table: string) {
  return function <T extends AnyClass>(ctor: T): T {
    metadata.push({
      kind: "class",
      target: ctor.name,
      detail: `table=${table}`,
    });
    return ctor;
  };
}

// 2. Method decorator: bungkus method asli lalu catat pemanggilan.
function logCall(
  target: object,
  key: string,
  descriptor: PropertyDescriptor,
): void {
  const original = descriptor.value as (...args: unknown[]) => unknown;
  descriptor.value = function (this: unknown, ...args: unknown[]): unknown {
    metadata.push({
      kind: "method",
      target: key,
      detail: `args=${args.length}`,
    });
    return original.apply(this, args);
  };
}

// 3. Property decorator + factory.
function column(name?: string) {
  return function (target: object, key: string): void {
    metadata.push({
      kind: "property",
      target: key,
      detail: `column=${name ?? key}`,
    });
  };
}

// 4. Parameter decorator + factory.
function inject(token: string) {
  return function (
    target: object,
    key: string | undefined,
    index: number,
  ): void {
    metadata.push({
      kind: "parameter",
      target: key ?? "constructor",
      detail: `#${index} <- ${token}`,
    });
  };
}

// 5. Pemakaian: satu class memakai keempat jenis decorator.
@entity("users")
class UserRepository {
  @column("user_name")
  name = "Bima";

  @column()
  active = true;

  constructor(@inject("DATABASE_URL") private readonly database: string) {}

  @logCall
  find(@inject("USER_ID") id: number): string {
    const status = this.active ? "aktif" : "nonaktif";
    return `${this.name}#${id} (${status}) via ${this.database}`;
  }
}

const repository = new UserRepository("postgres://localhost/app");
console.log("=== 1. Pemanggilan method ber-decorator ===");
console.log(repository.find(7));
console.log(repository.find(8));

console.log("=== 2. Metadata registry ===");
for (const entry of metadata) {
  console.log(`[${entry.kind}] ${entry.target}: ${entry.detail}`);
}

console.log("=== 3. Legacy vs standard ===");
console.log("legacy: (target, key, descriptor), parameter decorator didukung");
console.log("standard: (value, context), parameter decorator tidak ada");

export {};
