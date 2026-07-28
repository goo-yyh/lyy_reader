# Component Instances

Function components are functions, but React still needs to distinguish every mounted occurrence of a component. “Component instance” is a useful conceptual label for that identity; it is not a public JavaScript object that application code can inspect.

React associates state and Hook slots with a component's position in the rendered tree. Identity depends on the component type, its position among siblings, and its `key` when keys are present:

- Re-rendering the same type at the same position preserves its state.
- Rendering the same component in two positions creates two independent state histories.
- Changing the type or key at a position resets that subtree's state.
- Removing the component unmounts it and releases the state associated with that identity.

`useState` therefore does not store data inside the function or inside a React element object. React owns the data and returns the value associated with the component currently rendering.

The following application can mount and remove `Footer`. Removing it discards the state for that tree position, so a later mount starts again with the initial background color.

```jsx
import React from 'react';

function App() {
  const [
    includeFooter,
    setIncludeFooter,
  ] = React.useState(false);

  return (
    <>
      <h1>Some Application</h1>
      <form className="footer-toggle-wrapper">
        <input
          type="checkbox"
          id="footer-toggle"
          checked={includeFooter}
          onChange={(event) => {
            setIncludeFooter(event.target.checked);
          }}
        />
        <label htmlFor="footer-toggle">
          Toggle Footer
        </label>
      </form>
      {includeFooter && <Footer />}
    </>
  );
}

function Footer() {
  const [
    backgroundColor,
    setBackgroundColor,
  ] = React.useState('#232538');

  return (
    <footer style={{ backgroundColor }}>
      <form>
        <label htmlFor="bg-picker">
          Tweak background:
        </label>
        <input
          type="color"
          id="bg-picker"
          value={backgroundColor}
          onChange={(event) => {
            setBackgroundColor(event.target.value);
          }}
        />
      </form>
      <p>
        © Some Application Inc., 1998-present. All
        Rights Reserved.
      </p>
    </footer>
  );
}

export default App;
```

> Elements don't create instances, rendering does
>
> Suppose we have the following code:
>
> ```jsx
> import React from 'react';
>
> function Counter({ initialValue = 0 }) {
>   const [count, setCount] = React.useState(initialValue);
>
>   return (
>     <button onClick={() => setCount(count + 1)}>
>       {count}
>     </button>
>   );
> }
>
> const elem = <Counter initialValue={10} />;
>
> console.log(elem);
> ```
>
> We're creating a `<Counter />` element, but we aren't *doing* anything with it. As a result, the `Counter` component won't actually be rendered. There will be no component instance, no `count` state variable, none of that.
>
> Elements are *descriptions* of what we want to create. Conceptually, this element contains the component type and its props:
>
> ```js
> {
>   type: Counter,
>   key: null,
>   props: {
>     initialValue: 10
>   }
> }
> ```
>
> React may add internal fields that differ by version and by development or production build. Treat an element as opaque; the important point here is that this object describes a component but does not contain a mounted component instance or its state.
>
> For React to establish mounted component identity, the element must be rendered and committed into a tree:
>
> ```jsx
> import { createRoot } from 'react-dom/client';
>
> const root = createRoot(document.querySelector('#root'));
> root.render(<Counter initialValue={10} />);
> ```
>
> Passing the `<Counter />` description to React lets it evaluate the component and, if that work is committed, associate Hook state with its tree position and add the resulting `<button>` to the DOM.
>
> A React element is inert until a renderer processes it. Rendering work may also be restarted or discarded, so application code should rely on React's public state and lifecycle guarantees rather than on an imagined internal instance object.
