# With styled-components

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/06-with-styled-components

## (Optional lesson)

When we write CSS with styled-components, all of our styles are coupled with a specific component. The `@keyframes` at-rule is meant to be declared globally, though. How do we use `@keyframes` with styled-components?

Happily, the library comes with a utility for this!

We can import `keyframes` from the styled-components package, and use it like so:

```jsx
import styled, { keyframes } from 'styled-components';

function App() {
  return <FloatingCircle />;
}

const float = keyframes`
  from {
    transform: translateY(10px);
  }
  to {
    transform: translateY(-10px);
  }
`;

const FloatingCircle = styled.div`
  animation: ${float} 1000ms infinite alternate ease-in-out;
`;
```

The `keyframes` function is called using tagged template literals, just like the `styled` helper functions.

To apply our animation, we interpolate it within the styles for a specific component.

This is a good thing! While it might seem like this is a pointless bit of added friction, it comes with a terrific advantage: **it removes the possibility for naming conflicts.**

In vanilla CSS, `@keyframes` definitions are global. If we create a keyframe animation called `fadeIn`, any component anywhere in our application can use this animation. If another developer on our team also decides to name their animation `fadeIn`, one of the animations will overwrite the other.

In styled-components, each animation is given a unique, random name, just like the component classes! Under the hood, this `float` animation might actually be named `exvRVV` or `BozTiK`.

Beyond this one difference, keyframe animations created in styled-components function exactly like `@keyframes` statements written in vanilla CSS.

Learn more in the [styled-components documentation](https://styled-components.com/docs/api#keyframes).
