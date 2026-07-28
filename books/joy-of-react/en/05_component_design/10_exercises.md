# Exercise: A Ref-Aware Button

Turn this styled button into a dependable wrapper around the native `<button>` element:

```jsx
import styles from './Button.module.css';

function Button({
  children,
  ...buttonProps
}) {
  return (
    <button
      {...buttonProps}
      className={styles.btn}
    >
      {children}
    </button>
  );
}

export default Button;
```

## Requirements

- A ref passed to `Button` must point to the underlying button element.
- Delegate valid native button props, including event, ARIA, and data attributes.
- Preserve the built-in CSS class while accepting an additional `className`.
- Default to `type="button"` so using the component inside a form does not submit accidentally.
- Allow callers to opt into `type="submit"` or `type="reset"`.
- Provide an implementation for React 19 and a compatible implementation for React 18.

## React 19 solution

```jsx
import styles from './Button.module.css';

function Button({
  ref,
  children,
  className = '',
  type = 'button',
  ...buttonProps
}) {
  const appliedClassName = [
    styles.btn,
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      {...buttonProps}
      ref={ref}
      type={type}
      className={appliedClassName}
    >
      {children}
    </button>
  );
}

export default Button;
```

React 19 delivers `ref` as a prop. The component removes it from `buttonProps`, then attaches it directly to the native button.

`type` is also handled explicitly. Its default protects forms, while an explicitly supplied value still wins during destructuring. The CSS class is merged because both the component and the caller need to contribute.

## React 18 compatibility solution

```jsx
import React from 'react';

import styles from './Button.module.css';

const Button = React.forwardRef(function Button(
  {
    children,
    className = '',
    type = 'button',
    ...buttonProps
  },
  ref
) {
  const appliedClassName = [
    styles.btn,
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      {...buttonProps}
      ref={ref}
      type={type}
      className={appliedClassName}
    >
      {children}
    </button>
  );
});

export default Button;
```

Only the ref-receiving mechanism differs. Both versions expose the same consumer API.

## Verification

Use the wrapper from another component and invoke a native button method through the ref:

```jsx
function SaveActions() {
  const saveButtonRef = React.useRef(null);

  return (
    <div>
      <Button
        ref={saveButtonRef}
        className="primary-action"
        aria-describedby="save-help"
        onClick={() => saveChanges()}
      >
        Save
      </Button>
      <button
        type="button"
        onClick={() => {
          saveButtonRef.current?.focus();
        }}
      >
        Focus the save button
      </button>
    </div>
  );
}
```

After rendering, the second button should move focus to the wrapped `Button`. Inspecting `saveButtonRef.current` should reveal an `HTMLButtonElement`, and the rendered button should contain both CSS classes and all delegated accessibility attributes.
