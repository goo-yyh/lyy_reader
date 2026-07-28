# Escape Hatches

Reusable components work best when their default API covers common product needs without exposing every CSS property. Real applications still produce exceptions, so a component library also needs deliberate escape hatches.

The key question is whether a new requirement represents a reusable product concept or a one-off presentation.

## Add a semantic variant

Suppose an account-deletion confirmation needs a destructive button:

![A confirmation prompt using a red destructive button](../../images/04_modern_component_architecture_15_01_a_prompt_using_our_button_component_except_it_s_red.png)

The existing specification only includes the standard button:

![Figma specification for the standard Button component](../../images/04_modern_component_architecture_15_02_the_figma_specification_for_our_button_component.png)

Destructive actions are likely to appear again, so they deserve a semantic variant:

```jsx
<Button tone="danger">
  Delete account
</Button>
```

`danger` describes intent rather than a literal color. The component can decide how to express that intent across themes, forced-colors mode, or a future redesign.

Do not add every imaginable status in advance. Add a public option when there is evidence that it represents a recurring product concept. Each prop expands the component's combinations, documentation, tests, and compatibility obligations.

Color must not carry the message alone. The text “Delete account”, confirmation copy, and any warning icon should communicate the consequence even if the red styling is unavailable or indistinguishable.

## Compose a one-off variant

Now suppose a temporary Halloween page needs an orange button with a decorative font:

![A spooky orange-and-black button with a dripping display font](../../images/04_modern_component_architecture_15_03_a_spooky_button_with_orange_and_black_colors_and_a_wet_dripping_font.png)

Adding `tone="spooky"` to the shared API would encode a campaign-specific exception in a general component. Compose a local variant instead:

```jsx
/* components/SpookyButton.js */
import styled from 'styled-components';
import Button from './Button';

const SpookyButton = styled(Button)`
  background-color: orange;
  color: black;
  font-family: 'Spooky Halloween Font';
`;

export default SpookyButton;
```

For `styled(Button)` to work, the custom `Button` must forward the generated `className` to the element that should receive the styles:

```jsx
function Button({
  className,
  type = 'button',
  children,
  ...delegated
}) {
  return (
    <ButtonRoot
      {...delegated}
      className={className}
      type={type}
    >
      {children}
    </ButtonRoot>
  );
}
```

Usage remains explicit:

```jsx
function HalloweenPage() {
  return (
    <SpookyButton>
      Sign up… if you dare!
    </SpookyButton>
  );
}
```

The rendered button receives the base and composed classes:

```html
<button class="base-abc123 spooky-def456">
  Sign up… if you dare!
</button>
```

The extension rule can override base declarations with the same specificity because styled-components controls the generated stylesheet order. If an override requires repeated specificity tricks, the base component probably needs a clearer variant or token boundary.

## Design escape hatches deliberately

Forwarding `className` creates a general styling escape hatch. Forwarding native props through `...delegated` creates a behavioral and accessibility escape hatch for attributes such as `aria-*`, `name`, `form`, and event handlers.

A good reusable component follows this principle:

> Make the supported path easy, and exceptional customization possible but explicit.

Common choices, in increasing order of freedom, are:

1. a documented semantic prop such as `tone="danger"`;
2. slots or child composition;
3. CSS custom properties for selected token values;
4. `className` for a composed local variant;
5. a separate component when behavior or semantics truly differ.

Avoid an API that accepts arbitrary visual props such as `backgroundColor`, `cornerRadius`, and `hoverScale` on every component. That recreates an unstructured styling system inside React props and makes combinations difficult to test.

Escape hatches also create responsibilities:

- preserve the base component's semantics;
- do not let custom styles erase focus or disabled states;
- document which DOM element receives `className`;
- keep one-off overrides near the feature that owns them;
- promote a repeated override into the supported API when a stable pattern emerges.

Consistency is valuable, but a library with no safe extension point often pushes developers to duplicate components or bypass the library entirely. Controlled flexibility produces a more coherent system than either unrestricted customization or absolute rigidity.
