# Client and Server Rendering

Rendering answers a simple question: **where is the initial DOM description produced?** In a React application, the answer can be the browser, a server, or a combination of both.

## Client-side rendering

A traditional client-rendered application sends an HTML shell:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Product catalog</title>
    <script type="module" src="/src/main.jsx"></script>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
```

The browser downloads and executes the JavaScript before React can create the page:

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.querySelector('#root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

This strategy is called **client-side rendering (CSR)**. It is a good fit for applications whose useful state exists only after startup, but the initial experience depends on downloading, parsing, and executing enough JavaScript to render something.

CSR is not automatically slow. Small bundles, nearby data, caching, and useful HTML outside the React root can all produce a fast page. The important constraint is that the main React content cannot appear until its client work has run.

## Server-side rendering

With **server-side rendering (SSR)**, React produces the initial HTML in a server environment. The response already contains the page’s content:

```html
<div id="root">
  <main>
    <h1>Product catalog</h1>
    <p>Three products are available.</p>
  </main>
</div>
<script type="module" src="/assets/client.js"></script>
```

The browser can parse and paint this HTML before all client JavaScript has finished. The script is still needed for Client Components, but it changes the page from already visible to interactive instead of creating all visible content from an empty root.

Modern servers commonly stream HTML rather than wait for the entire tree:

```jsx
import { renderToPipeableStream } from 'react-dom/server';
import App from './App.jsx';

export function handleRequest(response) {
  const { pipe } = renderToPipeableStream(<App />, {
    onShellReady() {
      response.setHeader('content-type', 'text/html');
      pipe(response);
    },
    onError(error) {
      console.error(error);
    },
  });
}
```

Frameworks normally own this entry point. The example shows the mechanism, not a complete production server.

## The loading timelines

For a CSR page, the critical path is roughly:

1. Receive an HTML shell.
2. Download and execute JavaScript.
3. Render React content.
4. Fetch any data requested after render.

For an SSR page, it is roughly:

1. Render on the server.
2. Stream or send useful HTML.
3. Paint the content.
4. Download JavaScript and hydrate the interactive parts.

SSR can improve how soon content appears, but it introduces server work and does not remove client JavaScript. A large Client Component tree can display early and still take a long time to become interactive.

## Choosing with evidence

Compare strategies using user-facing measurements:

- **TTFB** measures how quickly the first response bytes arrive.
- **FCP** measures when the first content is painted.
- **LCP** measures when the largest prominent content is painted.
- **INP** measures responsiveness across user interactions.

SSR can increase TTFB if the server waits on slow work, while improving FCP or LCP by sending complete content. Streaming and Suspense boundaries can avoid making one slow section block the entire response.

Also consider behavior, not only timing:

- Does meaningful content remain available before JavaScript runs?
- Which controls require hydration?
- How much JavaScript is downloaded and executed?
- Does the route depend on request-specific data?
- Can the result be cached or prerendered?

## RSC is another axis

Server Components and SSR solve different problems:

- SSR turns a React result into initial HTML.
- RSC decides which component modules execute only on the server and which code must ship to the browser.

A Client Component can participate in SSR and later hydrate. A Server Component can contribute HTML without ever hydrating. A modern full-stack React page commonly uses both mechanisms.

The current React server APIs are documented under [React DOM server APIs](https://react.dev/reference/react-dom/server).
