# Creating, Building, and Deploying

A production Next.js deployment is the result of three separate jobs:

1. Create a project with an explicit runtime and dependency set.
2. Build and validate immutable application artifacts.
3. Run those artifacts in an environment that supports the features the application uses.

Treating deployment as “upload the source” hides important differences in environment variables, caching, streaming, and runtime capabilities.

## Create a reproducible project

Next.js 16 requires Node.js 20.9 or newer. Create the application and commit its lockfile:

```bash
npx create-next-app@latest field-notes --yes
cd field-notes
node --version
npm --version
```

Pin the Node.js major version in the repository or deployment configuration. CI should use `npm ci`, which installs exactly the versions recorded in `package-lock.json`.

The `@/*` alias generated in `tsconfig.json` keeps imports independent of directory depth:

```tsx
import { getProfile } from '@/lib/profiles';
import ProfileCard from '@/components/ProfileCard';
```

An alias improves navigation, but it does not create a server boundary. Continue to protect server modules with clear directories and `server-only` where appropriate.

## Environment variables

Keep local values in `.env.local` and configure production values in the deployment environment:

```dotenv
DATABASE_URL=postgresql://user:password@db:5432/app
NEXT_PUBLIC_ANALYTICS_ID=public-site-id
```

Variables without `NEXT_PUBLIC_` are server-only by convention. Variables with that prefix are bundled into browser JavaScript and are public.

`NEXT_PUBLIC_` values are normally inlined at build time. Promoting the same build artifact to another environment does not replace those inlined values. Use a runtime server endpoint or server-rendered configuration when a value must vary after the build.

Never place a secret in a public variable, pass an entire environment object to a Client Component, or commit real credentials.

## Validate and build

A useful production gate is:

```bash
npm ci
npx eslint .
npx tsc --noEmit
npm run build
```

Next.js 16 does not run the linter as part of `next build`, so linting must remain an explicit step. The build compiles routes, checks supported TypeScript paths, optimizes assets, and reports which routes are prerendered or dynamic.

Inspect warnings rather than treating exit code alone as proof. Unexpected dynamic routes, oversized client bundles, missing Suspense boundaries, or metadata errors can all reveal architecture mistakes.

Test the built application locally:

```bash
npm run start
```

Development mode is not a production simulation. Verify direct route visits, navigation, mutations, error states, static assets, metadata, caching behavior, and streaming against the production build.

## Node.js server deployment

`next build` followed by `next start` runs a Node.js server with the standard Next.js feature set, including Server Components, Route Handlers, streaming, revalidation, and Server Functions.

A production service should also provide:

- TLS termination and a reverse proxy in front of the Node process.
- Health checks and graceful restart behavior.
- Persistent logs, metrics, and error reporting.
- Correct forwarding of host and protocol headers.
- A shared cache or coordinated invalidation when multiple instances serve traffic.
- Proxy settings that do not buffer streamed responses.

The application server should be treated as stateless. Do not rely on a writable local file for durable user data; containers and instances can restart or scale independently.

## Standalone output

For a smaller container artifact, enable standalone output:

```ts
// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
};

export default nextConfig;
```

The build creates `.next/standalone` with a minimal server and traced runtime dependencies. The deployment must also include `public` and `.next/static` in the expected locations. Start the generated server with `node .next/standalone/server.js`.

Build the artifact for the same operating system and CPU architecture used at runtime when dependencies contain native binaries.

## Static export

If the application needs no request-time server features, it can export static files:

```ts
// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
};

export default nextConfig;
```

`npm run build` writes the site to `out`, which can be served by any static host.

Static export cannot support features that require a Next.js server, including:

- Request-dependent Cookies or headers.
- Server Functions and request-time mutations.
- Dynamic routes without `generateStaticParams`.
- ISR and on-demand revalidation.
- Rewrites, redirects, Proxy, or request-dependent Route Handlers.
- The default server-based image optimizer.

Choose static export from application requirements, not only because static hosting looks simpler.

## Managed platforms and containers

A managed Next.js platform can supply builds, preview environments, caches, and runtime integration. A container or self-hosted server gives more infrastructure control. Neither option removes the need to understand where data, cache entries, and secrets live.

Before choosing a target, verify support for:

- The required Node.js version and native dependencies.
- Streaming responses and maximum request duration.
- Persistent and tag-based caches across instances.
- Scheduled work and background operations.
- Regional data access and database connection limits.
- Rollbacks that also account for schema compatibility.

Preview deployments should use isolated credentials and non-production data when possible.

## Release checklist

Before sending traffic to a build:

1. Run lint, type checks, tests, and `next build`.
2. Apply backwards-compatible database migrations before code that needs them.
3. Confirm server-only and public environment variables.
4. Exercise authentication, authorization, forms, and failure paths.
5. Inspect titles, canonical URLs, robots rules, and social images.
6. Test direct visits and navigation on slow networks.
7. Verify cache invalidation and multi-instance behavior.
8. Confirm health checks, logs, alerts, and rollback steps.

Deployment is complete only when the running system has been checked, not when the artifact upload finishes.

See the official guides for [deployment platforms](https://nextjs.org/docs/app/guides/deploying-to-platforms), [self-hosting](https://nextjs.org/docs/app/guides/self-hosting), and [static exports](https://nextjs.org/docs/app/guides/static-exports).
