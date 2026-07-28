# Color in Interface Details

Color can establish hierarchy, group related controls, highlight state, and give a product its visual identity. It is also easy to misuse: a palette that looks balanced on one display may lose contrast in sunlight, under a system color override, or for someone with a color-vision difference.

Use color as one layer of communication:

- Start with semantic roles such as text, surface, accent, success, warning, and danger.
- Give text and essential control boundaries sufficient contrast against their actual backgrounds.
- Pair status colors with text, icons, patterns, or shape changes.
- Test hover, focus, active, selected, disabled, and validation states—not only the default state.
- Allow native controls and forced-color modes to preserve usable system behavior.

Custom properties keep meaning separate from a particular palette:

```css
:root {
  --color-surface: hsl(220deg 25% 98%);
  --color-text: hsl(220deg 30% 14%);
  --color-accent: hsl(265deg 75% 48%);
  --color-danger: hsl(5deg 72% 42%);
  --color-border: hsl(220deg 20% 30% / 0.28);
}
```

Components should consume these roles instead of repeating raw color values. A theme can then replace the palette without changing what each color means.
