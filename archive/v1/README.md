# V1 archive — verbose tier-prefixed naming

Snapshot of the design-system docs **before** the V2 cleanup. Kept fully
runnable on another server so Talal and the design team can compare both
versions side by side.

## What's in here

```
archive/v1/
├── app/
│   └── tokens.generated.css   ← V1 single CSS file (verbose tier names)
├── design-system/             ← V1 routes (layout + pages)
│   ├── layout.tsx
│   ├── page.tsx               (Overview)
│   ├── brand/page.tsx
│   ├── alias/page.tsx
│   ├── mapped/page.tsx
│   ├── type/page.tsx
│   ├── sizing/page.tsx
│   └── radius-and-stroke/page.tsx
├── tokens-manifest.ts         ← V1 manifest (matches verbose names)
└── README.md                  ← this file
```

The V1 CSS uses tier-prefixed names: `--brand-color-yellow-500`, `--alias-primary-default`, `--mapped-text-headings`.
V2 strips those prefixes for clarity (`--yellow-500`, `--primary`, `--text-headline`) — same cascade, different presentation.

## Running V1 standalone on another server

You need the same stack the live app uses: Next.js 16+ App Router, React 19, Tailwind v4, `next-themes`, `lucide-react`. Then:

1. Scaffold a fresh app:
   ```bash
   npx create-next-app@latest rehal-v1 --typescript --tailwind --app --no-src-dir --import-alias '@/*'
   cd rehal-v1
   npm install next-themes lucide-react
   ```

2. Copy this archive's contents into the new project:
   ```bash
   cp -R archive/v1/app/tokens.generated.css         <new-project>/app/
   cp -R archive/v1/design-system                     <new-project>/app/
   cp    archive/v1/tokens-manifest.ts                <new-project>/lib/
   ```

3. Copy these supporting files from the live project (they didn't change between V1 and V2):
   ```bash
   cp -R components/docs                              <new-project>/components/
   cp    app/layout.tsx                               <new-project>/app/
   cp    app/globals.css                              <new-project>/app/
   ```

4. Run:
   ```bash
   npm run dev
   ```

V1 will be at `http://localhost:3000/design-system`.

## Why we moved off V1's naming

`--brand-color-yellow-500`, `--alias-primary-default`, `--mapped-text-headings` are *authoring-side* names — they describe the tier
structure rather than what the colour is FOR. For consumers (designers picking colours, devs writing components),
shorter use-case names like `--text-headline` and `--surface-page` are clearer. V2 strips the prefixes while
keeping the cascade (`var()` references) intact.

The Figma file structure is unchanged — only the CSS output naming was simplified. The V2 generator can be reverted
to V1-style at any time by removing the `cleanName()` rewrites in `scripts/generate-tokens.mjs`.
