# Combining Page and Component Queries

A page-level media query and a component-level container query can describe different layers of the same interface.

Consider an email reader. A wide page uses metadata beside the message:

![A wide email layout with metadata beside the message body](../../images/06_responsive_css_19_01_web_copy_of_an_email_the_first_column_taking_up_roughly_one_third_of_the_available_space_shows_the_metadata_like_the_sender_the_subject_line_and_the_date_the_second_column_filling_the_remaining_space_shows_the_body_of_an_email.png)

A narrow page stacks metadata above the message:

![A narrow email layout with metadata above the message body](../../images/06_responsive_css_19_02_same_email_as_before_except_on_a_narrower_screen_the_layout_shifts_to_a_single_column_with_the_metadata_stacked_above_the_main_content.png)

The metadata region can become **wider** when the viewport crosses into the one-column layout. Its internal design therefore has no monotonic relationship with viewport width.

## The fragile viewport-only approach

A viewport-only solution might need several unrelated intervals:

```css
@media (35rem <= width < 42rem), (width >= 60rem) {
  .metadata-list {
    /* Wide metadata layout */
  }
}
```

Those thresholds depend on page columns, gaps, and padding. Changing an unrelated region can invalidate them.

## Separate the two decisions

Let the media query own the page composition, and let the metadata container own its internal composition:

```html
<article class="email-layout">
  <aside class="metadata-region">
    <dl class="metadata-list">
      <div>
        <dt>From</dt>
        <dd>Avery Chen</dd>
      </div>
      <div>
        <dt>Reply-to</dt>
        <dd>support@example.com</dd>
      </div>
      <div>
        <dt>Sent</dt>
        <dd>July 9, 2026</dd>
      </div>
    </dl>
  </aside>

  <section class="message">
    <h1>Some thoughts about passion</h1>
    <p>The message body begins here.</p>
  </section>
</article>
```

```css
.email-layout {
  display: grid;
  grid-template-columns: minmax(14rem, 1fr) minmax(0, 2fr);
  gap: 2rem;
}

@media (width < 48em) {
  .email-layout {
    grid-template-columns: minmax(0, 1fr);
  }
}

.metadata-region {
  container: metadata / inline-size;
}

.metadata-list {
  display: grid;
  gap: 0.75rem;
  margin: 0;
}

.metadata-list > div {
  min-inline-size: 0;
}

.metadata-list dt {
  font-weight: bold;
}

.metadata-list dd {
  margin: 0;
  overflow-wrap: anywhere;
}

@container metadata (inline-size >= 22rem) {
  .metadata-list > div {
    display: grid;
    grid-template-columns: 6rem minmax(0, 1fr);
    gap: 1rem;
  }
}
```

The `48em` media breakpoint answers “when should the whole page stack?” The `22rem` container breakpoint answers “when can each metadata row afford two columns?” Each threshold is tied directly to the content it controls.

The compact state is the base state, so lack of container-query support leaves a usable fallback. Progressive enhancement should start with the state least likely to overflow.

## Named and nested containers

An unnamed query selects the nearest eligible ancestor. Names prevent a component from accidentally switching to a newly introduced inner container:

```css
.page-shell {
  container: page / inline-size;
}

.metadata-region {
  container: metadata / inline-size;
}

@container page (inline-size >= 70rem) {
  .message {
    columns: 2;
  }
}

@container metadata (inline-size >= 22rem) {
  .metadata-list > div {
    grid-template-columns: 6rem minmax(0, 1fr);
  }
}
```

Container names are case-sensitive identifiers. The shorthand before the slash is the name; after the slash is the type.

This layered pattern generalizes to cards in dashboards, toolbars inside panes, tables inside sidebars, and blocks inside CMS layouts: use media queries for environment-level decisions and container queries for reusable component decisions.
