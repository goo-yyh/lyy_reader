# Exercise: Isolate a Runtime CSS-in-JS Boundary

This exercise practices a real third-party client boundary. A runtime CSS-in-JS library uses React context and creates styles while rendering, so an App Router project needs both a client module boundary and a server-rendering style registry.

The example uses `styled-components` version 6 or newer. The exact integration is library-specific; CSS Modules and build-time CSS solutions do not need this registry.

## Setup

Install the dependency:

```bash
npm install styled-components
```

Assume the page initially declares a styled wrapper and marks the entire page as client code:

```tsx
'use client';

import styled from 'styled-components';

const MainWrapper = styled.main`
  width: min(100% - 2rem, 48rem);
  margin-inline: auto;
  padding-block: 2rem;
`;

export default function ArticlePage() {
  return (
    <MainWrapper>
      <h1>Choosing a rendering boundary</h1>
      <p>Most of this article is static content.</p>
    </MainWrapper>
  );
}
```

It renders, but the whole page now belongs to the client module graph.

## Requirements

Refactor the project so that:

- `ArticlePage` remains a Server Component.
- Only the styled wrapper and registry are Client Components.
- Static article children are produced by the Server Component.
- Styles appear in the initial server HTML, without a flash of unstyled content.
- The production build succeeds without a hydration warning.

Try the refactor before reading the solution.

## Solution

First, enable the styled-components compiler transform:

```ts
// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  compiler: {
    styledComponents: true,
  },
};

export default nextConfig;
```

Create the registry recommended for App Router streaming:

```tsx
// src/lib/StyledComponentsRegistry.tsx
'use client';

import { useState, type ReactNode } from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import {
  ServerStyleSheet,
  StyleSheetManager,
} from 'styled-components';

export default function StyledComponentsRegistry({
  children,
}: {
  children: ReactNode;
}) {
  const [styleSheet] = useState(() => new ServerStyleSheet());

  useServerInsertedHTML(() => {
    const styles = styleSheet.getStyleElement();
    styleSheet.instance.clearTag();
    return <>{styles}</>;
  });

  if (typeof window !== 'undefined') {
    return <>{children}</>;
  }

  return (
    <StyleSheetManager sheet={styleSheet.instance}>
      {children}
    </StyleSheetManager>
  );
}
```

The registry collects rules during server rendering and injects each streamed set before content that uses it. After hydration, styled-components manages new browser-side rules.

Wrap the route tree from the server root layout:

```tsx
// src/app/layout.tsx
import type { ReactNode } from 'react';
import StyledComponentsRegistry from '@/lib/StyledComponentsRegistry';

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <StyledComponentsRegistry>
          {children}
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
```

Importing a Client Component into the layout does not turn the layout or its `children` into client modules. The server renders the children and supplies their result through the registry’s slot.

Move the runtime-styled element into its own client file:

```tsx
// src/components/MainWrapper.tsx
'use client';

import styled from 'styled-components';

const MainWrapper = styled.main`
  width: min(100% - 2rem, 48rem);
  margin-inline: auto;
  padding-block: 2rem;
`;

export default MainWrapper;
```

The page can now stay on the server:

```tsx
// src/app/page.tsx
import MainWrapper from '@/components/MainWrapper';

export default function ArticlePage() {
  return (
    <MainWrapper>
      <h1>Choosing a rendering boundary</h1>
      <p>Most of this article is static content.</p>
    </MainWrapper>
  );
}
```

`MainWrapper` is interactive-capable client code, but the static JSX passed through `children` is still produced by `ArticlePage` on the server.

## Verification and interpretation

Run:

```bash
npx eslint .
npm run build
npm run start
```

Then verify:

- The page source includes the article and generated style rules.
- The terminal and browser show no hydration warning.
- `page.tsx` has no `'use client'` directive.
- Browser JavaScript still includes styled-components because its runtime is required.

This split can reduce client JavaScript when the server page contains substantial content or heavy server-only dependencies. It is not automatically a meaningful optimization for every small component. Measure the production bundle and runtime cost, and include maintenance complexity in the decision.

The integration pattern and its streaming caveats are maintained in the [Next.js CSS-in-JS guide](https://nextjs.org/docs/app/guides/css-in-js).
