/**
 * Lesson 04 — Classes & OOP
 *
 * Apa yang dipelajari:
 * - Class, constructor parameter properties, field, method, dan getter/setter.
 * - Static member, abstract class, dan `implements`.
 * - Composition sebagai alternatif pewarisan.
 *
 * Output yang diharapkan:
 * - Sapaan person, jumlah employee, deskripsi engineer, dan log project.
 */

console.log("=== 1. Class dasar + parameter properties ===");

class Person {
  constructor(
    public readonly name: string,
    private age: number,
  ) {}
  greet(): string {
    return `Halo, saya ${this.name} (${this.age} tahun)`;
  }
  get isAdult(): boolean {
    return this.age >= 18;
  }
}

const person = new Person("Bima", 25);
console.log(person.greet());
console.log("dewasa?", person.isAdult);

console.log("=== 2. Abstract class + implements + static ===");

interface Payable {
  readonly salary: number;
  calculatePay(): number;
}

abstract class Employee implements Payable {
  static #headcount = 0;
  protected constructor(
    public readonly name: string,
    protected baseSalary: number,
  ) {
    Employee.#headcount += 1;
  }
  abstract role(): string;
  abstract calculatePay(): number;
  get salary(): number {
    return this.calculatePay();
  }
  describe(): string {
    return `${this.name} — ${this.role()} (Rp${this.salary})`;
  }
  static get totalEmployees(): number {
    return Employee.#headcount;
  }
}

class Engineer extends Employee {
  #bonus = 0;
  constructor(
    name: string,
    baseSalary: number,
    readonly stack: string,
  ) {
    super(name, baseSalary);
  }
  get bonus(): number {
    return this.#bonus;
  }
  set bonus(value: number) {
    if (value < 0) throw new RangeError("Bonus negatif");
    this.#bonus = value;
  }
  override role(): string {
    return `Engineer (${this.stack})`;
  }
  override calculatePay(): number {
    return this.baseSalary + this.#bonus;
  }
}

const engineer = new Engineer("Budi", 8_000_000, "TypeScript");
engineer.bonus = 1_500_000;
console.log(engineer.describe());
console.log("gaji:", engineer.salary);
console.log("total employee:", Employee.totalEmployees);

console.log("=== 3. Composition ===");
class Logger {
  log(message: string): void {
    console.log(`[log] ${message}`);
  }
}

class Project {
  constructor(
    public readonly name: string,
    private readonly logger: Logger,
  ) {}
  run(): void {
    this.logger.log(`project ${this.name} berjalan`);
  }
}

new Project("Website", new Logger()).run();
new Project("Mobile App", new Logger()).run();

export {};
