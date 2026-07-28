# Grid Construction

Grid construction means choosing the tracks that form the layout. We normally define columns explicitly and allow rows to grow with content, but either axis can be explicit or implicit.

## Fixed, intrinsic, and flexible tracks

```html
<div class="layout">
  <aside>Tools</aside>
  <main>Document</main>
  <aside>Inspector</aside>
</div>

<style>
  .layout {
    display: grid;
    grid-template-columns: 12rem minmax(0, 1fr) max-content;
    gap: 1rem;
  }
</style>
```

These columns use three sizing families:

- `12rem` is a fixed track.
- `max-content` is an intrinsic track sized from its contents.
- `minmax(0, 1fr)` is flexible: it can shrink to zero and receives a share of remaining space.

An `fr` unit does not mean a percentage of the container. Grid first accounts for fixed tracks, intrinsic contributions, and gaps, then distributes free space among flexible tracks.

```css
.three-columns {
  grid-template-columns: 10rem 2fr 1fr;
}
```

After the fixed column and gaps are handled, the second flexible track receives two thirds of the free space and the third receives one third. Content-based minimums can still force tracks wider, which is why `minmax(0, 1fr)` is often safer than a bare `1fr` for shrinkable content.

## Explicit columns, implicit rows

```html
<ol class="results">
  <li>Alpha</li>
  <li>Beta</li>
  <li>Gamma</li>
  <li>Delta</li>
  <li>Epsilon</li>
</ol>

<style>
  .results {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-rows: minmax(4rem, auto);
    gap: 0.75rem;
  }
</style>
```

The three columns belong to the explicit grid. Auto-placement needs two rows, so it creates implicit rows. `minmax(4rem, auto)` gives each at least `4rem` while allowing taller content to expand it.

`grid-auto-rows` can contain a pattern:

```css
.striped {
  grid-auto-rows: 3rem 5rem;
}
```

The implicit row sizes repeat `3rem`, `5rem`, `3rem`, `5rem`, and so on.

![A grid overlay showing constructed tracks](../../images/08_css_grid_04_03_screenshot_of_the_css_grid_devtools_showing_the_above_grid_with_grid_annotations.png)

## Explicit rows

Rows should be explicit when the design establishes a deliberate row structure:

```html
<div class="app-shell">
  <header>Header</header>
  <main>Scrollable workspace</main>
  <footer>Status</footer>
</div>

<style>
  .app-shell {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr) auto;
    height: 100dvh;
  }

  .app-shell main {
    overflow: auto;
  }
</style>
```

The container has a definite height, so the middle `1fr` row can consume its remaining height. `minmax(0, 1fr)` lets the scrolling item become smaller than its content.

## Placement can grow the grid

An item may name a line beyond the explicit grid:

```html
<div class="board">
  <div class="note">Placed in an implicit column</div>
</div>

<style>
  .board {
    display: grid;
    grid-template-columns: repeat(2, 8rem);
    grid-auto-columns: 6rem;
  }

  .note {
    grid-column: 4;
  }
</style>
```

The explicit grid has lines 1–3. Placing `.note` in column 4 requires lines 4 and 5, so Grid creates implicit columns. This is powerful when intentional and confusing when caused by a typo; inspect the grid overlay when unexpected horizontal space appears.

## Gaps belong to the grid

```html
<div class="cards">
  <article>A</article>
  <article>B</article>
  <article>C</article>
</div>

<style>
  .cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    column-gap: 1.5rem;
    row-gap: 1rem;
  }
</style>
```

The shorthand is `gap: <row-gap> <column-gap>`. Gaps appear only between tracks, so they do not create unwanted space around the outside edge. A gap still consumes space before `fr` tracks divide what remains.

## Repeating track patterns

![A sketch of a weekly planner](../../images/08_css_grid_04_04_a_handdrawn_sketch_of_a_weekly_planner.png)

![The planner annotated with its columns](../../images/08_css_grid_04_05_the_same_sketch_but_with_annotations_for_the_columns.png)

`repeat()` reduces duplication without changing the resulting grid:

```css
.planner {
  grid-template-columns: 5rem repeat(5, minmax(7rem, 1fr));
}
```

It can repeat a whole pattern, including named lines:

```css
.schedule {
  grid-template-columns: [times] 5rem repeat(5, [day-start] 1fr [day-end]);
}
```

Integer repetition creates a known number of explicit tracks. `auto-fill` and `auto-fit`, covered later, choose the repetition count from available space.

## Exercise: Mondrian composition

Recreate a composition with four columns and three rows. The large red panel spans two columns and two rows; black gutters separate every panel.

![A Mondrian-inspired grid composition](../../images/08_css_grid_04_06_a_website_in_the_style_of_piet_mondrian.png)

Start with semantic-free decorative boxes because this is a visual exercise:

```html
<div class="mondrian" aria-label="Abstract geometric composition">
  <div class="panel red"></div>
  <div class="panel cream-a"></div>
  <div class="panel blue"></div>
  <div class="panel cream-b"></div>
  <div class="panel yellow"></div>
  <div class="panel dark"></div>
</div>
```

One complete solution:

```css
.mondrian {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr 1fr 0.7fr;
  grid-template-rows: 8rem 6rem 5rem;
  gap: 0.75rem;
  max-width: 42rem;
  padding: 0.75rem;
  background: #151515;
}

.panel {
  min-width: 0;
  background: #f4eedf;
}

.red {
  grid-area: 1 / 1 / 3 / 3;
  background: #d7352a;
}

.cream-a {
  grid-column: 3 / 5;
}

.blue {
  grid-area: 2 / 4 / 4 / 5;
  background: #2457a6;
}

.cream-b {
  grid-area: 2 / 3 / 4 / 4;
}

.yellow {
  grid-column: 1;
  background: #f1cb3a;
}

.dark {
  grid-column: 2;
  background: #252525;
}
```

The important move is to describe the composition in lines and spans rather than tuning widths on individual panels.

## Exercise: Calendar

Build a seven-column calendar. Each day is a `2rem` square and the outer border must wrap the grid exactly.

![A 30-day calendar](../../images/08_css_grid_04_07_a_small_calendar_showing_30_days_in_an_unnamed_month.png)

```html
<ol class="calendar" aria-label="Month">
  <li>1</li>
  <li>2</li>
  <li>3</li>
  <li>4</li>
  <li>5</li>
  <li>6</li>
  <li>7</li>
  <li>8</li>
  <li>9</li>
  <li>10</li>
  <li>11</li>
  <li>12</li>
  <li>13</li>
  <li>14</li>
  <li>15</li>
  <li>16</li>
  <li>17</li>
  <li>18</li>
  <li>19</li>
  <li>20</li>
  <li>21</li>
  <li>22</li>
  <li>23</li>
  <li>24</li>
  <li>25</li>
  <li>26</li>
  <li>27</li>
  <li>28</li>
  <li>29</li>
  <li>30</li>
</ol>
```

```css
.calendar {
  display: grid;
  grid-template-columns: repeat(7, 2rem);
  grid-auto-rows: 2rem;
  width: max-content;
  margin: 0;
  padding: 0;
  border: 0.25rem solid #222;
  list-style: none;
}

.calendar li {
  display: grid;
  place-items: center;
  box-sizing: border-box;
  border-right: 1px solid #888;
  border-bottom: 1px solid #888;
}

.calendar li:nth-child(7n) {
  border-right: 0;
}

.calendar li:nth-last-child(-n + 2) {
  border-bottom: 0;
}
```

`width: max-content` shrink-wraps the calendar around its seven fixed tracks. The last row contains only days 29 and 30, so the final selector removes their bottom borders without pretending that empty cells exist.
