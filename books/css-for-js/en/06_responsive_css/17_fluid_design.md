# Fluid Layouts

A responsive layout can change in two broad ways:

- **Conditional:** a media or container query selects a different composition at a threshold.
- **Intrinsic:** Grid, Flexbox, wrapping, and constraints continuously negotiate the available space.

Neither is inherently better. Use an intrinsic rule when the browser can infer the desired result from content constraints; use an explicit query when several elements must change together or the composition has distinct states.

## A wrapping two-part card

This layout needs two columns only when each region can retain a useful minimum:

```html
<article class="author-card">
  <section>
    <h2>Becky Chambers</h2>
    <p>Science-fiction author known for character-driven stories.</p>
  </section>

  <nav aria-label="Selected bibliography">
    <a href="/book/psalm">A Psalm for the Wild-Built</a>
    <a href="/book/galaxy">The Galaxy, and the Ground Within</a>
  </nav>
</article>
```

```css
.author-card {
  display: flex;
  flex-wrap: wrap;
}

.author-card > section {
  flex: 2 1 18rem;
  min-inline-size: 0;
  padding: 1.5rem;
}

.author-card > nav {
  flex: 1 1 15rem;
  min-inline-size: min(100%, 15rem);
  padding: 1.5rem;
}
```

When the two flex bases and padding no longer fit, the navigation wraps. The break is caused by the component's contents, not by a device category. If both sections must switch border radii, source order, or interaction behavior at exactly the same point, a container query will be clearer.

Grid offers a similar intrinsic pattern for repeated cards:

```css
.card-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1.5rem;
}
```

`min(100%, 16rem)` prevents the track's minimum from overflowing containers narrower than `16rem`.

## A fluid form

Flex wrapping can support several form arrangements without a viewport query, but the constraints should be explicit:

```html
<form class="signup-form">
  <label class="field">
    <span>Name</span>
    <input name="name" autocomplete="name">
  </label>

  <label class="field field--email">
    <span>Email address</span>
    <input name="email" type="email" autocomplete="email">
  </label>

  <button type="submit">Subscribe</button>
</form>
```

```css
.signup-form {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  gap: 1rem;
}

.field {
  flex: 1 1 12rem;
  min-inline-size: min(100%, 12rem);
}

.field--email {
  flex-grow: 2;
  flex-basis: 20rem;
}

.field > span,
.field > input {
  display: block;
  inline-size: 100%;
}

.signup-form button {
  flex: 0 1 auto;
  min-block-size: 2.75rem;
}
```

![A form annotation showing that placeholder text is not a persistent label](../../images/06_responsive_css_17_01_screenshot_of_the_form_above_with_an_annotation_showing_that_name_is_a_placeholder.png)

A placeholder is an input hint, not a label: it disappears after entry and may not provide a reliable accessible name. Keep a visible `<label>` even when the layout is compact.

## Choosing the simpler model

Intrinsic design works well for card grids, tag lists, toolbars, and small groups that can wrap independently. Explicit queries work better when:

- multiple descendants must flip as one system;
- the narrow and wide states have different hierarchy;
- wrapping would create a confusing intermediate state;
- a component needs to expose a deliberate compact or spacious mode.

The best responsive CSS makes its constraints visible. A short media or container query is preferable to a clever flex interaction that future maintainers cannot predict.
