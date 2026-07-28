# Resolving Prop Conflicts

Delegated props can contain a key that the component also sets explicitly. The component's API must define whether the caller wins, the component wins, or both values are combined.

## Later values win

JSX prop spreading follows ordinary object-spread rules: when the same key appears more than once, the later value replaces the earlier one.

A checkbox should not become a different kind of input just because a caller passes `type`:

```jsx
function Checkbox({
  id,
  label,
  ...inputProps
}) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;

  return (
    <div>
      <input
        {...inputProps}
        id={appliedId}
        type="checkbox"
      />
      <label htmlFor={appliedId}>
        {label}
      </label>
    </div>
  );
}
```

Here, `inputProps` is spread first. The explicit `id` and `type` come later, so they are locked:

```js
const inputProps = {
  type: 'button',
  disabled: true,
};

const finalProps = {
  ...inputProps,
  id: appliedId,
  type: 'checkbox',
};

// finalProps.type is 'checkbox'
```

Lock only genuine invariants. Preventing a `Checkbox` from changing its input type protects its meaning, behavior, and accessibility. Locking an ordinary `disabled` or `name` value would unnecessarily reduce the native API.

## Letting the caller override a default

Sometimes a component supplies defaults rather than invariants. Spread caller props after those defaults:

```jsx
function ArrowIcon({
  size = 24,
  ...svgProps
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      {...svgProps}
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
```

The icon defaults to the current text color and is decorative. A caller can override `stroke`, dimensions, or accessibility attributes when the icon has a different role:

```jsx
<ArrowIcon
  stroke="rebeccapurple"
  aria-hidden={undefined}
  role="img"
  aria-label="Continue"
/>
```

This flexibility is intentional because those values are defaults, not part of the icon's identity.

## Merging classes and styles

For `className` and `style`, replacement is often the wrong behavior. A low-level component commonly needs its structural styles and the caller's adjustments:

```jsx
function Surface({
  className = '',
  style,
  ...divProps
}) {
  const appliedClassName = [
    'surface',
    className,
  ].filter(Boolean).join(' ');

  const builtInStyle = {
    padding: 16,
    borderRadius: 8,
  };

  return (
    <div
      {...divProps}
      className={appliedClassName}
      style={{
        ...builtInStyle,
        ...style,
      }}
    />
  );
}
```

Both classes are retained. In the style object, caller values come last, so a caller can override `padding` or `borderRadius`. Reverse those two spreads only when a property is a true invariant.

The order of names inside a `className` string does **not** decide which CSS declaration wins. The CSS cascade considers origin, importance, cascade layers, specificity, scoping proximity, and source order. Treat class merging as inclusion; design CSS precedence separately.

## Composing event handlers

Replacing an event handler can silently remove internal behavior. Call both handlers and define their order:

```jsx
function ToggleButton({
  onClick,
  ...buttonProps
}) {
  const [pressed, setPressed] = React.useState(false);

  function handleClick(event) {
    onClick?.(event);

    if (!event.defaultPrevented) {
      setPressed((current) => !current);
    }
  }

  return (
    <button
      {...buttonProps}
      type="button"
      aria-pressed={pressed}
      onClick={handleClick}
    />
  );
}
```

The consumer runs first and can call `event.preventDefault()` to cancel the component's default toggle. Other contracts may run internal behavior first or make cancellation impossible; the important part is to choose and document the behavior instead of letting spread order decide accidentally.

## A practical decision rule

For every possible conflict, classify the value:

1. **Invariant:** spread first, then set the component-owned value.
2. **Default:** set the default first, then spread caller props.
3. **Composable value:** remove it from the delegated object and combine it manually.
4. **Component-only prop:** consume or translate it; never forward it to the DOM.

This makes prop order part of the component's deliberate public contract.
