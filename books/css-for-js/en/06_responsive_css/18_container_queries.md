# Container Queries

Media queries respond to the output environment. Container queries respond to an ancestor that actually allocates space to a component. This distinction matters when the same card can appear in a sidebar, a grid, a modal, or a full-width page.

These profile cards all use a compact layout:

![A compact profile card for Anthony Harris](../../images/06_responsive_css_18_01_005.png)

![A compact profile card for Dr. Kai Bechstein](../../images/06_responsive_css_18_02_012.png)

![A compact profile card for Faajal Singh](../../images/06_responsive_css_18_03_013.png)

With more allocated width, the component can use a horizontal composition:

![A wide profile-card composition](../../images/06_responsive_css_18_04_007.png)

The viewport alone cannot predict the card's width. A flexible grid can produce narrow and wide cards on the same row:

![A profile card in a flexible grid](../../images/06_responsive_css_18_05_003.png)

![Another profile card in a flexible grid](../../images/06_responsive_css_18_06_007.png)

![A third profile card in a flexible grid](../../images/06_responsive_css_18_07_008.png)

![Five cards where each card chooses a layout from its own allocated width](../../images/06_responsive_css_18_08_grid_of_5_cards_the_first_row_has_3_cards_and_each_card_uses_the_narrow_layout_the_second_row_only_has_2_cards_and_so_each_card_in_that_row_uses_the_wide_layout.png)

## Establish a size container

A size query needs an eligible ancestor. The usual choice is `inline-size`:

```html
<li class="profile-card-shell">
  <article class="profile-card">
    <img src="/avatars/anthony.jpg" alt="">
    <div>
      <h2>Anthony Harris</h2>
      <p>Staff UI/UX Designer</p>
      <button>Follow</button>
    </div>
  </article>
</li>
```

```css
.profile-card-shell {
  container: profile / inline-size;
}

.profile-card {
  display: grid;
  gap: 1rem;
  padding: 1rem;
}

@container profile (inline-size >= 24rem) {
  .profile-card {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    padding: 1.5rem;
  }
}
```

The shell is measured; the descendant card is styled. Size container queries apply to descendants, not to the query container itself. Without a name, the query uses the nearest ancestor that supports the requested query type.

`container-type: inline-size` applies containment on the logical inline axis, which is width in a typical horizontal writing mode. The block axis can still grow with content. Use `container-type: size` only when both dimensions are independently sized; applying full size containment to an auto-height box can collapse its content contribution.

## Why containment is required

Without containment, a descendant could change the size being queried, which could flip the query, reverse the change, and repeat indefinitely. Size containment breaks that feedback loop by making the queried dimension independent of descendant layout.

Full size containment makes this especially visible:

![An axolotl image used to demonstrate how size containment changes parent sizing](../../images/06_responsive_css_18_09_an_axolotl_in_an_aquarium.png)

```css
.demo {
  contain: size;
}
```

If `.demo` has no explicit or externally determined size, its content no longer contributes to either dimension and the box can collapse. `container-type: inline-size` is less disruptive for normal document flow because only the inline dimension is contained.

## Query units and relative units

Container query units express a percentage of the selected container:

```css
@container profile (inline-size >= 24rem) {
  .profile-card h2 {
    font-size: clamp(1.25rem, 1rem + 2cqi, 1.75rem);
  }
}
```

- `cqw` / `cqh`: container width / height;
- `cqi` / `cqb`: logical inline / block size;
- `cqmin` / `cqmax`: the smaller / larger container dimension.

If no eligible size container exists for an axis, these units fall back to the corresponding small-viewport unit. Use them inside a known container context so this fallback is not surprising.

Unlike relative units in media queries, `em` in a size-container query is resolved from the query container's computed font size:

```css
@container profile (inline-size >= 30em) {
  .profile-card {
    /* 30em is relative to the profile container. */
  }
}
```

## Current query types

Size queries are the core reusable-layout tool. Style queries can currently test custom-property state in supporting browsers, and newer scroll-state queries can test conditions such as a sticky element being stuck. These newer forms have different support profiles; use them as progressive enhancements and check the current compatibility data.

The current syntax and containment behavior are documented in [MDN's container-query guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries) and [CSS Containment Level 3](https://www.w3.org/TR/css-contain-3/).
