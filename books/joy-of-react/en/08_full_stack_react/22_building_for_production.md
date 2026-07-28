# Building for Production

Development mode optimizes feedback: fast refresh, detailed diagnostics, and additional checks. Production mode optimizes the application delivered to users. A successful development session is therefore not proof that the production build works.

## Build and run locally

Stop any process that is using the same project's `.next` directory, then run:

```bash
npm run build
npm run start
```

`next build` compiles server and client modules, creates route output, and performs production-only validation. `next start` serves the existing build; it does not rebuild when source files change.

The route summary uses symbols such as:

```text
Route (app)
┌ ○ /
└ ƒ /products/[id]

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand
```

Read this as evidence about the current build, not as a permanent property of a filename. Data access, request APIs, route configuration, and the installed Next.js version can change the result.

Next.js 16 uses Turbopack by default for both `next dev` and `next build`. A project that depends on custom Webpack configuration must either migrate that configuration or explicitly build with `--webpack`. Always check the documentation for the installed version before copying bundler flags.

## Validation is more than `next build`

Next.js 16 removed `next lint`, and `next build` no longer runs linting. A production gate should run each project check explicitly:

```bash
npm ci
npm run lint
npm test
npm run build
```

Add a dedicated type-check command if the repository requires one. `next typegen` can generate route types without a full build, but it does not replace the application's compiler and tests.

Test the production server with realistic paths:

- Load both prerendered and request-time routes.
- Navigate through the app instead of checking only direct page loads.
- Exercise forms, Route Handlers, authentication, and error states.
- Confirm that required environment variables exist.
- Inspect browser and server logs.

Production behavior should be measured with the browser's network and performance tools. Current Next.js build output intentionally does not report the old “First Load JS” numbers because those totals were misleading for server-driven applications.

## Ports

Both development and production servers default to port 3000. Pass an argument through the package script when another process owns that port:

```bash
npm run start -- -p 4004
```

Or use the `PORT` environment variable:

```bash
PORT=4004 npm run start
```

The server reads `PORT` before Next.js loads `.env`, so set it in the process environment or command, not only in an `.env` file.

## Environment variables

Keep secrets server-only:

```bash
DATABASE_URL=postgres://...
```

Only variables prefixed with `NEXT_PUBLIC_` are exposed to browser code:

```bash
NEXT_PUBLIC_ANALYTICS_ID=public-value
```

Public variables are inlined when `next build` runs. Changing them after the build does not update an already-built client bundle. Server-only variables can be read at runtime when the server-rendered code executes, depending on the deployment mode.

Never place a secret behind `NEXT_PUBLIC_`, and do not commit `.env` files containing credentials. Document required names in a safe example file such as `.env.example`.

## Diagnose production-only failures

Use a repeatable sequence:

1. Remove assumptions about development caches and hot reload.
2. Run a clean dependency install from the lockfile.
3. Reproduce with `next build` and `next start`.
4. Compare Node.js, package-manager, and environment-variable versions with deployment.
5. Inspect the first build or runtime error, not only the final cascade.

The [Next.js CLI reference](https://nextjs.org/docs/app/api-reference/cli/next) lists current commands and route symbols. The [production checklist](https://nextjs.org/docs/app/guides/production-checklist) covers application-level checks.
