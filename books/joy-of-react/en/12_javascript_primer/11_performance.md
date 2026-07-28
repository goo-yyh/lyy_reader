# Reasoning About JavaScript Performance

There is no universally fastest syntax. JavaScript engines optimize code differently, and a microbenchmark may measure behavior that is irrelevant to a real interface.

Choose the clearest correct implementation first. Optimize only after measuring a representative workload on representative devices.

## Cost grows with input

Big-O notation describes how work grows. A single pass is generally `O(n)`:

```js
const activeUsers = users.filter((user) => user.active);
```

Nesting a full search inside another pass can become `O(n × m)`:

```js
const rows = users.map((user) => {
  const userOrders = orders.filter(
    (order) => order.userId === user.id
  );

  return { user, userOrders };
});
```

For small lists this may be perfectly adequate. For large lists or frequent reruns, index the orders once with a `Map`.

## Allocation and passes

Chaining `filter` and `map` creates an intermediate array:

```js
const labels = users
  .filter((user) => user.active)
  .map((user) => user.name);
```

That allocation is normally a good trade for readable code. A single loop can avoid it when profiling proves this path is hot:

```js
const labels = [];

for (const user of users) {
  if (user.active) {
    labels.push(user.name);
  }
}
```

Do not sacrifice clarity to save an imperceptible fraction of a millisecond.

## Front-end bottlenecks

In user interfaces, larger costs often come from:

- network latency and oversized responses;
- parsing and executing large JavaScript bundles;
- rendering too many DOM nodes;
- repeated layout, style calculation, or paint;
- expensive work repeated on every render;
- images, fonts, and other static assets.

For a long list, pagination or virtualization usually matters more than choosing `for` over `map`. For repeated calculations, first ask why they rerun and whether the data can be indexed or the result reused.

## Measure the real operation

The Performance API can time a synchronous operation:

```js
const start = performance.now();
const result = transformLargeDataset(data);
const duration = performance.now() - start;

console.log({ duration, resultSize: result.length });
```

Warm-up, garbage collection, browser extensions, development tooling, and background work can distort one measurement. Collect multiple samples, test a production build, and inspect the browser profiler before drawing conclusions.

## Practice

The following code scans all orders once per user. Rewrite it so orders are grouped in one pass and each user lookup is direct.

```js
const rows = users.map((user) => ({
  user,
  orders: orders.filter((order) => order.userId === user.id),
}));
```

## Solution

```js
const ordersByUserId = new Map();

for (const order of orders) {
  const userOrders = ordersByUserId.get(order.userId) ?? [];
  userOrders.push(order);
  ordersByUserId.set(order.userId, userOrders);
}

const rows = users.map((user) => ({
  user,
  orders: ordersByUserId.get(user.id) ?? [],
}));
```

Building the map is `O(m)` and creating rows is `O(n)`, instead of repeatedly scanning `m` orders for each of `n` users. This optimization is worthwhile only when the data size or execution frequency makes the original version measurable.
