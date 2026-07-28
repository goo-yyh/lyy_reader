# ProgressBar

A progress indicator communicates how much of a long-running task has completed. The visual treatment is small, but the component has to handle numeric data, clipping, animation, and accessibility together.

![A rounded progress bar](../../images/04_modern_component_architecture_18_01_screenshot_of_a_progress_bar.png)

## Prefer native semantics

HTML provides a [`<progress>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress). Use it when its styling hooks can produce the required design:

```jsx
<>
  <label htmlFor="upload-progress">Uploading files</label>
  <progress id="upload-progress" value={42} max={100}>
    42%
  </progress>
</>
```

The native element supplies progress semantics and exposes its value to assistive technology. A custom design can use `role="progressbar"`, but then the component must recreate the accessible name and value attributes itself.

## A complete custom component

This version supports determinate values. It clamps the value to the declared range, converts it to a ratio, and passes that ratio to CSS through a custom property:

```jsx
import styled from 'styled-components';

function ProgressBar({
  value,
  min = 0,
  max = 100,
  label,
  style,
  ...delegated
}) {
  if (max <= min) {
    throw new RangeError('ProgressBar requires max to be greater than min.');
  }

  const safeValue = Math.min(Math.max(value, min), max);
  const ratio = (safeValue - min) / (max - min);

  return (
    <Track
      {...delegated}
      role="progressbar"
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={safeValue}
      style={{
        ...style,
        '--progress-ratio': ratio,
      }}
    >
      <Trimmer>
        <Bar />
      </Trimmer>
    </Track>
  );
}

const Track = styled.div`
  box-sizing: border-box;
  padding: 0.125rem;
  border: 1px solid hsl(220deg 15% 65%);
  border-radius: calc(0.5rem + 0.125rem);
  background: hsl(220deg 20% 94%);
`;

const Trimmer = styled.div`
  height: 0.75rem;
  overflow: hidden;
  border-radius: 0.5rem;
`;

const Bar = styled.div`
  width: 100%;
  height: 100%;
  border-radius: inherit;
  background: hsl(245deg 75% 55%);
  transform: scaleX(var(--progress-ratio));
  transform-origin: left;
  transition: transform 200ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
```

The label is required even when it is not displayed visually. If visible text already labels the bar, accept a label ID and use `aria-labelledby` instead. According to the [`progressbar` role requirements](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/progressbar_role), `aria-valuenow` should be omitted for an indeterminate operation; a component that supports that state should model it explicitly rather than inventing a numeric value.

## Clipping rounded corners

`Trimmer` owns the inner radius and uses `overflow: hidden` to clip `Bar`. At 100%, the fill reaches the edge but cannot protrude beyond the rounded track. This is more reliable than trying to calculate a different radius for every fill width.

The outer radius is the inner radius plus the surrounding padding:

```css
border-radius: calc(0.5rem + 0.125rem);
```

That relationship produces concentric corners. Reusing the same radius for both boxes would make the gap appear thinner near each corner.

## Why animate a transform?

`Bar` always occupies the full track width; `scaleX()` changes only its visual scale. This keeps the progress value in one CSS custom property and avoids recalculating a width declaration for each update. `transform-origin: left` makes the fill grow from the left edge. For a right-to-left interface, switch the origin to the right so the visual direction matches the document.

The reduced-motion media query removes the interpolation for people who request less animation. The value still updates immediately, so no information depends on motion.

## Exercise

Render the component at its minimum, midpoint, and maximum values. Then:

1. Pass an out-of-range value and confirm that the visual and `aria-valuenow` values are both clamped.
2. Inspect the accessibility tree and verify that the bar has a name, minimum, maximum, and current value.
3. Enable reduced motion and confirm that updates no longer animate.
4. Add an explicit indeterminate mode that omits `aria-valuenow` and uses a non-value-based visual treatment.
