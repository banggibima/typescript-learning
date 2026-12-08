// ============================================================
// Lesson 09 — Advanced Type Patterns
// Apa yang dipelajari:
//   - branded / nominal types supaya string biasa tidak tertukar
//   - builder type-safe yang melacak field wajib
//   - phantom type dan exhaustive switch dengan `never`
//   - `satisfies` + `as const` dan event emitter bertipe
// Output yang diharapkan:
//   - ID tervalidasi, request siap dibangun, event yang aman
// Jalankan: bun run advanced/09_advanced_type_patterns/index.ts
// ============================================================

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;
type Expect<T extends true> = T;

// 1. Branded type: string biasa tidak otomatis jadi UserId.
declare const __brand: unique symbol;
type Brand<T, B extends string> = T & { readonly [__brand]: B };
type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

function toUserId(raw: string): UserId {
  if (!/^usr_/.test(raw)) throw new Error(`UserId tidak valid: ${raw}`);
  return raw as UserId;
}
function toOrderId(raw: string): OrderId {
  if (!/^ord_/.test(raw)) throw new Error(`OrderId tidak valid: ${raw}`);
  return raw as OrderId;
}

// 2. Builder: `build()` hanya boleh dipanggil setelah `url` diisi.
type RequestState = { url?: string; method?: "GET" | "POST" };
class RequestBuilder<S extends RequestState = {}> {
  constructor(private readonly state: S) {}

  static create(): RequestBuilder<{}> {
    return new RequestBuilder({});
  }

  withUrl<U extends string>(url: U): RequestBuilder<S & { url: U }> {
    return new RequestBuilder({ ...this.state, url } as S & { url: U });
  }

  build(this: RequestBuilder<S & { url: string }>): string {
    return `${this.state.method ?? "GET"} ${this.state.url}`;
  }
}

// 3. Phantom type: state hanya hidup di tipe, tidak di runtime.
type Article<State extends string> = {
  id: string;
  title: string;
  state: State;
};
const draft: Article<"draft"> = {
  id: "a1",
  title: "Branded Types",
  state: "draft",
};

function publish(article: Article<"draft">): Article<"published"> {
  return { ...article, state: "published" };
}

// 4. Exhaustive switch dengan never.
type Payment =
  | { kind: "card"; last4: string }
  | { kind: "cash" }
  | { kind: "transfer"; bank: string };

function assertNever(value: never): never {
  throw new Error(`kasus tidak tertangani: ${JSON.stringify(value)}`);
}

function describePayment(payment: Payment): string {
  switch (payment.kind) {
    case "card":
      return `kartu ****${payment.last4}`;
    case "cash":
      return "tunai";
    case "transfer":
      return `transfer ${payment.bank}`;
    default:
      return assertNever(payment);
  }
}

// 5. satisfies + as const: literal aman, bentuk tetap divalidasi.
const limits = { free: 100, pro: 10_000 } as const satisfies Record<
  string,
  number
>;

// 6. Event emitter bertipe: payload terikat ke nama event.
type EventMap = {
  "user:login": { id: UserId };
  "order:paid": { id: OrderId; amount: number };
};

class TypedEmitter<E extends Record<string, unknown>> {
  #handlers: { [K in keyof E]?: ((payload: E[K]) => void)[] } = {};

  on<K extends keyof E>(event: K, handler: (payload: E[K]) => void): void {
    const list = this.#handlers[event] ?? [];
    list.push(handler);
    this.#handlers[event] = list;
  }

  emit<K extends keyof E>(event: K, payload: E[K]): number {
    const list = this.#handlers[event] ?? [];
    for (const handler of list) handler(payload);
    return list.length;
  }
}

type _1 = Expect<Equal<string extends UserId ? true : false, false>>;

const userId = toUserId("usr_42");
const request = RequestBuilder.create().withUrl("/api/users").build();

console.log("=== 1. Branded types ===");
console.log(`id = ${userId}`);
try {
  toUserId("42");
} catch (error) {
  console.log(`ditolak: ${(error as Error).message}`);
}

console.log("=== 2. Builder + 3. Phantom type ===");
console.log(request, `${draft.state} -> ${publish(draft).state}`);

console.log("=== 4. Exhaustive switch ===");
const payments: Payment[] = [
  { kind: "card", last4: "4242" },
  { kind: "cash" },
  { kind: "transfer", bank: "BCA" },
];
for (const payment of payments) console.log(describePayment(payment));

console.log(`=== 5. satisfies + as const: pro = ${limits.pro} ===`);

console.log("=== 6. Typed emitter ===");
const emitter = new TypedEmitter<EventMap>();
emitter.on("user:login", ({ id }) => console.log(`login: ${id}`));
emitter.emit("order:paid", { id: toOrderId("ord_9"), amount: 75_000 });
emitter.emit("user:login", { id: userId });
export {};
