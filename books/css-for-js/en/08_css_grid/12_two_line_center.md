# Two-Line Center

Sometimes the middle item must sit at the exact center of a container even when the content on the two sides has different widths.

![A box centered within its parent](../../images/08_css_grid_12_01_a_box_that_is_horizontally_and_vertically_centered_within_its_parent.svg)

`display: flex` with `justify-content: space-between` does not guarantee this: the middle item is centered between its siblings' edges, not necessarily between the container edges.

## Equal flexible side tracks

```html
<header class="site-header">
  <a class="back" href="/">Back to projects</a>
  <strong class="brand">Atlas</strong>
  <button class="menu">Menu</button>
</header>

<style>
  .site-header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    align-items: center;
    gap: 1rem;
  }

  .back {
    justify-self: start;
    min-width: 0;
  }

  .brand {
    grid-column: 2;
  }

  .menu {
    justify-self: end;
  }
</style>
```

The first and third tracks receive equal shares of remaining space, so the auto-sized middle track stays on the container's center line. `minmax(0, 1fr)` allows the side tracks to shrink instead of forcing the whole header wider.

## Handling long side content

Mathematical centering cannot create space that does not exist. Decide how side content should yield:

```css
.site-header .back {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (width < 30rem) {
  .site-header {
    grid-template-columns: 1fr auto;
  }

  .site-header .brand {
    grid-column: 1;
    grid-row: 1;
    justify-self: start;
  }

  .site-header .back {
    display: none;
  }
}
```

At narrow widths, preserving every label and exact centering may be impossible. A responsive structural change is more robust than allowing items to overlap.

## Overlay alternative

Absolute positioning can also center the brand independently:

```css
.site-header {
  position: relative;
  display: flex;
  justify-content: space-between;
}

.site-header .brand {
  position: absolute;
  inset-inline-start: 50%;
  translate: -50% 0;
}
```

This removes the brand from normal flow, so the side content can pass underneath it. Use the three-track grid when collision avoidance and intrinsic sizing matter; use an overlay only when overlap is explicitly managed.
