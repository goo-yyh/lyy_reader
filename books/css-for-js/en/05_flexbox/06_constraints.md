# Constraints

Grow and shrink factors express preferences. Minimum and maximum sizes establish boundaries that the flex algorithm must respect.

In a row, the most common constraints are `min-width` and `max-width`; in a column, they are `min-height` and `max-height`. Logical properties such as `min-inline-size` and `max-inline-size` can express the same intent across writing modes.

## How constraints join the algorithm

The browser calculates a flex base size, applies min/max constraints to form a hypothetical main size, and freezes items when a constraint is reached during flexible sizing.

```css
.rail {
  flex: 1 1 15rem;
  min-width: 9rem;
  max-width: 18rem;
}
```

This rail prefers to start at `15rem`, may grow or shrink, but cannot finish below `9rem` or above `18rem`.

Constraints can override a ratio. Three items with equal `flex-grow` factors will not stay equal after one hits `max-width`; the remaining positive free space is redistributed to siblings that can still grow.

## The min-width: auto trap

For a flex item whose overflow is not scrollable, the initial `min-width: auto` in a row is often content-based. This protects readable content, but it can also make a nested region overflow unexpectedly:

```html
<section class="shell">
  <aside class="sidebar">Filters</aside>
  <main class="results">
    <p class="long-value">order-2026-07-28-with-a-very-long-unbroken-identifier</p>
  </main>
</section>
```

```css
.shell {
  display: flex;
}

.sidebar {
  flex: 0 0 12rem;
}

.results {
  flex: 1 1 0;
  min-width: 0;
}

.long-value {
  overflow-wrap: anywhere;
}
```

`min-width: 0` permits `.results` to become narrower than its content-based automatic minimum. `overflow-wrap` then defines what the text should do. The two declarations solve different layers of the problem.

In a flex column with a scrollable child, the analogous fix is often `min-height: 0` on the child that must become shorter than its content.

See the [CSS Flexbox specification's automatic minimum-size section](https://www.w3.org/TR/css-flexbox-1/#min-size-auto) for the normative rules.

## Exercise 1: Capped sidebar layout

Requirements:

- center the whole pair when the container is wider than the content;
- give navigation one share and main content two shares;
- cap navigation at `9.375rem`;
- cap main content at `31.25rem`.

```html
<div class="layout">
  <nav aria-label="Sections">Navigation</nav>
  <main>Main content</main>
</div>
```

```css
.layout {
  display: flex;
  justify-content: center;
}

.layout nav {
  flex: 1 1 0;
  min-width: 0;
  max-width: 9.375rem;
}

.layout main {
  flex: 2 1 0;
  min-width: 0;
  max-width: 31.25rem;
}
```

The zero bases make the positive space divisible in a 1:2 ratio. Once either maximum is reached, any remaining space stays outside the pair because `justify-content: center` centers the constrained items.

## Exercise 2: Three-column application shell

Build two equal side rails that prefer `15.625rem`, never become narrower than `9.375rem`, and yield space more aggressively than the main column. Hide the primary navigation below `43.75rem`.

```html
<div class="app-shell">
  <nav class="rail primary-nav" aria-label="Primary">
    Navigation
  </nav>
  <main class="feed">Feed</main>
  <aside class="rail" aria-label="Contacts">
    Contacts
  </aside>
</div>
```

```css
.app-shell {
  display: flex;
  justify-content: center;
}

.rail {
  flex: 1 3 15.625rem;
  min-width: 9.375rem;
  max-width: 15.625rem;
}

.feed {
  flex: 2 1 31.25rem;
  min-width: 0;
  max-width: 50rem;
}

@media (max-width: 43.75rem) {
  .primary-nav {
    display: none;
  }
}
```

The rails have identical declarations, so they stay equal unless their contents impose different constraints. Their larger shrink factor makes them absorb a greater share of negative free space. Because scaled shrink factors also include each base size, “three times the factor” does not mean “exactly three times the pixels” in every layout.

Once a rail reaches its minimum, it freezes and the remaining deficit is recalculated. When the navigation is hidden, it no longer participates and the two remaining columns resolve the space again.

Do not use extreme factors as a substitute for a breakpoint when the design has a real mode change. Ratios express relative priority; media or container queries express discrete layout states.
