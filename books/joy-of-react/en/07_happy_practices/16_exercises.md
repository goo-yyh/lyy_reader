# Exercises

## Art store with a reducer

Build a small art store whose cart is managed by `useReducer`.

### Acceptance criteria

- The reducer supports `cart_item_added`, `cart_item_removed`, and `cart_cleared`.
- Every action describes a user interaction and carries the minimum required data.
- Line-item IDs are generated outside the reducer.
- Every `case` is block-scoped and returns a new state.
- Unknown actions throw a useful error.
- The cart displays a count, a total, and a remove button for every line item.

## Solution

```jsx
import { useReducer } from 'react';

const PAINTINGS = [
  {
    id: 'summer-jubilee',
    title: 'Summer Jubilee',
    price: 12000,
  },
  {
    id: 'spectacular-end',
    title: 'A Spectacular End',
    price: 4000,
  },
  {
    id: 'crossing-the-chasm',
    title: 'Crossing the Chasm',
    price: 3600,
  },
];

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

function cartReducer(cartItems, action) {
  switch (action.type) {
    case 'cart_item_added': {
      return [
        ...cartItems,
        {
          ...action.painting,
          lineId: action.lineId,
        },
      ];
    }

    case 'cart_item_removed': {
      return cartItems.filter(
        (item) => item.lineId !== action.lineId
      );
    }

    case 'cart_cleared': {
      return [];
    }
  }

  throw new Error(
    `Unknown action: ${action.type}`
  );
}

function ArtStore() {
  const [cartItems, dispatch] = useReducer(
    cartReducer,
    []
  );

  const total = cartItems.reduce(
    (sum, item) => sum + item.price,
    0
  );

  function addToCart(painting) {
    dispatch({
      type: 'cart_item_added',
      painting,
      lineId: crypto.randomUUID(),
    });
  }

  return (
    <main>
      <h1>Art store</h1>

      <section aria-labelledby="paintings-heading">
        <h2 id="paintings-heading">Paintings</h2>
        <ul>
          {PAINTINGS.map((painting) => (
            <li key={painting.id}>
              <span>
                {painting.title} —{' '}
                {currency.format(painting.price)}
              </span>
              <button
                type="button"
                onClick={() => addToCart(painting)}
              >
                Add to cart
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cart-heading">
        <h2 id="cart-heading">
          Cart ({cartItems.length})
        </h2>

        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <ul>
              {cartItems.map((item) => (
                <li key={item.lineId}>
                  <span>
                    {item.title} —{' '}
                    {currency.format(item.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      dispatch({
                        type: 'cart_item_removed',
                        lineId: item.lineId,
                      });
                    }}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <p>Total: {currency.format(total)}</p>
            <button
              type="button"
              onClick={() => {
                dispatch({ type: 'cart_cleared' });
              }}
            >
              Clear cart
            </button>
          </>
        )}
      </section>
    </main>
  );
}

export default ArtStore;
```

The reducer contains only deterministic state transitions. Formatting prices, generating IDs, and responding to clicks remain outside it.
