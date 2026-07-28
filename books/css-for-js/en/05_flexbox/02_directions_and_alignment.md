# Directions and Alignment

Flexbox alignment becomes much easier once every property is tied to an axis.

## Main axis and cross axis

`flex-direction` chooses the main axis:

| Value | Main axis |
| --- | --- |
| `row` | The inline axis, from inline-start to inline-end |
| `row-reverse` | The inline axis with start and end swapped |
| `column` | The block axis, from block-start to block-end |
| `column-reverse` | The block axis with start and end swapped |

In horizontal, left-to-right English text, `row` usually looks horizontal from left to right and `column` looks vertical from top to bottom. These are not universal physical directions. Right-to-left text and vertical writing modes change where the logical start and end edges appear.

The cross axis is always perpendicular to the main axis.

## Container alignment properties

```css
.wrapper {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}
```

- `justify-content` distributes the group along the **main axis** after item sizes and auto margins are resolved.
- `align-items` supplies the default alignment for items along the **cross axis**.
- `align-self` lets one item override the container's `align-items` value.

The initial `align-items` value is `normal`, which behaves as `stretch` for typical flex items. Stretching only affects an item whose cross size is automatic; an explicit cross-axis `width` or `height`, a relevant intrinsic ratio, or a min/max constraint can limit the result.

Common `justify-content` values include `flex-start`, `flex-end`, `center`, `space-between`, `space-around`, and `space-evenly`. The distributed-space values divide **remaining** space; they do not resize the items themselves.

Common `align-items` values include `stretch`, `flex-start`, `flex-end`, `center`, and `baseline`.

## Exercise 1: Dialog actions

Place the Cancel and OK buttons at opposite ends of the action row.

![Dialog buttons aligned to opposite ends](../../images/05_flexbox_02_01_04_02_solution_a.png)

```html
<section class="dialog">
  <div class="body">
    <h2>Are you sure?</h2>
    <p>This action cannot be undone.</p>
  </div>
  <footer class="actions">
    <button type="button">Cancel</button>
    <button type="button">OK</button>
  </footer>
</section>
```

```css
.actions {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}
```

The row's main axis is horizontal in this writing mode, so `justify-content` controls the horizontal distribution. `gap` preserves a minimum separation if the dialog becomes narrow.

## Exercise 2: Center in the viewport

Center the marble on both axes.

![A golden marble centered in the viewport](../../images/05_flexbox_02_02_04_02_solution_b.png)

```html
<main class="viewport">
  <div class="marble" aria-label="Golden marble"></div>
</main>
```

```css
body {
  margin: 0;
}

.viewport {
  min-height: 100dvh;
  display: flex;
  justify-content: center;
  align-items: center;
}
```

With the default `row` direction, `justify-content` centers horizontally and `align-items` centers vertically. If the direction changes to `column`, the two properties still control main and cross axes, so their visible directions swap.

## Exercise 3: Responsive navigation

Stack links in a centered column on narrow screens, then distribute them in a row when enough space is available:

```html
<nav aria-label="Primary">
  <ul class="nav-list">
    <li><a href="/">Home</a></li>
    <li><a href="/browse">Browse</a></li>
    <li><a href="/contact">Contact</a></li>
  </ul>
</nav>
```

```css
.nav-list {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.nav-list a {
  display: block;
  padding: 0.5rem;
}

@media (min-width: 30rem) {
  .nav-list {
    flex-direction: row;
    justify-content: space-evenly;
  }
}
```

The HTML order stays meaningful at every width. Only the axis and distribution change.
