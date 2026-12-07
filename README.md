# HoppyKit

Free learning games for kids under 10: letters, numbers, science, art and music.
No accounts, no ads, nothing leaves the device.

- Next.js 15 (App Router), TypeScript, no backend
- Three themes (Crayon default, Playground, Midnight) via CSS variables in `app/globals.css`
- Tool catalogue in `lib/catalog.ts`; each tool is a client component in `tools/`
- Deployed on Vercel: https://hoppykit.vercel.app (every push to `main` deploys automatically)

## Run locally

```
npm install
npm run dev
```

## Add a tool

1. Add or flip `ready: true` on its entry in `lib/catalog.ts`
2. Build the component in `tools/`
3. Register it in `app/tools/[id]/ToolView.tsx`
