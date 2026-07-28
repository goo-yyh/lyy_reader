# Exercise: Convert a Switch to Motion

This exercise replaces a CSS transition with a state-driven Motion animation while preserving native button behavior and switch semantics.

## Starting point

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
      aria-label="Enable notifications"
      className={styles.track}
      onClick={() => setOn((current) => !current)}
    >
      <span
        aria-hidden="true"
        className={styles.thumb}
        data-on={on}
      />
    </button>
  );
}
```

```css
.track {
  width: 64px;
  height: 36px;
  padding: 4px;
  border: 0;
  border-radius: 999px;
  background: hsl(220deg 10% 70%);
  cursor: pointer;
}

.thumb {
  display: block;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: white;
  transform: translateX(0);
  transition: transform 180ms ease-out;
}

.thumb[data-on='true'] {
  transform: translateX(28px);
}
```

## Requirements

- Install `motion` and replace the thumb with a Motion component.
- Drive its horizontal position from `on`.
- Use a spring transition.
- Do not animate on the initial mount.
- Remove the CSS transition and transform rules.
- Preserve `role="switch"`, `aria-checked`, the accessible name, and keyboard activation.

## Solution

```jsx
import { useState } from 'react';
import { motion } from 'motion/react';
import styles from './Toggle.module.css';

export default function Toggle() {
  const [on, setOn] = useState(false);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Enable notifications"
      className={styles.track}
      onClick={() => setOn((current) => !current)}
    >
      <motion.span
        aria-hidden="true"
        className={styles.thumb}
        initial={false}
        animate={{ x: on ? 28 : 0 }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 36,
        }}
      />
    </button>
  );
}
```

```css
.track {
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

The button still owns state and semantics. Motion controls only the thumb’s presentation. `initial={false}` makes the first painted position match the current state.

Verify the switch with pointer input, Space, Enter, and a screen reader. The state must remain clear even when animation is disabled.

The relevant APIs are covered in [React animation](https://motion.dev/docs/react-animation) and [transitions](https://motion.dev/docs/react-transitions).
