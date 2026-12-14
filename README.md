# My Hero Movie

The My Hero Movie homepage, a Next.js app in `apps/web`.

```sh
pnpm install
pnpm dev     # http://localhost:3001
pnpm build
```

Set `NEXT_PUBLIC_SITE_URL` to the real domain before launch.

## Languages

The site is served at `/en`, `/de`, `/it`, `/es` and `/fr`. `/` redirects to the visitor's language.
Text is in `apps/web/messages/<locale>.json`; keep the same keys in every file.
