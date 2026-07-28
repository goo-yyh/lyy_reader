# Introduction to Next.js

Next.js is a full-stack React framework. It combines React with a file-system router, server execution, bundling, streaming, caching controls, and production deployment conventions.

This chapter uses **Next.js 16 and the App Router**. The App Router is built around Server Components, Suspense, and Server Functions.

## What the framework coordinates

A Next.js application can contain:

- Server Components that read data and produce UI outside the browser.
- Client Components that hold state and respond to browser events.
- Route Handlers that expose HTTP endpoints.
- Server Functions that let client interactions invoke trusted server work.
- Static assets, metadata, optimized images, and fonts.
- Prerendered, dynamically rendered, cached, and streamed route segments.

These features share one route tree. A folder identifies a URL segment, and special files define how that segment renders, loads, fails, and handles missing data.

Common App Router files include:

- `page.tsx`: makes a route publicly accessible.
- `layout.tsx`: provides shared UI around descendant routes.
- `loading.tsx`: supplies a Suspense fallback while a segment streams.
- `error.tsx`: provides a client-side error boundary.
- `not-found.tsx`: renders a missing-resource state.
- `route.ts`: handles HTTP requests without rendering a page.

Files colocated in an `app` folder are not automatically public. A segment becomes reachable only when it contains a `page` or `route` file.

## App Router and Pages Router

Next.js still supports two routing systems:

- The **App Router** uses the `app` directory and modern React server features.
- The **Pages Router** uses the `pages` directory and APIs such as `getServerSideProps`.

The Pages Router remains supported, so its APIs are not simply “wrong.” They belong to a different router and should not be mixed into an App Router route. When reading an example, identify its router before copying code.

For this chapter:

- Import App Router navigation Hooks from `next/navigation`.
- Treat `params` and `searchParams` as Promises in current page APIs.
- Expect pages and layouts to be Server Components unless a client boundary is declared.
- Check current documentation before applying caching advice from an older version.

## What Next.js does not decide for you

A framework provides capabilities, not an application architecture. You still need to decide:

- Which data is safe to send to the browser.
- Where authentication and authorization are enforced.
- Which work can be cached and how it is invalidated.
- Which interactions deserve a Client Component.
- How errors, slow data, and empty states should appear.
- Whether the chosen deployment supports all runtime features.

The [App Router documentation](https://nextjs.org/docs/app) is the authoritative starting point. The [project structure reference](https://nextjs.org/docs/app/getting-started/project-structure) lists every current file convention.
