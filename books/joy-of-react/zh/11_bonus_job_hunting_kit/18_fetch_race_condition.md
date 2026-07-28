# 挑战：Fetch 竞态条件

价格计算器会在数量变化时请求由服务端确定的价格。请求可能乱序完成，所以旧响应绝不能覆盖当前数量对应的结果。

![两个请求乱序完成，导致旧数据最后到达](../../images/11_bonus_job_hunting_kit_18_01_chart_showing_two_requests_crudely_drawn_in_figma.svg)

假设 `GET /api/price?quantity=3` 返回形如 `{ "price": 150 }` 的 JSON。

## 验收标准

- 挂载时和数量变化时都请求价格。
- 明确表示加载、成功和错误状态。
- 绝不把旧价格显示成当前数量的价格。
- 在 effect 清理中中止上一次 Fetch 请求。
- 忽略仍然到达应用代码的任何过期完成结果。
- 读取成功结果前检查 `response.ok`。
- 当前价格准备好之前禁用购买操作。

## 提示

1. 每次 effect setup 拥有一个请求，并为该请求返回清理函数。
2. 把 [`AbortSignal`](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) 传给 `fetch`。
3. 在 effect 闭包中保留 `ignore` 布尔值作为第二层保护。过期异步流程提交状态前，清理函数会先改变这个值。

## 参考实现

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

## 边界情况与测试

模拟两个请求，让新请求先完成，再让旧请求完成，并确认界面不再变化。测试拒绝、非 2xx 响应、格式错误的 JSON 数据、快速修改数量、等待期间卸载，以及 React Strict Mode 在开发环境中额外执行的 setup 和 cleanup 周期。

中止操作可以节省不必要的网络与解析工作，而 `ignore` 保护能覆盖无法取消的其他客户端或后续异步步骤。[React 的 effect 请求示例](https://react.dev/reference/react/useEffect#fetching-data-with-effects)使用了相同的过期结果保护原则。框架数据层还可能提供缓存、去重、服务端渲染和竞态处理，但底层的所有权规则仍然重要。
