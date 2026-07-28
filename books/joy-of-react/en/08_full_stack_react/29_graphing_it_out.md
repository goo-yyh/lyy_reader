# Graphing the Request

Loading performance becomes easier to reason about when the work is placed on a timeline. Compare three ways to render a page with a slow product query.

## Three flows

### Blocking server rendering

```text
request
  -> query data
  -> render all HTML
  -> send response
  -> download client JavaScript
  -> hydrate interactive components
```

The initial HTML contains the data, but the browser sees nothing useful until the slow query and full render finish.

### Client-side data fetching

```text
request
  -> render and send shell
  -> download JavaScript
  -> hydrate
  -> request data from browser
  -> render results
```

The shell arrives early, but the data request begins later. This can create a waterfall when the browser must first download and execute JavaScript.

### Streaming server rendering

```text
request
  ├─> render and send shell plus fallback
  └─> query data -> render boundary -> stream result
browser
  -> paints shell
  -> hydrates available Client Components
  -> inserts streamed boundary when it arrives
```

The data query and browser work overlap. The server sends one response progressively rather than requiring a second client request for the initial data.

## Compare the trade-offs

| Strategy | Early useful shell | Initial data in server response | Requires hydration before data request |
| --- | --- | --- | --- |
| Blocking server render | No | Yes | No |
| Client fetch | Yes | No | Usually |
| Streaming server render | Yes | Yes, in a later chunk | No |

Streaming does not make the database faster. It reduces the time during which that database work blocks unrelated UI.

## Avoid server waterfalls

Suspense boundaries only help when independent work starts independently. This is sequential:

```ts
const profile = await getProfile(id);
const activity = await getActivity(id);
```

Start both requests before awaiting:

```ts
const profilePromise = getProfile(id);
const activityPromise = getActivity(id);

const [profile, activity] = await Promise.all([
  profilePromise,
  activityPromise,
]);
```

Or place independent async components behind sibling Suspense boundaries so React and the framework can schedule them separately.

Use `React.cache` when several components need the same request-scoped result. Starting the same database query twice in parallel is still duplicate work.

## Measure the right events

Record at least:

- **TTFB:** when the first response byte arrives.
- **FCP:** when the first content paints.
- **LCP:** when the largest important element paints.
- **INP:** responsiveness to user interactions.
- Server query and render durations.
- The arrival time of each streamed boundary.

Test a production build over realistic latency. Development tooling, local databases, warm caches, and loopback networking can hide the actual critical path.

Also test the infrastructure. A proxy or adapter that buffers the response collapses a streaming timeline back into one blocking response.
