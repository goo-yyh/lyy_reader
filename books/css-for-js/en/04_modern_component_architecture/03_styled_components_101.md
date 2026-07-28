# styled-components 101

styled-components turns a style definition into a React component:

```jsx
const Button = styled.button`
  font-size: 2rem;
`;
```

The syntax relies on [tagged template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates). `styled.button` acts as a tag function: JavaScript passes it the template's static text and any interpolated values. The library turns that information into CSS and returns a component that attaches the generated class name.

## Nested selectors

styled-components processes CSS with [Stylis](https://stylis.js.org/), which supports nesting. Inside a styled definition, `&` represents the generated class:

```jsx
const Button = styled.button`
  display: flex;

  &:hover {
    color: red;
  }
`;
```

The output is conceptually equivalent to:

```css
.abc123 {
  display: flex;
}

.abc123:hover {
  color: red;
}
```

`&` is a placeholder for the current selector, so it also works with selectors such as `&:first-of-type`, `&[aria-pressed='true']`, and `&::before`.

Native CSS now supports [CSS nesting](https://www.w3.org/TR/css-nesting-1/), including the `&` nesting selector. styled-components still performs its own processing because it must generate and attach component class names. In styled-components v6, automatic vendor prefixing is disabled by default; enable it with `StyleSheetManager` only when the project's browser-support policy requires legacy prefixes.

## Names and semantics

JavaScript component names do not need to be globally unique. Many files can define a local component named `Wrapper`; styled-components generates distinct class names for each definition.

The `styled` object exposes helpers for HTML and SVG elements, including `styled.div`, `styled.a`, `styled.cite`, and `styled.canvas`. Choosing the right underlying element still matters. Styling an element does not change its semantics, keyboard behavior, or accessibility contract.

## A worked example

The following component uses semantic quote markup while keeping its styles local:

```jsx
import styled from 'styled-components';

export function Quote({ children, author }) {
  return (
    <Wrapper>
      <blockquote>{children}</blockquote>
      <cite>{author}</cite>
    </Wrapper>
  );
}

const Wrapper = styled.figure`
  margin: 2rem 0;
  padding-left: 1.25rem;
  border-left: 4px solid hsl(250deg 60% 60%);

  blockquote {
    margin: 0;
    font-size: 1.25rem;
  }

  cite {
    display: block;
    margin-top: 0.75rem;
    color: hsl(0deg 0% 35%);
  }

  &::before {
    content: '“';
    font-size: 3rem;
    line-height: 0;
  }
`;
```

The nested `blockquote` and `cite` selectors are scoped beneath `Wrapper`. The `&::before` selector targets a pseudo-element on the generated wrapper class itself.

Use two colons for pseudo-elements, such as `::before` and `::placeholder`. Some historical pseudo-elements accept the older single-colon form, but the double-colon form is consistent with the specification and works for newer pseudo-elements.

For more detail on quote semantics, see the [CSS-Tricks guide to quotations, citations, and blockquotes](https://css-tricks.com/quoting-in-html-quotations-citations-and-blockquotes/).

## The `css` prop

styled-components also supports a `css` prop when the required compiler transform is configured:

```jsx
const Title = ({ id, children }) => {
  return (
    <h1
      id={id}
      css={`
        font-size: 2rem;
        font-weight: bold;
      `}
    >
      {children}
    </h1>
  );
};
```

Unlike React's `style` prop, the `css` prop can express selectors, pseudo-classes, and media queries because it produces a generated CSS rule rather than an inline `style` attribute.

The trade-off is readability: colocating a small rule can be convenient, but large blocks make JSX harder to scan. Use a named styled component when the style has its own variants, semantics, or reuse value.

See the styled-components documentation for the [`css` prop](https://styled-components.com/docs/api#css-prop) for the compiler requirements and current API details.
