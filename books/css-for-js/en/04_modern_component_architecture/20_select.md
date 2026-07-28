# Select

A custom-looking select should preserve the behavior of the native `<select>` whenever possible. Native controls already provide keyboard interaction, mobile pickers, form participation, and accessibility semantics that are expensive to recreate correctly.

![A select control with a custom chevron](../../images/04_modern_component_architecture_18_02_screenshot_of_a_stylized_select_tag.png)

## Keep the native control

The most practical strategy is to remove the platform-specific presentation with `appearance: none`, then add a decorative chevron:

```jsx
import { useId } from 'react';
import styled from 'styled-components';

function Select({
  id,
  label,
  children,
  ...delegated
}) {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <Field>
      <Label htmlFor={selectId}>{label}</Label>
      <Control>
        <NativeSelect id={selectId} {...delegated}>
          {children}
        </NativeSelect>
        <Chevron viewBox="0 0 20 20" aria-hidden="true">
          <path d="m5 7.5 5 5 5-5" />
        </Chevron>
      </Control>
    </Field>
  );
}

const Field = styled.div`
  display: grid;
  gap: 0.375rem;
  width: min(100%, 20rem);
`;

const Label = styled.label`
  font-weight: 600;
`;

const Control = styled.div`
  position: relative;
  color: hsl(220deg 20% 20%);
`;

const Chevron = styled.svg`
  position: absolute;
  top: 50%;
  inset-inline-end: 0.75rem;
  width: 1.25rem;
  height: 1.25rem;
  pointer-events: none;
  transform: translateY(-50%);

  path {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
`;

const NativeSelect = styled.select`
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-height: 2.75rem;
  padding-block: 0.625rem;
  padding-inline: 0.75rem 2.75rem;
  border: 1px solid hsl(220deg 15% 65%);
  border-radius: 0.5rem;
  appearance: none;
  background: white;
  color: inherit;
  font: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: 3px solid hsl(245deg 80% 70%);
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  &:disabled + ${Chevron} {
    opacity: 0.6;
  }
`;
```

Example usage keeps the label and options in ordinary HTML:

```jsx
<Select label="Sort by" name="sort" defaultValue="popular">
  <option value="popular">Most popular</option>
  <option value="newest">Newest</option>
  <option value="price-low">Price: low to high</option>
</Select>
```

The native [`<select>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select) remains the interactive surface. The SVG is only decoration, so `aria-hidden="true"` keeps it out of the accessibility tree and `pointer-events: none` prevents it from blocking clicks.

## Adjacent sibling selectors

The rule `&:disabled + ${Chevron}` uses the [adjacent sibling combinator](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Next-sibling_combinator). It selects the `Chevron` immediately after a disabled `NativeSelect`.

Element order is part of this selector's contract:

```html
<select disabled></select>
<svg></svg>
```

The `+` combinator only matches the next sibling and only in the forward direction. The general sibling combinator `~` can match any later sibling, but it still cannot select an earlier one.

## Why not replace the control?

A select rebuilt from generic `div` elements must reproduce opening and closing behavior, keyboard navigation, type-ahead selection, focus management, mobile behavior, form values, disabled states, and accessible relationships. That can be justified for a product with requirements the native control cannot meet, but it is a separate interaction-component project rather than a styling shortcut.

Another option is to make the native select transparent and place it over a custom visual layer. That preserves native interaction, but it duplicates the displayed value and state across two layers. Styling the native control directly is simpler when the design permits it.

## Exercise

Extend the component with required, disabled, invalid, and help-text states. Verify all of the following:

1. Clicking the chevron opens the native picker.
2. The control can be operated with a keyboard and retains a visible focus indicator.
3. The label is announced with the selected value.
4. The value is included in a submitted form.
5. Long option text does not overlap the decorative chevron.
