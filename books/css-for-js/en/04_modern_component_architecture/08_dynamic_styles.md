# Dynamic Styles

Source: https://courses.joshwcomeau.com/css-for-js/03-components/08-dynamic-styles

One of the great things about using a tool like styled-components is that it allows us to dynamically alter our styles based on our application state. In this lesson, we'll look at some options for how to manage dynamic styles with styled-components.

> Video skipped.

**Correction:** In the video, I use the term “back ticks” when I meant “dashes”, to describe the characters at the start of CSS variables (`--hover-color`). Sorry for the confusion!

In this video, we saw 3 different approaches for managing dynamic styles. They're summarized below:

## Inline styles

```jsx
const Button = ({ color, onClick, children }) => {
  return (
    <Wrapper onClick={onClick} style={{ color }}>
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.button`
  color: black;
  padding: 16px 24px;
`;
```

Inline styles are quick and easy to add, but they carry two significant disadvantages:

1. They make it harder to understand what's going on by "splitting up" where the CSS definitions live
2. They aren't compatible with media queries, pseudo-classes, and any CSS that isn't straight-up property/value.

### Camel-case properties

When setting properties in JavaScript, we use “camelCase” versions of property names:

```jsx
<a
  style={{
    // Instead of `border-radius`:
    borderRadius: '8px',
    // Instead of `text-decoration`:
    textDecoration: 'none',
    // Instead of '-webkit-font-smoothing':
    WebkitFontSmoothing: 'antialiased',
  }}
>
  Hello
</a>
```

**This isn't React-specific!** This is how styles are written and read in vanilla JavaScript as well:

```js
const anchor = document.querySelector('a');

console.log(anchor.style.borderRadius); // 8px;

anchor.style.borderRadius = '16px';
console.log(anchor.style.borderRadius); // 16px;
```

## Interpolation functions

The official styled-components way of managing dynamic styles is to use [interpolation functions](https://styled-components.com/docs/basics#adapting-based-on-props):

```jsx
const Button = ({ color, onClick, children }) => {
  return (
    <Wrapper onClick={onClick} color={color}>
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.button`
  color: ${props => props.color};
  padding: 16px 24px;
`;
```

This API leverages tagged template literals. If you're curious about how this all works, MDN has some [great documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates) on the subject.

## CSS Variables

Finally, we can solve this problem using CSS Variables (AKA CSS Custom Properties):

```jsx
const Button = ({ color, onClick, children }) => {
  return (
    <Wrapper onClick={onClick} style={{ '--color': color }}>
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.button`
  color: var(--color);
  padding: 16px 24px;
`;
```

CSS Variables are really pretty neat, and we'll learn more about them later on in the course.

This method offers a great developer experience — it's quick and easy to add new styles, it feels lower-friction than using styled-components interpolations.

That said, they're a bit less flexible; they can only be used to provide property values, which can be limiting when it comes to media queries.

One important note I neglected to mention in the video: [CSS Variables aren't supported in Internet Explorer](https://caniuse.com/css-variables). If you need to support IE, you should use styled-components interpolations instead.

## Media queries

We haven't touched on media queries in styled-components yet! We'll learn much more about them in future modules, but here's a quick example for those curious:

```jsx
const Wrapper = styled.button`
  color: black;

  @media (min-width: 1200px) {
    color: red;
  }
`
```

Note that you *don't* need to nest the selector within the `@media` tag, the way you do with vanilla CSS. This is done to make life easier for us.
