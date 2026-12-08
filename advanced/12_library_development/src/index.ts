// Barrel export: satu-satunya pintu masuk publik library.
// Yang tidak diekspor di sini dianggap internal.
export { clamp, sum } from "./math.ts";
export { slugify, titleCase } from "./string.ts";
export { err, isOk, ok, unwrapOr } from "./result.ts";
export type { Result } from "./result.ts";
export type { Brand, DeepReadonly } from "./types.ts";
