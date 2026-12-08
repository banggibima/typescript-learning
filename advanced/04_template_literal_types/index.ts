// ============================================================
// Lesson 04 — Template Literal Types
// Apa yang dipelajari:
//   - Uppercase / Lowercase / Capitalize / Uncapitalize
//   - menghasilkan union key dari sebuah pola string
//   - parser tipe untuk route (`/users/:id`) dan nama event
//   - `satisfies` untuk memvalidasi object tanpa kehilangan literal type
// Output yang diharapkan:
//   - daftar handler event & utility class yang valid, plus route terurai
// Jalankan: bun run advanced/04_template_literal_types/index.ts
// ============================================================

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;
type Expect<T extends true> = T;

// 1. Utility bawaan untuk mengubah casing.
type Role = "admin" | "editor" | "viewer";
type HandlerName = `on${Capitalize<Role>}`;
type _1 = Expect<Equal<HandlerName, "onAdmin" | "onEditor" | "onViewer">>;
type _2 = Expect<Equal<Lowercase<"HALO">, "halo">>;
type _3 = Expect<Equal<Uppercase<Capitalize<"bima">>, "BIMA">>;

// 2. Union key dari pola: kombinasi prefix + union nilai.
type Size = "xs" | "sm" | "md" | "lg";
type Spacing = 0 | 1 | 2 | 4;
type MarginClass = `m-${Spacing}`;
type PaddingClass = `p-${Spacing}`;
type GapClass = `gap-${Size}`;
type UtilityClass = MarginClass | PaddingClass | GapClass;

type _4 = Expect<
  Equal<UtilityClass, `m-${Spacing}` | `p-${Spacing}` | `gap-${Size}`>
>;

// 3. Parser route: ubah "/users/:userId/posts/:postId" jadi object param.
type RouteParams<Path extends string> =
  Path extends `${string}/:${infer Param}/${infer Rest}`
    ? { [K in Param]: string } & RouteParams<`/${Rest}`>
    : Path extends `${string}/:${infer Param}`
      ? { [K in Param]: string }
      : {};

type UserPostsRoute = "/users/:userId/posts/:postId";
type UserPostsParams = RouteParams<UserPostsRoute>;
type _6 = Expect<Equal<UserPostsParams["userId"], string>>;
type _7 = Expect<Equal<UserPostsParams["postId"], string>>;
type _8 = Expect<Equal<RouteParams<"/health">, {}>>;

// 5. Parser nama event: "user:login" -> handler "userLogin".
type EventName = "user:login" | "user:logout" | "order:paid";
type EventHandlerName<E extends string> =
  E extends `${infer Group}:${infer Action}`
    ? `${Group}${Capitalize<Action>}`
    : E;
type _9 = Expect<
  Equal<EventHandlerName<EventName>, "userLogin" | "userLogout" | "orderPaid">
>;

function buildPath(pattern: UserPostsRoute, params: UserPostsParams): string {
  return pattern.replace(/:([A-Za-z]+)/g, (_match, key: string) => {
    const value = (params as Record<string, string>)[key];
    if (value === undefined) throw new Error(`parameter ${key} tidak ada`);
    return value;
  });
}

function matchRoute(
  pattern: string,
  path: string,
): Record<string, string> | null {
  const patternParts = pattern.split("/").filter(Boolean);
  const pathParts = path.split("/").filter(Boolean);
  if (patternParts.length !== pathParts.length) return null;

  const params: Record<string, string> = {};
  for (const [index, part] of patternParts.entries()) {
    const value = pathParts[index];
    if (value === undefined) return null;
    if (part.startsWith(":")) params[part.slice(1)] = value;
    else if (part !== value) return null;
  }
  return params;
}

// 6. `satisfies`: object tetap punya literal key, tapi divalidasi terhadap pola.
const handlers = {
  onAdmin: () => "dashboard admin",
  onEditor: () => "editor konten",
  onViewer: () => "halaman baca",
} satisfies Record<HandlerName, () => string>;

const utilities: UtilityClass[] = ["m-0", "p-2", "gap-md"];

console.log("=== 1. Capitalize / Lowercase ===");
console.log(
  `HandlerName -> ${["onAdmin", "onEditor", "onViewer"].join(" | ")}`,
);

console.log("=== 2. Utility class dari pola ===");
console.log(utilities.join(", "));

console.log("=== 3. Route params ===");
console.log(
  buildPath("/users/:userId/posts/:postId", { userId: "42", postId: "99" }),
);
console.log(matchRoute("/users/:userId/posts/:postId", "/users/42/posts/99"));

console.log("=== 4. Event handler ===");
for (const name of ["user:login", "order:paid"] as const) {
  const handlerName = name.replace(/:([a-z])/g, (_m, c: string) =>
    c.toUpperCase(),
  );
  console.log(`${name} -> ${handlerName}`);
}

console.log("=== 5. satisfies ===");
console.log(Object.keys(handlers), handlers.onAdmin());

export {};
