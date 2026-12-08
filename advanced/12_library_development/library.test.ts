import { describe, expect, test } from "bun:test";
import {
  clamp,
  err,
  isOk,
  ok,
  slugify,
  sum,
  titleCase,
  unwrapOr,
} from "./src/index.ts";
import type { Result } from "./src/index.ts";

describe("math", () => {
  test("clamp membatasi nilai ke rentang", () => {
    expect(clamp(120, 0, 100)).toBe(100);
    expect(clamp(-5, 0, 100)).toBe(0);
    expect(clamp(42, 0, 100)).toBe(42);
  });

  test("sum menjumlahkan seluruh elemen", () => {
    expect(sum([])).toBe(0);
    expect(sum([1, 2, 3, 4])).toBe(10);
  });
});

describe("string", () => {
  test("slugify membersihkan spasi dan simbol", () => {
    expect(slugify("  Hello, TypeScript Library! ")).toBe(
      "hello-typescript-library",
    );
    expect(slugify("Advanced Type Patterns")).toBe("advanced-type-patterns");
  });

  test("titleCase menormalkan kapitalisasi", () => {
    expect(titleCase("advanced type patterns")).toBe("Advanced Type Patterns");
    expect(titleCase("BUN   runtime")).toBe("Bun Runtime");
  });
});

describe("result", () => {
  test("ok dan err membentuk discriminated union", () => {
    const success: Result<number> = ok(5);
    const failure: Result<number> = err("gagal");

    expect(isOk(success)).toBe(true);
    expect(isOk(failure)).toBe(false);
    expect(success).toEqual({ ok: true, value: 5 });
    expect(failure).toEqual({ ok: false, error: "gagal" });
  });

  test("unwrapOr memberi nilai default saat error", () => {
    expect(unwrapOr(ok("nilai"), "default")).toBe("nilai");
    expect(unwrapOr(err("rusak"), "default")).toBe("default");
  });
});
