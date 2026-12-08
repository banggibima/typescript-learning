/**
 * Lesson 09 — Async / Await
 *
 * Apa yang dipelajari:
 * - `async function`, `await`, dan return type `Promise<T>`.
 * - Sequential vs parallel dengan `Promise.all`.
 * - `try/catch/finally` yang berisi `await`.
 *
 * Output yang diharapkan:
 * - User, urutan pemrosesan, jumlah hasil, dan pesan error tercetak.
 */

type User = { id: number; name: string };

console.log("=== 1. Async function & await ===");

async function loadUser(id: number): Promise<User> {
  await Bun.sleep(10);
  return { id, name: `User-${id}` };
}

const user = await loadUser(1);
console.log("user:", user);

console.log("=== 2. Sequential ===");

async function loadSequential(ids: readonly number[]): Promise<User[]> {
  const users: User[] = [];
  for (const id of ids) {
    const loaded = await loadUser(id);
    users.push(loaded);
    console.log(`selesai ${loaded.name}`);
  }
  return users;
}

const sequential = await loadSequential([1, 2, 3]);
console.log("jumlah sequential:", sequential.length);

console.log("=== 3. Parallel dengan Promise.all ===");

async function loadParallel(ids: readonly number[]): Promise<User[]> {
  return Promise.all(
    ids.map(async (id) => {
      const loaded = await loadUser(id);
      console.log(`selesai ${loaded.name}`);
      return loaded;
    }),
  );
}

const parallel = await loadParallel([4, 5, 6]);
console.log("jumlah parallel:", parallel.length);

console.log("=== 4. try/catch dengan await ===");

async function loadOrFail(shouldFail: boolean): Promise<string> {
  await Bun.sleep(5);
  if (shouldFail) throw new Error("Gagal memuat data");
  return "data siap";
}

try {
  const result = await loadOrFail(true);
  console.log(result);
} catch (error) {
  console.log("error:", error instanceof Error ? error.message : error);
} finally {
  console.log("selesai mencoba");
}

console.log("=== 5. Kombinasi ===");
const [firstUser, secondUser] = await Promise.all([loadUser(7), loadUser(8)]);
console.log(`${firstUser.name} & ${secondUser.name}`);
console.log(await loadOrFail(false));

export {};
