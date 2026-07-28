# Component Libraries

A component library is a collection of reusable interface building blocks: buttons, form controls, dialogs, navigation patterns, layout primitives, and other elements that appear across a product.

The library may live inside one application, in a shared package used by several applications, or as an open-source project. Its value does not depend on its size. Even six carefully designed components can:

- keep repeated interactions and visual details consistent;
- encode accessibility requirements once;
- reduce duplicated implementation work;
- make design and engineering vocabulary match;
- provide a deliberate place for tests and documentation.

The goal is not to eliminate product-specific CSS. It is to centralize stable patterns while leaving application teams enough flexibility to compose them.

## Design systems and design tokens

A **design system** is broader than a component library. It connects principles, visual foundations, interaction guidance, reusable design assets, coded components, documentation, and governance.

Design and code often share the same component vocabulary. A designer assembles a mockup from Button, Dialog, and Combobox assets; a developer implements the same concepts with corresponding coded components.

**Design tokens** give shared decisions stable names. Instead of scattering literal values throughout a codebase, define a constrained scale:

```css
:root {
  --font-size-sm: 0.875rem;
  --font-size-md: 1rem;
  --font-size-lg: 1.25rem;

  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;

  --color-accent: hsl(250deg 70% 55%);
}
```

Names communicate intent and make coordinated changes possible. A token should represent a meaningful design decision, not merely rename every arbitrary number.

## CSS remains a core skill

A component library can reduce the amount of CSS an application developer writes for routine controls. It does not make CSS knowledge unnecessary.

Library authors need a particularly strong understanding of the cascade, layout, responsive behavior, browser differences, forced colors, reduced motion, and focus management. Library consumers still need enough knowledge to compose components, diagnose integration bugs, and recognize when an abstraction is being used outside its intended constraints.

Abstractions remove repetition; they do not repeal platform behavior.

## Build or adopt

Before building a primitive from scratch, consider whether a maintained library already solves its difficult behavior. Examples include:

- [Radix Primitives](https://www.radix-ui.com/primitives/);
- [React Aria](https://react-spectrum.adobe.com/react-aria/);
- [Ariakit](https://ariakit.org/);
- [Headless UI](https://headlessui.com/);
- framework-specific libraries such as [Angular Material](https://material.angular.io/).

Headless or unstyled primitives provide behavior and accessibility while allowing a product to supply its own appearance. Fully styled libraries can be faster to adopt but may be harder to align with a distinct visual system.

Evaluate a library with concrete questions:

1. Does keyboard and assistive-technology behavior follow the relevant interaction pattern?
2. Can the markup remain semantic when styles are customized?
3. Are focus, disabled, loading, error, and high-contrast states covered?
4. Can tokens and themes be changed without fighting selector specificity?
5. Does it work with the application's rendering model and framework version?
6. Is the maintenance model acceptable for a long-lived dependency?
7. Can individual components be imported without unnecessary code?

Adopting a primitive does not transfer responsibility for the final product. Test the composed interface with the product's content, styles, routing, forms, and supported devices.
