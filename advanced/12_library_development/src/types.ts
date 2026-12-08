// Tipe publik murni: tidak menghasilkan kode runtime.
export type Brand<T, B extends string> = T & { readonly __brand: B };

export type DeepReadonly<T> = T extends object
  ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
  : T;
