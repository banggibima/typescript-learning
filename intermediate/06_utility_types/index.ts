/**
 * Lesson 06 — Utility Types
 *
 * Apa yang dipelajari:
 * - Partial, Required, Readonly, Pick, Omit, Record.
 * - Exclude, Extract, NonNullable, ReturnType, Parameters, Awaited.
 * - Menggabungkan beberapa utility type.
 *
 * Output yang diharapkan:
 * - Patch user, preview, label role, event, dan hasil kombinasi tercetak.
 */

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: "admin" | "editor" | "viewer";
}

const source: User = {
  id: 1,
  name: "Bima",
  email: "bima@example.com",
  password: "secret",
  role: "admin",
};
console.log("=== Data awal ===");
console.log(source.name);

console.log("=== 1. Partial & Required ===");
type UserPatch = Partial<User>;
const patch: UserPatch = { name: "Bima Wijaya" };
console.log("patch:", patch);

type WithEmail = Required<Pick<User, "email">>;
const withEmail: WithEmail = { email: "baru@example.com" };
console.log("required email:", withEmail.email);

console.log("=== 2. Readonly & Pick ===");
type UserPreview = Readonly<Pick<User, "id" | "name">>;
const preview: UserPreview = { id: 1, name: "Bima" };
console.log("preview:", preview);
// preview.name = "X"; // Error: readonly.

console.log("=== 3. Omit ===");
type PublicUser = Omit<User, "password">;
const publicUser: PublicUser = {
  id: 1,
  name: "Bima",
  email: "bima@example.com",
  role: "admin",
};
console.log("public:", publicUser);

console.log("=== 4. Record ===");
const roleLabels: Record<User["role"], string> = {
  admin: "Administrator",
  editor: "Editor",
  viewer: "Pengunjung",
};
console.log(roleLabels[publicUser.role]);

console.log("=== 5. Exclude & Extract ===");
type EventName = "click" | "focus" | "keydown" | "keyup" | "scroll";
type KeyEvent = Extract<EventName, `key${string}`>;
type MouseEvent = Exclude<EventName, KeyEvent>;
const keyEvent: KeyEvent = "keydown";
const mouseEvent: MouseEvent = "click";
console.log({ keyEvent, mouseEvent });

console.log("=== 6. NonNullable ===");
type Maybe = string | null | undefined;
type Name = NonNullable<Maybe>;
const name: Name = "Bima";
console.log("name:", name);

console.log("=== 7. ReturnType & Parameters ===");
function createUser(name: string, role: User["role"] = "viewer") {
  return { id: 0, name, role, createdAt: "2026-01-01" };
}
type NewUser = ReturnType<typeof createUser>;
type CreateArgs = Parameters<typeof createUser>;

const args: CreateArgs = ["Ani", "editor"];
const created: NewUser = createUser(...args);
console.log("created:", created);
console.log("parameter count:", args.length);

console.log("=== 8. Awaited ===");
type Deep = Awaited<Promise<Promise<number>>>;
const deepValue: Deep = 42;
console.log("awaited:", deepValue);

console.log("=== 9. Kombinasi ===");
type EditableUser = Readonly<Pick<User, "id">> &
  Partial<Omit<User, "id" | "password">>;
const editable: EditableUser = { id: 9, name: "Citra" };
console.log("editable:", editable);

export {};
