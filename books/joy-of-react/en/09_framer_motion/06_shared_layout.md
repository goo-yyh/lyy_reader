# Shared Layout Animations

A shared layout animation visually connects two different React elements that represent the same interface object. Motion matches them by `layoutId`.

A common example is a navigation highlight. Each active item renders its own backdrop element, but every backdrop uses the same identity. When active state moves, Motion animates between the old and new boxes.

## A keyboard-aware navigation highlight

```jsx
import { useId, useState } from 'react';
import { LayoutGroup, motion } from 'motion/react';
import styles from './Navigation.module.css';

const LINKS = [
  { slug: 'home', label: 'Home', href: '/' },
  { slug: 'guides', label: 'Guides', href: '/guides' },
  { slug: 'reference', label: 'Reference', href: '/reference' },
];

const SPRING = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
};

export default function Navigation() {
  const groupId = useId();
  const [hovered, setHovered] = useState(null);
  const [focused, setFocused] = useState(null);
  const active = hovered ?? focused;

  return (
    <LayoutGroup id={groupId}>
      <nav
        aria-label="Primary"
        onMouseLeave={() => setHovered(null)}
      >
        <ul className={styles.list}>
          {LINKS.map((link) => (
            <li key={link.slug} className={styles.item}>
              {active === link.slug && (
                <motion.span
                  aria-hidden="true"
                  className={styles.backdrop}
                  layoutId="navigation-backdrop"
                  initial={false}
                  transition={SPRING}
                  style={{ borderRadius: 999 }}
                />
              )}

              <a
                href={link.href}
                className={styles.link}
                onMouseEnter={() => setHovered(link.slug)}
                onFocus={() => setFocused(link.slug)}
                onBlur={() => setFocused(null)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </LayoutGroup>
  );
}
```

```css
.list {
  display: flex;
  gap: 0.25rem;
  padding: 0;
  list-style: none;
}

.item {
  position: relative;
}

.backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: hsl(220deg 15% 88%);
}

.link {
  position: relative;
  z-index: 1;
  display: block;
  padding: 0.5rem 0.8rem;
  color: inherit;
}
```

There is never one backdrop moving through the DOM. React removes the backdrop from the old list item and creates another under the new item. Matching `layoutId` values tell Motion to present those nodes as one continuous object.

Pointer and keyboard focus both activate the effect. The backdrop is decorative; links remain the controls.

## Namespace shared IDs

`layoutId` participates in a shared identity space. Reusing a generic value such as `"navigation-backdrop"` in two independent navigation components can cause them to interact.

`LayoutGroup id={groupId}` namespaces descendant layout IDs. React’s `useId` gives each navigation instance a stable group ID, so multiple instances can safely reuse the local `"navigation-backdrop"` name.

Another valid approach is to include `useId()` directly in the `layoutId` string. `LayoutGroup` is often clearer when several shared IDs belong to one component.

## Identity is not list position

A `layoutId` must describe the logical thing being animated, not its current array index. When items reorder or move between containers, index-based IDs make Motion connect the wrong nodes.

React `key` and Motion `layoutId` solve related but different problems:

- `key` gives React identity among siblings.
- `layoutId` gives Motion visual identity across layouts.

They often derive from the same stable data ID, but their scopes differ.

## Shape correction

Shared elements of different sizes are projected with transforms, so corners and shadows can appear stretched. Put `borderRadius` or `boxShadow` in `style`, `initial`, or another Motion-readable value so scale correction can run.

The example uses `style={{ borderRadius: 999 }}`. CSS still provides the background and positioning, while Motion receives the numeric radius it needs to correct the projected shape.

## Layering

Shared elements may temporarily overlap both their source and destination. Create intentional stacking:

- Give the item a positioning context.
- Put decorative backdrops below interactive content.
- Set `pointer-events: none` on the decoration.
- Remember that transforms create stacking contexts.

Relying only on DOM order often produces a highlight that covers adjacent labels during movement.

## Keeping a source during exit

When an element must remain long enough to animate back to a source, wrap the conditional tree in `AnimatePresence`. Presence controls how long an exiting node stays mounted; `layoutId` controls the shared geometry. They are complementary tools.

The current behavior and advanced options are covered in [layout animations](https://motion.dev/docs/react-layout-animations) and [`LayoutGroup`](https://motion.dev/docs/react-layout-group).
