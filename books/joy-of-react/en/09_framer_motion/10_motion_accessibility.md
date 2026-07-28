# Motion Accessibility

Motion can explain continuity, but large movement, zooming, spinning, and parallax can trigger dizziness, nausea, headaches, or loss of orientation for some people.

Operating systems expose a “Reduce motion” preference:

![macOS settings showing the Reduce Motion preference](../../images/09_framer_motion_10_01_macos_system_preferences_showing_the_reduce_motion_setting.png)

Web applications read it through the `prefers-reduced-motion` media query. The setting does not rewrite a site automatically; application code must define the reduced experience.

## CSS policy

Start with the static or reduced experience and add non-essential movement only when the user has not requested reduction:

```css
.notice {
  opacity: 1;
}

@media (prefers-reduced-motion: no-preference) {
  .notice {
    animation: notice-enter 240ms ease-out;
  }
}

@keyframes notice-enter {
  from {
    opacity: 0;
    transform: translateY(0.5rem);
  }
}
```

This progressive pattern avoids depending on animation for final visibility or state.

## A site-wide Motion policy

`MotionConfig` can respect the operating-system preference throughout a subtree:

```jsx
import { MotionConfig } from 'motion/react';

export default function App({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}
```

With `reducedMotion="user"`, Motion disables transform and layout animations when the user requests reduction. Animations of values such as opacity and background color can remain.

The other policy values are useful deliberately:

- `"always"` forces reduced motion and is useful for tests.
- `"never"` ignores the system preference and should not be the site default.

## Design an alternative, not only an off switch

`useReducedMotion` returns the current preference and updates if it changes. Use it when a smaller fade communicates the same state change better than movement:

```jsx
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'motion/react';

export default function StatusPanel({ visible }) {
  const reduceMotion = useReducedMotion();
  const offset = reduceMotion ? 0 : 16;

  return (
    <AnimatePresence>
      {visible && (
        <motion.section
          key="status"
          initial={{ opacity: 0, y: offset }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: offset }}
          aria-live="polite"
        >
          Changes saved
        </motion.section>
      )}
    </AnimatePresence>
  );
}
```

Both paths communicate the same saved state. The reduced path removes spatial movement while retaining a brief opacity transition.

## Animation rules that protect users

- Avoid large automatic movement, repeated zooming, spinning, and parallax.
- Keep decorative motion brief and interruptible.
- Never require users to wait for animation before they can act.
- Do not flash content rapidly.
- Preserve focus, reading order, and the final state when animation is removed.
- Provide a product-level override when motion is central to the experience.
- Pause non-essential continuous animation when it is off-screen or the page is hidden.

Reduced motion does not mean reduced information. Replace spatial movement with opacity, color, an immediate state change, or concise text where appropriate.

## Test the preference

Browsers can emulate `prefers-reduced-motion` without changing the whole operating system:

![Chrome developer tools emulating prefers-reduced-motion](../../images/09_framer_motion_10_02_screenshot_of_the_chrome_devtools_showing_the_option_to_emulate_prefers_reduced.png)

In Chromium developer tools, open the Rendering panel and set “Emulate CSS media feature prefers-reduced-motion” to `reduce`. Also test the real operating-system setting because browser and embedded contexts can differ.

Verify:

- Initial rendering and hydration.
- Keyboard focus during entrance and exit.
- Rapid interaction while an animation is active.
- Content order and visibility with all transforms removed.
- Automated tests with `MotionConfig reducedMotion="always"`.

See the official [Motion accessibility guide](https://motion.dev/docs/react-accessibility) and [`useReducedMotion` reference](https://motion.dev/docs/react-use-reduced-motion).
