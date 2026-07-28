# Designing Style Overrides

Reusable components need a clear styling contract. The goal is not unlimited customization or total restriction; it is to expose the smallest stable API that covers legitimate variations.

Three approaches work well at different abstraction levels.

## Semantic style props and design tokens

A component can expose named visual decisions and translate them into CSS custom properties:

```jsx
function Slider({
  id,
  label,
  handleSize,
  accentColor,
  style,
  ...inputProps
}) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;

  const sliderStyle = {
    '--slider-handle-size': handleSize,
    '--slider-accent-color': accentColor,
    ...style,
  };

  return (
    <div className={styles.wrapper}>
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        {...inputProps}
        id={appliedId}
        type="range"
        className={styles.slider}
        style={sliderStyle}
      />
    </div>
  );
}
```

A caller works with the component's vocabulary rather than its internal selectors:

```jsx
<Slider
  label="Volume"
  min={0}
  max={100}
  handleSize="1.25rem"
  accentColor="rebeccapurple"
/>
```

The component stylesheet can consume the tokens and provide fallbacks:

```css
.slider {
  accent-color:
    var(--slider-accent-color, royalblue);
}

.slider::-webkit-slider-thumb {
  width: var(--slider-handle-size, 1rem);
  height: var(--slider-handle-size, 1rem);
}

.slider::-moz-range-thumb {
  width: var(--slider-handle-size, 1rem);
  height: var(--slider-handle-size, 1rem);
}
```

This produces a discoverable, constrained API. It works well when a design system defines a small set of approved variations. The cost is maintenance: every new supported variation requires another prop or token.

## `className` and `style` escape hatches

Low-level primitives often need broader customization. Preserve the component's class and merge the caller's class:

```jsx
function Slider({
  id,
  label,
  className = '',
  ...inputProps
}) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;
  const appliedClassName = [
    styles.slider,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={styles.wrapper}>
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        {...inputProps}
        id={appliedId}
        type="range"
        className={appliedClassName}
      />
    </div>
  );
}
```

The caller can now create a specialized use without duplicating the slider's behavior:

```jsx
<Slider
  label="Volume"
  className={styles.verticalSlider}
/>
```

```css
.verticalSlider {
  block-size: 10rem;
  writing-mode: vertical-lr;
  direction: rtl;
}
```

This escape hatch avoids an ever-growing list of cosmetic props and supports media queries, interaction states, container queries, and future CSS features. It also makes it easier to violate the design system, so the allowed scope should be documented.

An optional `style` prop can be merged in the same way as the previous lesson. It is useful for values computed at runtime, while `className` is usually better for pseudo-classes, responsive rules, and reusable themes.

Class-name order does not control CSS precedence. Use intentional selectors, cascade layers, or a documented stylesheet loading order so caller overrides behave predictably.

## Multi-part components

A single `className` reaches only one element. For a component with several meaningful parts, expose named slots instead of leaking internal selectors:

```jsx
function Field({
  id,
  label,
  classes = {},
  ...inputProps
}) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;

  return (
    <div
      className={[
        styles.root,
        classes.root,
      ].filter(Boolean).join(' ')}
    >
      <label
        htmlFor={appliedId}
        className={[
          styles.label,
          classes.label,
        ].filter(Boolean).join(' ')}
      >
        {label}
      </label>
      <input
        {...inputProps}
        id={appliedId}
        className={[
          styles.input,
          classes.input,
        ].filter(Boolean).join(' ')}
      />
    </div>
  );
}
```

```jsx
<Field
  label="Search"
  classes={{
    root: styles.searchRoot,
    input: styles.searchInput,
  }}
/>
```

The slot names become part of the public API, so they should describe stable semantic parts rather than incidental markup. More advanced libraries may expose `slotProps`, render props, or headless primitives when consumers need to customize attributes or replace markup as well as styles.

## Choosing an API

- Use semantic props or tokens when the allowed variants are small, stable, and governed by a design system.
- Add `className` and optionally `style` when a low-level primitive must adapt to contexts the component cannot predict.
- Use named slots for stable parts of a multi-element component.
- Use composition or a headless primitive when consumers need structural control.

These approaches can coexist. A robust component might provide a convenient `size="large"` variant, CSS tokens for theme values, and a `className` escape hatch for exceptional layouts.
