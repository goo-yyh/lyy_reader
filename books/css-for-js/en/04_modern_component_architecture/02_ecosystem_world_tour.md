# Ecosystem World Tour

Modern JavaScript applications can choose from many styling strategies. They differ mainly in where styles are authored, when CSS is generated, how selectors are scoped, and whether JavaScript is required at runtime.

No option is universally best. Evaluate a tool against the needs of the project:

- Does it scope styles by default?
- Can styles live near the component that owns them?
- Does it support design tokens and dynamic variants?
- Is CSS produced at build time or in the browser?
- How does it behave with server rendering and React Server Components?
- Can the team debug, test, and remove styles confidently?

## Vanilla CSS

Vanilla CSS means writing regular `.css` files without a component-specific abstraction. Modern CSS includes custom properties, nesting, cascade layers, container queries, and many features that once required preprocessors.

**Strengths**

- No library API to learn and no styling runtime to ship.
- Works with every framework and with no framework at all.
- Uses the platform directly, so browser developer tools show the final rules without an abstraction layer.
- CSS custom properties can change at runtime and participate in the cascade.

**Trade-offs**

- Selectors are global unless the project introduces a scoping strategy.
- Naming conventions such as BEM reduce collisions but rely on consistent human discipline.
- Colocation and dead-style removal require project conventions or build-tool support.
- Sharing values with JavaScript usually requires CSS custom properties, generated files, or another explicit bridge.

Vanilla CSS is a strong choice when the project is small, the stylesheet architecture is disciplined, or the framework already provides an effective scoping mechanism.

## Sass and Less

[Sass](https://sass-lang.com/) and [Less](https://lesscss.org/) are preprocessors: they add syntax and compile it to regular CSS during the build.

```scss
$font-stack: Helvetica, sans-serif;
$primary-color: #333;

.wrapper {
  font-family: $font-stack;

  h1 {
    font-size: 2rem;
    color: $primary-color;
  }
}
```

Their features include variables, mixins, functions, loops, and nesting. They remain useful for generating repetitive static CSS or maintaining an established codebase.

**Strengths**

- Powerful build-time composition and code generation.
- Familiar CSS-like syntax.
- Mature ecosystems and broad editor support.

**Trade-offs**

- The generated selectors are still global unless Sass or Less is combined with a scoping system such as CSS Modules.
- Preprocessor variables exist only during compilation. Unlike CSS custom properties, they cannot react to DOM state, inheritance, or runtime theme changes.
- A build step and its configuration become part of the project's maintenance surface.
- Native CSS now overlaps with many preprocessor features, so teams should avoid adding an abstraction when the platform already solves the problem.

## CSS Modules

[CSS Modules](https://github.com/css-modules/css-modules) lets a JavaScript module import a CSS file and refer to locally scoped class names. It is a build-tool convention, not a native browser feature.

```css
/* App.module.css */
.wrapper {
  background-color: gray;
  min-height: 200px;
}

@media (min-width: 1025px) {
  .wrapper {
    font-size: 1.25rem;
  }
}
```

```jsx
// App.js
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.wrapper}>
      Hello World!
    </div>
  );
}
```

At build time, `.wrapper` becomes a generated class such as `.wrapper_abc123`, so another module can safely use the same local name.

**Strengths**

- Local scoping prevents most naming collisions.
- Styles remain ordinary CSS and work with media queries, selectors, and the full cascade.
- The import creates an explicit dependency between a component and its stylesheet.
- It can be combined with [PostCSS](https://postcss.org/) for transformations such as vendor prefixing.

**Trade-offs**

- Markup and styles usually live in separate files.
- Dynamic variants still need class switching, data attributes, inline custom properties, or another bridge from JavaScript.
- CSS Modules supplies scoping, not a complete design-token or component-variant system.

## Single-file components

Vue and Svelte can colocate markup, behavior, and scoped CSS in one component file:

```html
<!-- Hello.vue -->
<template>
  <p>Hello World</p>
</template>

<style scoped>
  p {
    background-color: gray;
    min-height: 200px;
  }

  @media (min-width: 1025px) {
    p {
      font-size: 1.25rem;
    }
  }
</style>
```

This approach offers the familiarity of CSS Modules with first-party framework integration. Scoping is automatic, and the component's markup and styles are easy to inspect together. The main trade-off is portability: the syntax and runtime behavior belong to the framework. Each framework also provides its own way to pass state into styles, such as [Vue's `v-bind()` in CSS](https://vuejs.org/api/sfc-css-features.html#v-bind-in-css).

## styled-components

[styled-components](https://styled-components.com/) is a CSS-in-JS library for React. A styled definition produces a React component with a generated class name:

```jsx
import styled from 'styled-components';

function App() {
  return (
    <Wrapper>
      Hello World!
    </Wrapper>
  );
}

const Wrapper = styled.div`
  background-color: gray;
  min-height: 200px;

  @media (min-width: 1025px) {
    font-size: 1.25rem;
  }
`;
```

**Strengths**

- Styles are scoped and colocated with the component that owns them.
- Template literals contain real CSS, including selectors, media queries, and custom properties.
- Props can select variants or feed values into styles.
- The library provides helpers for global styles, keyframes, themes, and server rendering.
- Current releases support [React Server Components](https://styled-components.com/docs/advanced#react-server-components).

**Trade-offs**

- The library adds a runtime and generated style management to the application.
- Server rendering requires the library's supported integration so class names and styles hydrate consistently.
- A styled component can hide the underlying HTML element, so semantic markup still requires deliberate review.
- Highly dynamic interpolations can generate many distinct rules; discrete variants are often better expressed with static selectors or data attributes.

The phrase “CSS-in-JS” describes the delivery mechanism, not the language being written. The template still contains CSS; JavaScript creates, selects, and attaches the resulting rules.

## Emotion

[Emotion](https://emotion.sh/docs/introduction) offers component styling and a lower-level `css` API. Its architectural trade-offs are similar to styled-components:

- local scoping, colocation, theming, and prop-driven variants;
- a runtime unless a build-time integration extracts the styles;
- framework-specific APIs for the most ergonomic component patterns;
- server-rendering configuration that must match the application framework.

Choose between Emotion and styled-components based on the API, framework integration, and existing ecosystem in the project rather than small bundle-size comparisons that change between releases.

## Tailwind CSS

[Tailwind CSS](https://tailwindcss.com/) is a utility-first framework. Short classes encode individual declarations:

```html
<div class="relative z-10 max-w-screen-lg mx-auto">
  Hello World
</div>
```

The classes correspond to CSS like this:

```css
position: relative;
z-index: 10;
max-width: 1024px;
margin-left: auto;
margin-right: auto;
```

Tailwind scans source files and generates CSS for the utility classes it detects. This keeps output focused on used utilities, but it also means dynamically assembled fragments such as `` `bg-${color}-600` `` cannot be discovered reliably. Map variants to complete class-name strings instead.

**Strengths**

- Utilities are globally reusable but narrowly scoped to one declaration or design token.
- A shared spacing, color, and typography scale encourages design-system consistency.
- Responsive and state variants are expressed directly in markup.
- It works across many frameworks and generates static CSS.

**Trade-offs**

- Markup can become visually dense when an element needs many utilities.
- The team must learn Tailwind's vocabulary and configuration model.
- Complex selectors or highly custom effects may be clearer in a dedicated CSS rule.
- Repeated utility groups should be managed with components or documented abstractions, not copied indefinitely.

## Build-time CSS-in-JS

Build-time tools aim to preserve the colocation and typed APIs of CSS-in-JS without generating styles in the browser.

[Linaria](https://linaria.dev/) statically extracts styles into CSS files:

**Strengths**

- No styling runtime in the browser.
- Generated CSS can be cached and loaded like ordinary stylesheets.
- The API remains close to styled-components.

**Trade-offs**

- Values must be statically analyzable; truly runtime-dependent values need CSS custom properties or inline styles.
- Compiler and framework integration can be more complex than a runtime library.
- Some styled-components patterns cannot be extracted safely.

Other tools explore related trade-offs:

- [Panda CSS](https://panda-css.com/) statically analyzes source code and generates atomic utilities and typed recipes.
- [Pigment CSS](https://mui.com/material-ui/migration/migrating-to-pigment-css/) provides a zero-runtime API designed for component libraries and application code.
- [Next-Yak](https://yak.js.org/) compiles a styled-components-like API for Next.js.

These tools differ in what their compilers can analyze, how they express variants, and which frameworks they support. Verify those constraints against the actual application before committing to one.

## Choosing a strategy

Start with project constraints rather than popularity:

1. Prefer local scoping for component-heavy applications.
2. Choose build-time output when minimal client-side JavaScript and predictable server rendering are priorities.
3. Choose a runtime library when dynamic composition and its component API justify the runtime cost.
4. Choose utility classes when the team values a constrained design system and is comfortable expressing styles in markup.
5. Keep platform CSS knowledge central. Every option eventually produces CSS, so the cascade, inheritance, layout, and accessibility rules still apply.

The tool affects ergonomics and architecture, but it does not replace sound CSS. A well-understood, consistently applied strategy is more valuable than chasing whichever library is newest.
