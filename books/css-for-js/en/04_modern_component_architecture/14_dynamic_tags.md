# Dynamic tags

Source: https://courses.joshwcomeau.com/css-for-js/03-components/13-link-button

In this lesson, we'll see how to use the polymorphic `as` prop to dynamically change the tag that styled-components renders.

> Video skipped.

Here's our solution, from the video:

Here's another quick example, this time using React Router's `Link` instead of a plain anchor:

```jsx
import { Link } from 'react-router-dom';

function Button({ href, children }) {
  return (
    <Wrapper to={href} as={href ? Link : 'button'}>
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.button`
  /* styles */
`;

render(<Button href="/">Hello</Button>);
```

Learn more by reading the [styled-components documentation](https://styled-components.com/docs/api#as-polymorphic-prop).
