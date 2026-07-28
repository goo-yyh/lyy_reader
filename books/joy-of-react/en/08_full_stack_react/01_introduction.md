# Full-Stack React

![Full Stack React cover](../../images/08_full_stack_react_01_cover.png)

A client-rendered React application runs its component logic in the browser. A full-stack React application adds a trusted server environment, so the same component tree can combine server-only work with browser interactivity.

This is more than putting an API next to a React frontend. A full-stack React framework coordinates several different outputs:

- HTML that lets the browser display a useful page quickly.
- A React Server Component payload that describes server-rendered UI.
- JavaScript for the Client Components that must become interactive.
- Server endpoints and Server Functions for work that must stay trusted.

These outputs cross different security and performance boundaries. Understanding those boundaries is more valuable than memorizing a framework option.

## Two execution environments

The server can safely:

- Read from a database or private file system.
- Use credentials that must never reach the browser.
- Render content before it is sent over the network.
- Cache or stream work according to the needs of a route.

The browser can:

- Respond to clicks, typing, focus, and other events.
- Hold short-lived interface state.
- Use browser APIs such as `localStorage`, geolocation, and the clipboard.
- Update an already loaded interface without a full-page navigation.

Code should run in the environment that owns the capability it needs. Moving a database query to the browser would expose authority. Moving every click interaction to the server would add unnecessary network latency.

## Four ideas that must stay separate

The following terms are related, but they do not mean the same thing:

1. **Server-side rendering (SSR)** produces HTML on a server. Client Components can still be part of that HTML and hydrate later.
2. **Prerendering** produces HTML before a user requests it, usually during a build or revalidation.
3. **Hydration** attaches React to existing server-generated HTML and makes Client Components interactive.
4. **React Server Components (RSC)** render outside the browser and do not hydrate. Their component code is not included in the client bundle.

RSC does not replace SSR. A framework can use Server Components to build the component tree, use SSR to turn the initial result into HTML, and hydrate only the Client Components.

## The framework’s role

React provides the component model and rendering primitives, but production RSC support also requires routing, bundling, server execution, streaming, and deployment integration. A framework supplies that coordination.

This chapter uses the [Next.js App Router](https://nextjs.org/docs/app) as the concrete implementation. The concepts still transfer to other full-stack React frameworks:

- Keep secrets and privileged data access on the server.
- Keep interactive state close to the Client Components that need it.
- Send serializable data across the server/client boundary.
- Treat initial HTML and hydrated output as one consistent interface.
- Measure caching and rendering behavior instead of inferring it from component names.

The examples target the current App Router model. Version-sensitive behavior, especially route parameters and caching, should always be checked against the [current Next.js documentation](https://nextjs.org/docs).

React’s overview of the underlying model is available in the [Server Components reference](https://react.dev/reference/rsc/server-components).
