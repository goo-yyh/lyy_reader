# Dynamic Tags

The polymorphic `as` prop changes the element or component rendered by a styled component while preserving its styles.

```jsx
const Action = styled.button`
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.625rem 1rem;
  border-radius: 0.375rem;
  background: royalblue;
  color: white;
`;

function Example() {
  return (
    <>
      <Action type="button">
        Save changes
      </Action>

      <Action as="a" href="/documentation">
        Read documentation
      </Action>
    </>
  );
}
```

The first `Action` renders a `<button>`; the second renders an `<a>`. Both receive the same generated class.

## Rendering a router link

`as` can also receive a React component:

```jsx
import { Link } from 'react-router-dom';

function NavigationAction() {
  return (
    <Action as={Link} to="/settings">
      Open settings
    </Action>
  );
}
```

`to` belongs to React Router's `Link`, while `href` belongs to a native anchor. A reusable polymorphic component must forward the props required by the selected target.

## Preserve semantics

Polymorphism is a styling convenience, not permission to treat links and buttons as interchangeable:

- use a button for an action such as submitting, opening, or toggling;
- use a link for navigation to another URL;
- do not attach `disabled` to an anchor and assume button behavior;
- do not remove native keyboard behavior and recreate it with a clickable `<div>`;
- ensure the selected target supports every prop being forwarded.

If the alternatives need substantially different behavior, create separate `Button` and `Link` components that share a style fragment instead of hiding the difference behind one complicated API.

See the styled-components documentation for the [`as` polymorphic prop](https://styled-components.com/docs/api#as-polymorphic-prop).
