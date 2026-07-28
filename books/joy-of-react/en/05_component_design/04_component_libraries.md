# Component Libraries and Design Systems

A component library is a collection of reusable interface building blocks: buttons, form controls, dialogs, date pickers, navigation patterns, and more. It may be built for one product, shared across an organization, or maintained as a public package.

There is no universal rule that first-party components are always better than third-party components. The right choice depends on product requirements, design constraints, accessibility expertise, delivery speed, and the team's ability to maintain the result.

## Styled component suites

Libraries such as [Material UI](https://mui.com/) provide a broad set of components with an established visual language and theming system.

![Screenshot of the Material UI homepage](../../images/05_component_design_04_01_screenshot_of_the_material_ui_homepage.png)

They can be a strong choice when:

- their design language is acceptable or can be themed without fighting the product;
- the team needs a large set of mature components quickly;
- consistency matters more than unique visual implementation;
- the package's runtime, rendering, and upgrade constraints fit the application.

They become costly when a product repeatedly overrides internal structure or styling to create a substantially different system. Evaluate real representative screens before committing, not only isolated button demos.

## First-party libraries

Organizations often implement their own library from a product-specific design system. Examples include DigitalOcean's [Walrus](https://www.digitalocean.com/blog/introducing-walrus-digitaloceans-reimagined-design) and Khan Academy's [Wonder Blocks](https://khan.github.io/wonder-blocks/).

![Screenshot of the Wonder Blocks homepage](../../images/05_component_design_04_02_screenshot_of_the_wonder_blocks_homepage.png)

A first-party library provides precise control, but the organization now owns:

- accessible interaction and keyboard behavior;
- browser and device testing;
- documentation, examples, and migration guidance;
- versioning and release processes;
- maintenance when platform or React behavior changes.

Building everything from scratch is not automatically safer.

## Design systems are broader than code

A design system records shared decisions about how a product communicates and behaves. It usually includes:

- design tokens such as color, typography, spacing, motion, and elevation;
- component anatomy, states, and variants;
- interaction and accessibility requirements;
- content guidelines and usage patterns;
- governance for proposing, reviewing, and deprecating changes.

The component library is one implementation of that system. Figma assets, written guidance, lint rules, tests, and product examples may be equally important.

## Unstyled and headless primitives

Libraries such as [Radix Primitives](https://www.radix-ui.com/) provide behavior and accessibility foundations while leaving most visual styling to the application. They can reduce the risk of reimplementing dialogs, popovers, menus, and focus management without imposing a full brand.

“Accessible by default” is a starting point, not a substitute for testing. Composition, labels, content, styling, and application state can still break the result. Use the [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/) to understand the expected semantics and keyboard interactions, and test with real browsers, keyboards, and assistive technology.

## Where the code should live

Start with the least organizational complexity that meets current needs:

```text
src/
├── components/
│   ├── primitives/
│   └── patterns/
└── features/
```

- **Primitives** are generic building blocks such as `Button` and `TextInput`.
- **Patterns** combine primitives into reusable product-neutral interactions.
- **Features** contain application data, workflows, and feature-specific compositions.

Related private subcomponents can stay beside their owner instead of becoming globally discoverable.

Extract a separate package or repository when multiple applications truly need independent versioning, releases, and documentation. Premature extraction adds publishing, dependency, and migration overhead without creating reuse by itself.

## A practical evaluation checklist

Before adopting or building a component library, test:

1. semantics, keyboard support, focus behavior, and screen-reader output;
2. theming and styling against representative product designs;
3. server rendering, hydration, and React version compatibility;
4. bundle cost and tree-shaking in the actual build;
5. API consistency, TypeScript quality, and documentation;
6. maintenance activity, upgrade path, and ownership.

The best component library is not the one with the most components. It is the one whose contracts match the product and whose maintenance model the team can sustain.
