# Native Control Accent Colors

Native checkboxes, radio buttons, range inputs, and progress indicators carry platform behavior that is expensive to reproduce correctly. The `accent-color` property lets them participate in a product palette without replacing their semantics or interaction.

```html
<form class="preferences">
  <label>
    <input type="checkbox" checked>
    Send weekly summary
  </label>

  <fieldset>
    <legend>Density</legend>
    <label><input type="radio" name="density" checked> Comfortable</label>
    <label><input type="radio" name="density"> Compact</label>
  </fieldset>

  <label>
    Text size
    <input type="range" min="80" max="140" value="100">
  </label>

  <progress value="72" max="100">72%</progress>
</form>
```

```css
.preferences {
  accent-color: hsl(275deg 75% 48%);
}
```

`accent-color` inherits, so one declaration can theme the controls in a region. The exact geometry, animation, and surrounding neutral colors remain under user-agent and operating-system control.

## Theme integration

Pair the accent with `color-scheme` so the rest of each native control also fits the surface:

```css
:root {
  color-scheme: light dark;
  --accent: hsl(275deg 75% 48%);
}

[data-theme='dark'] {
  color-scheme: dark;
  --accent: hsl(285deg 85% 72%);
}

form {
  accent-color: var(--accent);
}
```

Do not assume the authored color will be reproduced exactly. The user agent may adjust parts of a control to preserve contrast and system conventions.

## Keep native semantics

Changing the accent is not a reason to hide the real input and rebuild it from generic elements. Native controls already provide:

- Keyboard and pointer interaction.
- Form submission and validation behavior.
- Checked, indeterminate, disabled, and focus states.
- Platform accessibility mappings.
- High-contrast and system-theme adaptation.

If the design requires a completely custom control, preserve the native input when possible and test every state. A visual replacement made from a `<div>` or unrelated `<button>` does not automatically gain checkbox or radio semantics.

## Accessibility and fallback

Choose a color that remains distinguishable on the permitted light and dark surfaces, then test checked, unchecked, indeterminate, disabled, hover, active, and focus-visible states.

In forced-color mode, let the system choose:

```css
@media (forced-colors: active) {
  .preferences {
    accent-color: auto;
  }
}
```

When `accent-color` is unsupported or ignored for a particular control, the native control still works with its default appearance. That makes the property a safe progressive enhancement. Treat any visual difference across platforms as expected unless it hides state or reduces usability.
