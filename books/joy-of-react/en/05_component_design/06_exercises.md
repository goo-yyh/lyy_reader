# Exercise: A Slider

Build a reusable `Slider` around the native [`<input type="range">`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/range).

The starter component exposes only `value` and `onChange`:

```jsx
import React from 'react';

import styles from './Slider.module.css';

function Slider({
  label,
  value,
  onChange,
}) {
  const id = React.useId();

  return (
    <div className={styles.wrapper}>
      <label
        htmlFor={id}
        className={styles.label}
      >
        {label}
      </label>
      <input
        id={id}
        type="range"
        value={value}
        onChange={onChange}
        className={styles.slider}
      />
    </div>
  );
}

export default Slider;
```

Refactor it so callers can use the complete native range-input API without adding a component prop for every attribute.

## Requirements

- Forward unspecified props such as `min`, `max`, `step`, `name`, `disabled`, `onChange`, `aria-*`, and `data-*` to the input.
- Accept an optional `id`. When it is omitted, generate one with `useId`.
- Keep the label connected to the input.
- Always render `type="range"`, even if a caller passes another `type`.
- Preserve the built-in CSS class while accepting an additional `className`.

Try the refactor before reading the solution.

## Solution

```jsx
import React from 'react';

import styles from './Slider.module.css';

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
      <label
        htmlFor={appliedId}
        className={styles.label}
      >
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

export default Slider;
```

`id`, `label`, and `className` are removed before `inputProps` is created because the component handles them itself. The remaining props are delegated to the input.

The spread comes before `id`, `type`, and `className`. Those three values are component invariants: the ID must match the label, the control must remain a range input, and the built-in class must not disappear. The caller's class is therefore merged manually instead of competing with the built-in class.

The result supports rich native usage without further changes:

```jsx
<Slider
  label="Playback speed"
  name="playbackRate"
  min={0.5}
  max={2}
  step={0.25}
  value={playbackRate}
  aria-describedby="speed-help"
  data-testid="playback-speed"
  onChange={(event) => {
    setPlaybackRate(Number(event.target.value));
  }}
/>
```
