# 练习

## 使用 reducer 构建艺术商店

构建一个小型艺术商店，并使用 `useReducer` 管理购物车。

### 验收标准

- Reducer 支持 `cart_item_added`、`cart_item_removed` 和 `cart_cleared`。
- 每个 action 描述一次用户交互，并只携带必要数据。
- 购物车条目 ID 在 reducer 外部生成。
- 每个 `case` 都有自己的块级作用域，并返回新状态。
- 未知 action 会抛出有用的错误。
- 购物车显示数量、总价，以及每个条目的移除按钮。

## 解法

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

Reducer 只包含确定性的状态转换。价格格式化、ID 生成和点击响应都留在它的外部。
