# React Portals and the Browser Top Layer

A React portal renders children into a DOM node outside their usual DOM parent while keeping them in the same React tree.

That sentence contains the important boundary:

- **DOM placement changes.**
- React context, state ownership, and event propagation still follow the React tree.
- A portal does **not** automatically escape CSS clipping or stacking.
- A portal does **not** place content in the browser's top layer.

## A minimal portal

Provide a stable target in the document shell, outside the application root:

```html
<body>
  <div id="app"></div>
  <div id="overlay-root"></div>
</body>
```

Then render into it:

```jsx
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export function Overlay({ children }) {
  const [target, setTarget] = useState(null);

  useEffect(() => {
    setTarget(document.getElementById('overlay-root'));
  }, []);

  if (!target) {
    return null;
  }

  return createPortal(
    <div className="overlay-layer">
      {children}
    </div>,
    target
  );
}
```

Looking up the target in an effect avoids reading `document` during server rendering. The target must already exist when `createPortal` is called; changing the target node recreates the portal content.

## What happens to CSS

CSS uses the **physical DOM ancestry** after the portal is placed. If `#overlay-root` is outside a card with `overflow: hidden`, transforms, or a low stacking context, the portaled node is no longer a CSS descendant of that card and those ancestors no longer constrain it.

That is why this structure can solve some clipping and stacking problems:

```text
body
├── #app
│   └── .clipped-card
│       └── React component that requests an overlay
└── #overlay-root
    └── physical DOM node created by the portal
```

But the result depends entirely on the target:

```text
.clipped-panel
└── #overlay-root
    └── portaled tooltip
```

In the second structure, the tooltip is still a descendant of `.clipped-panel`; the portal has not escaped anything. The target can also sit inside another stacking context or containing block. “Uses a portal” is therefore not enough information to predict CSS behavior.

Even a target under `<body>` is still subject to the document's remaining CSS and viewport constraints. Inspect the rendered DOM and its ancestors.

## React events still follow the React tree

Events from portal content bubble through React ancestors, not according to physical DOM ancestry:

```jsx
function Card() {
  function handleCardClick() {
    console.log('React ancestor received the click');
  }

  return (
    <article onClick={handleCardClick}>
      <Overlay>
        <button type="button">
          Portaled button
        </button>
      </Overlay>
    </article>
  );
}
```

Clicking the button can call `handleCardClick`, even though the button is physically outside the `<article>`. If that is undesirable, stop propagation at the appropriate UI boundary or move the handler. Native DOM event paths and React's logical component path are related but not identical.

Context also remains available:

```jsx
<ThemeProvider value="dark">
  <Overlay>
    <ThemedMenu />
  </Overlay>
</ThemeProvider>
```

`ThemedMenu` can still read `ThemeProvider` because the portal remains in that React subtree.

## Portals do not create accessible overlays

Moving nodes does not supply:

- a dialog or menu role;
- an accessible name;
- initial focus and focus restoration;
- focus containment when a modal requires it;
- Escape-key or outside-click behavior;
- background inertness;
- collision detection and viewport-aware placement.

Use a well-tested accessible component or implement the correct interaction pattern. A portal is a rendering primitive, not a dialog, tooltip, or menu primitive.

## The browser top layer is different

The browser maintains a **top layer** above ordinary document stacking contexts. A modal `<dialog>` opened with `showModal()` and an open popover are promoted there. They are not trapped by ordinary ancestor `z-index` or `overflow` clipping.

A React component can use a native dialog without a portal:

```jsx
import { useEffect, useRef } from 'react';

export function ModalDialog({ open, onClose, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog ref={dialogRef} onClose={onClose}>
      {children}
      <form method="dialog">
        <button type="submit">Close</button>
      </form>
    </dialog>
  );
}
```

`showModal()` also makes the rest of the document inert while that modal is topmost. Focus behavior and labeling still require care, but the primitive supplies semantics and modality that a generic portaled `<div>` does not.

For a non-modal disclosure, the Popover API can be declarative:

```html
<button popovertarget="filters">Filters</button>

<section id="filters" popover aria-label="Filters">
  <label>
    Status
    <select>
      <option>Open</option>
      <option>Closed</option>
    </select>
  </label>
</section>
```

Choose based on behavior:

| Need | Appropriate primitive |
| --- | --- |
| Render React content into another DOM-owned region | `createPortal` |
| Move a component outside a problematic CSS ancestor | Portal to a target outside that ancestor |
| Modal semantics, modality, and top-layer placement | `<dialog>.showModal()` |
| Non-modal top-layer disclosure with light-dismiss behavior | Popover API |

Read the official [React `createPortal` reference](https://react.dev/reference/react-dom/createPortal) and the browser's [top-layer model](https://developer.mozilla.org/en-US/docs/Glossary/Top_layer) together; they solve different problems.
