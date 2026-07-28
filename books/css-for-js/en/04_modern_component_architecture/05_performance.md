# Performance

Performance discussions about CSS-in-JS often collapse several different costs into one vague question: “Is it fast?” A useful evaluation separates at least five concerns:

1. JavaScript transferred, parsed, and executed for the styling runtime.
2. Work required to generate class names and insert CSS rules.
3. Recalculation when dynamic style inputs change.
4. CSS and HTML emitted during server rendering.
5. The effect on real user metrics such as rendering, responsiveness, and memory use.

Measure these costs in the actual application. Library versions, build configuration, rendering strategy, device speed, and the number of dynamic variants can all change the result.

## Bundle cost

A runtime CSS-in-JS library adds JavaScript to the client bundle. The exact size changes between versions and depends on tree shaking, minification, compression, and which APIs are imported. Check the production artifact with a bundle analyzer instead of copying a number from an old comparison.

Transfer size is only part of the cost. JavaScript must also be parsed and executed, while a static stylesheet can be parsed directly by the CSS engine. This distinction matters most on low-end devices and during startup.

The right question is not whether the library is “small” in isolation, but whether its architectural benefits justify its measured share of the application's loading and execution budget.

## Rule generation and insertion

Consider a static styled component:

```jsx
const Button = styled.button`
  color: red;
`;

function App() {
  return <Button>Hello World</Button>;
}
```

The library needs to:

1. associate the style definition with a generated class;
2. insert a rule such as `.button-abc123 { color: red; }` into a stylesheet;
3. render a `<button>` carrying that class.

Static definitions can be cached and reused by every instance. The cost becomes less predictable when interpolations produce many unique values:

```jsx
const Box = styled.div`
  width: ${props => props.$width}px;
`;
```

If hundreds of instances receive different widths, the library may need to create many distinct rules. For unconstrained values, a CSS custom property keeps the rule static:

```jsx
function Box({ width, children }) {
  return (
    <StyledBox style={{ '--box-width': `${width}px` }}>
      {children}
    </StyledBox>
  );
}

const StyledBox = styled.div`
  width: var(--box-width);
`;
```

For a small set of semantic variants, use static selectors:

```jsx
const Button = styled.button`
  &[data-variant='primary'] {
    background: royalblue;
    color: white;
  }
`;
```

These patterns reduce rule churn and make the generated CSS easier to cache.

## Benchmarking responsibly

Synthetic tests can isolate one operation, such as mounting a deeply nested tree of hundreds of styled components:

![A benchmarking tool rendering a very deep tree of styled-components](../../images/04_modern_component_architecture_05_01_screenshot_of_a_benchmarking_tool_showing_a_very_deep_tree_of_styled_components.png)

Such a test is useful for detecting regressions, but it does not predict the experience of a complete product. A realistic benchmark should:

- use a production build;
- run on representative low-end hardware, not only a development workstation;
- include initial navigation, hydration, updates, and route changes;
- compare equivalent visual output and behavior;
- collect browser performance traces and user-centric metrics;
- repeat enough times to account for noise.

Do not infer that one library is universally faster from a single microbenchmark. The slowest part of a real page may instead be data fetching, JavaScript hydration, image decoding, layout, or an unrelated third-party script.

## Server rendering and hydration

With server-side rendering, the server can emit the initial HTML and the CSS required by the rendered styled components. This avoids a flash of unstyled content and lets the browser paint before the full client bundle has executed.

SSR does not remove all client cost. If the page hydrates into an interactive React application, the browser still downloads and executes the relevant JavaScript. The client and server must also agree on class identifiers and style order.

Static generation can provide similar initial-output benefits for pages that do not need per-request rendering. Conversely, a client-rendered application can still be appropriate for an authenticated tool where initial HTML indexing and immediate content display are less important. Choose the rendering architecture based on product requirements rather than treating SSR as a universal performance switch.

Progressive enhancement remains valuable. Use semantic links, buttons, and forms so basic actions work whenever possible before optional client enhancements initialize.

## Practical guidance

- Define styled components at module scope, not during each component render.
- Prefer static rules for discrete variants.
- Use CSS custom properties for frequently changing or high-cardinality values.
- Avoid generating a unique styled-component definition for every list item.
- Profile production builds on representative devices.
- Inspect both JavaScript and generated CSS growth.
- Test server output and hydration together when SSR or RSC is involved.

Runtime CSS-in-JS has a real cost, but the magnitude depends on usage. Treat performance as an engineering budget: measure the application, identify the dominant bottleneck, and optimize the patterns that materially affect users.
