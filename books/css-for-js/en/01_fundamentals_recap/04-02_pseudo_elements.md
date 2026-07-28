# Pseudo-elements

Pseudo-elements let a selector target a specific part of an element, such as its placeholder text, or style a generated box that does not require an extra HTML element.

For example, we can style the placeholder text in a form input with `::placeholder`:

```html
<style>
  input {
    font-size: 1rem;
  }
  input::placeholder {
    color: goldenrod;
  }
</style>

<label>
  Postal Code:
  <input
    type="text"
    placeholder="A1A 1A1"
  />
</label>
```

Pseudo-elements use two colons (`::`). A few older pseudo-elements also accept the legacy single-colon syntax for compatibility.

`::placeholder` represents the placeholder text while it is visible. It does not create a node in the DOM, and JavaScript cannot select it as though it were an HTML element.

> **Placeholders and accessibility**
>
> Placeholder text may provide an example or formatting hint, but it must not replace a persistent `<label>`. It disappears after the user enters a value and is often rendered with reduced contrast. The example above keeps “Postal Code” as the label and uses the placeholder only to show the expected format.

## before and after

Two of the most common pseudo-elements are `::before` and `::after`.

Here's an example:

```html
<style>
  p::before {
    content: '→ ';
    color: deeppink;
  }
  
  p::after {
    content: ' ←';
    color: deeppink;
  }
</style>

<p>
  This paragraph has little arrows!
</p>
```

These pseudo-elements generate boxes **inside the element**, before and after its content. The visual result can resemble adding spans:

```html
<style>
  .pseudo-pseudo {
    color: deeppink;
  }
</style>

<p>
  <span class="pseudo-pseudo">→ </span>
  This paragraph has little arrows!
  <span class="pseudo-pseudo"> ←</span>
</p>
```

The generated boxes are not DOM nodes and are not exact substitutes for spans. Their `content` may be exposed inconsistently by assistive technologies, so meaningful text and controls belong in HTML.

They are well suited to decorative effects that do not carry information. In that case, use an empty `content` string:

```html
<style>
  p::before {
    content: '';
    display: block;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: peachpuff;
    margin: 8px;
  }
</style>

<p>
  This paragraph has a decorative circle.
</p>
```

Generated content should not be required to understand or operate the interface. The page should retain the same meaning if these decorative boxes are absent.
