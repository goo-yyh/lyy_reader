# Exercise: Compose a Header Action

An art store has this component hierarchy:

- `App`
- `Header`
- `CartButton`

`App` owns the cart state, while `Header` controls where header actions appear. Use composition so `App` can create the cart action without moving its DOM output outside the header.

## Requirements

- `App` should create the `CartButton` element.
- The rendered cart control must remain inside the `<header>`.
- `Header` should expose a named content slot rather than understand cart state.
- Cart updates should use the functional state-setter form.
- The cart control must use navigation semantics and expose an accessible name.
- As a bonus, restart the badge animation whenever the item count changes and respect reduced-motion preferences.

## Solution

```jsx
// App.js
import React from 'react';

import CartButton from './CartButton';
import Header from './Header';
import Shop from './Shop';

function App({ paintings }) {
  const [cartItems, setCartItems] =
    React.useState([]);

  function addToCart(item) {
    setCartItems((current) => [
      ...current,
      item,
    ]);
  }

  return (
    <>
      <Header
        actions={
          <CartButton
            numOfItems={cartItems.length}
          />
        }
      />
      <Shop
        paintings={paintings}
        onAddToCart={addToCart}
      />
    </>
  );
}

export default App;
```

```jsx
// Header.js
function Header({ actions }) {
  return (
    <header className="site-header">
      <a
        href="/"
        className="site-brand"
      >
        Pintor Famoso
      </a>
      <div className="header-actions">
        {actions}
      </div>
    </header>
  );
}

export default Header;
```

```jsx
// CartButton.js
import { ShoppingCart } from 'react-feather';

function CartButton({ numOfItems }) {
  const itemLabel =
    numOfItems === 1 ? 'item' : 'items';

  return (
    <a
      href="/cart"
      className="cart-button"
      aria-label={
        `Cart, ${numOfItems} ${itemLabel}`
      }
    >
      <ShoppingCart
        aria-hidden="true"
        focusable="false"
      />
      {numOfItems > 0 && (
        <span
          key={numOfItems}
          className="cart-number"
          aria-hidden="true"
        >
          {numOfItems}
        </span>
      )}
    </a>
  );
}

export default CartButton;
```

```css
@keyframes badge-enter {
  from {
    opacity: 0;
    transform: scale(0.75);
  }
}

.cart-number {
  animation: badge-enter 200ms ease-out;
}

@media (prefers-reduced-motion: reduce) {
  .cart-number {
    animation: none;
  }
}
```

`App` creates `CartButton` because it has the count. `Header` receives that element through the `actions` prop and places it in the header. This preserves the DOM hierarchy while preventing the layout component from depending on cart data.

The badge is hidden from assistive technology because the link's accessible name already includes the count. A direct cart URL makes the control a link; if the same visual control opened an in-page cart drawer instead, it should be a `<button type="button">`.

The count is the badge's key, so each count change creates a new badge node and restarts its animation. The cart link itself is not remounted, so keyboard focus remains stable.

## Is composition always better here?

No. If `Header` permanently owns the product's cart navigation, a clear `cartItemCount` prop can be simpler. Use a slot when the header is a general layout that may receive different actions.

Moving JSX creation is also not an automatic rendering optimization. This refactor improves responsibility and data boundaries; performance claims require measurement.
