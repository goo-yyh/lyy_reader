# HTTP Status Codes

An HTTP response status communicates the outcome of a request:

```js
const response = await fetch('/api/articles/a1');

console.log(response.status);
console.log(response.ok);
```

`response.ok` is true for the 200–299 range. Code still needs to understand important individual statuses because successful responses can have different body rules.

## Status classes

| Range | Meaning |
| --- | --- |
| 100–199 | Informational |
| 200–299 | Successful |
| 300–399 | Redirection |
| 400–499 | Client-side request problem |
| 500–599 | Server-side failure |

The class gives broad meaning; the individual code supplies the specific contract.

## Common successful statuses

- `200 OK`: the operation succeeded and commonly includes a representation.
- `201 Created`: a resource was created; the response may include its URL in `Location`.
- `202 Accepted`: processing was accepted but has not necessarily completed.
- `204 No Content`: the operation succeeded with no response body.

Calling `response.json()` on a 204 response fails because there is no JSON document to parse.

## Redirect statuses

- `301 Moved Permanently` and `308 Permanent Redirect` indicate a permanent move.
- `302 Found` and `307 Temporary Redirect` indicate a temporary redirect.
- `303 See Other` directs the client to retrieve another resource with `GET`, commonly after a POST.

Fetch follows redirects by default. `response.redirected` and `response.url` reveal the final response, subject to Fetch and CORS rules.

## Common client-error statuses

- `400 Bad Request`: malformed or invalid request.
- `401 Unauthorized`: authentication is missing or invalid.
- `403 Forbidden`: the server understood the identity but refuses access.
- `404 Not Found`: the target resource was not found or is intentionally concealed.
- `409 Conflict`: the request conflicts with current resource state.
- `422 Unprocessable Content`: syntax was understood, but semantic validation failed.
- `429 Too Many Requests`: the client exceeded a rate limit.

Despite its historical name, `401 Unauthorized` is about authentication. `403` is the usual authorization refusal.

## Common server-error statuses

- `500 Internal Server Error`: an unexpected server failure.
- `502 Bad Gateway`: an intermediary received an invalid upstream response.
- `503 Service Unavailable`: temporary overload or maintenance.
- `504 Gateway Timeout`: an intermediary did not receive an upstream response in time.

Client code should not expose internal server details. Log diagnostic context securely and show users an actionable, non-sensitive message.

## Mapping status to behavior

Do not treat every non-2xx response identically:

```js
async function loadArticle(id) {
  const response = await fetch(
    `/api/articles/${encodeURIComponent(id)}`
  );

  if (response.status === 404) {
    return { kind: 'not-found' };
  }

  if (response.status === 401) {
    return { kind: 'sign-in-required' };
  }

  if (!response.ok) {
    throw new Error(`Unexpected status: ${response.status}`);
  }

  return {
    kind: 'success',
    article: await response.json(),
  };
}
```

Retry only when the method and failure make retry safe. `429` and `503` may include `Retry-After`. Use bounded exponential backoff with jitter, honor cancellation, and do not automatically replay an uncertain non-idempotent request.

## Practice

Choose the appropriate UI behavior:

1. `201` after creating an article.
2. `204` after deleting an article.
3. `401` while loading private settings.
4. `403` after a signed-in user opens an admin page.
5. `422` after submitting a form.
6. `503` while loading a public feed.

## Solution

1. Treat creation as successful and use the returned representation or `Location`.
2. Treat deletion as successful and do not parse a body.
3. Ask the user to authenticate, preserving a safe return destination.
4. Show an access-denied state; signing in again may not grant the required role.
5. Display validated field or form errors from the response.
6. Show a temporary-failure state and offer a controlled retry, respecting `Retry-After` when present.

Status handling is part of the API contract. Test it with real response bodies and headers rather than relying only on numeric categories.
