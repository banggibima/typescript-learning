/**
 * Lesson 02 — Generics
 *
 * Apa yang dipelajari:
 * - Generic function dan inferensi tipe.
 * - Generic interface/class dengan constraint `extends`.
 * - Default type parameter dan operator `keyof`.
 *
 * Output yang diharapkan:
 * - Nilai dengan tipe berbeda, data student, response API, dan stack tercetak.
 */

console.log("=== 1. Generic function ===");

function identity<T>(value: T): T {
  return value;
}

function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}

console.log(identity("typescript"));
console.log(identity(42));
console.log("first:", first([10, 20, 30]));

console.log("=== 2. Constraint extends ===");

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: "Bima", active: true };
console.log(getProperty(user, "name"));
console.log(getProperty(user, "active"));
// getProperty(user, "missing"); // Error: "missing" bukan keyof user.

function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}
console.log("pluck names:", pluck([{ name: "Ani" }, { name: "Budi" }], "name"));

console.log("=== 3. Generic interface dan class ===");

interface Repository<T extends { id: number }> {
  findById(id: number): T | undefined;
  save(item: T): void;
  all(): readonly T[];
}

class InMemoryRepository<T extends { id: number }> implements Repository<T> {
  private readonly items = new Map<number, T>();
  save(item: T): void {
    this.items.set(item.id, item);
  }
  findById(id: number): T | undefined {
    return this.items.get(id);
  }
  all(): readonly T[] {
    return [...this.items.values()];
  }
}

type Student = { id: number; name: string; grade: number };
const students = new InMemoryRepository<Student>();
students.save({ id: 1, name: "Ani", grade: 90 });
students.save({ id: 2, name: "Budi", grade: 85 });
console.log("student #2:", students.findById(2));
const names = students.all().map((student) => student.name);
console.log("all students:", names.join(", "));

console.log("=== 4. Default type parameter ===");

type ApiResponse<T, E = string> = { data: T; error?: E };
type UserResponse = ApiResponse<{ id: number; name: string }>;
type DetailedResponse = ApiResponse<number, { code: number; message: string }>;

const response: UserResponse = { data: user };
const failure: DetailedResponse = {
  data: 0,
  error: { code: 500, message: "Server error" },
};
console.log(response);
console.log(failure);

console.log("=== 5. keyof dan generic class ===");

type UserKeys = keyof typeof user;
const keys: UserKeys[] = ["id", "name", "active"];
console.log("keys:", keys.join(", "));

class Stack<T> {
  readonly #items: T[] = [];
  push(item: T): void {
    this.#items.push(item);
  }
  pop(): T | undefined {
    return this.#items.pop();
  }
  get size(): number {
    return this.#items.length;
  }
}

const stack = new Stack<number>();
stack.push(1);
stack.push(2);
console.log("pop:", stack.pop(), "size:", stack.size);

export {};
