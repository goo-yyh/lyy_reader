# Global Styles

Source: https://courses.joshwcomeau.com/css-for-js/03-components/07-global-styles

With styled-components, the styles we write are indelibly bound to the elements created. In a component-driven framework like React, this is exactly what you want, most of the time.

But what about global styles? Things like CSS resets, and some baseline styles for native HTML elements?

styled-components has a specific API for creating global styles:

```jsx
// GlobalStyles.js
import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html {
    font-size: 1.125rem;
  }

  body {
    background-color: hsl(0deg 0% 95%);
  }
`;

export default GlobalStyles;
```

This API is remarkably similar to the `styled` helpers we've seen so far: it's called using a tagged template literal, and it returns a component we can render in our app:

```jsx
// App.js
import GlobalStyles from '../GlobalStyles';

function App() {
  return (
    <Wrapper>
      <Router>
        {/* An entire app here! */}
      </Router>

      <GlobalStyles />
    </Wrapper>
  )
}

export default App;
```

When the `GlobalStyles` component is rendered, it will inject all of its CSS into the `<head>` of the document, applying those styles.

It doesn't really matter where you render this component; there is no significant advantage to putting it above or below the rest of your app's content. I normally include it in my top-level `App` component, so that I know it's *always* being rendered, and I put it below the rest of the JSX in that component so that it's out of the way.

## Global style patterns

Let's talk about when and how to take advantage of global styles!

> Video skipped.

> Updated: my global styles
>
> You can see the baseline set of global styles I personally use in new projects over on my blog:
>
> - A Modern CSS Reset
