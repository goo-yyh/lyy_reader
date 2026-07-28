# Breakpoints

A breakpoint is a threshold where a conditional layout change becomes necessary. It is not a device category.

A desktop window can be narrow, a tablet can be split into two panes, a phone can be landscape, and browser zoom changes the CSS-pixel viewport. Names such as “tablet” are convenient shorthand but unreliable product logic.

## Choose breakpoints from content

Begin with the narrow layout and resize it slowly. Add a breakpoint where the current composition stops working:

- lines become uncomfortably long or short;
- controls collide or labels wrap badly;
- columns become too narrow for their contents;
- empty space becomes large enough to support a clearer composition.

Historical device-resolution clusters can help a team understand its traffic, but they should not dictate the CSS:

![Groups drawn around clusters of common viewport resolutions](../../images/06_responsive_css_07_01_the_data_visualization_from_above_but_with_handdrawn_circles_that_group_the_points.png)

Use analytics as evidence, not as a list of screens to target. The design must also work between popular values.

## Build a monotonic progression

Mobile-first queries usually create an easy-to-follow sequence:

```css
/* Base: a single-column composition */
.dashboard {
  display: grid;
  gap: 1rem;
}

@media (width >= 36em) {
  .dashboard {
    grid-template-columns: 12rem minmax(0, 1fr);
  }
}

@media (width >= 68em) {
  .dashboard {
    grid-template-columns: 16rem minmax(0, 1fr) 18rem;
  }
}
```

Each wider query adds or overrides only what changes. For a bounded state, use a shared, gap-free boundary:

```css
@media (36em <= width < 68em) {
  .dashboard__filters {
    position: sticky;
    inset-block-start: 1rem;
  }
}
```

## Manage shared thresholds

Plain CSS custom properties cannot be substituted into media-query conditions:

```css
:root {
  --wide: 68em;
}

/* Invalid: var() cannot be used in a media condition. */
@media (width >= var(--wide)) {
}
```

Options for keeping repeated thresholds consistent include:

- colocating a component's query with that component;
- documenting a small set of layout tokens and searching for their uses;
- generating queries with a build-time preprocessor or CSS-in-JS;
- using one-off component breakpoints when the component's content demands them.

For example, a CSS-in-JS project can generate ordinary CSS from named values:

```jsx
const BREAKPOINTS = {
  contentTwoColumn: 36,
  dashboardThreeColumn: 68,
};

const QUERIES = {
  contentTwoColumn: `(width >= ${BREAKPOINTS.contentTwoColumn}em)`,
  dashboardThreeColumn: `(width >= ${BREAKPOINTS.dashboardThreeColumn}em)`,
};

const Panel = styled.section`
  padding: 1rem;

  @media ${QUERIES.contentTwoColumn} {
    padding: 2rem;
  }
`;
```

The browser receives a normal media query after the build tool evaluates the template. Keep the numeric source in `em` rather than converting from an assumed `16px`; media-query `em` already represents the browser's initial font size.

## Shared values are defaults, not laws

A design system may have a few page-level thresholds, but a reusable component should change where **its own** content requires it. If many components need unrelated one-off viewport queries, consider container queries so each component can respond to the width it actually receives.

Finally, use width queries only for width-dependent decisions. Pointer capability, motion preference, color scheme, and print output each have their own media features.
