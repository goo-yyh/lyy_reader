# Hello Next.js

A minimal App Router project needs a package manifest, a Next.js configuration, and an `app` route tree. The official generator creates these pieces with compatible versions and useful defaults.

## Create and run a project

Next.js 16 requires Node.js 20.9 or newer. Confirm the active runtime, then create the project:

```bash
node --version
npx create-next-app@latest hello-next --yes
cd hello-next
npm run dev
```

The default generator enables TypeScript, ESLint, the App Router, Tailwind CSS, Turbopack, and the `@/*` import alias. Open `http://localhost:3000`.

The important structure is:

```text
hello-next/
├── public/
├── src/
│   └── app/
│       ├── globals.css
│       ├── layout.tsx
│       └── page.tsx
├── next.config.ts
├── package.json
└── tsconfig.json
```

If the generator is configured without `src`, the `app` directory appears at the project root. Both layouts are supported.

## The root layout

Every App Router application needs a root layout. It owns the document’s `<html>` and `<body>` elements and wraps every route:

```tsx
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Field Notes',
    template: '%s | Field Notes',
  },
  description: 'Concise notes about the web platform.',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

Only the root layout should create `<html>` and `<body>`. Nested layouts wrap route content without recreating the document.

## The index page

`src/app/page.tsx` maps to `/`:

```tsx
import Link from 'next/link';

export default function HomePage() {
  return (
    <main>
      <h1>Field Notes</h1>
      <p>Short explanations of durable web concepts.</p>
      <Link href="/about">About this site</Link>
    </main>
  );
}
```

The page is a Server Component by default. It can be synchronous, as above, or `async` when it needs server data.

## A nested route

Create `src/app/about/page.tsx`:

```tsx
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About',
};

export default function AboutPage() {
  return (
    <main>
      <h1>About</h1>
      <p>These notes favor examples that can be tested.</p>
      <Link href="/">Return home</Link>
    </main>
  );
}
```

The folder name becomes the URL segment, so this file maps to `/about`. Both pages are wrapped by the root layout.

## Development and production commands

The standard scripts have distinct purposes:

```bash
npm run dev
npx eslint .
npm run build
npm run start
```

- `dev` starts the development server with Fast Refresh.
- `eslint` checks source quality. Next.js 16 no longer runs linting as part of `next build`.
- `build` creates an optimized production build and reports route rendering behavior.
- `start` serves that completed build in the Node.js runtime.

Always run a production build before deployment. Development mode intentionally behaves differently in areas such as caching, error reporting, and asset optimization.

See the current [installation guide](https://nextjs.org/docs/app/getting-started/installation) and [layouts and pages guide](https://nextjs.org/docs/app/getting-started/layouts-and-pages).
