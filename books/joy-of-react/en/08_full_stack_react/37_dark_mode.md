# Dark Mode

A robust theme system has several requirements:

- The first painted frame should use the correct colors.
- Server HTML and the first client render should hydrate predictably.
- An explicit site preference should override the operating-system preference.
- The preference should persist.
- Form controls, scrollbars, and browser-provided UI should use the same color scheme.
- The design must remain readable in both themes.

The hard part is not changing colors after a click. It is deciding the theme before the first paint without creating a hydration mismatch.

## Start with CSS

Store semantic colors in custom properties:

```css
:root,
:root[data-theme='light'] {
  color-scheme: light;
  --color-text: hsl(230deg 20% 12%);
  --color-surface: hsl(0deg 0% 100%);
  --color-accent: hsl(245deg 80% 52%);
}

:root[data-theme='dark'] {
  color-scheme: dark;
  --color-text: hsl(0deg 0% 96%);
  --color-surface: hsl(230deg 20% 9%);
  --color-accent: hsl(50deg 95% 58%);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    color-scheme: dark;
    --color-text: hsl(0deg 0% 96%);
    --color-surface: hsl(230deg 20% 9%);
    --color-accent: hsl(50deg 95% 58%);
  }
}

body {
  color: var(--color-text);
  background: var(--color-surface);
}
```

The absence of `data-theme` means “follow the system”. An explicit `light` or `dark` value overrides the media query.

The `color-scheme` property tells the browser how to render built-in controls and scrollbars. It does not create the application's palette; the custom properties still define that.

This CSS-only approach is complete when the product does not need a per-site override.

## Static rendering with a bootstrap script

`localStorage` is device-local and unavailable during server rendering. Reading it in `useEffect` is hydration-safe, but too late for the first paint; the page can flash the wrong theme.

A statically rendered application can run a tiny inline script before the body paints:

```ts
// src/lib/theme-script.ts
export const themeScript = `
(() => {
  try {
    const value = localStorage.getItem('theme');
    const root = document.documentElement;

    if (value === 'light' || value === 'dark') {
      root.dataset.theme = value;
    } else {
      delete root.dataset.theme;
    }
  } catch {
    // Storage can be unavailable. CSS falls back to the system preference.
  }
})();
`;
```

Render the script from the root layout:

```tsx
// src/app/layout.tsx
import { themeScript } from '@/lib/theme-script';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

The script mutates only the root theme attribute before hydration. `suppressHydrationWarning` is a narrow escape hatch for that intentional one-level difference; it should not be used to hide unrelated mismatches.

Keep the script constant. Never interpolate untrusted values into inline JavaScript. A strict Content Security Policy must allow it with an appropriate nonce or hash.

## Build an accessible preference control

Support `light`, `dark`, and `system`:

```tsx
'use client';

import { useEffect, useState } from 'react';

const THEMES = ['light', 'dark', 'system'];

export default function ThemePicker() {
  const [theme, setTheme] = useState('system');

  useEffect(() => {
    const saved = localStorage.getItem('theme');

    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
    }
  }, []);

  function applyTheme(nextTheme) {
    setTheme(nextTheme);

    if (nextTheme === 'system') {
      localStorage.removeItem('theme');
      delete document.documentElement.dataset.theme;
    } else {
      localStorage.setItem('theme', nextTheme);
      document.documentElement.dataset.theme = nextTheme;
    }
  }

  return (
    <fieldset>
      <legend>Color theme</legend>

      {THEMES.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={theme === option}
          onClick={() => applyTheme(option)}
        >
          {option}
        </button>
      ))}
    </fieldset>
  );
}
```

The server and first client render both use `system`, so the control hydrates consistently. After hydration, the effect synchronizes the selected button with storage. The bootstrap script has already applied the correct colors before this happens.

When “system” is selected, CSS automatically follows future `prefers-color-scheme` changes because no override attribute exists.

## Request-time rendering with a cookie

A cookie is sent with the HTTP request, so the server can render a known preference:

```tsx
import { cookies } from 'next/headers';

function parseTheme(value) {
  return value === 'dark' ? 'dark' : 'light';
}

export default async function RootLayout({ children }) {
  const cookieStore = await cookies();
  const theme = parseTheme(cookieStore.get('theme')?.value);

  return (
    <html lang="en" data-theme={theme}>
      <body>{children}</body>
    </html>
  );
}
```

In current Next.js, `cookies()` is asynchronous. It is a Request API, so reading it in a layout opts the route into request-time rendering. With Cache Components enabled, request-time reads also need to respect its Suspense/static-shell rules; applying request data to the root `<html>` element may prevent a fully static shell.

Validate cookie values instead of copying arbitrary strings into markup.

A Server Component can read cookies but cannot set them during render. Write the preference in a Server Function or Route Handler:

```ts
// src/app/theme-actions.ts
'use server';

import { cookies } from 'next/headers';

export async function saveTheme(theme: string) {
  if (theme !== 'light' && theme !== 'dark') {
    throw new Error('Invalid theme');
  }

  const cookieStore = await cookies();
  cookieStore.set('theme', theme, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
}
```

For instant visual feedback, a Client Component can update `document.documentElement.dataset.theme` immediately and persist the cookie in the background. Waiting for a server round trip before changing colors makes the control feel unnecessarily slow.

## Choose the persistence model

| Model | First paint | Rendering cost | Best fit |
| --- | --- | --- | --- |
| CSS and system preference | Correct without JavaScript | Can stay static | No site-specific override |
| `localStorage` plus bootstrap script | Correct after the early script | Can stay static | Device-local preference |
| Cookie read on the server | Server HTML contains the preference | Request-time rendering | Server must know the preference |

An authenticated application can also store the preference in a user profile and mirror it to a cookie or local storage for early rendering.

## Avoid hydration mistakes

These patterns are unsafe:

```jsx
// Crashes on the server.
const theme = localStorage.getItem('theme');
```

```jsx
// Server and browser can choose different initial markup.
const [theme] = useState(() =>
  window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
);
```

Hydration expects the server output and first client render to match. Browser-only reads belong in an effect, an early non-React bootstrap script, or a client-only subtree. `suppressHydrationWarning` is not a general repair mechanism.

## Test the complete system

Verify:

1. A first visit in both operating-system themes.
2. Explicit light, dark, and system choices.
3. Reloads and client-side navigation.
4. JavaScript disabled, if the CSS fallback matters.
5. Storage unavailable or blocked.
6. Slow JavaScript and network conditions for theme flashes.
7. Form controls, focus rings, images, charts, and code blocks.
8. Contrast and forced-colors behavior.
9. Cookie expiration and security attributes, if cookies are used.
10. A production build with the project's actual caching configuration.

See the references for [`prefers-color-scheme`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-color-scheme), [`color-scheme`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme), Next.js [`cookies`](https://nextjs.org/docs/app/api-reference/functions/cookies), and React [hydration](https://react.dev/reference/react-dom/client/hydrateRoot).
