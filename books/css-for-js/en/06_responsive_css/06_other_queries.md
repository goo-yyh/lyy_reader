# Media Queries Beyond Width

Media queries describe the user's output environment and preferences, not a device brand. Width is only one available signal.

## Hover and pointer capabilities

`hover` and `pointer` describe the **primary pointing device** selected by the user agent:

| Feature | Values | Meaning |
| --- | --- | --- |
| `hover` | `hover`, `none` | Whether the primary pointer can conveniently hover |
| `pointer` | `fine`, `coarse`, `none` | The primary pointer's positional accuracy |
| `any-hover` | `hover`, `none` | Whether any available pointer can conveniently hover |
| `any-pointer` | `fine`, `coarse`, `none` | Accuracy offered by any available pointer |

A hybrid laptop may have both touch and a trackpad, so more than one `any-pointer` value can match. These features say nothing about keyboard or voice input.

Treat hover as an enhancement:

```css
.button {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

@media (hover: hover) and (pointer: fine) {
  .button {
    text-decoration: none;
  }

  .button:hover {
    text-decoration: underline;
  }
}

.button:focus-visible {
  outline: 0.2rem solid currentColor;
  outline-offset: 0.2rem;
}
```

Never put required content or the only interaction path behind `:hover`. Keep focus styles independent, and give every input mode adequately sized targets. A coarse-pointer query can increase spacing, but it should not be used to make the default target unreasonably small:

```css
.control {
  min-block-size: 2.75rem;
  min-inline-size: 2.75rem;
}

@media (pointer: coarse) {
  .control {
    min-block-size: 3rem;
    min-inline-size: 3rem;
  }
}
```

The precise semantics are defined by [Media Queries Level 4](https://www.w3.org/TR/mediaqueries-4/#mf-interaction).

## User preferences

Preference media features let the page cooperate with browser and operating-system settings:

```css
:root {
  color-scheme: light dark;
}

@media (prefers-color-scheme: dark) {
  :root {
    --surface: #171717;
    --text: #f5f5f5;
  }
}

@media (prefers-reduced-motion: reduce) {
  .decorative-animation {
    animation: none;
  }
}

@media (prefers-contrast: more) {
  .muted {
    color: CanvasText;
  }
}

@media (forced-colors: active) {
  .icon-button {
    border: 1px solid ButtonText;
  }
}
```

Reduced motion usually means removing or replacing non-essential movement, especially large scaling, panning, and parallax. Do not indiscriminately disable all transitions when a small state transition helps people understand what changed.

Forced-colors mode can override author colors and remove effects such as shadows. Prefer semantic HTML and system colors; use `forced-color-adjust: none` only for content whose meaning would otherwise be lost.

## Other environments

Print rules are useful for removing controls, revealing link destinations, and avoiding awkward page breaks:

```css
@media print {
  nav,
  .toolbar {
    display: none;
  }

  article {
    max-width: none;
  }
}
```

`orientation`, `aspect-ratio`, `resolution`, `color-gamut`, and `display-mode` solve narrower problems. Query the property that actually constrains the design. For example, a landscape phone and a short desktop window share an orientation but may require very different layouts.
