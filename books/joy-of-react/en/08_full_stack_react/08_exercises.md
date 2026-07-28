# Exercise: Build a Small Route Tree

This exercise turns the minimal project into a small, navigable knowledge base. It practices route mapping, shared layouts, metadata, and the default Server Component boundary.

## Starting point

Create a fresh project if needed:

```bash
npx create-next-app@latest route-practice --yes
cd route-practice
npm run dev
```

Work inside `src/app` if the project uses a `src` directory; otherwise use `app`.

## Requirements

Build these routes:

- `/`: an index that links to two notes.
- `/notes/rendering`: a note about rendering.
- `/notes/accessibility`: a note about accessibility.

Add a layout at `notes/layout.tsx` that:

- Shows a “Notes” heading and a link back to `/`.
- Wraps both note pages.
- Exports a title template that ends in `| Notes`.

Keep every component as a Server Component. No state, event handler, or `'use client'` directive is needed.

The completed route tree should look like this:

```text
src/app/
├── layout.tsx
├── page.tsx
└── notes/
    ├── layout.tsx
    ├── accessibility/
    │   └── page.tsx
    └── rendering/
        └── page.tsx
```

Before reading the solution, verify that both note routes load directly after a browser refresh, not only after clicking a link.

## Solution

The index uses `Link` so hydrated visits can use client-side navigation while retaining ordinary anchor semantics:

```tsx
// src/app/page.tsx
import Link from 'next/link';

const notes = [
  { href: '/notes/rendering', label: 'Rendering' },
  { href: '/notes/accessibility', label: 'Accessibility' },
];

export default function HomePage() {
  return (
    <main>
      <h1>Knowledge Base</h1>
      <ul>
        {notes.map((note) => (
          <li key={note.href}>
            <Link href={note.href}>{note.label}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
```

The nested layout creates shared structure and metadata:

```tsx
// src/app/notes/layout.tsx
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: {
    default: 'Notes',
    template: '%s | Notes',
  },
};

export default function NotesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <header>
        <Link href="/">Knowledge Base</Link>
        <strong>Notes</strong>
      </header>
      {children}
    </>
  );
}
```

Each `page.tsx` makes its containing segment public:

```tsx
// src/app/notes/rendering/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Rendering',
};

export default function RenderingPage() {
  return (
    <main>
      <h1>Rendering</h1>
      <p>Rendering turns application data into a UI description.</p>
    </main>
  );
}
```

```tsx
// src/app/notes/accessibility/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accessibility',
};

export default function AccessibilityPage() {
  return (
    <main>
      <h1>Accessibility</h1>
      <p>Semantic HTML gives interactions a reliable foundation.</p>
    </main>
  );
}
```

## Verification

Run both static checks and the production compiler:

```bash
npx eslint .
npm run build
```

Then confirm:

- The build lists `/`, `/notes/rendering`, and `/notes/accessibility`.
- The note layout remains visible when moving between the two note pages.
- Each browser title uses the note title and the `| Notes` suffix.
- “View page source” contains the note content, even though `Link` enhances later navigation.

If a route returns 404, first check the directory name and whether the segment has a default-exported `page.tsx`.
