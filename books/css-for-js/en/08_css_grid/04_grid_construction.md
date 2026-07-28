# Grid Construction

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/05-grid-construction

So we've seen how CSS Grid can *implicitly* create a grid when we pass it some children. But the real magic with CSS Grid comes from being able to *explicitly* define our own grids.

Let's start by defining some columns. We do that with the `grid-template-columns` property:

This property controls two things:

- The number of columns we want our grid to have
- The individual widths of each column

In this case, we're specifying that we want a 2-column grid, where the first column takes up 25% of the available space, and the second column takes up 75%.

**Unlike in Flexbox, these values aren't “suggestions”, they're hard limits.** Try resizing the “Result” pane above; the first column never stops shrinking, even when there isn't enough space for its content!

This behaviour can cause problems. If our column happens to have a large image, it'll overflow by default:

## Flexible columns

What if we want our columns to grow if their contents won't otherwise fit?

For that, we have a new `fr` unit:

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns: 1fr 3fr;
  }
</style>

<div class="wrapper">
  <aside>
    <img
      alt="Curious-looking dog"
      src="https://courses.joshwcomeau.com/cfj-mats/dog-one-300px.jpg"
    />
  </aside>
  <main>Main content</main>
</div>
```

The `fr` unit brings Flexbox-style flexibility to CSS Grid. You can think of it kinda like `flex-grow`, except that it's operating on the *columns*, and not on the actual child elements.

`fr` stands for “fraction”. In this example, we're saying that the first column should take up 1 "unit" of space, and the second column should take up 3 "units". There are 4 units total, so the first column is 1/4th, the second column is 3/4ths.

Like `flex-grow`, the `fr` unit is flexible. In this example, our first column *wants* to take up 1/4th of the available space, but its child is too wide, so it grows to accommodate it.

This behaviour only happens with the `fr` unit (as well as `auto`). Pixels, rems, and percentages are all hard limits.

The other thing to note about `fr` is that it distributes *available* space. Consider this situation:

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns: 200px 2fr 1fr;
  }
</style>

<div class="wrapper">
  <aside>1</aside>
  <main>2</main>
  <section>3</section>
</div>
```

First, the grid reserves 200px for the first column. Then, it distributes whatever space remains to the other 2. This is how `flex-grow` works when we *don't* set `flex-basis` to 0.

## Implicit rows

CSS Grid is a two-dimensional layout mode. Let's start working in two dimensions!

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
</style>

<div class="wrapper">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
  <div class="item">5</div>
  <div class="item">6</div>
  <div class="item">7</div>
</div>
```

In this example, we've created a 2-column grid, and then we've given it 7 children. The default behaviour in CSS Grid is that every child gets its own cell. Our grid will implicitly create as many rows as it needs to.

How tall will these rows be? By default, they grow and shrink as-needed, based on the children. Consider this example:

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  
  .item:nth-of-type(1) {
    background: pink;
    height: 50px;
  }
  .item:nth-of-type(2) {
    background: peachpuff;
    height: 30px;
  }
  .item:nth-of-type(3) {
    background: lavender;
    height: 40px;
  }
  .item:nth-of-type(4) {
    background: honeydew;
    height: 80px;
  }
</style>

<div class="wrapper">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
</div>
```

Our grid has 2 rows, with 2 children per row. In the first row, our tallest child is the first one, at 50px, so the grid is given a height of 50px. In the second row, the second column holds the taller child at 80px, and so it gets a height of 80px.

Here's how that looks:

Grid children![](../../images/08_css_grid_04_01_stem.png)Grid structure![](../../images/08_css_grid_04_02_stem.png)

You can also verify this using the CSS Grid devtools:

![Screenshot of the CSS Grid devtools, showing the above grid with grid annotations](../../images/08_css_grid_04_03_screenshot_of_the_css_grid_devtools_showing_the_above_grid_with_grid_annotations.png)

Implicit rows are handy when we're rendering based on some data, like a search results page. We can toss a bunch of items into our grid and trust that each row will be the right size for the content.

But what if we want to control the heights of each row?

## Explicit rows

When creating whole layouts in CSS Grid, it's common to give each row an explicit height. We can do this with the `grid-template-rows` property.

```html
<style>
  .wrapper {
    display: grid;
    grid-template-rows: 64px 1fr 100px;
    min-height: 100%;
  }
</style>

<div class="wrapper">
  <header>My Website</header>
  <main>Content goes here</main>
  <footer>Copyright notice</footer>
</div>
```

We've created three rows: a 64px-tall header, a 100px-tall footer, and a main content area that fills the remaining space.

Note that in order for the grid to fill the page, we've had to use the [min-height percentage trick](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height) from Module 1. We could also set `min-height: 100vh`, but it's not quite as mobile-friendly.

## Out-of-bounds items

Let's imagine we create an explicit CSS Grid with 1 column and 3 rows. By default, each child will be assigned to its own cell.

What happens if we include more than 3 children?

```html
<style>
  .wrapper {
    display: grid;
    grid-template-rows: 1fr 1fr 1fr;
    height: 100vh;
  }
</style>

<div class="wrapper">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
</div>
```

In this example, we've only declared 3 rows, but added 4 children, so the browser creates a 4th row and squeezes it in. It doesn't cause an overflow, it just means that there's less available space for the other elements.

It's a bit misleading to think about “implicit grids” and “explicit grids”. It's more accurate to say that *individual rows / columns* can be implicit or explicit. An “explicit grid” can still generate implicit columns or rows if we add additional children.

## Gaps

As with Flexbox, we can build gutters into our grid with the `gap` property:

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
</style>

<div class="wrapper">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
  <div class="item">5</div>
  <div class="item">6</div>
  <div class="item">7</div>
</div>
```

What if we only want there to be a gap between rows, and not between columns? We can specify two values, one for each direction:

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
    /* 8px between rows, 0px between columns */
    gap: 8px 0px;
  }
</style>

<div class="wrapper">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
  <div class="item">5</div>
  <div class="item">6</div>
  <div class="item">7</div>
</div>
```

`gap` is a relatively modern feature, though it's grown to be [quite well-supported](https://caniuse.com/mdn-css_properties_gap_grid_context) in modern browsers. If you need to support Internet Explorer, you should use the `grid-gap` property instead. The two properties can be used interchangeably.

## The “repeat” function

Let's suppose we're building a weekly planner / agenda application.

![A handdrawn sketch of a weekly planner](../../images/08_css_grid_04_04_a_handdrawn_sketch_of_a_weekly_planner.png)

We need 6 columns: 1 wide column for the "metadata", and then 5 equal-width columns for each day of the week.*

![The same sketch, but with annotations for the columns](../../images/08_css_grid_04_05_the_same_sketch_but_with_annotations_for_the_columns.png)

We could write out each column verbatim:

```css
.calendar {
  grid-template-columns:
    250px 1fr 1fr 1fr 1fr 1fr;
}
```

This is fine, but it's an annoying bit of friction. It's also harder to tell at a glance exactly how many columns there are.

Fortunately, CSS Grid introduces a function that makes life a little bit easier:

```css
.calendar {
  grid-template-columns: 250px repeat(5, 1fr);
}
```

We're saying that we should repeat the `1fr` value 5 times. The end result is the same, but it's easier to read.

This is most commonly used with the `fr` unit, but it doesn't have to be! We can use any unit, like `repeat(4, 200px)`.

## Exercises

### Mondrifans

Piet Mondrian was a Dutch painter, famous for his paintings of colorful squares.

Let's suppose we're building a Mondrian fan club site, and we want the layout to match his aesthetic:

![A website in the style of Piet Mondrian](../../images/08_css_grid_04_06_a_website_in_the_style_of_piet_mondrian.png)

Give it a shot in the playground below. Some helpful design guidelines have been added in the comments.

**Note:** This playground starts with an all-black background color, and this can give the impression that it's bugged / hasn't loaded. Sorry for any confusion!

**Solution:**

> Video skipped.

> Solution code
>

>
> ```css
> html, body {
>   height: 100%;
> }
>
> .wrapper {
>   --blue: hsl(250deg 100% 55%);
>   --yellow: hsl(50deg 100% 50%);
>   --red: hsl(350deg 100% 45%);
>   --white: hsl(0deg 0% 100%);
>   display: grid;
>   grid-template-columns: 200px 1fr;
>   grid-template-rows: 200px 1fr;
>   gap: 32px 16px;
>   min-height: 100%;
> }
>
> body {
>   background: hsl(0deg 0% 2%);
>   padding: 0;
>   margin: 0;
> }
>
> .blue-box {
>   background: var(--blue)
> }
> .red-box {
>   background: var(--red);
> }
> header {
>   background: var(--yellow);
>   display: flex;
>   justify-content: flex-end;
>   align-items: flex-end;
>   padding: 8px 16px;
> }
> main {
>   background: var(--white);
> }
> ```

### Calendar

Let's create a mini calendar:

![A small calendar showing 30 days in an unnamed month](../../images/08_css_grid_04_07_a_small_calendar_showing_30_days_in_an_unnamed_month.png)

Some notes:

- The dark outer border is part of the challenge! It should wrap neatly around the calendar.
- To keep things simple, we're assuming that the 1st day of the month is a Sunday.
- Each day on the calendar should be a square, sized at 2rem x 2rem.
  
  *
- We're using React for this one, to make it easier to generate the 30 child elements we need. But you shouldn't need to tweak any of the JSX, only the CSS.

**Solution:**

> Video skipped.

> Solution code
>

>
> ```jsx
> function Calendar() {
> ```
