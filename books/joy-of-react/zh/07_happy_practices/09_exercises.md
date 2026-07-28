# 练习：组合页眉操作

一个艺术品商店包含如下组件层级：

- `App`
- `Header`
- `CartButton`

`App` 拥有购物车状态，`Header` 则控制页眉操作出现的位置。请使用组合，让 `App` 创建购物车操作，同时保持其 DOM 输出位于页眉内部。

## 要求

- `App` 应创建 `CartButton` 元素。
- 渲染后的购物车控件必须仍位于 `<header>` 内。
- `Header` 应暴露命名内容插槽，而不是理解购物车状态。
- 购物车更新应使用函数式状态 setter。
- 购物车控件必须使用导航语义，并暴露无障碍名称。
- 额外目标：每当项目数量变化时重新启动徽标动画，并尊重减少动态效果偏好。

## 解答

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

`App` 拥有数量，因此由它创建 `CartButton`。`Header` 通过 `actions` 属性接收该元素，再把它放入页眉。这样既能保留 DOM 层级，也能避免布局组件依赖购物车数据。

徽标对辅助技术隐藏，因为链接的无障碍名称已经包含数量。控件拥有直接购物车 URL，因此使用链接；如果同样外观的控件用于打开页内购物车抽屉，则应使用 `<button type="button">`。

数量就是徽标的 key，因此每次数量变化都会创建新的徽标节点，并重新启动动画。购物车链接本身不会重新挂载，所以键盘焦点能够保持稳定。

## 组合是否总是更好

不是。如果 `Header` 永久负责产品的购物车导航，清晰的 `cartItemCount` 属性可能更简单。只有当页眉是可能接收不同操作的通用布局时，才更适合使用插槽。

移动 JSX 的创建位置也不会自动优化渲染。这次重构改善的是职责与数据边界；任何性能结论都需要实际测量。
