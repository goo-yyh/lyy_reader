# Icons

SVG is the default format for interface icons. It stores shapes instead of a fixed pixel grid, scales cleanly, and can inherit CSS color without downloading a font full of unrelated glyph mappings.

```svg
<svg viewBox="0 0 24 24" aria-hidden="true">
  <path
    d="M5 12h14M13 6l6 6-6 6"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>
```

`viewBox` defines the internal coordinate system. CSS controls the displayed size. `currentColor` makes the icon follow the element's computed `color`, including hover, disabled, and high-contrast states.

## Delivery choices

### Inline SVG or a component

Inlining exposes SVG attributes and child shapes to CSS:

```html
<a class="action" href="/next">
  <span>Next chapter</span>
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
</a>
```

This is ideal for small interface icons that need `currentColor`, animation, or component props. Repeating a large inline graphic many times increases HTML size, so shared assets may be better as files or sprites.

### External SVG image

```html
<img src="/icons/diagram.svg" alt="Checkout has three steps" />
```

An external image can be cached independently and keeps its internals isolated. The page cannot normally style its paths with `currentColor`. Its `alt` follows the same rules as any other image.

### SVG sprite

```html
<svg class="icon" aria-hidden="true">
  <use href="/icons/sprite.svg#arrow-right"></use>
</svg>
```

A sprite centralizes repeated symbols. Test external `<use>` behavior, CSS inheritance, and the build pipeline in all supported browsers. Each referenced symbol still needs a stable `viewBox`.

### Why not an icon font?

Icon fonts map pictures onto text characters. They can:

- expose meaningless fallback letters while loading;
- be announced as text unless carefully hidden;
- inherit text anti-aliasing and font loading behavior;
- make multicolor artwork and per-path styling awkward;
- turn one missing font request into many missing controls.

Use an existing icon font only when migration cost justifies it. New interfaces should generally start with SVG.

## Accessible names

The question is not “what does this shape look like?” but “what information or action must be conveyed?”

### An icon next to visible text

The text already names the control, so hide the icon from assistive technology:

```html
<button class="button">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M12 3v12M7 10l5 5 5-5M5 20h14" />
  </svg>
  <span>Download report</span>
</button>
```

### An icon-only button

Name the button and keep the graphic decorative:

```html
<button class="icon-button" type="button" aria-label="Close dialog">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
</button>
```

Use an action name such as “Close dialog”, not a shape name such as “X”. A tooltip can help pointer users but does not replace the accessible name.

### An informative standalone graphic

```html
<svg
  viewBox="0 0 24 24"
  role="img"
  aria-labelledby="status-title status-description"
>
  <title id="status-title">Deployment succeeded</title>
  <desc id="status-description">
    A check mark indicates that the production release completed.
  </desc>
  <path d="M4 12l5 5L20 6" />
</svg>
```

IDs must be unique when the graphic is repeated. Complex charts need an equivalent explanation in nearby HTML; a long SVG description alone is difficult to navigate.

The principles for naming controls are documented in [WAI's accessible name guidance](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/).

## Sizing and spacing

SVG is inline by default, so it can leave baseline space like a letter. Give component icons explicit geometry:

```css
.icon {
  display: block;
  inline-size: 1em;
  block-size: 1em;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.button {
  display: inline-flex;
  min-block-size: 2.75rem;
  align-items: center;
  gap: 0.5rem;
}
```

Size in `em` when the icon should scale with adjacent text. Use layout `gap` for spacing rather than embedding margins into a reusable icon component.

Stroke icons can look too light at very small sizes. Use an icon designed for that optical size rather than compensating with arbitrary CSS transforms.

## A reusable React component

```jsx
function ArrowRightIcon({ size = "1em", title }) {
  const labelled = Boolean(title);

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      role={labelled ? "img" : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
    >
      {labelled ? <title>{title}</title> : null}
      <path
        d="M5 12h14M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
```

When the surrounding control already has text or `aria-label`, omit `title` and let the component remain decorative. Do not give both the icon and the control the same name, or some screen readers may announce it twice.

## Practice: an icon action row

```html
<nav class="actions" aria-label="Document actions">
  <button type="button">
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v12M7 10l5 5 5-5M5 20h14" />
    </svg>
    <span>Download</span>
  </button>

  <button class="icon-button" type="button" aria-label="More document actions">
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </svg>
  </button>
</nav>
```

```css
.actions,
.actions button {
  display: inline-flex;
  align-items: center;
}

.actions {
  gap: 0.75rem;
}

.actions button {
  min-block-size: 2.75rem;
  gap: 0.5rem;
  padding-inline: 0.9rem;
  color: hsl(220deg 70% 35%);
}

.actions .icon-button {
  inline-size: 2.75rem;
  justify-content: center;
  padding: 0;
}
```
