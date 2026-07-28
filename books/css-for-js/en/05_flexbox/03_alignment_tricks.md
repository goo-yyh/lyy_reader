# Alignment Techniques

Flexbox offers several alignment tools that solve different problems. Choosing among them starts with identifying whether the relationship belongs to the whole group, one item, or the space between groups.

## Baseline alignment

Center alignment compares item boxes:

![A guide through the centers of a logo and navigation text](../../images/05_flexbox_03_01_a_line_drawn_through_the_playground_above_shows_center_alignment.png)

When adjacent text uses different font sizes, geometrically centered boxes can make the text appear uneven. Baseline alignment compares the baselines used to lay out text:

![A guide through the shared text baseline](../../images/05_flexbox_03_02_a_line_drawn_through_the_playground_above_shows_center_alignment.png)

```html
<header class="site-header">
  <a class="logo" href="/">Tommy's</a>
  <nav class="links" aria-label="Primary">
    <a href="/">Home</a>
    <a href="/browse">Browse</a>
  </nav>
</header>
```

```css
.site-header {
  display: flex;
  align-items: baseline;
  gap: 2rem;
}

.logo {
  font-size: 2rem;
  font-weight: 700;
}

.links {
  display: flex;
  gap: 1rem;
}
```

With `align-items: baseline`, the first baselines of the flex items are aligned. A flex item's baseline may come from text inside a descendant; if an item has no usable baseline, the browser synthesizes one from its box.

Form controls and custom fonts can have platform-specific metrics. Test the actual control, font, empty state, zoom level, and supported browsers instead of assuming every box will share the desired baseline.

## Center a baseline-aligned group

Sometimes the group should be centered inside a taller region while its members remain baseline-aligned:

![A baseline-aligned logo and navigation centered in a taller header](../../images/05_flexbox_03_05_a_screenshot_showing_a_logo_and_navigation_which_are_baseline_aligned_but_then_centered_within_a_larger_container.png)

Use two layout levels. The outer container centers the group; the inner container aligns the text:

```html
<header class="header-shell">
  <nav class="primary-nav" aria-label="Primary">
    <a class="logo" href="/">Tommy's</a>
    <a href="/">Home</a>
    <a href="/browse">Browse</a>
  </nav>
</header>
```

```css
.header-shell {
  min-height: 6rem;
  display: flex;
  align-items: center;
}

.primary-nav {
  width: 100%;
  display: flex;
  align-items: baseline;
  justify-content: space-evenly;
}

.logo {
  font-size: 2rem;
  font-weight: 700;
}
```

One container cannot apply `center` and `baseline` to the same items on the same axis. Nesting creates two separate alignment relationships.

Use heading elements for document headings, not merely to obtain a large font. A repeated site logo is usually a home link; the page's real heading should describe that page.

## Override one item with align-self

`align-self` overrides the container's cross-axis alignment for one flex item:

```html
<section class="account-actions">
  <a class="back-link" href="/dashboard">← Go back</a>
  <a href="/account">View account</a>
  <a href="/transfer">Make a transfer</a>
  <a href="/loan">Request a loan</a>
</section>
```

```css
.account-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.back-link {
  align-self: flex-start;
}
```

The initial `align-self: auto` takes the container's `align-items` value. An explicit value such as `flex-start` replaces that default for the selected item.

## Why Flexbox has no justify-self

Flexbox distributes main-axis free space among a group of items. A per-item `justify-self` would conflict with that group calculation, so it has no effect in Flexbox.

To separate one item or one group on the main axis, an auto margin is often the direct tool:

```css
.toolbar {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.account-menu {
  margin-inline-start: auto;
}
```

The auto margin absorbs available main-axis space before `justify-content` distributes any remainder. Growth, shrinkage, nested groups, and sometimes Grid solve other main-axis requirements; none is a universal replacement.

## Exercise

Build a toolbar with a logo, three navigation links, and an account button. Align the text baselines, keep at least `1rem` between adjacent items, and push the account button to the logical end without changing the HTML order. Then switch the document to right-to-left direction and confirm that the logical auto margin moves the account button to the appropriate side.
