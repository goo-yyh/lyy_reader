# Global Styles

Most styled-components rules belong to one generated component class. Some styles, however, intentionally apply to the whole document: a reset, root design tokens, font faces, and baseline rules for native elements.

styled-components provides `createGlobalStyle` for this purpose:

```jsx
// GlobalStyles.js
import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html {
    color-scheme: light;
    font-family: system-ui, sans-serif;
  }

  body {
    margin: 0;
    background-color: hsl(0deg 0% 95%);
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
  }
`;

export default GlobalStyles;
```

`createGlobalStyle` uses the same tagged-template syntax as `styled`, but returns a component whose rules are not scoped to a generated class. Render it once near the application root:

```jsx
// App.js
import GlobalStyles from '../GlobalStyles';

function App() {
  return (
    <>
      <GlobalStyles />
      <Router>
        {/* The application */}
      </Router>
    </>
  );
}

export default App;
```

Mounting the component inserts its rules into the managed stylesheet. Keeping it in a stable top-level location makes the global layer easy to find and prevents route-level code from repeatedly adding and removing baseline styles.

## What belongs globally

Good candidates include:

- `box-sizing` normalization;
- default body margin, background, text color, and font;
- `@font-face` declarations;
- root custom properties used as design tokens;
- form-control font inheritance;
- carefully chosen defaults for media and typographic elements.

Component-specific layout, spacing, colors, and interaction states should remain with the component. A global selector such as `.card h2` silently couples unrelated markup; a local styled component makes that ownership explicit.

## Keep the baseline conservative

A reset should remove inconsistent browser defaults without erasing useful behavior. In particular:

- preserve visible keyboard focus;
- do not remove list markers unless the component supplies an equivalent cue;
- keep semantic elements usable before JavaScript runs;
- test form controls across browsers and operating systems;
- document any global rule that intentionally changes native behavior.
