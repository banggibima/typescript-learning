// ============================================================
// Lesson 10 — Design Patterns (typed)
// Apa yang dipelajari:
//   - strategy & factory dengan union/registry bertipe
//   - repository generic di atas Map
//   - observer / event emitter sederhana
//   - command dengan generic result + dependency injection minimal
// Output yang diharapkan:
//   - alur checkout, notifikasi, repository, dan command bus berjalan
// Jalankan: bun run advanced/10_design_patterns/index.ts
// ============================================================

// 1. Strategy: algoritma diskon bisa ditukar tanpa mengubah checkout.
interface DiscountStrategy {
  readonly name: string;
  apply(total: number): number;
}
const discounts = {
  none: { name: "none", apply: (total) => total },
  member: { name: "member", apply: (total) => total * 0.9 },
  seasonal: { name: "seasonal", apply: (total) => total - 25_000 },
} satisfies Record<string, DiscountStrategy>;

function checkout(total: number, kind: keyof typeof discounts): number {
  return Math.max(0, discounts[kind].apply(total));
}

// 2. Factory: hasilnya discriminated union, konsumen tinggal memilih channel.
type Notification =
  | { channel: "email"; to: string; subject: string }
  | { channel: "sms"; to: string; text: string };
const factories = {
  email: (to: string): Notification => ({
    channel: "email",
    to,
    subject: "Pesanan diterima",
  }),
  sms: (to: string): Notification => ({
    channel: "sms",
    to,
    text: "Pesanan diterima",
  }),
} satisfies Record<Notification["channel"], (to: string) => Notification>;

function send(notification: Notification): string {
  return notification.channel === "email"
    ? `email ke ${notification.to}: ${notification.subject}`
    : `sms ke ${notification.to}: ${notification.text}`;
}

// 3. Repository generic: kontrak data + implementasi in-memory.
interface Entity {
  readonly id: string;
}
interface Repository<T extends Entity> {
  save(entity: T): T;
  findById(id: string): T | undefined;
  all(): readonly T[];
}
class InMemoryRepository<T extends Entity> implements Repository<T> {
  readonly #items = new Map<string, T>();
  save(entity: T): T {
    this.#items.set(entity.id, entity);
    return entity;
  }
  findById(id: string): T | undefined {
    return this.#items.get(id);
  }
  all(): readonly T[] {
    return [...this.#items.values()];
  }
}

type Product = Entity & { name: string; price: number };
// 4. Observer: listener disimpan di Set, bisa di-unsubscribe.
class Observable<T> {
  readonly #listeners = new Set<(value: T) => void>();
  subscribe(listener: (value: T) => void): () => void {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }
  notify(value: T): number {
    for (const listener of this.#listeners) listener(value);
    return this.#listeners.size;
  }
}

// 5. Command dengan generic result.
interface Command<R> {
  readonly name: string;
  execute(): R;
}
class CommandBus {
  readonly #history: string[] = [];
  dispatch<R>(command: Command<R>): R {
    this.#history.push(command.name);
    return command.execute();
  }
}

// 6. Dependency injection sederhana: token -> factory.
class Container {
  readonly #factories = new Map<string, () => unknown>();
  register<T>(token: string, factory: () => T): this {
    this.#factories.set(token, factory);
    return this;
  }
  resolve<T>(token: string): T {
    const factory = this.#factories.get(token);
    if (!factory) throw new Error(`token tidak terdaftar: ${token}`);
    return factory() as T;
  }
}

const products = new InMemoryRepository<Product>();
products.save({ id: "p1", name: "Keyboard", price: 450_000 });
products.save({ id: "p2", name: "Mouse", price: 250_000 });
const container = new Container()
  .register("taxRate", () => 0.11)
  .register("repo", () => products);
const repo = container.resolve<Repository<Product>>("repo");
const taxRate = container.resolve<number>("taxRate");
const bus = new CommandBus();
console.log("=== 1. Strategy ===");
for (const kind of ["none", "member", "seasonal"] as const) {
  console.log(`${kind}: ${checkout(500_000, kind)}`);
}

console.log("=== 2. Factory + union ===");
console.log(send(factories.email("bima@example.com")));
console.log(send(factories.sms("bima@example.com")));

console.log("=== 3. Repository ===");
console.log(repo.all());
console.log(`cari p2 = ${repo.findById("p2")?.name ?? "tidak ada"}`);
console.log("=== 4. Observer ===");
const orders = new Observable<string>();
orders.subscribe((id) => console.log(`listener A: ${id}`));
console.log(`jumlah listener = ${orders.notify("order-1")}`);

console.log("=== 5. Command + 6. DI ===");
const subtotal = repo.all().reduce((sum, product) => sum + product.price, 0);
const total = bus.dispatch({
  name: "checkout",
  execute: () => Math.round(subtotal * (1 + taxRate)),
});
console.log(`subtotal = ${subtotal}, total + PPN = ${total}`);

export {};
