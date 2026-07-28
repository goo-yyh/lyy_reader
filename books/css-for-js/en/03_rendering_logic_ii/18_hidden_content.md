# Hidden Content and Accessibility

“Hidden” can mean several different things:

- not painted;
- not participating in layout;
- not reachable by pointer or keyboard;
- not exposed in the accessibility tree;
- not searchable with find-in-page;
- still mounted in the DOM but inactive.

No single CSS property represents every meaning. Choose a primitive from the behavior the interface needs.

## Behavior matrix

| Technique | Layout space | Painted | Pointer/keyboard | Accessibility tree | Can descendants opt out? |
| --- | --- | --- | --- | --- | --- |
| `display: none` | No | No | No | No | No |
| `hidden` | Normally no | No | No | No | No |
| `visibility: hidden` | Yes | No | No | No | A descendant can set `visible` |
| `opacity: 0` | Yes | Transparent | Still active | Still exposed | Not meaningfully |
| `inert` | Unchanged | Unchanged | Disabled | Excluded | Modal dialog is a special escape |
| `aria-hidden="true"` | Unchanged | Unchanged | Unchanged | Excluded | `false` cannot undo an ancestor |
| Visually-hidden CSS | Tiny/offscreen | Not perceivable | Depends on element | Exposed | Not applicable |

The accessibility-tree column describes normal HTML behavior in current user agents. Always test critical interfaces with the assistive technologies you support.

## Remove content from layout and interaction

### `display: none`

```html
<button type="button">One</button>
<button class="removed" type="button">Two</button>
<button type="button">Three</button>
```

```css
.removed {
  display: none;
}
```

The hidden button generates no box, takes no space, cannot receive focus, and is not exposed to assistive technology.

CSS is appropriate when visibility depends on a media query:

```css
.desktop-navigation {
  display: none;
}

@media (min-width: 64rem) {
  .desktop-navigation {
    display: block;
  }

  .mobile-navigation {
    display: none;
  }
}
```

If both versions contain controls, keep their state consistent and ensure exactly one is available at each breakpoint. When visibility depends on application state rather than presentation, conditionally rendering the inactive branch can be simpler.

### The HTML `hidden` attribute

```html
<section id="account-panel" hidden>
  <h2>Account</h2>
  <button type="button">Sign out</button>
</section>
```

`hidden` says that the content is not currently relevant. User agents normally implement it with `display: none`, so layout, focus, and accessibility behavior are similar.

The attribute is semantic state, not a security boundary. The DOM content still exists, and author CSS can accidentally override the user-agent rule:

```css
/* Avoid broad rules that reveal hidden elements. */
section {
  display: block;
}
```

Use the DOM property to toggle state:

```js
const panel = document.querySelector('#account-panel');
panel.hidden = false;
```

### `hidden="until-found"`

Content that should start collapsed but remain discoverable by find-in-page and fragment navigation can use:

```html
<section id="advanced-settings" hidden="until-found">
  <h2>Advanced settings</h2>
  <p>Rarely used configuration…</p>
</section>
```

When a find or fragment operation targets its subtree, the browser reveals it before navigating. Unlike ordinary `hidden`, this state can still generate a containing box; margins, borders, and padding may remain visible. Verify support and layout before using it as an accordion replacement.

## Hide paint but preserve layout

`visibility: hidden` keeps the box in layout but suppresses rendering and interaction:

```css
.reserved-slot {
  visibility: hidden;
}
```

It is useful when the layout must reserve a stable area. Because `visibility` is inherited, descendants start hidden, but a descendant can explicitly become visible:

```css
.toolbar {
  visibility: hidden;
}

.toolbar .always-available {
  visibility: visible;
}
```

That exception can be useful, but mixed visible and invisible semantic containers can confuse accessibility tooling. Prefer a clearer DOM structure when possible.

## Transparency is not hidden state

`opacity: 0` makes a subtree transparent while leaving its layout, hit testing, focusability, selection, and accessibility exposure intact:

```css
.transparent-button {
  opacity: 0;
}
```

An invisible button can still be clicked or reached with Tab. `pointer-events: none` only disables pointer targeting; it does not remove keyboard focus or accessibility exposure:

```css
.not-a-complete-hide {
  opacity: 0;
  pointer-events: none;
}
```

Use opacity for visual transitions or partial transparency, not as the only hidden-state mechanism. During a fade-out, coordinate visual state with `hidden`, `visibility`, `inert`, or component unmounting so users do not interact with invisible controls.

Opacity values below `1` also create a stacking context.

## Disable a visible or temporarily covered subtree

The HTML `inert` attribute makes an element's flat-tree descendants non-interactive and removes them from the accessibility tree while leaving visual layout unchanged:

```html
<main id="workspace" inert>
  <button type="button">Save draft</button>
  <a href="/preview">Preview</a>
</main>
```

The content still looks active unless CSS communicates the state:

```css
[inert] {
  opacity: 0.6;
  cursor: not-allowed;
}
```

Do not put essential information only inside an inert subtree. A modal `<dialog>` opened with `showModal()` automatically makes the rest of the document inert while it is the topmost modal; a generic overlay does not.

`inert` and `aria-hidden` are not interchangeable. `inert` handles focus and interaction as well as accessibility exposure.

## Hide only from assistive technology

Use `aria-hidden="true"` for redundant or purely decorative content:

```html
<button type="button">
  <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
    <path d="M12 4v16M4 12h16"></path>
  </svg>
  Add item
</button>
```

`aria-hidden` does not change layout, paint, pointer events, or keyboard focus. Therefore:

- never put it on a focusable element;
- never put it on an ancestor of focusable descendants;
- do not add it redundantly to content already hidden with `display: none`, `visibility: hidden`, or `hidden`;
- remember that `aria-hidden="false"` cannot re-expose a descendant of an `aria-hidden="true"` ancestor.

For decorative `<img>` elements, `alt=""` is usually the native HTML solution.

## Hide visually but keep an accessible name

Icon-only controls need a programmatic name. One option is real text clipped to a tiny visual area:

```html
<button type="button">
  <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
    <path d="M4 12h16"></path>
  </svg>
  <span class="visually-hidden">Collapse sidebar</span>
</button>
```

```css
.visually-hidden:not(:focus):not(:active) {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
```

The legacy `clip` property and modern `clip-path` are separate properties; `clip` is not an alias for `clip-path`. Including both supports established visually-hidden patterns.

The focus exceptions make the same class suitable for a skip link:

```html
<a class="visually-hidden" href="#main">
  Skip to main content
</a>
```

When focused, the link becomes visible and operable. Do not apply the technique to large blocks of content or controls that sighted keyboard users also need to perceive.

`aria-label` is another way to name some controls:

```html
<button type="button" aria-label="Collapse sidebar">
  <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
    <path d="M4 12h16"></path>
  </svg>
</button>
```

Prefer visible text when practical. When choosing between visually hidden text and ARIA naming, test localization, voice control, and the target assistive technologies.

## Decision guide

- Content is absent from the current UI state: `hidden`, `display: none`, or do not render it.
- Content should be findable before it is revealed: consider `hidden="until-found"`.
- Layout space must remain reserved: `visibility: hidden`.
- A subtree stays visible but must be temporarily inactive: `inert`, plus a visual indication.
- Duplicate decoration should be ignored by assistive technology: `aria-hidden="true"` or native empty alternative text.
- Text should name a control without being visually displayed: a tested visually-hidden utility.
- A fade is required: animate `opacity`, but coordinate interaction and accessibility state separately.

The HTML behavior of [`hidden` and `inert`](https://html.spec.whatwg.org/dev/interaction.html) and the WAI rule that [`aria-hidden` must not contain focusable content](https://www.w3.org/WAI/standards-guidelines/act/rules/6cfa84/) provide the normative boundaries.
