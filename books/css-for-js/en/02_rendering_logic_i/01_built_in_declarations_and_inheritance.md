# Built-in Declarations and Inheritance

![Rendering Logic I cover](../../images/02_rendering_logic_i_01_cover.png)

CSS does not begin with a blank canvas. Even a document with no author stylesheet has readable headings, separated paragraphs, underlined links, and usable form controls. Those defaults come from the browser's **user-agent stylesheet**.

A browser's rules for a paragraph are roughly equivalent to:

```css
p {
  display: block;
  margin-block: 1em;
}
```

The exact declarations are an implementation detail and can vary by browser, operating system, and element state. What matters is their place in the cascade: ordinary author styles normally override ordinary user-agent styles.

```css
/* This author rule replaces the browser's paragraph margins. */
p {
  margin-block: 0;
}
```

Default styles also carry useful semantics. A heading is visually distinct, a link is recognizable, and a focused control has an indicator. A reset can make a design more predictable, but removing every default indiscriminately can also remove important affordances. Reset deliberately, and provide a visible replacement whenever you suppress a focus or link style.

## Inheritance

Some CSS properties pass their values from a parent element to its descendants. Consider a paragraph containing emphasized text:

```html
<style>
  p {
    color: deeppink;
  }
</style>

<p>
  I know <em>you</em> are, but what am I?
</p>
```

The `<em>` element is pink even though no selector targets it. `color` is an **inherited property**. When an element has no winning declaration for an inherited property, it receives the computed value from its parent.

This behavior is property-specific. Typography-related properties such as `color`, `font-family`, `font-size`, and `line-height` commonly inherit. Box-model properties such as `border`, `padding`, and `margin` normally do not:

```html
<style>
  p {
    border: 2px solid hotpink;
  }
</style>

<p>
  I know <em>you</em> are, but what am I?
</p>
```

Only the paragraph gets a border. If `border` inherited automatically, every nested phrase would create another box.

The two defaults are:

- If a property is inherited and no declaration wins, use the parent's computed value.
- If a property is not inherited and no declaration wins, use the property's initial value.

The “computed value” detail matters. Inheritance does not copy the exact text of the parent's declaration. The browser first resolves dependencies such as relative units and custom properties, then passes the resulting computed value to the child.

```html
<style>
  main {
    font-size: 1.25rem;
  }
</style>

<main>
  Parent text
  <p>
    Child text
    <span>Grandchild text</span>
  </p>
</main>
```

The paragraph inherits from `<main>`, and the `<span>` inherits from the paragraph. Inheritance follows the document tree one parent at a time; it does not follow selector names, component imports, or the element that happens to establish a containing block.

You can check whether a property inherits in its reference definition. The formal definition includes an **Inherited** field; [MDN's inheritance guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Inheritance) explains the same model in more detail.

## Explicit defaulting

Every CSS property accepts several global keywords:

```css
.example {
  color: inherit;
  border-color: initial;
  font-weight: unset;
  background: revert;
}
```

- `inherit` takes the computed value from the parent, even for a property that does not normally inherit.
- `initial` uses the property's specification-defined initial value. This is not necessarily the browser's styled default for that HTML element.
- `unset` acts like `inherit` for inherited properties and `initial` for non-inherited properties.
- `revert` rolls the property back to a lower cascade origin, which often reveals the user or user-agent style again.

`inherit` is especially useful when a more specific rule prevents normal inheritance. Links are a common example:

```html
<style>
  a {
    color: inherit;
  }
</style>

<p>
  This paragraph contains <a href="#">a hyperlink</a>.
</p>
<p style="color: firebrick;">
  This paragraph contains <a href="#">another hyperlink</a>.
</p>
```

The links now use the surrounding text color. Their underline remains unless another declaration removes it, so they can still be recognizable as links. If color is the only visual distinction in a particular design, preserve or add another cue.

## Practice

Predict which boxes and colors appear:

```html
<style>
  .card {
    color: rebeccapurple;
    border: 2px solid;
  }

  .card a {
    color: inherit;
  }

  .card strong {
    border: inherit;
  }
</style>

<article class="card">
  Read <a href="#">the <strong>important note</strong></a>.
</article>
```

### Solution

The article text, link, and `<strong>` text are all purple. The article's `color` inherits through the tree, and the link explicitly opts back into that inheritance.

There is one visible border, around the article. `border` would not normally inherit, but `border: inherit` explicitly copies the parent's computed border. The `<strong>` inherits it from its direct parent, the link; because the link has no border declaration, its computed border is the initial no-border value. This means the `<strong>` has **no visible border**.

That last detail is the point of the exercise: `inherit` always reads from the direct parent, not from the nearest ancestor that happened to specify the property. To give `<strong>` the card's border, target it directly with the intended border value or expose that value through a custom property.
