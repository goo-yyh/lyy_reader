# IconInput

An icon can make an input's purpose easier to scan, but it does not replace a label. A robust `IconInput` combines a native input, an accessible name, a decorative icon, responsive dimensions, and clear focus styles.

![A search input with a magnifying-glass icon](../../images/04_modern_component_architecture_18_03_screenshot_of_an_input_with_a_search_icon_and_the_placeholder_text_search.png)

## A complete component

The label in this example is visually hidden but remains associated with the input. If the design includes a visible label, render it normally and keep the same `htmlFor` relationship.

```jsx
import { useId } from 'react';
import styled from 'styled-components';

function IconInput({
  id,
  label,
  icon,
  size = 'large',
  width = '20rem',
  ...delegated
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const fieldWidth =
    typeof width === 'number' ? `${width}px` : width;

  return (
    <Field style={{ '--field-width': fieldWidth }}>
      <VisuallyHiddenLabel htmlFor={inputId}>
        {label}
      </VisuallyHiddenLabel>
      <Control data-size={size}>
        <IconSlot aria-hidden="true">
          {icon}
        </IconSlot>
        <TextInput id={inputId} {...delegated} />
      </Control>
    </Field>
  );
}

const Field = styled.div`
  width: min(100%, var(--field-width));
`;

const VisuallyHiddenLabel = styled.label`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
`;

const Control = styled.div`
  --control-height: 2.75rem;
  --control-font-size: 1.125rem;
  --icon-size: 1.5rem;

  position: relative;
  color: hsl(220deg 20% 20%);

  &[data-size='small'] {
    --control-height: 2.25rem;
    --control-font-size: 1rem;
    --icon-size: 1rem;
  }
`;

const IconSlot = styled.span`
  position: absolute;
  top: 50%;
  inset-inline-start: 0.75rem;
  display: grid;
  width: var(--icon-size);
  height: var(--icon-size);
  color: hsl(220deg 12% 45%);
  pointer-events: none;
  transform: translateY(-50%);

  & > svg {
    width: 100%;
    height: 100%;
  }
`;

const TextInput = styled.input`
  box-sizing: border-box;
  width: 100%;
  height: var(--control-height);
  padding-inline: calc(var(--icon-size) + 1.125rem) 0.75rem;
  border: 1px solid hsl(220deg 15% 65%);
  border-radius: 0.5rem;
  color: inherit;
  font: inherit;
  font-size: var(--control-font-size);
  font-weight: 600;

  &::placeholder {
    color: hsl(220deg 10% 45%);
    font-weight: 400;
    opacity: 1;
  }

  &:focus-visible {
    outline: 3px solid hsl(245deg 80% 70%);
    outline-offset: 2px;
  }
`;
```

Example usage can pass any decorative icon:

```jsx
<IconInput
  type="search"
  name="query"
  label="Search products"
  placeholder="Search"
  icon={<SearchIcon />}
/>
```

## Placeholder text is not a label

The [`::placeholder` pseudo-element](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::placeholder) styles hint text shown while the input is empty. It disappears as soon as the user types, so it cannot provide the persistent name that a label supplies. Placeholder text should demonstrate the expected format or value, not carry the only description of the field.

Setting `opacity: 1` makes the chosen placeholder color explicit instead of inheriting a browser's default faded treatment. Make sure the resulting text still has sufficient contrast.

## Variants through custom properties

The two size variants share the same structure and differ only in a few related measurements. Defining those measurements as custom properties keeps the layout formula in one place:

```css
padding-inline: calc(var(--icon-size) + 1.125rem) 0.75rem;
```

The input's start padding is derived from the icon width plus the gap around it, so the text cannot overlap the icon. Measurements tied to text and control size use `rem`, allowing them to follow the root font size.

If variants eventually diverge in structure or in most of their declarations, composing separate `SmallInput` and `LargeInput` components can become easier to read. Choose composition because the variants are genuinely different, not merely because there are two names.

## Exercise

Add help and error text beneath the input. Give that text an ID and connect it with `aria-describedby`; set `aria-invalid="true"` only when validation has failed. Then verify:

1. The input has an accessible name even when the placeholder disappears.
2. Clicking the icon area still focuses the input rather than intercepting the pointer.
3. Both sizes remain usable at 200% browser zoom.
4. Long localized labels and placeholders do not break the layout.
5. The error message is announced when the invalid field receives focus.
