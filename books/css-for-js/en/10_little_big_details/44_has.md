# The Relational `:has()` Pseudo-class

Most selectors describe an element directly or move from an ancestor toward its descendants. `:has()` lets an element match according to a **relative selector** evaluated from that element.

```html
<article class="card">
  <h2>Release notes</h2>
  <p>Read the <a href="/changes">complete changelog</a>.</p>
</article>

<article class="card">
  <h2>Welcome</h2>
  <p>No related link is available yet.</p>
</article>
```

```css
.card:has(a) {
  border-color: var(--accent);
}
```

Only the card containing a link matches. The `a` is not selected; it is the condition used to select `.card`.

## State-based styling

Relational selectors are especially useful when a child state should change its surrounding group:

```html
<label class="field">
  <span>Email address</span>
  <input type="email" required>
  <small class="hint">Use an address you can access.</small>
</label>
```

```css
.field {
  display: grid;
  gap: 0.35rem;
  padding: 0.75rem;
  border: 2px solid var(--border);
}

.field:has(input:focus-visible) {
  border-color: var(--focus);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--focus), transparent 70%);
}

.field:has(input:user-invalid) {
  border-color: var(--error);
}
```

Keep the input's own focus indicator unless the group indicator is unambiguous and equally visible. If a group contains multiple focusable descendants, a single outer outline may not reveal which control has focus.

`:focus-within` is a simpler choice when **any** focused descendant should trigger the same state. `:has(input:focus-visible)` is more precise when the descendant type or pseudo-class matters.

## Sibling relationships

Because the argument is relative to the candidate element, `:has()` can look at following siblings:

```html
<label class="form-label" for="company">Company</label>
<input id="company" required>
```

```css
.form-label:has(+ input:required)::after {
  content: ' *';
  color: var(--error);
}
```

The label matches because its immediately following sibling is a required input. Preserve the semantic `required` attribute; the generated asterisk is only a visual supplement.

## Page-level conditions

A high-level element can respond to a meaningful descendant:

```css
body:has(dialog[open]) {
  overflow: hidden;
}
```

This can prevent background page scrolling while a dialog is open. It does not implement a modal by itself: use a real `<dialog>` shown modally, manage initial and returning focus, provide a close action, and test scroll locking on mobile viewports.

For most application state, an explicit class or data attribute remains clearer:

```css
[data-navigation='open'] {
  overflow: hidden;
}
```

Use `:has()` when the DOM already contains the exact state and duplicating it would create synchronization work.

## Specificity and selector design

`:has()` takes the specificity of the most specific selector in its argument list. That can make a rule unexpectedly difficult to override:

```css
/* Specificity comes from .toolbar and #save. */
.panel:has(.toolbar #save) {
  border-color: var(--accent);
}
```

Use `:where()` when the condition should not add specificity:

```css
.panel:has(:where(.toolbar #save)) {
  border-color: var(--accent);
}
```

Keep conditions scoped and understandable. `.card:has(> img)` is easier to reason about than a page-wide selector that searches for many unrelated descendants.

`:has()` cannot be nested inside itself, and pseudo-elements are generally not valid conditions unless a specification explicitly allows them. These restrictions avoid cyclic matching.

## Progressive enhancement

When the relationship is decorative, provide a base style and enhance it:

```css
.card {
  border: 1px solid var(--border);
}

@supports selector(.card:has(> a)) {
  .card:has(> a) {
    border-color: var(--accent);
  }
}
```

When the relationship is essential—for example, hiding or enabling critical controls—provide equivalent markup or JavaScript behavior for every supported browser. Feature queries detect syntax support; product behavior still needs tests with real content, keyboard navigation, and dynamic updates.
