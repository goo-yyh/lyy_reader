# Error Boundaries

By default, an uncaught rendering error can remove the affected React root. An error boundary limits the failure to one subtree and renders a fallback while the rest of the interface remains usable.

Error boundaries are for **unexpected failures**. Expected states—such as a rejected request, invalid form input, or a missing record—should normally be represented explicitly:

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

The request failure is an anticipated branch. The invalid data shape indicates a broken assumption and can be handled by a surrounding boundary.

## A reusable class boundary

React still does not provide a function-component API for defining an error boundary. A hand-written boundary uses `static getDerivedStateFromError` to select the fallback and `componentDidCatch` to report details:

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

Resetting clears the boundary state and attempts to render its children again. It only succeeds if the cause has been removed—for example, after invalid cached data is cleared or a changed route supplies valid input. A boundary can also be reset by changing its React `key`.

Do not expose raw stack traces or sensitive error details in the user-facing fallback. Send diagnostic details to a controlled error-reporting system and give users a stable recovery path.

## What boundaries catch

A boundary catches errors React encounters while rendering descendant components and during their lifecycle work. It does not catch:

- errors thrown by the boundary itself;
- event-handler errors;
- ordinary asynchronous callbacks such as `setTimeout` or a rejected Promise after rendering;
- server-rendering errors.

Handle expected event and request failures where they occur. If an asynchronous failure should intentionally reach a boundary, a library can provide an imperative bridge. In React 19, errors thrown from a function passed to `startTransition` are caught by the nearest boundary.

Development tooling may still log a caught error or show an overlay. Verify that the fallback renders, and test the production build because development overlays vary by framework.

## Using `react-error-boundary`

The maintained [`react-error-boundary`](https://github.com/bvaughn/react-error-boundary) package supplies a reusable client boundary, reset behavior, and the `useErrorBoundary` bridge:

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

Many routers and application frameworks also provide route-level error boundaries. Use those for route and data-loading failures, then add component-level boundaries around independent areas that should fail separately.

## React 19 root error callbacks

React 19 added root-level callbacks for centralized reporting:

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

`onCaughtError` observes errors handled by a boundary, `onUncaughtError` observes errors with no boundary, and `onRecoverableError` observes failures React recovered from automatically. Coordinate root and boundary reporting so the same failure is not recorded twice.

## Choosing boundaries

Place boundaries around meaningful recovery units:

- a route or major page region;
- an independent dashboard panel;
- an editor, preview, or third-party integration;
- user-generated or plug-in content that may fail independently.

Do not wrap every small component. The fallback should replace a coherent piece of UI and leave enough surrounding context for the user to recover. Boundaries can be nested; an error is handled by the nearest boundary that successfully renders its fallback.

See the official React documentation for [catching rendering errors with an error boundary](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary) and the current [`createRoot` error callbacks](https://react.dev/reference/react-dom/client/createRoot#error-logging-in-production).
