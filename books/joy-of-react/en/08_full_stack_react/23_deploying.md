# Deploying

A deployment is a reproducible production build plus a runtime that supports the features the application uses. The control panel of a hosting service is incidental; the durable knowledge is how to choose an output mode, supply configuration, release safely, and verify the result.

## Choose a compatible runtime

Next.js supports several deployment shapes:

| Shape | Suitable for | Important limits |
| --- | --- | --- |
| Node.js server | Full Next.js feature set | Requires a long-running Node-compatible runtime |
| Docker container | Full feature set with a portable image | You operate the image, networking, and persistent services |
| Static export | Routes that can become static HTML, CSS, and JS | No request-time server features |
| Framework adapter | A provider-specific runtime | Support depends on the adapter |

A static host is sufficient only when the application can be exported without request-time rendering, Server Actions, or other server features. A Node.js server or container can run the full application. An adapter may translate Next.js behavior to another runtime, but its supported feature matrix is the contract to inspect.

Start with the [deployment guide](https://nextjs.org/docs/app/getting-started/deploying) for the installed Next.js version.

## Make builds reproducible

A deployment build should start from committed source and a committed lockfile:

```bash
npm ci
npm run lint
npm test
npm run build
```

Pin a supported Node.js version in the repository or build configuration. Avoid generating a lockfile on the production machine.

The basic Node.js runtime commands are:

```bash
npm run build
npm run start
```

For a smaller self-hosted artifact, Next.js can create a standalone server:

```js
// next.config.mjs
const nextConfig = {
  output: 'standalone',
};

export default nextConfig;
```

The standalone directory does not automatically copy every public asset. Follow the current [self-hosting guide](https://nextjs.org/docs/app/guides/self-hosting) when assembling an image or release bundle.

## Separate configuration from code

Classify every environment value:

- **Secret:** database URLs, signing keys, private API credentials. Keep these on the server and in a secret store.
- **Public build-time value:** browser-visible configuration prefixed with `NEXT_PUBLIC_`. It is frozen into the client bundle at build time.
- **Server runtime value:** read only by server code and supplied to the running process.

Create `.env.example` with names and safe placeholders, but never commit real credentials. Fail early when a required value is missing:

```js
// src/lib/env.js
const required = ['DATABASE_URL', 'SESSION_SECRET'];

for (const name of required) {
  if (!process.env[name]) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
}
```

Run schema migrations as an explicit release step. Do not rely on several application instances racing to migrate during startup. Prefer backward-compatible database changes so the previous and next application versions can overlap during a rolling release.

## Design for ephemeral instances

The application's source directory is not a database. In many runtimes, the filesystem is read-only, temporary, or private to one instance. Store durable state in a service designed for persistence.

Similarly, process memory is not a shared cross-instance cache. If correctness requires shared invalidation, sessions, rate limits, or jobs, use coordinated infrastructure.

Uploaded files belong in object storage or another persistent service. Long-running work should move to a queue or worker when the request runtime imposes time limits.

## Preserve streaming

Streaming responses require every layer to forward chunks rather than buffer the whole body:

```text
browser <- CDN/proxy <- Next.js server <- data source
```

A reverse proxy that buffers responses can erase the benefit of Suspense streaming. Compression, proxy buffering, and platform adapters should be tested with real response timing rather than assumed to work.

When running multiple instances, read the self-hosting guidance for cache coordination, deployment identifiers, and version skew. A client navigating between servers that run incompatible builds can receive mismatched assets or route payloads.

## Use a safe release flow

A reliable release has distinct stages:

1. Build and validate an immutable artifact.
2. Provision runtime configuration and secrets.
3. Run any required migrations.
4. Start the new version and wait for readiness.
5. Send test traffic to a preview or canary.
6. Shift production traffic.
7. Monitor errors, latency, and business-critical flows.
8. Roll back quickly if the health checks fail.

Git-triggered previews are useful, but they are not proof of production readiness. Preview environments often use different data, domains, credentials, scale, and cache topology.

## Verify the deployed application

Check more than the home page:

- Direct requests and client-side navigation.
- Static, dynamic, and streamed routes.
- Authentication, cookies, and redirects.
- Mutations and persistent data after a restart.
- Cache invalidation.
- Error boundaries and not-found states.
- Security headers, HTTPS, and custom-domain redirects.
- Logs and monitoring without leaking sensitive data.

Automate a small smoke test after every release. If it fails, stop promotion or roll back instead of leaving a partially working deployment online.

The [platform deployment guide](https://nextjs.org/docs/app/guides/deploying-to-platforms) describes runtime capabilities, while the [production checklist](https://nextjs.org/docs/app/guides/production-checklist) covers application hardening.
