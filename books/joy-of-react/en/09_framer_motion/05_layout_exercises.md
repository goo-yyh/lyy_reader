# Exercise: Rebuild the Switch with Layout Animation

The previous switch animated an explicit `x` value. This exercise lets CSS place the thumb and asks Motion to animate the resulting layout change.

## Requirements

- Keep the outer control as a semantic button with `role="switch"`.
- Use Flexbox alignment to place the thumb at either end.
- Add `layout` to the thumb.
- Do not use `animate`, `x`, or a CSS transition.
- Use a spring and preserve a visible focus style.

## Starting component

```jsx
import { useState } from 'react';
import styles from './Toggle.module.css';

export default function Toggle() {
  const [on, setOn] = useState(false);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Enable compact mode"
      className={styles.track}
      onClick={() => setOn((current) => !current)}
    >
      <span className={styles.thumb} aria-hidden="true" />
    </button>
  );
}
```

## Solution

```jsx
import { useState } from 'react';
import { motion } from 'motion/react';
import styles from './Toggle.module.css';

const SPRING = {
  type: 'spring',
  stiffness: 500,
  damping: 36,
};

export default function Toggle() {
  const [on, setOn] = useState(false);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Enable compact mode"
      className={styles.track}
      onClick={() => setOn((current) => !current)}
      style={{
        justifyContent: on ? 'flex-end' : 'flex-start',
      }}
    >
      <motion.span
        layout
        aria-hidden="true"
        className={styles.thumb}
        transition={SPRING}
      />
    </button>
  );
}
```

```css
.track {
  display: flex;
  width: 64px;
  height: 36px;
  padding: 4px;
  border: 0;
  border-radius: 999px;
  background: hsl(220deg 10% 70%);
  cursor: pointer;
}

.track[aria-checked='true'] {
  background: hsl(250deg 70% 55%);
}

.track:focus-visible {
  outline: 3px solid hsl(210deg 100% 45%);
  outline-offset: 3px;
}

.thumb {
  display: block;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: white;
}
```

React changes `justifyContent`, Flexbox calculates the final thumb position, and Motion projects the thumb from its previous box to its new box.

The explicit `x` solution and the layout solution are both valid. Prefer explicit values when the distance is a stable part of the component. Prefer layout animation when the final distance depends on responsive layout, content, or styling.

Verify the switch with reduced motion enabled. It should still move immediately to the correct side and expose the correct checked state.

See [layout animations](https://motion.dev/docs/react-layout-animations) for the current API.
