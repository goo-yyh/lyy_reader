# 错误边界

默认情况下，未捕获的渲染错误可能会移除受影响的 React 根节点。错误边界可以把故障限制在一棵子树中，并渲染后备界面，让其他界面仍然可用。

错误边界用于处理**意外故障**。请求被拒绝、表单输入无效或记录不存在等预期状态，通常应该显式表示：

```jsx
function Ticker({ quotes, error, isLoading }) {
  if (isLoading) {
    return <p>Loading market data…</p>;
  }

  if (error) {
    return (
      <p role="status">
        Market data is temporarily unavailable.
      </p>
    );
  }

  if (!Array.isArray(quotes)) {
    throw new Error(
      'Ticker expected quotes to be an array'
    );
  }

  return (
    <ul>
      {quotes.map((quote) => (
        <li key={quote.symbol}>
          {quote.symbol}: {quote.price}
        </li>
      ))}
    </ul>
  );
}
```

请求失败是预料之中的分支。无效的数据形状则意味着某项假设已被破坏，可以由外层错误边界处理。

## 可复用的 class 错误边界

React 仍然没有提供用于定义错误边界的函数组件 API。手写边界会使用 `static getDerivedStateFromError` 选择后备界面，并使用 `componentDidCatch` 上报详细信息：

```jsx
// ErrorBoundary.js
import { Component } from 'react';

class ErrorBoundary extends Component {
  state = {
    error: null,
  };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    this.props.onError?.(error, info);
  }

  reset = () => {
    this.setState({ error: null });
  };

  render() {
    const { error } = this.state;

    if (error !== null) {
      if (this.props.fallbackRender) {
        return this.props.fallbackRender({
          error,
          reset: this.reset,
        });
      }

      return this.props.fallback ?? null;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

```jsx
// MarketPanel.js
import ErrorBoundary from './ErrorBoundary';
import Ticker from './Ticker';

function MarketPanel(props) {
  return (
    <ErrorBoundary
      fallbackRender={({ reset }) => (
        <section role="alert">
          <h2>Market panel unavailable</h2>
          <p>
            This section encountered an unexpected
            problem.
          </p>
          <button type="button" onClick={reset}>
            Try again
          </button>
        </section>
      )}
      onError={(error, info) => {
        console.error(
          'Market panel render failed',
          error,
          info.componentStack
        );
      }}
    >
      <Ticker {...props} />
    </ErrorBoundary>
  );
}

export default MarketPanel;
```

重置操作会清除边界状态，并尝试重新渲染子节点。只有当原因已经消失时，它才会成功，例如无效缓存数据已被清除，或者变化后的路由提供了有效输入。也可以通过修改错误边界的 React `key` 来重置它。

不要在面向用户的后备界面中暴露原始堆栈或敏感错误详情。应把诊断信息发送到受控的错误上报系统，并为用户提供稳定的恢复路径。

## 错误边界能捕获什么

错误边界会捕获 React 在渲染后代组件及执行其生命周期工作时遇到的错误。它不会捕获：

- 边界自身抛出的错误；
- 事件处理函数中的错误；
- `setTimeout` 或渲染结束后 Promise 被拒绝等普通异步回调错误；
- 服务端渲染错误。

预期的事件和请求失败应在发生位置处理。如果异步故障需要有意传递给错误边界，组件库可以提供命令式桥接。在 React 19 中，传给 `startTransition` 的函数所抛出的错误会由最近的错误边界捕获。

开发工具仍然可能记录已捕获错误或显示错误覆盖层。这不代表边界失效；应确认后备界面已经渲染，并测试生产构建，因为不同框架和构建工具的开发覆盖层行为不同。

## 使用 `react-error-boundary`

仍在维护的 [`react-error-boundary`](https://github.com/bvaughn/react-error-boundary) 包提供可复用的客户端错误边界、重置行为和 `useErrorBoundary` 桥接：

```bash
npm install react-error-boundary
```

```jsx
import {
  ErrorBoundary,
} from 'react-error-boundary';

function MarketRoute({
  market,
  quotes,
  error,
  isLoading,
  onResetMarket,
}) {
  return (
    <ErrorBoundary
      fallbackRender={({
        resetErrorBoundary,
      }) => (
        <section role="alert">
          <h2>Market data unavailable</h2>
          <button
            type="button"
            onClick={resetErrorBoundary}
          >
            Try again
          </button>
        </section>
      )}
      onError={(error, info) => {
        console.error(
          'Market route render failed',
          error,
          info.componentStack
        );
      }}
      onReset={() => {
        onResetMarket(market);
      }}
      resetKeys={[market]}
    >
      <Ticker
        error={error}
        isLoading={isLoading}
        quotes={quotes}
      />
    </ErrorBoundary>
  );
}
```

许多路由器和应用框架也提供路由级错误边界。可以用它们处理路由和数据加载故障，再在内部添加组件级边界，让相互独立的区域能够分别失败。

## React 19 根节点错误回调

React 19 增加了用于集中上报的根节点级回调：

```jsx
import { createRoot } from 'react-dom/client';

const container =
  document.getElementById('root');

function logRootError(kind, error, errorInfo) {
  console.error(
    kind,
    error,
    errorInfo.componentStack
  );
}

const root = createRoot(container, {
  onCaughtError(error, errorInfo) {
    logRootError('caught', error, errorInfo);
  },
  onUncaughtError(error, errorInfo) {
    logRootError('uncaught', error, errorInfo);
  },
  onRecoverableError(error, errorInfo) {
    logRootError('recoverable', error, errorInfo);
  },
});

root.render(<App />);
```

`onCaughtError` 观察已被错误边界处理的错误，`onUncaughtError` 观察没有错误边界处理的错误，`onRecoverableError` 观察 React 自动恢复的故障。应协调根节点和边界的上报逻辑，避免重复记录同一个故障。

## 选择边界位置

应该围绕有意义的恢复单元放置错误边界：

- 一条路由或主要页面区域；
- 独立的仪表盘面板；
- 编辑器、预览或第三方集成；
- 可以独立失败的用户生成内容或插件内容。

不要包裹每一个小组件。后备界面应该替代一块完整连贯的 UI，并保留足够的周围上下文，让用户能够恢复。错误边界可以嵌套；错误会由能够成功渲染后备界面的最近边界处理。

更多信息参见 React 官方的[使用错误边界捕获渲染错误](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)和当前的 [`createRoot` 错误回调](https://react.dev/reference/react-dom/client/createRoot#error-logging-in-production)。
