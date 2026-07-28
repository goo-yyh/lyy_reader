# Grid Areas

Named areas let a template describe the shape of a layout directly. They are excellent for page-level arrangements whose regions have meaningful names.

## Declaring a template

```html
<div class="page">
  <header>Header</header>
  <nav>Navigation</nav>
  <main>Main content</main>
  <aside>Related</aside>
  <footer>Footer</footer>
</div>

<style>
  .page {
    display: grid;
    grid-template-columns: 12rem minmax(0, 1fr) 14rem;
    grid-template-areas:
      "header header header"
      "nav    main   aside"
      "footer footer footer";
    gap: 1rem;
  }

  header {
    grid-area: header;
  }

  nav {
    grid-area: nav;
  }

  main {
    grid-area: main;
  }

  aside {
    grid-area: aside;
  }

  footer {
    grid-area: footer;
  }
</style>
```

Each quoted string is a row; each token is a column. Every row must contain the same number of tokens.

Repeated names must form a single rectangle. An L-shaped named area is invalid and causes the whole `grid-template-areas` declaration to be ignored.

## Empty cells

Use one or more dots for an intentionally unnamed cell:

```css
.layout {
  grid-template-areas:
    "title title actions"
    "body  body  .";
}
```

Whitespace separates tokens; multiple adjacent dots still represent a single empty-cell token.

## Responsive rearrangement

Because the items keep stable area names, a media query can change only the template:

```css
@media (width < 48rem) {
  .page {
    grid-template-columns: 1fr;
    grid-template-areas:
      "header"
      "nav"
      "main"
      "aside"
      "footer";
  }
}
```

The DOM remains in a logical reading order. The mobile template also follows that order, while the wider template changes only the spatial arrangement.

## Generated line names

A named area also creates `-start` and `-end` line names. An area named `main` produces `main-start` and `main-end` lines in both axes.

```css
.annotation {
  grid-column: main-start / main-end;
}
```

This lets an item align with an area's boundaries without occupying the named area itself.

## Areas or lines?

Use areas when the design is easiest to understand as named regions. Use line placement when:

- many items follow the same repeating track pattern;
- an item spans a count rather than a semantic region;
- several items must overlap;
- the layout has many dynamic implicit rows.

The two techniques can coexist. Areas provide readable large-scale structure; line names and spans handle local exceptions.
