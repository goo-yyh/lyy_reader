# Fixed Positioning

`position: fixed` takes a box out of normal flow and places it inside a **fixed-position containing block**. When no ancestor establishes one, that containing block is based on the layout viewport, so the box stays in place while the document scrolls.

```html
<style>
  .help-button {
    position: fixed;
    right: max(24px, env(safe-area-inset-right));
    bottom: max(24px, env(safe-area-inset-bottom));
  }
</style>

<button class="help-button" type="button">
  Help
</button>
```

The safe-area environment variables keep the button away from display cutouts and system UI on supporting devices.

## Out of flow and inset behavior

Like an absolute box, a fixed box does not reserve space:

```css
.site-banner {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
}

main {
  /* Reserve space intentionally if the banner covers content. */
  padding-block-start: var(--banner-height);
}
```

Do not assume the rest of the document will move out of the way. If the banner has dynamic height, prefer a layout that keeps it in flow, or measure and expose its size deliberately.

If both insets on an axis remain `auto`, fixed positioning uses a static position derived from where the box would have participated in layout. The box is still out of flow and fixed to its containing block, but explicit insets are easier to understand and maintain.

The same stretch and centering rules as absolute positioning apply:

```css
.viewport-scrim {
  position: fixed;
  inset: 0;
  background: rgb(0 0 0 / 0.5);
}

.legacy-panel {
  position: fixed;
  inset: 0;
  width: min(32rem, calc(100% - 32px));
  height: min(24rem, calc(100dvh - 32px));
  margin: auto;
}
```

For a real modal, prefer `<dialog>.showModal()` when possible. It supplies top-layer placement and modality; a fixed `<div>` does not.

## Fixed does not always mean viewport-fixed

Several properties can make an ancestor establish the fixed-position containing block. Common examples include:

- `transform`, or the individual `translate`, `rotate`, and `scale` properties;
- `perspective`;
- `filter` and `backdrop-filter` in current browser implementations;
- `contain: layout`, `contain: paint`, `contain: content`, or `contain: strict`;
- `content-visibility: auto`;
- a `will-change` value that anticipates one of these effects.

```html
<style>
  .panel {
    transform: translateX(0);
    height: 240px;
    overflow: auto;
    border: 3px solid;
  }

  .save-button {
    position: fixed;
    right: 8px;
    bottom: 8px;
  }

  .spacer {
    height: 600px;
  }
</style>

<section class="panel">
  <div class="spacer"></div>
  <button class="save-button" type="button">Save</button>
</section>
```

The identity transform still changes layout semantics. `.panel` becomes the button's containing block, and the button moves with the panel's scrolled contents much like an absolute descendant.

This behavior is defined for transforms and containment; details for some effects have historically varied across engines. Test the browsers you support when relying on less common triggers.

## Diagnosing a captured fixed element

Inspect every ancestor. This helper reports common suspects without pretending to replace the specifications or DevTools:

```js
function findFixedPositionSuspects(element) {
  const suspects = [];
  let ancestor = element?.parentElement;
  const differsFromNone = (value) =>
    Boolean(value && value !== 'none');

  while (ancestor) {
    const style = getComputedStyle(ancestor);
    const reasons = [];

    if (differsFromNone(style.transform)) reasons.push('transform');
    if (differsFromNone(style.translate)) reasons.push('translate');
    if (differsFromNone(style.rotate)) reasons.push('rotate');
    if (differsFromNone(style.scale)) reasons.push('scale');
    if (differsFromNone(style.perspective)) reasons.push('perspective');
    if (differsFromNone(style.filter)) reasons.push('filter');
    if (differsFromNone(style.backdropFilter)) {
      reasons.push('backdrop-filter');
    }
    if (style.contentVisibility === 'auto') reasons.push('content-visibility');

    const contain = style.contain.split(/\s+/);
    if (
      contain.some((value) =>
        ['layout', 'paint', 'content', 'strict'].includes(value)
      )
    ) {
      reasons.push('contain');
    }

    const willChange = style.willChange
      .split(',')
      .map((value) => value.trim());
    if (
      willChange.some((value) =>
        [
          'transform',
          'translate',
          'rotate',
          'scale',
          'perspective',
          'filter',
          'backdrop-filter',
          'contain',
        ].includes(value)
      )
    ) {
      reasons.push('will-change');
    }

    if (reasons.length > 0) {
      suspects.push({ element: ancestor, reasons });
    }

    ancestor = ancestor.parentElement;
  }

  return suspects;
}

const target = document.querySelector('.save-button');
console.table(findFixedPositionSuspects(target));
```

After locating a suspect:

1. Verify it in computed styles and by temporarily disabling the declaration.
2. Remove the declaration if it is unnecessary.
3. Move the fixed element to a DOM target outside that ancestor if the component architecture allows it.
4. If using a React portal, remember that it only helps when the **portal target** is outside the problematic ancestor.
5. Consider a native top-layer primitive if the UI is actually a dialog or popover.

## Viewport and print considerations

- Fixed content can obscure zoomed text, browser controls, or an on-screen keyboard. Constrain dimensions and keep critical controls reachable.
- `100dvh` tracks the dynamic viewport better than legacy `100vh` for many full-height interfaces, but content should still be able to scroll.
- In paged media, fixed boxes are associated with the page area and may be repeated on every page. Use print styles when that is not desired.
- Parts placed outside the fixed containing block may be unreachable because document scrolling does not reveal them.

The current containing-block definition is in [CSS Positioned Layout](https://www.w3.org/TR/css-position-3/#def-cb).
