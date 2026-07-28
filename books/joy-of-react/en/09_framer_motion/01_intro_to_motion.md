# Motion for React

Motion is an animation library for React. It can animate ordinary CSS values, gestures, elements entering or leaving the DOM, and layout changes that CSS transitions cannot directly interpolate.

Consider a Flexbox container changing its alignment:

```css
.row {
  display: flex;
  justify-content: flex-start;
  transition: justify-content 300ms;
}

.row.end {
  justify-content: flex-end;
}
```

The browser cannot tween `justify-content` from one keyword to another. It recalculates the layout and places the children at their new coordinates immediately.

Motion can measure the old and new boxes, then animate the visual difference with transforms. This is called a **layout animation**:

```jsx
<motion.div
  layout
  className={alignedEnd ? 'row end' : 'row'}
/>
```

## Install the current package

The library once used the name and package `framer-motion`. Current projects install `motion` and import React APIs from `motion/react`:

```bash
npm install motion
```

```jsx
import { motion } from 'motion/react';
```

Motion for React requires React 18.2 or newer. Pin a package version in the lockfile rather than relying on a floating CDN version.

## Three animation categories

Most interface animation in Motion falls into three categories:

1. **Value animation** changes explicit values such as `opacity`, `x`, `scale`, or color through `animate`, gesture props, or variants.
2. **Layout animation** adds `layout` so an element moves or resizes when normal React and CSS produce a new layout.
3. **Presence and shared layout animation** uses `AnimatePresence` for removed elements and `layoutId` for visually connecting different elements that represent the same thing.

These mechanisms can be combined. A list item can fade on entry, move as its siblings reorder, and animate out before React removes it.

## Animation supports interaction

Animation is most useful when it explains a change:

- A selected item travels to its destination instead of disappearing and reappearing.
- An expanding panel shows which content belongs to which control.
- A shared highlight preserves location context while focus moves.
- An exit animation gives users time to understand what was removed.

Animation should not delay essential work or become the only signal that state changed. The DOM, focus order, accessible name, and semantic controls must remain correct without motion.

Users can also request reduced motion at the operating-system level. A production animation system needs an explicit reduced-motion policy from the start, not as a final visual tweak.

## Use the smallest sufficient tool

CSS transitions are excellent for simple hover, focus, opacity, and transform changes. Motion is valuable when animation depends on React state, coordinated component lifecycles, spring physics, or measured layout.

Adding a library has costs: client JavaScript, runtime measurement, more states to test, and additional accessibility decisions. Use Motion when continuity materially improves understanding or feedback.

Start with the [Motion for React overview](https://motion.dev/docs/react) and the current [installation guide](https://motion.dev/docs/react-installation).
