# Legacy React Concepts in Interviews

Some codebases and interview question sets still use patterns that predate Hooks. The useful skill is translation: define the pattern, explain why it existed, identify where it still appears, and describe the current alternative without pretending that older code is automatically wrong.

## Presentational and container components

This convention separates UI rendering from data access and orchestration:

- a presentational component receives data and callbacks through props;
- a container obtains data, owns workflow state, and passes the result down.

The names are historical, but the design question remains useful: which component should know about this data source or business rule? Hooks and server/client boundaries give us more options, so modern code does not need to force every component into one of two categories.

```jsx
function CounterView({ count, onIncrement }) {
  return (
    <button onClick={onIncrement}>
      Current count: {count}
    </button>
  );
}

function CounterFeature() {
  const [count, setCount] = React.useState(0);

  return (
    <CounterView
      count={count}
      onIncrement={() => setCount((value) => value + 1)}
    />
  );
}
```

Separate the components when the boundary improves reuse, testing, or comprehension—not to satisfy a label.

## Higher-order components

A higher-order component, or HOC, is a function that accepts a component and returns another component. Libraries used HOCs to inject shared data or behavior before Hooks were available, and existing APIs still expose them.

```jsx
function withCurrentUser(WrappedComponent) {
  function ComponentWithCurrentUser(props) {
    const user = useCurrentUser();
    return <WrappedComponent {...props} user={user} />;
  }

  ComponentWithCurrentUser.displayName =
    `withCurrentUser(${WrappedComponent.displayName ||
      WrappedComponent.name ||
      'Component'})`;

  return ComponentWithCurrentUser;
}
```

Mention practical concerns: injected prop names can collide, wrappers add layers to the component tree, refs and static properties need deliberate handling, and TypeScript types can become complex. A custom Hook is usually clearer when the consumer can call it directly, but an HOC remains valid when an API must transform a component.

## Class lifecycle methods

Class components remain supported, though React recommends functions for new code. The [official `Component` reference](https://react.dev/reference/react/Component) is the current source of truth.

Common methods and their roles:

| Method | Purpose |
| --- | --- |
| `render` | Return the UI; it must stay pure. |
| `componentDidMount` | Synchronize after the first commit. |
| `componentDidUpdate` | Synchronize after relevant prop or state updates. |
| `componentWillUnmount` | Undo subscriptions or other external work. |
| `getSnapshotBeforeUpdate` | Read DOM information immediately before a commit. |
| `componentDidCatch` | Record an error caught by an error boundary. |
| `static getDerivedStateFromError` | Select fallback state after a descendant error. |

Methods prefixed with `UNSAFE_` are legacy and should not be recommended for new work. There is no universal one-to-one mapping from a lifecycle method to `useEffect`; Effects synchronize external systems, while many old lifecycle uses were derived calculations that belong during rendering.

## Render props

A render prop is a function prop that a component calls to decide what to render. The prop may be named `children`, `render`, or something domain-specific.

```jsx
function CurrentPosition({ children }) {
  const position = useScrollPosition();
  return children(position);
}

function ProgressMessage() {
  return (
    <CurrentPosition>
      {({ y }) => <p>Scrolled {y} pixels</p>}
    </CurrentPosition>
  );
}
```

Render props still work and can expose controlled rendering decisions. Custom Hooks are often simpler when only React logic is being shared. A component prop remains useful when the provider needs to own structure, timing, or state while the consumer supplies a visual fragment.

## React event objects

React event handlers receive a React event object with a consistent interface. It exposes familiar fields such as `target`, `currentTarget`, `preventDefault()`, and `stopPropagation()`, plus `nativeEvent` when the underlying browser event is needed. The [official event-object reference](https://react.dev/reference/react-dom/components/common#react-event-object) documents the supported contract.

Important modern details:

- Returning `false` does not stop propagation; call the relevant method.
- `currentTarget` is the element whose React handler is running, while `target` is where the event originated.
- React event objects are no longer pooled; `persist()` is retained but does nothing.
- Delegation details are an implementation concern. Do not base application correctness on where React attaches native listeners.

## A durable answer format

For any historical interview question:

1. Give a one-sentence definition.
2. Show the smallest accurate example.
3. Explain the problem it solved at the time.
4. Name the current alternative and its trade-off.
5. Note whether the pattern still appears in maintained code.

This demonstrates context and judgment instead of memorizing a list of obsolete terms.
