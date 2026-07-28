# Dynamic Styles

Application state often changes a component's appearance. With styled-components, there are three common ways to pass dynamic values into CSS:

1. React's `style` prop;
2. styled-components interpolation functions;
3. CSS custom properties.

Choose the narrowest tool that expresses the requirement clearly.

## Inline styles

React's `style` prop accepts a JavaScript object:

```jsx
function Button({ color, onClick, children }) {
  return (
    <Wrapper
      onClick={onClick}
      style={{ color }}
    >
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.button`
  padding: 16px 24px;
`;
```

Inline styles are useful for values that are naturally computed per element, such as coordinates, dimensions, or a single user-selected color. They have important limits:

- they express declarations only, not selectors or `@media` rules;
- they cannot define `:hover`, `:focus-visible`, or pseudo-elements;
- a large style object separates related rules between JSX and the styled definition;
- inline declarations have high cascade priority and can be awkward to override.

### camelCase property names

JavaScript style objects use camelCase property names:

```jsx
<a
  style={{
    borderRadius: '8px',
    textDecoration: 'none',
    WebkitFontSmoothing: 'antialiased',
  }}
>
  Hello
</a>
```

This convention belongs to the DOM style API, not only to React:

```js
const anchor = document.querySelector('a');

console.log(anchor.style.borderRadius);
anchor.style.borderRadius = '16px';
```

## Interpolation functions

styled-components can calculate part of a rule from component props:

```jsx
function Button({ color, onClick, children }) {
  return (
    <Wrapper
      onClick={onClick}
      $color={color}
    >
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.button`
  color: ${props => props.$color};
  padding: 16px 24px;
`;
```

The `$color` name is a **transient prop**. styled-components uses it while calculating styles but does not forward it to the underlying `<button>`, avoiding an invalid DOM attribute.

Interpolation functions can select entire blocks as well as individual values:

```jsx
import styled, { css } from 'styled-components';

const Button = styled.button`
  ${props => props.$compact && css`
    padding: 4px 8px;
    font-size: 0.875rem;
  `}
`;
```

Use interpolation for a small number of semantic variants or when the selected CSS structure really changes. Avoid feeding unbounded values into interpolations for large lists, because each distinct result can create a distinct generated rule.

## CSS custom properties

CSS custom properties provide a clean bridge between JavaScript values and static CSS:

```jsx
function Button({ color, onClick, children }) {
  return (
    <Wrapper
      onClick={onClick}
      style={{ '--button-color': color }}
    >
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.button`
  color: var(--button-color);
  padding: 16px 24px;

  &:hover {
    color: color-mix(
      in oklab,
      var(--button-color),
      black 20%
    );
  }
`;
```

The custom property name begins with two hyphens. It must be quoted as an object key because `--button-color` is not a valid bare JavaScript identifier.

Custom properties inherit, participate in the cascade, and can be read from selectors and media-query blocks. They can supply values inside a media query, but they cannot replace the query condition itself—for example, `@media (min-width: var(--breakpoint))` is not valid.

Use custom properties for high-cardinality or frequently changing values when the surrounding CSS structure stays static.

## Media queries

Media queries can be written directly inside a styled component:

```jsx
const Wrapper = styled.button`
  color: black;

  @media (min-width: 1200px) {
    color: red;
  }
`;
```

The declarations inside the `@media` block apply to the generated `Wrapper` class. Nested child selectors can be added when the responsive rule targets a descendant.

## A practical decision rule

- Use static CSS or data-attribute selectors for fixed variants.
- Use interpolation when props select meaningfully different rule blocks.
- Use a custom property when JavaScript supplies a value to otherwise static CSS.
- Use the `style` prop for one-off element values that do not need selectors, responsive rules, or reuse.

Whichever approach you choose, keep visual state derived from the same source of truth as behavioral state. A disabled button, for example, should use the real `disabled` attribute and style `&:disabled`, rather than maintaining an unrelated styling-only prop.
