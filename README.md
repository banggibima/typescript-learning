# TypeScript Learning

Struktur latihan TypeScript (via [Bun](https://bun.com/)) dari beginner sampai
advanced. Setiap lesson adalah file `index.ts` mandiri yang dijalankan langsung
oleh Bun tanpa build step.

## Struktur

```
typescript-learning/
├── beginner/       12 lesson
├── intermediate/   12 lesson
├── advanced/       12 lesson
├── package.json
├── tsconfig.json
├── bun.lock
└── README.md
```

Setiap folder lesson berisi `index.ts` yang sudah diisi contoh nyata untuk
topiknya, dengan komentar penjelasan dan output yang informatif.

## Requirements

- [Bun](https://bun.com/) 1.2+
- Node.js tidak diperlukan (Bun sebagai runtime sekaligus package manager)

## Setup

```bash
bun install
```

## Menjalankan lesson

```bash
bun run beginner/01_hello_world/index.ts
bun run intermediate/02_generics/index.ts
bun run advanced/04_template_literal_types/index.ts
```

## Quality checks

```bash
bun run typecheck   # tsc --noEmit (strict mode)
bun test            # test dari lesson library_development
bun run fmt         # prettier
```

## Catatan

- Type-level lesson (conditional/mapped/template literal/infer) memakai
  assertion `Expect<Equal<...>>` sehingga tervalidasi oleh `tsc`, sekaligus
  menampilkan demo runtime.
- Folder `projects/` belum disertakan.