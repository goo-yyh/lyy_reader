# Layout Animations

Layout animation lets normal React and CSS determine an element’s final layout, then visually animates the element from its previous box to its new one.

It is useful when a change involves:

- Width, height, position, grid tracks, or Flexbox alignment.
- Reordering siblings.
- Content insertion or removal that pushes nearby elements.
- Responsive changes whose final coordinates are not known in advance.

## Animate a layout change

Suppose a card toggles between compact and expanded CSS:

```css
.card {
  width: 18rem;
  padding: 1rem;
  border-radius: 1rem;
}

.card.expanded {
  width: min(100%, 42rem);
  padding: 2rem;
}
```

Add `layout` to the element whose box changes:

```jsx
import { useState } from 'react';
import { motion } from 'motion/react';

const SPRING = {
  type: 'spring',
  stiffness: 260,
  damping: 30,
};

export default function ExpandableCard() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section>
      <motion.article
        layout
        className={expanded ? 'card expanded' : 'card'}
        transition={SPRING}
        style={{ borderRadius: 16 }}
      >
        <motion.h2 layout="position" transition={SPRING}>
          Storage usage
        </motion.h2>
        <p>12.4 GB of 20 GB used</p>
      </motion.article>

      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((current) => !current)}
      >
        {expanded ? 'Collapse' : 'Expand'}
      </button>
    </section>
  );
}
```

The CSS switches immediately to the final state. Motion measures the previous and next bounding boxes, applies an inverse transform that makes the new box appear in the old location, and animates that transform to zero. This technique is called **layout projection**.

State and CSS still define truth. If Motion is unavailable or reduced, the card reaches the correct expanded state immediately.

## `layout` modes

The `layout` prop accepts:

- `true` or bare `layout`: animate both position and size.
- `"position"`: animate position while letting size change immediately.
- `"size"`: animate size while letting position change immediately.

Text and images can look stretched when an ancestor’s size is projected with `scale`. Giving a child `layout="position"` lets Motion apply scale correction so the child moves without visibly stretching.

Not every child needs `layout`. Add it only where content distortion or independent movement shows that Motion needs another measured box.

## Scale correction

Border radius and box shadow can distort while a box scales. Motion can correct them when the value is available through a Motion-readable prop such as `style`:

```jsx
<motion.div
  layout
  style={{
    borderRadius: 20,
    boxShadow: '0 12px 32px hsl(220deg 20% 10% / 0.2)',
  }}
/>
```

If text appears to snap horizontally, inspect its actual box. Centered text inside a full-width paragraph can change its internal character position even when the paragraph’s bounding box looks stable. Shrink-wrap the text with `width: fit-content` or an appropriate Flexbox/Grid layout.

## Coordinate related transitions

Parent and child layout transitions do not automatically share all transition settings. Apply the same spring where their movement must stay synchronized:

```jsx
<motion.article layout transition={SPRING}>
  <motion.h2 layout="position" transition={SPRING}>
    Storage usage
  </motion.h2>
</motion.article>
```

Alternatively, a `MotionConfig` can provide a fallback transition for a subtree. A more specific component transition overrides it.

## Scroll and fixed-position containers

Motion needs the correct coordinate system when layout is measured inside scrolling or fixed containers.

Mark a scroll container with `layoutScroll`:

```jsx
<motion.div
  layoutScroll
  style={{ maxHeight: 320, overflowY: 'auto' }}
>
  {items}
</motion.div>
```

Mark a fixed container with `layoutRoot`:

```jsx
<motion.aside
  layoutRoot
  style={{ position: 'fixed', inset: 'auto 1rem 1rem auto' }}
>
  <motion.div layout>{content}</motion.div>
</motion.aside>
```

These props let Motion account for scroll offsets when measuring descendants.

## Performance and design limits

Layout projection uses transforms, which are generally efficient and interruptible. Measurement and painting can still become expensive with many elements, large shadows, filters, or deeply nested animated trees.

Avoid:

- Applying `layout` to an entire page without a specific reason.
- Animating huge amounts of content only for decoration.
- Performing DOM reads or state mutations in every animation frame.
- Using motion to conceal slow application logic.

Test rapid repeated input. A spring should retarget smoothly when state changes mid-animation; business actions still need their own duplicate-submission and concurrency rules.

## Motion and View Transitions

The browser View Transition API and Motion layout animation overlap, but they have different models. View Transitions can coordinate document or route snapshots. Motion tracks live React elements, supports interruptible retargeting, nested projection, and local component transitions.

Choose based on interaction requirements and browser targets rather than treating one as a universal replacement for the other.

The current API, scale correction, and container options are documented in [layout animations](https://motion.dev/docs/react-layout-animations).
