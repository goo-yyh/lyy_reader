# Problems and Solutions

![Modern Component Architecture cover](../../images/04_modern_component_architecture_01_cover.png)

CSS is global by default. In a large application, that can lead to naming collisions, specificity battles, and uncertainty about which rules affect a given element. A maintainable component architecture needs clear answers to two questions:

- Given some markup, where do its styles come from?
- Given a style rule, which elements can it affect?

Modern tooling solves much of this by colocating styles with components and generating scoped class names. The specific library is less important than the underlying principles: styles should have clear ownership, predictable boundaries, and an obvious path from a component to the rules that control it.

## CSS nesting

Preprocessors such as Sass popularized nested styles:

```css
.form {
  border: 1px solid;

  p {
    color: red;
  }
}
```

Browsers now support native CSS nesting, so this is valid CSS without a preprocessor. If a project must support older browsers, a build tool can convert nested rules into flat selectors. Most component-oriented styling tools can perform this transformation.

Nesting can make a rule's relationship to its component clearer, but deep nesting recreates the same specificity and coupling problems found in large global stylesheets. Keep selectors shallow and treat nesting as an organizational tool, not as a substitute for component boundaries.

## Using styled-components as an example

The examples in this module use React and styled-components, but the architectural lessons apply to CSS Modules, other CSS-in-JS libraries, and many build-time styling systems.

In March 2025, styled-components maintainer Evan Jacobs announced that the project was entering [maintenance mode](https://opencollective.com/styled-components/updates/thank-you). Maintenance mode means the project prioritizes stability rather than rapid expansion; it does not mean the package is abandoned. The project has continued to receive compatibility improvements, including [React Server Components support](https://styled-components.com/docs/advanced#react-server-components).

The important ideas are not tied to one package:

- colocate a component with the styles it owns;
- prevent unrelated components from accidentally overriding one another;
- keep dynamic styling explicit;
- provide deliberate escape hatches for global defaults and integration points.

## Global and inherited styles

Strong component boundaries do not eliminate CSS inheritance. Consider this example:

```jsx
function App() {
  return (
    <div style={{ color: 'red' }}>
      <Kid />
    </div>
  )
}

function Kid() {
  return <p>Hello world</p>
}
```

`Kid` declares no styles, but its text is red because `color` is inherited. This is a controlled form of style propagation rather than an unexpected selector collision:

1. An explicitly declared value on `Kid` overrides the inherited value because inherited styles have no selector specificity.
2. Only a limited group of properties inherit by default, mostly typography-related properties such as `color` and `font-family`. Layout properties such as `padding` and `border` do not inherit.
3. Inheritance is usually desirable for text. A `<strong>` or `<em>` inside a paragraph should normally use the paragraph's font and color without redeclaring them.
4. Browser developer tools show which ancestor supplied an inherited value, so the source remains traceable.

Global styles should follow the same principle. Use them for low-specificity baseline defaults, then let each component explicitly own the rules that define its appearance and layout.
