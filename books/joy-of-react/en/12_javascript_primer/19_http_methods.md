# HTTP Methods

An HTTP request combines a target URI with a method that communicates the requested semantics. The server defines the resource behavior, but standard method meanings let browsers, caches, proxies, and clients make safe decisions.

## Common methods

### `GET` and `HEAD`

`GET` requests a representation of a resource:

```http
GET /api/articles?tag=javascript
```

`HEAD` requests the same response metadata as `GET` without a response body. Both are **safe**: the client is not requesting a state change. They are also idempotent.

A GET request's content has no generally defined semantics, and the browser Fetch API rejects a body on `GET` or `HEAD`. Put normal search inputs in an encoded query string.

### `POST`

`POST` asks a resource to process the enclosed content. It is often used to create a subordinate resource or perform an action:

```http
POST /api/articles
Content-Type: application/json

{"title":"Module semantics"}
```

POST is neither safe nor inherently idempotent. Repeating a create request can create duplicates unless the API provides idempotency guarantees.

### `PUT`

`PUT` creates or replaces the state of the target resource with the supplied representation:

```http
PUT /api/articles/a1
Content-Type: application/json

{"title":"Updated title","body":"Complete body"}
```

PUT is idempotent: repeating the same request has the same intended effect as sending it once.

### `PATCH`

`PATCH` applies a partial modification whose format is defined by the API:

```http
PATCH /api/articles/a1
Content-Type: application/json

{"title":"Updated title"}
```

PATCH is not guaranteed to be idempotent. A particular patch format or endpoint can define idempotent behavior, but clients should not assume it.

### `DELETE`

`DELETE` asks the server to remove the target resource's association:

```http
DELETE /api/articles/a1
```

DELETE is idempotent by specification, even though the first and later responses may differ. Repeating it should not create additional intended side effects.

## Safety and idempotency

- A **safe** method requests read-only semantics. `GET`, `HEAD`, and `OPTIONS` are safe.
- An **idempotent** method has the same intended server effect when repeated. Safe methods, `PUT`, and `DELETE` are idempotent.

These properties describe the requested semantics, not every incidental effect. A server may still log a safe request.

Automatic retries are generally safer for idempotent operations. Do not retry a non-idempotent request after an uncertain network failure unless the API supplies an idempotency key or another deduplication mechanism.

## Query requests with content

HTTP is extensible. The [QUERY method](https://www.rfc-editor.org/rfc/rfc10008.html), standardized in 2026, defines a safe and idempotent query whose input is request content. Ecosystem and server support may lag, and a cross-origin browser request can require CORS preflight. Follow the API contract rather than assuming every server supports it.

## Resource-oriented routes

Methods let one resource path expose related operations:

```text
GET    /api/articles/a1
PUT    /api/articles/a1
PATCH  /api/articles/a1
DELETE /api/articles/a1
```

The method does not enforce behavior by itself. Authorization, validation, concurrency control, and response status remain server responsibilities.

## Practice

Choose the conventional method and explain whether it is idempotent:

1. Read article `a1`.
2. Create a new article under `/api/articles`.
3. Replace article `a1` with a complete representation.
4. Change only its title.
5. Delete article `a1`.

## Solution

1. `GET /api/articles/a1` — safe and idempotent.
2. `POST /api/articles` — normally not idempotent.
3. `PUT /api/articles/a1` — idempotent.
4. `PATCH /api/articles/a1` — not guaranteed to be idempotent.
5. `DELETE /api/articles/a1` — idempotent.

The API contract remains authoritative. A server can expose different methods, but violating standard semantics reduces interoperability and makes caching or retries harder to reason about.
