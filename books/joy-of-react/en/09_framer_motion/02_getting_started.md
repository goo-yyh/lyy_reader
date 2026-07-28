# Getting Started with Motion

Motion components render ordinary HTML or SVG elements with extra animation props. `motion.div` renders a `<div>`, `motion.button` renders a `<button>`, and both accept the normal attributes for those elements.

## A state-driven animation

The following component moves a dot when the button is pressed:

```jsx
import { useState } from 'react';
import { motion } from 'motion/react';

export default function MovingDot() {
  const [moved, setMoved] = useState(false);

  return (
    <section>
      <div className="track">
        <motion.div
          className="dot"
          initial={false}
          animate={{ x: moved ? 120 : 0 }}
          transition={{
            type: 'spring',
            stiffness: 320,
            damping: 28,
          }}
        />
      </div>

      <button
        type="button"
        onClick={() => setMoved((current) => !current)}
      >
        Move dot
      </button>
    </section>
  );
}
```

`animate` is a declarative target. React renders a new `x` target when `moved` changes, and Motion animates from the current visual value to that target.

`x` is a transform shortcut. A number means pixels, so Motion applies the equivalent of `translateX(120px)` without changing document layout. Siblings still behave as if the dot occupies its original box.

`initial={false}` disables an entrance animation. The dot starts at the current `animate` target and moves only after state changes.

## Springs and tweens

Motion chooses useful defaults based on the property. Physical transforms such as `x` and `scale` commonly use springs, while properties such as opacity use duration-based easing.

A physics spring is controlled by:

- `stiffness`: how strongly it accelerates toward the target.
- `damping`: how strongly oscillation is resisted.
- `mass`: how much inertia the value has.

```jsx
<motion.div
  animate={{ x: active ? 120 : 0 }}
  transition={{
    type: 'spring',
    stiffness: 240,
    damping: 24,
    mass: 0.8,
  }}
/>
```

Use a tween when a fixed duration and easing curve are the design requirement:

```jsx
<motion.div
  animate={{ opacity: visible ? 1 : 0 }}
  transition={{
    type: 'tween',
    duration: 0.2,
    ease: 'easeOut',
  }}
/>
```

Avoid tuning every available parameter at once. For springs, start with stiffness and damping. Duration-based spring options such as `duration` and `bounce` are overridden when physics options such as stiffness, damping, or mass are supplied.

## Entrance, update, and exit

`initial` and `animate` describe how a component enters and updates:

```jsx
<motion.article
  initial={{ opacity: 0, y: 8 }}
  animate={{ opacity: 1, y: 0 }}
/>
```

React removes a component immediately, so an `exit` prop needs `AnimatePresence` to keep the node mounted long enough:

```jsx
import { AnimatePresence, motion } from 'motion/react';

<AnimatePresence>
  {open && (
    <motion.dialog
      key="settings"
      open
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
    >
      Settings
    </motion.dialog>
  )}
</AnimatePresence>
```

Direct children of `AnimatePresence` need stable, meaningful keys. An array index is not a stable identity for a reorderable collection.

## Gesture states

Gesture props temporarily override animated values and return to the current target afterward:

```jsx
<motion.button
  type="button"
  whileHover={{ scale: 1.03 }}
  whileFocus={{ scale: 1.03 }}
  whileTap={{ scale: 0.97 }}
>
  Save
</motion.button>
```

Hover must not be the only way to reveal essential behavior. Include focus treatment for keyboard users, preserve the button’s semantic state, and ensure the interaction remains understandable when transforms are disabled.

## Variants for named states

Variants make repeated or coordinated states easier to read:

```jsx
const panel = {
  closed: { opacity: 0, y: -8 },
  open: { opacity: 1, y: 0 },
};

<motion.section
  variants={panel}
  initial={false}
  animate={open ? 'open' : 'closed'}
/>
```

Variant labels can propagate through descendant Motion components, which is useful for coordinated lists. Use them when names improve the state model; a single element with two values often needs only `animate`.

## Performance boundaries

Transforms and opacity usually avoid document reflow and are good first choices. Filters, large shadows, and large translucent layers can still be expensive to paint. Layout animation performs measurement and projection work, so test representative content and slower devices.

Motion changes presentation; React should continue to own application state. Do not use animation callbacks as the only place where business state becomes correct.

See the current [animation guide](https://motion.dev/docs/react-animation), [transition reference](https://motion.dev/docs/react-transitions), and [`AnimatePresence` reference](https://motion.dev/docs/react-animate-presence).
