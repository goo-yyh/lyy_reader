# Challenge: Fetch Race Condition

A price calculator requests a server-authoritative price whenever quantity changes. Requests can finish out of order, so an older response must never overwrite the result for the current quantity.

![Two requests finishing out of order, allowing stale data to arrive last](../../images/11_bonus_job_hunting_kit_18_01_chart_showing_two_requests_crudely_drawn_in_figma.svg)

Assume `GET /api/price?quantity=3` returns JSON shaped like `{ "price": 150 }`.

## Acceptance criteria

- Request the price on mount and whenever quantity changes.
- Represent loading, success, and error states explicitly.
- Never display an old price as though it belongs to the current quantity.
- Abort the previous Fetch request during effect cleanup.
- Ignore any stale completion that still reaches application code.
- Check `response.ok` before reading a successful result.
- Disable the purchase action until the current price is ready.

## Hints

1. Each effect setup owns one request and returns cleanup for that request.
2. Pass an [`AbortSignal`](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) to `fetch`.
3. Keep an `ignore` boolean in the effect closure as a second guard. Cleanup changes the boolean before a stale continuation can commit state.

## Reference solution

```jsx
import * as React from 'react';

async function fetchPrice(quantity, signal) {
  const response = await fetch(
    `/api/price?quantity=${encodeURIComponent(quantity)}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(`Price request failed: ${response.status}`);
  }

  const data = await response.json();

  if (typeof data.price !== 'number') {
    throw new Error('Price response is invalid');
  }

  return data.price;
}

function PriceCalculator() {
  const [quantity, setQuantity] = React.useState(1);
  const [result, setResult] = React.useState({
    status: 'loading',
    price: null,
    error: null,
  });

  React.useEffect(() => {
    const controller = new AbortController();
    let ignore = false;

    async function loadPrice() {
      setResult({
        status: 'loading',
        price: null,
        error: null,
      });

      try {
        const price = await fetchPrice(
          quantity,
          controller.signal
        );

        if (!ignore) {
          setResult({
            status: 'success',
            price,
            error: null,
          });
        }
      } catch (error) {
        if (!ignore && error.name !== 'AbortError') {
          setResult({
            status: 'error',
            price: null,
            error,
          });
        }
      }
    }

    loadPrice();

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [quantity]);

  return (
    <section>
      <h1>Price calculator</h1>
      <label htmlFor="quantity">Quantity</label>
      <input
        id="quantity"
        type="number"
        min="1"
        max="50"
        value={quantity}
        onChange={(event) => {
          const nextQuantity = event.currentTarget.valueAsNumber;

          if (Number.isInteger(nextQuantity)) {
            setQuantity(
              Math.min(50, Math.max(1, nextQuantity))
            );
          }
        }}
      />

      {result.status === 'loading' && (
        <p role="status">Calculating current price…</p>
      )}
      {result.status === 'error' && (
        <p role="alert">Could not calculate the price.</p>
      )}

      <button
        type="button"
        disabled={result.status !== 'success'}
      >
        {result.status === 'success'
          ? `Buy ${quantity} for $${result.price}`
          : 'Price unavailable'}
      </button>
    </section>
  );
}

export { fetchPrice };
export default PriceCalculator;
```

## Edge cases and tests

Mock two requests so the newer one resolves first, then resolve the older one and confirm the UI does not change. Test rejection, a non-2xx response, malformed JSON data, rapid quantity changes, unmount while pending, and React Strict Mode's extra development setup-and-cleanup cycle.

Aborting saves unnecessary network and parsing work, while the `ignore` guard protects state even if another client or later asynchronous step cannot be cancelled. The [React effect-fetching example](https://react.dev/reference/react/useEffect#fetching-data-with-effects) uses the same stale-result principle. A framework data layer may provide caching, deduplication, server rendering, and race handling, but the underlying ownership rule still matters.
