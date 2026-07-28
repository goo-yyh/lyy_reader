# Exercise: A Polymorphic List

Build a `List` component that can render either an unordered list (`<ul>`) or an ordered list (`<ol>`).

Start with a component that always renders an unordered list:

```jsx
import styles from './List.module.css';

function List({
  children,
  ...listProps
}) {
  return (
    <ul
      {...listProps}
      className={styles.list}
    >
      {children}
    </ul>
  );
}

export default List;
```

## Requirements

- Support an `as` prop with exactly two valid values: `'ul'` and `'ol'`.
- Default to `'ul'`.
- Reject unsupported element types at runtime in JavaScript.
- Delegate native list attributes and events.
- Preserve the built-in CSS class while accepting an additional `className`.
- In React 19, pass a ref to the selected native list element.
- Keep list semantics intact: direct content should be list items.

## Solution

```jsx
import styles from './List.module.css';

const VALID_TAGS = new Set(['ul', 'ol']);

function List({
  ref,
  as: Tag = 'ul',
  className = '',
  children,
  ...listProps
}) {
  if (!VALID_TAGS.has(Tag)) {
    throw new Error(
      `Invalid List element "${Tag}". ` +
      'Expected "ul" or "ol".'
    );
  }

  const appliedClassName = [
    styles.list,
    className,
  ].filter(Boolean).join(' ');

  return (
    <Tag
      {...listProps}
      ref={ref}
      className={appliedClassName}
    >
      {children}
    </Tag>
  );
}

export default List;
```

Object destructuring reads the `as` prop and renames it to the capitalized `Tag` variable. Capitalization tells JSX to evaluate the variable instead of producing a literal `<tag>` element.

The allowlist prevents the component from rendering elements that do not match its list-specific contract. Native props remain delegated, while `className` and `ref` are handled explicitly.

```jsx
function Instructions() {
  return (
    <section>
      <List aria-label="Required tools">
        <li>Text editor</li>
        <li>Web browser</li>
      </List>

      <List
        as="ol"
        aria-label="Setup steps"
        className="setup-steps"
      >
        <li>Install dependencies</li>
        <li>Start the development server</li>
        <li>Open the application</li>
      </List>
    </section>
  );
}
```

CSS may change markers and layout, but the rendered `<ul>`, `<ol>`, and `<li>` elements continue to communicate list structure to browsers and assistive technology.

## TypeScript variants

A discriminated union can connect each `as` value to its native props and ref:

```tsx
type UnorderedListProps =
  React.ComponentPropsWithRef<'ul'> & {
    as?: 'ul';
  };

type OrderedListProps =
  React.ComponentPropsWithRef<'ol'> & {
    as: 'ol';
  };

type ListProps =
  | UnorderedListProps
  | OrderedListProps;
```

This catches unsupported tags at compile time and gives an ordered list an `HTMLOListElement` ref rather than an `HTMLUListElement` ref.

## A narrower alternative

When exactly two variants exist, a boolean can express the same decision with less flexibility:

```jsx
function List({
  ref,
  ordered = false,
  className = '',
  children,
  ...listProps
}) {
  const Tag = ordered ? 'ol' : 'ul';
  const appliedClassName = [
    styles.list,
    className,
  ].filter(Boolean).join(' ');

  return (
    <Tag
      {...listProps}
      ref={ref}
      className={appliedClassName}
    >
      {children}
    </Tag>
  );
}
```

`ordered` is easy to understand for this component and makes invalid element names impossible. The `as` form is more extensible and matches the convention used by many primitive component APIs. Choose the smaller contract that accurately describes the allowed variants.
