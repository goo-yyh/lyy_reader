# The Fetch API

`fetch` starts an HTTP request and returns a promise for a `Response`:

```js
const response = await fetch('/api/articles');
```

The promise normally fulfills once response headers are available. The response body is a stream that is consumed separately.

## Checking the response

Fetch rejects for failures such as an invalid URL, network failure, blocked CORS request, or abort. It does **not** reject merely because the server returned `404` or `500`.

Check `response.ok`, which is true for status codes from 200 through 299:

```js
async function getArticles() {
  const response = await fetch('/api/articles');

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}
```

Methods such as `json`, `text`, `blob`, and `arrayBuffer` consume the body asynchronously. A body can normally be consumed only once unless the response is cloned first.

Do not call `json()` for `204 No Content`. When response formats vary, inspect the status and `Content-Type`.

## Query parameters

Use `URL` and `URLSearchParams` to encode user input:

```js
async function searchArticles({ query, page }) {
  const url = new URL('/api/search', window.location.origin);

  url.search = new URLSearchParams({
    query,
    page: String(page),
  });

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Search failed: ${response.status}`);
  }

  return response.json();
}
```

This correctly escapes characters such as spaces, `&`, and `=`.

## Sending JSON

Specify the method, content type, and serialized body:

```js
async function createArticle(article) {
  const response = await fetch('/api/articles', {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(article),
  });

  if (!response.ok) {
    throw new Error(`Create failed: ${response.status}`);
  }

  return response.json();
}
```

HTTP transmits bytes, not JavaScript objects. `JSON.stringify` creates JSON text, and the header tells the server how to interpret it.

Fetch sends same-origin credentials by default. Cross-origin cookies require `credentials: 'include'` and server CORS headers that explicitly allow credentials. Authentication and CSRF protection remain application concerns.

## Abort and timeout behavior

Fetch has no universal duration after which it fails automatically. Use an `AbortController` when the application needs cancellation:

```js
async function getWithTimeout(url, milliseconds) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => {
    controller.abort();
  }, milliseconds);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    return await response.json();
  } finally {
    window.clearTimeout(timeoutId);
  }
}
```

Aborting rejects the fetch, so callers should distinguish an expected cancellation from a network error when the UI behavior differs.

## A reusable JSON helper

A helper can centralize status checking and body parsing:

```js
async function requestJson(url, options = {}) {
  const response = await fetch(url, options);
  const contentType =
    response.headers.get('content-type') ?? '';
  const normalizedContentType = contentType.toLowerCase();
  const hasBody = response.status !== 204;
  const isJson =
    normalizedContentType.includes('/json') ||
    normalizedContentType.includes('+json');

  let body = null;

  if (hasBody && isJson) {
    body = await response.json();
  } else if (hasBody) {
    body = await response.text();
  }

  if (!response.ok) {
    const error = new Error(
      `Request failed with status ${response.status}`
    );
    error.status = response.status;
    error.body = body;
    throw error;
  }

  return body;
}
```

Application code may use a typed error class instead of adding fields to `Error`. Preserve enough response context to show a useful message without exposing secrets.

## Practice

Implement `updateProfile(userId, changes)` with `requestJson`. Send a `PATCH` request to `/api/users/:id`, encode the ID safely, and send JSON.

## Solution

```js
async function updateProfile(userId, changes) {
  const encodedId = encodeURIComponent(userId);

  return requestJson(`/api/users/${encodedId}`, {
    method: 'PATCH',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(changes),
  });
}
```

Encoding protects the path structure, while JSON serialization and the content-type header define the request representation.
