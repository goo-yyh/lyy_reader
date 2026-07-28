# Installation and Setup

styled-components is distributed as an [npm package](https://www.npmjs.com/package/styled-components):

```bash
npm install styled-components
```

Then import `styled` wherever a component defines local styles:

```jsx
import styled from 'styled-components';

const Button = styled.button`
  padding: 0.5rem 1rem;
`;
```

## Compiler integration

styled-components works without a compiler plugin, but an integration can improve debugging and server rendering. In development, it can include the file and component name in generated class names.

![Source code before the plugin: all class names are hashes such as NGJNT or cUCqLa](../../images/04_modern_component_architecture_04_01_source_code_before_the_plugin_all_class_names_are_gibberish_like_ngjnt_or_cucqla.png)

![Source code after the plugin: class names include information such as ShoeIndex__Wrapper](../../images/04_modern_component_architecture_04_02_source_code_after_the_plugin_all_class_names_are_semantically_meaningful_like_shoeindex_wrapper.png)

A development class might look like `ShoeIndex__Header-sc-123`, which points back to `Header` in `ShoeIndex`.

For a Babel project, install the official plugin:

```bash
npm install --save-dev babel-plugin-styled-components
```

Then add it to the Babel configuration:

```json
{
  "plugins": [
    [
      "babel-plugin-styled-components",
      {
        "displayName": true,
        "ssr": true
      }
    ]
  ]
}
```

The old `styled-components/macro` import has been removed from current styled-components releases. Use the regular `styled-components` import and configure the Babel or framework integration directly.

Next.js includes an SWC transform, enabled in `next.config.js`:

```js
const nextConfig = {
  compiler: {
    styledComponents: true,
  },
};

module.exports = nextConfig;
```

Always follow the integration guide for the project's actual framework and styled-components major version; build-tool settings are not interchangeable.

## Editor integration

Without editor support, CSS inside a tagged template may be highlighted like an ordinary JavaScript string:

![Code with no CSS syntax highlighting inside a styled-component template](../../images/04_modern_component_architecture_04_03_screenshot_of_a_code_snippet_with_zero_syntax_highlighting_within_the_styled_component_string.png)

An editor extension can provide CSS-aware syntax highlighting:

![CSS syntax highlighting inside a styled-component template](../../images/04_modern_component_architecture_04_04_screenshot_of_a_code_snippet_with_zero_syntax_highlighting_within_the_styled_component_string.png)

It can also provide completion and validation:

![CSS completion inside a styled-component template](../../images/04_modern_component_architecture_04_05_screenshot_of_a_code_snippet_with_zero_syntax_highlighting_within_the_styled_component_string.png)

For VS Code, use the official [`vscode-styled-components` extension](https://marketplace.visualstudio.com/items?itemName=styled-components.vscode-styled-components). The styled-components documentation maintains a broader list of [syntax-highlighting integrations](https://styled-components.com/docs/tooling#syntax-highlighting).

## Server-side rendering

With server-side rendering, the server emits the initial HTML and the CSS required by the rendered components. The page can therefore appear correctly before client-side JavaScript hydrates it.

The server and client must generate matching component identifiers. Use the integration supplied by the framework or the styled-components documentation rather than building a custom style collector unless the framework requires it.

Current styled-components releases also support [React Server Components](https://styled-components.com/docs/advanced#react-server-components). This does not make every client-side API available in a server component: React context is unavailable there, so `ThemeProvider` cannot provide runtime context to server components. Use the documented `createTheme()` approach or CSS custom properties for RSC-compatible theming.

Server rendering, streaming, and Content Security Policy configuration vary by framework. Validate the complete production path—server output, style order, hydration, and navigation—not only the development build.
