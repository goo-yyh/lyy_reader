# Promises and `async` / `await`

Asynchronous operations finish later without blocking the JavaScript thread while they wait. A Promise represents that future result.

A promise is **pending**, then settles exactly once as either **fulfilled** with a value or **rejected** with a reason:

```js
function delay(milliseconds) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}

delay(500).then(() => {
  console.log('Finished waiting');
});
```

`then` handles fulfillment, `catch` handles rejection, and `finally` runs after either outcome.

## Async functions always return promises

Adding `async` makes a function return a promise:

```js
async function getAnswer() {
  return 42;
}

const answerPromise = getAnswer();
```

`answerPromise` fulfills with `42`. Throwing inside an async function rejects its returned promise:

```js
async function fail() {
  throw new Error('No result');
}
```

Callers must `await`, return, or otherwise handle that promise. Ignoring a rejected promise can produce an unhandled-rejection error.

## `await` pauses only the async flow

Inside an async function, `await` waits for a promise to settle and produces its fulfilled value:

```js
async function run() {
  console.log('A');
  await delay(500);
  console.log('B');
}
```

The function suspends, but the browser remains free to process input, rendering, and other tasks. `await` does not block the JavaScript thread.

Awaiting a non-promise still resumes asynchronously with that value:

```js
const value = await 42;
console.log(value); // 42
```

Top-level `await` is available in modules. In ordinary scripts, use it inside an async function.

## Error handling

A rejected awaited promise behaves like a thrown error, so `try`/`catch` works:

```js
async function saveSettings(settings) {
  try {
    await writeSettings(settings);
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error
        ? error.message
        : 'Unknown error',
    };
  }
}
```

Catch an error only where the code can recover, add context, or convert it into an intentional result. Otherwise let it propagate to a boundary that can handle it.

## Sequential and concurrent work

Await sequentially when the second operation depends on the first:

```js
const user = await getUser();
const permissions = await getPermissions(user.id);
```

Start independent work together and await it with `Promise.all`:

```js
const userPromise = getUser();
const settingsPromise = getSettings();

const [user, settings] = await Promise.all([
  userPromise,
  settingsPromise,
]);
```

`Promise.all` preserves input order and rejects when any input rejects. It does not cancel the other operations automatically. Use `Promise.allSettled` when every outcome is needed even if some operations fail.

## Practice

`getProfile` and `getNotifications` are independent. Load them concurrently and return one object. If either fails, return `{ ok: false, error }`.

## Solution

```js
async function loadDashboard() {
  try {
    const [profile, notifications] = await Promise.all([
      getProfile(),
      getNotifications(),
    ]);

    return {
      ok: true,
      profile,
      notifications,
    };
  } catch (error) {
    return {
      ok: false,
      error,
    };
  }
}
```

Both operations start before either is awaited. The function's returned promise always fulfills with a discriminated result object; callers should inspect `ok`.
