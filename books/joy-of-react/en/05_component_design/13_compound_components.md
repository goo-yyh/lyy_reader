# Compound Components

A compound component exposes several related pieces that consumers arrange together:

```jsx
<Disclosure defaultOpen>
  <Disclosure.Trigger>
    Shipping details
  </Disclosure.Trigger>
  <Disclosure.Panel>
    Orders ship within two business days.
  </Disclosure.Panel>
</Disclosure>
```

The structure is explicit at the call site, while the pieces coordinate state and accessibility details internally.

## Namespacing and coordination are separate ideas

The dotted names work because JavaScript functions are objects and can hold properties:

```jsx
function Disclosure({ children }) {
  return children;
}

function DisclosureTrigger({ children }) {
  return (
    <button type="button">
      {children}
    </button>
  );
}

function DisclosurePanel({ children }) {
  return <div>{children}</div>;
}

Disclosure.Trigger = DisclosureTrigger;
Disclosure.Panel = DisclosurePanel;
```

`Disclosure.Trigger` is simply a property lookup. Attaching components as properties creates a convenient namespace, but it does not make them coordinate.

The deeper compound-component pattern is the shared contract between a parent and its descendants. The parent owns state; the child parts read or update it without requiring consumers to thread private props through every call. React [Context](https://react.dev/reference/react/createContext) is a natural implementation tool for that relationship.

## Building an accessible disclosure

The following React 19 implementation provides one trigger and one panel per `Disclosure`:

```jsx
import React from 'react';

const DisclosureContext = React.createContext(null);

function useDisclosureContext(componentName) {
  const value = React.useContext(DisclosureContext);

  if (value === null) {
    throw new Error(
      `${componentName} must be used inside <Disclosure>.`
    );
  }

  return value;
}

function Disclosure({
  children,
  defaultOpen = false,
}) {
  const [isOpen, setIsOpen] = React.useState(
    defaultOpen
  );
  const panelId = React.useId();

  const value = React.useMemo(
    () => ({
      isOpen,
      setIsOpen,
      panelId,
    }),
    [isOpen, panelId]
  );

  return (
    <DisclosureContext value={value}>
      {children}
    </DisclosureContext>
  );
}

function DisclosureTrigger({
  children,
  onClick,
  ...buttonProps
}) {
  const {
    isOpen,
    setIsOpen,
    panelId,
  } = useDisclosureContext(
    'Disclosure.Trigger'
  );

  function handleClick(event) {
    onClick?.(event);

    if (!event.defaultPrevented) {
      setIsOpen((current) => !current);
    }
  }

  return (
    <button
      {...buttonProps}
      type="button"
      aria-expanded={isOpen}
      aria-controls={panelId}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}

function DisclosurePanel({
  children,
  ...panelProps
}) {
  const {
    isOpen,
    panelId,
  } = useDisclosureContext(
    'Disclosure.Panel'
  );

  return (
    <div
      {...panelProps}
      id={panelId}
      hidden={!isOpen}
    >
      {children}
    </div>
  );
}

Disclosure.Trigger = DisclosureTrigger;
Disclosure.Panel = DisclosurePanel;

export default Disclosure;
```

Several design details are doing important work:

- The parent owns `isOpen` and generates the panel ID once.
- The trigger is a native button, so Enter and Space activation work without reimplementation.
- `aria-expanded` reports the current state, while `aria-controls` identifies the controlled panel.
- The panel's `hidden` attribute removes closed content from display and the accessibility tree while keeping its React subtree mounted.
- Consumer button props are delegated, but the disclosure's semantic invariants are applied afterward.
- The consumer's `onClick` runs first and can cancel the default toggle with `event.preventDefault()`.
- The custom hook produces an immediate, specific error when a part is rendered outside its parent.

These behaviors follow the [WAI-ARIA Disclosure Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/). The trigger's children must still provide an accessible name, usually visible text.

React 19 allows the context object itself to render as the provider. In React 18, the return uses the older provider form:

```jsx
return (
  <DisclosureContext.Provider value={value}>
    {children}
  </DisclosureContext.Provider>
);
```

## Controlled and uncontrolled APIs

`defaultOpen` is read only for the initial state, so the example is uncontrolled. A reusable library can also support controlled state with `open` and `onOpenChange`:

```jsx
<Disclosure
  open={isShippingOpen}
  onOpenChange={setIsShippingOpen}
>
  <Disclosure.Trigger>
    Shipping details
  </Disclosure.Trigger>
  <Disclosure.Panel>
    Orders ship within two business days.
  </Disclosure.Panel>
</Disclosure>
```

A production implementation should define whether controlled and uncontrolled props may be mixed, and should call `onOpenChange` for every requested transition. The public state API is independent of whether the parts use dotted names.

## Named exports are an equivalent surface

The same components can be exposed with named exports:

```js
export {
  Disclosure,
  DisclosureTrigger,
  DisclosurePanel,
};
```

```jsx
<Disclosure>
  <DisclosureTrigger>
    Shipping details
  </DisclosureTrigger>
  <DisclosurePanel>
    Orders ship within two business days.
  </DisclosurePanel>
</Disclosure>
```

Dotted names group related parts and make editor discovery convenient. Named exports make every dependency explicit and can be easier for some tooling to analyze. Tree-shaking and framework behavior depend on the module format and build tool; neither surface is universally superior.

## When the pattern is useful

Compound components are a good fit when:

- consumers need to arrange several meaningful parts;
- those parts share state, IDs, or event behavior;
- the component can enforce clear placement and accessibility rules.

Prefer ordinary props or separate components when the structure is fixed or the parts do not coordinate. Context updates re-render its consumers, so keep the value focused and stable. The memoized value above avoids notifying consumers when the parent re-renders without changing `isOpen` or `panelId`; larger patterns can split independent state into separate contexts.

Stateful compound components also require a client runtime in server-oriented frameworks. That requirement comes from hooks and interaction, not from the dotted property syntax itself.
