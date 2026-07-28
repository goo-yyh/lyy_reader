# Clamping Values

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/12-clamping-values

Let's suppose we have a column of text, and we want it to occupy 65% of the viewport:

We can do that with a percentage-based width, and some auto-margins for centering:

```css
.column {
  width: 65%;
  margin-left: auto;
  margin-right: auto;
}
```

This works great for the sizes shown in the GIF, but it doesn't scale well beyond that. On large screens, the lines are much too long to read comfortably:

![](../../images/06_responsive_css_12_01_clamping_values_65_percent_wide.png)

Meanwhile, on phones, the column is much too narrow:

![](../../images/06_responsive_css_12_02_clamping_values_65_percent_thin.png)

We can constrain this value using our friends `min-width` and `max-width`:

(Depending on your screen size, you might need to hit the icon to make the playground full-screen, to give you the space to see this effect, as you resize the "Result" pane.)

The really cool thing about `min-width` and `max-width` is that **we can mix units**. We can set our column to take up 65% of the available space, but limit it between 500px and 800px:

There's a problem though. When we reduce the viewport even further, we cause a horizontal overflow:

Why does this happen? Well, we've given our element a *minimum width* of 500px! Phone screens are narrower than that.

On mobile, we want our `.column` to fill the entire available width, which is the default behaviour of block-level elements. So, we can solve this by moving our styles to within a media query:

```css
@media (min-width: 550px) {
  .column {
    width: 65%;
    min-width: 500px;
    max-width: 800px;
  }
}
```

We set the query to trigger at 550px, 50px larger than our minimum width. We need to add a 50px buffer because of the page's built-in padding/margin. Otherwise, we'll still overflow slightly around 500px wide:

![A screenshot showing how a 500px column with 8px of padding on each side overflows a 500px viewport](../../images/06_responsive_css_12_03_a_screenshot_showing_how_a_500px_column_with_8px_of_padding_on_each_side_overflows_a_500px_viewport.png)

This feels like a code smell to me. 550px is a "magic number", and we shouldn't assume that it'll always be the right value; in the future, we might tweak the page's padding, and inadvertently break this UI!

Fortunately, we have another option: `clamp`. Here's what it looks like:

```html
<style>
  .column {
    width: clamp(500px, 65%, 800px);
    max-width: 100%;
    margin: 0 auto;
  }
</style>

<div class="column">
  <p>
    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
  </p>
  <p>
    It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
  </p>
</div>
```

`clamp` takes 3 values:

1. The minimum value
2. The ideal value
3. The maximum value

It works quite a bit like the trio of `min-width`, `width`, and `max-width`, but it combines it into *a single property value*. In other words, these two rules are functionally identical:

```css
/* Method 1 */
.column {
  min-width: 500px;
  width: 65%;
  max-width: 800px;
}

/* Method 2 */
.column {
  width: clamp(500px, 65%, 800px);
}
```

By moving our built-in constraints to the `clamp` value, we *free up* `max-width`. Our solution combines them:

```css
.column {
  width: clamp(500px, 65%, 800px);
  max-width: 100%;
}
```

In this snippet, we're essentially applying *two* maximum widths: `800px` and `100%`. Our `.column` element will never be larger than 800px *or* 100% of the available space.

This is handy, but it's only one example of the cool things `clamp` can do.

## It works with other properties!

Historically, we've only been able to limit widths and heights. There is no `min-padding`/`max-padding` or `min-font-size`/`max-font-size`.

The amazing thing about `clamp` is that *it's a value*, not a property. This means that it can be used with just about any property!

Here's a silly example:

```html
<style>
  .box {
    border: solid pink;
    border-width: clamp(4px, 4vw, 22px);
    background: navy;
    width: 100px;
    height: 100px;
    border-radius: 50%;
  }
</style>

<div class="box"></div>
```

We'll see how this trick can be used to create fluid typography in [an upcoming lesson](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/15-fluid-typography).

## Min and max

`clamp` allows us to specify a lower *and* upper bound. But what if we only want to limit one end?

There are `min` and `max` functions we can use as well:

```css
.box {
  padding: min(32px, 5vw);
}
```

This works just like [`Math.min`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/min) in JavaScript—it evaluates to whichever value is smaller.

In this example, our `.box` will have dynamic padding that scales with the viewport width, but only until it reaches 32px; it won't grow larger than that.

> Browser support
>
> `clamp` has [very good browser support](https://caniuse.com/css-math-functions). It's supported in the latest versions of all major browsers, though it's notably absent in Internet Explorer.
>
> For a while, `clamp` was less supported than its sibling functions `min` and `max`, because of Safari. Starting in Safari 13.4, however, there's no difference: all browsers support `min`, `max`, and `clamp` equally well.

## Exercises

### Max-height hero

A popular pattern is to have a "hero" that fills most of the viewport:

![An example of a hero, with some text over a large space photo](../../images/06_responsive_css_12_04_an_example_of_a_hero_with_some_text_over_a_large_space_photo.png)

Unfortunately, these types of user interfaces generally suffer from two problems:

**1.** If the font size is cranked up and/or if additional content is added, it can overflow onto the subsequent content:

![A version of the exercise with very-large text, overflowing and making a big mess](../../images/06_responsive_css_12_05_a_version_of_the_exercise_with_very_large_text_overflowing_and_making_a_big_mess.png)

**2.** On large & tall screens, it looks a little silly:

![A large desktop screen with a bunch of dead space around the heading](../../images/06_responsive_css_12_06_a_large_desktop_screen_with_a_bunch_of_dead_space_around_the_heading.png)

Update the playground below so that it meets these constraints:

- A default height of
  
  80vh
- A max height of 500px, to prevent it from getting too big on taller viewports:

- If the content doesn't fit, the hero should grow to prevent an overflow. You can test this by duplicating the content a bunch:

```html
<style>
  .hero {
    /* Change me: */
    height: 80vh;
  }
</style>

<div class="hero">
  <h1>Words and Things</h1>
  <h2 class="subhead">A collection of letters and symbols.</h2>
</div>
<main>
  <div class="max-width-wrapper">
    <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.
    </p>
    <p>
      If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.
    </p>
  </div>
</main>
```

**Solution:**

> Video skipped.

**Correction:** At around 6:15, I say "500px is the *bigger* of these two values", but I meant to say *smaller*.
