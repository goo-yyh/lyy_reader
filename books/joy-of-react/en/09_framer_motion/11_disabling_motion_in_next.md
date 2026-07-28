# Motion in the Next.js App Router

The Next.js App Router uses Server Components by default. Motion’s components can participate in server-rendered HTML, but stateful animation, Hooks, `AnimatePresence`, and `MotionConfig` need a client boundary.

Keep that boundary small so the root layout can remain a Server Component and continue exporting metadata.

## Install Motion

```bash
npm install motion
```

## Create a client provider

`MotionConfig` uses client-side context and preference detection. Wrap it in a dedicated Client Component:

```tsx
// src/components/MotionProvider.tsx
'use client';

import type { ReactNode } from 'react';
import { MotionConfig } from 'motion/react';

export default function MotionProvider({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}
```

Render the provider inside the root document:

```tsx
// src/app/layout.tsx
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import MotionProvider from '@/components/MotionProvider';

export const metadata: Metadata = {
  title: 'Motion Notes',
  description: 'Accessible interface animation examples.',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
```

The layout stays on the server. Passing `children` through a Client Component does not turn the Server Components that produced those children into client modules.

Do not mark the root layout `'use client'` merely to import Motion. That would remove access to server-only layout capabilities such as the Metadata API and broaden the client module graph.

## Motion elements in a Server Component

When a component only needs declarative Motion props and no client Hook or event-driven state, the App Router can use the client entry designed for server imports:

```tsx
// src/app/page.tsx — a Server Component
import * as motion from 'motion/react-client';

export default function HomePage() {
  return (
    <main>
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Motion Notes
      </motion.h1>
    </main>
  );
}
```

The Motion element still needs client JavaScript to animate. The special entry lets the importing file remain a Server Component.

If the component needs `useState`, `useReducedMotion`, gesture-driven application logic, or `AnimatePresence`, create a normal Client Component and import from `motion/react`:

```tsx
// src/components/ExpandableCard.tsx
'use client';

import { useState } from 'react';
import { motion } from 'motion/react';

export default function ExpandableCard() {
  const [open, setOpen] = useState(false);

  return (
    <motion.button
      layout
      type="button"
      aria-expanded={open}
      onClick={() => setOpen((current) => !current)}
    >
      {open ? 'Collapse details' : 'Expand details'}
    </motion.button>
  );
}
```

## Hydration and reduced motion

Do not read `window.matchMedia` during a server render to choose different initial markup. That can cause a hydration mismatch.

`MotionConfig reducedMotion="user"` applies the preference within Motion’s client behavior. If your own component uses `useReducedMotion`, ensure both preference paths render compatible initial structure and differ only in presentation where possible.

Test a production build:

```bash
npx eslint .
npm run build
npm run start
```

Verify the normal and reduced-motion paths on a direct page visit and a client navigation. Development mode can hide bundle, timing, and hydration differences.

The current framework entry points are documented in the [Motion installation guide](https://motion.dev/docs/react-installation).
