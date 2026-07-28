# React Elements, Render Trees, and State Identity

A React element is an immutable description of UI. It is not a DOM node, a mounted component, or a container for state.

JSX creates these descriptions:

```jsx
const greetingElement = (
  <Greeting name="Ada" />
);

const equivalentElement = React.createElement(
  Greeting,
  { name: 'Ada' }
);
```

The two expressions are conceptually equivalent. Modern JSX transforms may call JSX-runtime helpers instead of `React.createElement`, but the result is still a lightweight element description containing information such as type, props, and key.

Creating an element does not call `Greeting` and does not create DOM. Treat the element and its props as opaque and immutable after creation, as described in the official [`createElement` reference](https://react.dev/reference/react/createElement).

## One description can occupy two positions

This unusual example reuses one element object twice:

```jsx
function App() {
  const counterElement = <Counter />;

  return (
    <div>
      {counterElement}
      {counterElement}
    </div>
  );
}

function Counter({ accentColor }) {
  const [count, setCount] = React.useState(0);

  return (
    <button
      type="button"
      style={{ color: accentColor }}
      onClick={() => {
        setCount((current) => current + 1);
      }}
    >
      {count}
    </button>
  );
}
```

![Two independent counter buttons, each displaying zero](../../images/07_happy_practices_04_01_two_buttons_side_by_side_showing_the_number_0_in_each_one.png)

The counters remain independent. React encounters the description in two different child positions, renders `Counter` for each position, and associates separate state with each position in the render tree.

This is a mental-model demonstration, not a reason to cache ordinary JSX in variables. Writing `<Counter /><Counter />` is usually clearer and produces the same two independent positions.

## Render and commit are different phases

During rendering, React calls components recursively to calculate the next UI description. Rendering should be pure: the same props, state, and context should produce the same result without mutating existing external values.

During commit, React applies the necessary DOM changes. A component can render again without its DOM nodes being recreated; React reuses compatible nodes when the new tree matches the previous one.

The official [Render and Commit](https://react.dev/learn/render-and-commit) guide describes this trigger, render, and commit sequence.

## Source-code branches do not define identity

Consider two JSX branches at the same position:

```jsx
function App() {
  const [isHighlighted, setIsHighlighted] =
    React.useState(false);

  return (
    <div>
      {isHighlighted ? (
        <Counter accentColor="rebeccapurple" />
      ) : (
        <Counter />
      )}

      <label>
        <input
          type="checkbox"
          checked={isHighlighted}
          onChange={(event) => {
            setIsHighlighted(
              event.target.checked
            );
          }}
        />
        Highlight the counter
      </label>
    </div>
  );
}
```

Switching branches does not reset `Counter`. In both render results, the first child of the same `<div>` has the same component type and no different key. React preserves its state and updates only the changed prop and DOM style.

React does not use the location of a JSX expression in the function's source code as component identity. It compares the tree returned by the render.

## What preserves or resets state

State is associated with a rendered position, component type, and key:

- The same type and key at the same parent position preserve state.
- Removing that position discards its state.
- Rendering a different type at that position resets the old subtree.
- Changing the key creates a distinct identity and resets the subtree.
- Moving an unkeyed component to another position generally gives it different state.

```jsx
function ProfileEditor({ account }) {
  return (
    <Editor
      key={account.id}
      account={account}
    />
  );
}
```

Changing accounts intentionally gives `Editor` a new identity. Its local form state and DOM are recreated rather than reused for another account.

The official guide to [preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state) covers these rules in depth.

## Practical consequences

1. Do not mutate or attach state to React element objects.
2. Do not define component functions inside another component; each render creates a new function type and can reset the nested component.
3. Use stable keys to express domain identity, not to silence warnings.
4. Change a key only when resetting the whole subtree is the intended behavior.
5. Reason from the returned render tree, not from how many JSX expressions appear in the source.

This model connects list keys, conditional rendering, form resets, and independent component state: React preserves identity in the tree, while elements merely describe what that tree should contain.
