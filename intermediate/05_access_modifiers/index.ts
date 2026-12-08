/**
 * Lesson 05 — Access Modifiers
 *
 * Apa yang dipelajari:
 * - `public`, `private`, `protected`, dan `readonly`.
 * - Private field `#field` (benar-benar privat saat runtime).
 * - Getter/setter serta parameter property dengan modifier.
 *
 * Output yang diharapkan:
 * - Saldo, limit, hasil verifikasi PIN, dan bunga tabungan tercetak.
 */

console.log("=== 1. Membuat instance ===");

class BankAccount {
  static readonly bankName = "Bun Bank";
  readonly id: string;
  private balance: number;
  protected readonly owner: string;
  #pin: string;
  private _dailyLimit = 5_000_000;
  constructor(id: string, owner: string, startBalance: number, pin: string) {
    this.id = id;
    this.owner = owner;
    this.balance = startBalance;
    this.#pin = pin;
  }
  get currentBalance(): number {
    return this.balance;
  }
  get dailyLimit(): number {
    return this._dailyLimit;
  }
  set dailyLimit(value: number) {
    if (value <= 0) throw new RangeError("Limit harus positif");
    this._dailyLimit = value;
  }
  public deposit(amount: number): void {
    this.validateAmount(amount);
    this.balance += amount;
    this.#audit(`deposit ${amount}`);
  }
  public withdraw(amount: number): void {
    this.validateAmount(amount);
    if (amount > this.balance) throw new Error("Saldo tidak cukup");
    if (amount > this._dailyLimit) throw new Error("Melebihi limit harian");
    this.balance -= amount;
    this.#audit(`withdraw ${amount}`);
  }
  verifyPin(pin: string): boolean {
    return pin === this.#pin;
  }
  private validateAmount(amount: number): void {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new RangeError("Nominal tidak valid");
    }
  }
  #audit(action: string): void {
    console.log(`[audit ${this.id}] ${action}`);
  }
}

const account = new BankAccount("ACC-001", "Bima", 1_000_000, "1234");
console.log(BankAccount.bankName, account.id);
console.log("saldo awal:", account.currentBalance);
account.deposit(250_000);
account.withdraw(100_000);
console.log("saldo akhir:", account.currentBalance);
console.log("pin 1234 benar?", account.verifyPin("1234"));

// account.balance = 0;      // Error: private
// account.id = "ACC-002";   // Error: readonly
// account.owner = "Orang";  // Error: protected
// account.#pin = "0000";    // Error: #pin tidak bisa diakses dari luar class.

console.log("=== 2. Setter dengan validasi ===");
account.dailyLimit = 500_000;
console.log("limit baru:", account.dailyLimit);
try {
  account.withdraw(600_000);
} catch (error) {
  console.log("gagal:", error instanceof Error ? error.message : error);
}

console.log("=== 3. Pewarisan dan protected ===");

class SavingsAccount extends BankAccount {
  constructor(
    id: string,
    owner: string,
    initialBalance: number,
    pin: string,
    private readonly interestRate: number,
  ) {
    super(id, owner, initialBalance, pin);
  }

  addInterest(): number {
    const interest = Math.round(this.currentBalance * this.interestRate);
    this.deposit(interest);
    console.log(`Bunga untuk ${this.owner}: ${interest}`);
    return interest;
  }
}

const savings = new SavingsAccount("SAV-001", "Ani", 2_000_000, "4321", 0.05);
savings.addInterest();
console.log("saldo tabungan:", savings.currentBalance);

export {};
