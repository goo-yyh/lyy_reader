# Button

A reusable button needs more than a background color. It should preserve native button semantics, expose a small and predictable variant API, show clear interaction states, and remain usable with the keyboard and high-contrast settings.

![Figma specification for the Button component](../../images/04_modern_component_architecture_13_01_the_figma_specification_for_our_button_component.png)

## Composition

styled-components can extend an existing styled component:

```jsx
const BaseButton = styled.button`
  border: 0;
  border-radius: 0.375rem;
  font: inherit;
`;

const PrimaryButton = styled(BaseButton)`
  background: royalblue;
  color: white;
`;
```

Rendering `<PrimaryButton>` applies both generated classes:

```html
<button class="base-abc123 primary-def456">
  Save
</button>
```

```css
.base-abc123 {
  border: 0;
  border-radius: 0.375rem;
  font: inherit;
}

.primary-def456 {
  background: royalblue;
  color: white;
}
```

Composition is useful when variants share a stable foundation. Avoid long inheritance chains; once several variants override one another, a single component with explicit variant selectors is usually easier to understand.

## A complete component

```jsx
import styled from 'styled-components';

function Button({
  variant = 'primary',
  size = 'medium',
  type = 'button',
  children,
  ...delegated
}) {
  return (
    <ButtonRoot
      {...delegated}
      type={type}
      data-variant={variant}
      data-size={size}
    >
      {children}
    </ButtonRoot>
  );
}

const ButtonRoot = styled.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0.625rem 1rem;
  border: 2px solid transparent;
  border-radius: 0.375rem;
  font-family: 'Roboto', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;

  &[data-variant='primary'] {
    background: hsl(245deg 70% 55%);
    color: white;
  }

  &[data-variant='secondary'] {
    border-color: currentColor;
    background: transparent;
    color: hsl(245deg 60% 40%);
  }

  &[data-size='small'] {
    min-height: 2.25rem;
    padding: 0.375rem 0.75rem;
    font-size: 0.875rem;
  }

  &:hover:not(:disabled) {
    filter: brightness(0.9);
  }

  &:focus-visible {
    outline: 3px solid hsl(45deg 100% 50%);
    outline-offset: 3px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  @media (forced-colors: active) {
    border-color: ButtonText;
  }
`;

export default Button;
```

Important details:

- the default `type="button"` prevents accidental form submission; callers can explicitly request `type="submit"`;
- `...delegated` preserves native props such as `onClick`, `name`, `aria-*`, and `disabled`;
- data attributes keep a finite set of variants in static CSS;
- `:focus-visible` provides a visible keyboard focus indicator;
- the disabled selector uses the real native state rather than a styling-only prop;
- forced-colors mode receives a visible border even when custom backgrounds are replaced.

## Exercise

Add an icon option while preserving the accessible name:

1. Accept `leadingIcon` and `trailingIcon` React nodes.
2. Hide purely decorative icons from assistive technology.
3. Keep at least a `0.5rem` gap between icon and label.
4. Verify loading and disabled states without removing the button's text label.
5. Test primary and secondary variants with keyboard focus and forced colors.
