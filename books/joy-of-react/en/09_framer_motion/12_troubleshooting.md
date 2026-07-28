# Troubleshooting Motion Layout Animations

Layout bugs usually come from identity, measurement, coordinate systems, content distortion, or lifecycle timing. Diagnose the smallest failing relationship before changing spring values.

## The element does not animate

Check:

- The rendered node is a Motion component.
- The node has `layout` or a truthy `layoutId`.
- React commits both the previous and next layouts.
- The element is not `display: inline`, which cannot receive transforms as expected.
- CSS actually changes the measured box.
- Reduced motion is not being forced during the test.

`animate={{ width: ... }}` and CSS layout changes are different mechanisms. When using `layout`, let `style` or `className` create the new layout and let Motion project it.

## Text or images stretch

Projected size changes use scale transforms. Measure important nested content separately:

```jsx
<motion.article layout>
  <motion.div layout="position">
    <h2>Account summary</h2>
    <p>Current balance</p>
  </motion.div>
</motion.article>
```

`layout="position"` lets the content move while its own size changes immediately. Images that switch between very different aspect ratios may also need a fixed aspect-ratio wrapper or position-only animation.

If centered text snaps, shrink-wrap its box with `width: fit-content`, Flexbox, or Grid. Motion measures boxes, not individual glyphs.

## Corners or shadows distort

Expose scale-correctable values through `style`:

```jsx
<motion.div
  layout
  style={{
    borderRadius: 24,
    boxShadow: '0 10px 30px hsl(220deg 20% 10% / 0.2)',
  }}
/>
```

Motion can correct a single box shadow. Complex layered shadows may still look better on a non-scaling child or pseudo-element.

## Related elements jiggle

Parent and child transitions may use different defaults. Give visually coupled boxes the same transition:

```jsx
const SPRING = {
  type: 'spring',
  stiffness: 300,
  damping: 34,
};

<motion.div layout transition={SPRING}>
  <motion.p layout="position" transition={SPRING}>
    Synchronized content
  </motion.p>
</motion.div>
```

Do not tune the spring until identity and measurement are correct. A different spring cannot repair a node connected to the wrong layout.

## A shared element teleports

Check:

- The old and new nodes use exactly the same truthy `layoutId`.
- The ID derives from stable data, not an array index.
- Independent component instances namespace their IDs with `LayoutGroup id`.
- Related elements are inside the same `LayoutGroup`.
- The source and destination exist in consecutive React commits.
- React keys remain stable within their sibling lists.

```jsx
const groupId = useId();

<LayoutGroup id={groupId}>
  {selected && (
    <motion.div
      key={selected.id}
      layoutId={`card-${selected.id}`}
    />
  )}
</LayoutGroup>
```

Using `0`, an empty string, or `undefined` as `layoutId` disables the shared identity.

## Scrolling produces the wrong path

Mark the coordinate-system boundary:

```jsx
<motion.div layoutScroll style={{ overflowY: 'auto' }}>
  {rows}
</motion.div>
```

Use `layoutRoot` for a fixed-position root:

```jsx
<motion.div layoutRoot style={{ position: 'fixed', inset: 0 }}>
  <motion.div layout>{panel}</motion.div>
</motion.div>
```

Also stabilize the page scrollbar when its appearance changes viewport width:

```css
html {
  scrollbar-gutter: stable;
}
```

## Exit animation never runs

The conditional node must be a direct descendant somewhere under `AnimatePresence`, and it needs a stable key:

```jsx
<AnimatePresence>
  {open && (
    <motion.div
      key="panel"
      exit={{ opacity: 0 }}
    />
  )}
</AnimatePresence>
```

Do not conditionally remove `AnimatePresence` at the same time as its child. It must remain mounted to observe the child leaving.

## `popLayout` appears in the wrong place

`mode="popLayout"` uses absolute positioning. Give its layout parent a non-static position:

```jsx
<motion.ul layout style={{ position: 'relative' }}>
  <AnimatePresence mode="popLayout">
    {items.map((item) => (
      <motion.li layout key={item.id} exit={{ opacity: 0 }} />
    ))}
  </AnimatePresence>
</motion.ul>
```

If the immediate child is a custom component, forward Motion’s ref to the DOM node:

```jsx
import { forwardRef } from 'react';

const Row = forwardRef(function Row({ item }, ref) {
  return (
    <motion.li ref={ref} layout exit={{ opacity: 0 }}>
      {item.label}
    </motion.li>
  );
});
```

Transforms create new containing and stacking contexts. Inspect positioned ancestors when a popped element appears offset or behind the wrong layer.

## The animation works only with slow clicks

Rapid input exposes invalid intermediate state. Log the ordered IDs after every action and verify that no item is duplicated or missing.

Springs retarget naturally, but server mutations need pending and conflict handling. Do not disable every local interaction merely to protect an animation; make the state machine correct first.

## A systematic debug loop

1. Replace the transition with a short, obvious tween.
2. Reduce the example to one source and one destination.
3. Display the React key and `layoutId` next to each node.
4. Inspect computed `display`, position, transform, overflow, and stacking context.
5. Remove shadows, filters, and nested transforms.
6. Add `LayoutGroup`, `layoutScroll`, or `layoutRoot` only when the relationship requires it.
7. Restore the intended spring and reduced-motion policy.
8. Test a production build on a slower device.

The official [layout animation troubleshooting section](https://motion.dev/docs/react-layout-animations#troubleshooting) tracks current limitations and fixes.
