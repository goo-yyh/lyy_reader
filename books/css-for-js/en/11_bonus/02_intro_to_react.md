# React Fundamentals for CSS Work

CSS written for a React application still follows the same cascade, layout, and rendering rules. React matters because components decide which elements, attributes, classes, and inline values enter that cascade.

This chapter provides the minimum React model needed to follow component-based CSS examples.

## A component returns an element description

```jsx
function Greeting() {
  return <p className="greeting">Hello!</p>;
}
```

`Greeting` is a component because it is a function used as a JSX tag. Component names begin with a capital letter; lowercase tags such as `<p>` represent built-in host elements.

JSX is not HTML embedded directly in the browser. A compiler transforms it into JavaScript calls that create React element descriptions. React DOM then reconciles those descriptions with the browser DOM.

## Mounting a client application

```jsx
import { createRoot } from 'react-dom/client';

function App() {
  return <main>Application content</main>;
}

const container = document.querySelector('#root');
const root = createRoot(container);
root.render(<App />);
```

Create a root once for the container. Frameworks that render on the server normally provide their own entry point and use hydration rather than asking application components to call `createRoot`.

## JSX differences that affect styling

Use `className` for a CSS class:

```jsx
<button className="primary-button">
  Save
</button>
```

The `style` prop receives a JavaScript object. Standard property names use camel case:

```jsx
<div
  style={{
    backgroundColor: 'rebeccapurple',
    inlineSize: 240,
    '--progress': 0.7,
  }}
/>
```

React adds `px` to numeric values for properties that require lengths; unitless properties remain unitless. CSS custom properties retain their dashed names as quoted keys.

Prefer a stylesheet for pseudo-classes, media or container queries, keyframes, and shared rules. Inline styles are useful for values calculated at runtime, especially CSS custom properties.

## Props make components adaptable

Props are inputs supplied by the parent:

```jsx
function IconButton({ icon, label }) {
  return (
    <button className="icon-button">
      <Icon name={icon} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

<IconButton icon="home" label="Go home" />
```

The component owns the common structure and class names. Props provide the differences between uses.

## The `children` prop

Content placed between a component's tags is passed as `children`:

```jsx
function IconButton({ icon, children }) {
  return (
    <button className="icon-button">
      <Icon name={icon} aria-hidden="true" />
      <span>{children}</span>
    </button>
  );
}

<IconButton icon="home">
  Go home
</IconButton>
```

`children` is an ordinary prop. It may contain text, one element, several elements, or another computed React node. A component can wrap it, reorder it, pass it onward, or choose not to render it.

## Dynamic classes should follow real state

```jsx
function StatusBadge({ status, children }) {
  const className = `status-badge status-badge--${status}`;

  return (
    <span className={className}>
      {children}
    </span>
  );
}
```

```css
.status-badge {
  padding: 0.25rem 0.5rem;
  border-radius: 999px;
}

.status-badge--success {
  color: hsl(145deg 80% 22%);
  background: hsl(145deg 70% 92%);
}

.status-badge--error {
  color: hsl(0deg 75% 30%);
  background: hsl(0deg 80% 94%);
}
```

Validate or constrain `status` when it can come from outside the component. Build tools cannot reliably discover dynamically assembled utility-class fragments unless every possible complete class name appears in source.

Visual state should derive from the same fact as behavior. A disabled button should use the native `disabled` attribute and style `:disabled`, not maintain an unrelated `isVisuallyDisabled` flag.

## State requests another render

```jsx
import { useState } from 'react';

function Toggle() {
  const [isOn, setIsOn] = useState(false);

  return (
    <button
      type="button"
      className="toggle"
      aria-pressed={isOn}
      data-state={isOn ? 'on' : 'off'}
      onClick={() => setIsOn(current => !current)}
    >
      {isOn ? 'On' : 'Off'}
    </button>
  );
}
```

Calling the setter queues a state update. React calls the component again with the next state, compares the returned tree with the previous one, and commits the necessary DOM changes.

Stable attributes such as `data-state` make component state easy to target without coupling CSS to internal JavaScript names:

```css
.toggle[data-state='on'] {
  background: hsl(145deg 70% 40%);
}
```

## Component styling checklist

- Keep the DOM semantic before considering visual styling.
- Give each styling responsibility one clear owner.
- Derive classes, attributes, and custom properties from canonical component state.
- Preserve consumer-provided `className` and `style` only when the component API promises those escape hatches.
- Test long content, loading, error, disabled, focus-visible, and reduced-motion states.
- Remember that component boundaries do not stop inheritance or the CSS cascade.

For a deeper React introduction, use the current official [React Learn guide](https://react.dev/learn).
