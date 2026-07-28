# Designing Interface Motion

Animation design begins with an explanation, not a curve. Write down what the user should learn from the change. If the answer is only “make it feel lively,” the effect needs a clearer role or should be removed.

## Useful roles for motion

Interface motion commonly serves one of these roles:

- **Feedback** confirms an action or state change.
- **Orientation** preserves spatial relationships while content moves or changes hierarchy.
- **Continuity** connects two representations of the same object.
- **Attention** highlights a new or urgent result.
- **Demonstration** explains a process that is difficult to understand from static states.

Meaning must also exist in text, color with sufficient contrast, shape, status, or structure. Motion can reinforce a message but should not be its only carrier.

## Start from the two states

Design the static states first:

```css
.sheet {
  opacity: 0;
  transform: translateY(1rem);
}

.sheet[data-state='open'] {
  opacity: 1;
  transform: translateY(0);
}
```

Verify reading order, focus behavior, hit targets, and the final layout before adding timing. Then ask what relationship the movement should explain. A sheet entering from the bottom can suggest that it belongs to the current viewport; a random diagonal path usually adds no information.

## Duration follows distance and frequency

There is no universal perfect duration. Consider:

- distance traveled and amount of visual change;
- element size and perceived mass;
- whether the action is direct manipulation or passive feedback;
- how often the interaction repeats;
- device and input conditions.

Frequently repeated controls should settle quickly. A larger navigational change may need more time to preserve orientation. Never delay the underlying action just to let decoration finish.

## Easing communicates force

An entering element often responds well to an ease-out curve: it moves promptly, then settles. An exiting element can use a shorter ease-in curve because it is leaving the user's focus. Movement between two visible positions often benefits from easing at both ends.

These are design hypotheses, not laws. Compare the motion at normal speed, during rapid interruption, and in its real layout. A curve that looks elegant in an isolated square may feel unresponsive on a button.

## Origin, direction, and hierarchy

Movement should begin near its cause:

- A menu can scale from its trigger edge.
- A selection indicator can move from the previous item.
- A disclosed region can expand from the control that reveals it.

Use one dominant movement per moment. When every child moves in a different direction, the interface loses hierarchy. Secondary elements can follow with smaller distances, opacity changes, or a short stagger.

## Motion tokens

Shared tokens create rhythm while preserving room for contextual changes:

```css
:root {
  --motion-duration-fast: 140ms;
  --motion-duration-medium: 240ms;
  --motion-ease-enter: cubic-bezier(0.2, 0.8, 0.2, 1);
  --motion-ease-exit: cubic-bezier(0.4, 0, 1, 1);
  --motion-distance-small: 0.5rem;
}
```

Tokens should express intent, not force every interaction to use the same number. Update them from measured product behavior rather than copying a universal scale.

## Design the reduced-motion variant

Reduced motion is an alternate design:

```css
@media (prefers-reduced-motion: reduce) {
  :root {
    --motion-duration-fast: 0.01ms;
    --motion-duration-medium: 0.01ms;
    --motion-distance-small: 0rem;
  }
}
```

Large translation, zoom, rotation, parallax, and repeated oscillation are strong candidates for removal. A short opacity change may remain when it helps communicate state and does not delay the task. Test the result rather than assuming “shorter” is always comfortable.

## Practice

Design a notification that appears after a save. It should confirm success without stealing focus, settle quickly during repeated saves, and remain understandable with all motion removed.

## Solution

```html
<p class="save-notice" role="status" data-state="hidden">
  <span aria-hidden="true">✓</span>
  Changes saved
</p>
```

```css
.save-notice {
  position: fixed;
  inset: auto 1rem 1rem auto;
  margin: 0;
  padding: 0.75rem 1rem;
  border-radius: 0.6rem;
  color: #0b4f34;
  background: #dff7eb;
  opacity: 0;
  transform: translateY(var(--motion-distance-small, 0.5rem));
  pointer-events: none;
  transition:
    opacity var(--motion-duration-fast, 140ms) linear,
    transform var(--motion-duration-medium, 240ms)
      var(--motion-ease-enter, ease-out);
}

.save-notice[data-state='visible'] {
  opacity: 1;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .save-notice {
    transform: none;
    transition-duration: 0.01ms;
  }
}
```

The checkmark, message, and live status carry the confirmation. Position is stable, focus is not moved, and the reduced-motion branch removes travel while preserving the state update.
