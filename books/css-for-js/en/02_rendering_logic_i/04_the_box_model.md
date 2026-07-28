# The Box Model

Layout engines represent most visible elements as rectangular boxes. From the inside out, each box has four areas:

1. **Content** — text, images, or child boxes.
2. **Padding** — transparent space around the content.
3. **Border** — a visible or transparent edge around the padding.
4. **Margin** — space outside the border that separates this box from others.

![Illustration of a person in a winter coat, with a scarf and hat.](../../images/02_rendering_logic_i_04_01_illustration_of_a_man_in_a_winter_coat_with_scarf_and_hat.png)

The winter-coat analogy is useful: the person is the content, the stuffing is padding, the coat fabric is the border, and personal space is the margin.

The analogy has limits. Padding and borders belong to the rendered box, while margin is outside it. An element's background normally paints through the padding and underneath the border, but it does not paint into the margin.

## Which box does `width` size?

The answer depends on `box-sizing`.

The initial value is `content-box`. Under this model, `width` and `height` size the **content box**; padding and border are added outside those dimensions.

```html
<style>
  section {
    width: 500px;
  }

  .box {
    width: 100%;
    padding: 20px;
    border: 4px solid;
  }
</style>

<section>
  <div class="box"></div>
</section>
```

The `.box` content is 500px wide. Its border box is:

```text
500px content
+ 40px horizontal padding
+  8px horizontal border
= 548px border-box width
```

It therefore overflows the 500px section. Margin, if present, would sit outside that 548px border box.

![Browser developer tools showing the box-model calculation.](../../images/02_rendering_logic_i_04_02_screenshot_of_the_thing_element_showing_the_box_model_calculations.png)

With `border-box`, the declared size includes content, padding, and border:

```html
<style>
  section {
    width: 500px;
  }

  .box {
    box-sizing: border-box;
    width: 100%;
    padding: 20px;
    border: 4px solid;
  }
</style>

<section>
  <div class="box"></div>
</section>
```

Now the border box is exactly 500px wide. The browser subtracts 40px of padding and 8px of border, leaving a 452px content box.

`box-sizing` also affects `min-width`, `max-width`, `min-height`, and `max-height`. It never includes margin in the declared size.

## A project-wide default

Many projects use `border-box` everywhere because component sizes remain stable when padding or borders are added:

```css
html {
  box-sizing: border-box;
}

*,
*::before,
*::after {
  box-sizing: inherit;
}
```

`box-sizing` does not normally inherit. The first rule opts the root into `border-box`; the second explicitly makes every element and its generated `::before` and `::after` boxes inherit that choice.

This inheritance-based reset is easy to override at a subtree boundary:

```css
.legacy-widget {
  box-sizing: content-box;
}
```

Descendants that use `box-sizing: inherit` follow the widget's choice.

Neither model is universally “correct”. `border-box` is usually easier for layout dimensions, while `content-box` can be useful when the content area itself must stay at an exact size. The important thing is to know which edge a measurement controls.

For the formal behavior, see the [`box-sizing` reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-sizing).

## Practice

Calculate the content-box, border-box, and margin-box widths:

```css
.box {
  box-sizing: border-box;
  width: 300px;
  padding-inline: 24px;
  border-inline: 6px solid;
  margin-inline: 10px;
}
```

Then calculate them again after changing `box-sizing` to `content-box`.

### Solution

With `border-box`:

- Border box: 300px
- Content box: `300 - 48 - 12 = 240px`
- Margin box: `300 + 20 = 320px`

With `content-box`:

- Content box: 300px
- Border box: `300 + 48 + 12 = 360px`
- Margin box: `360 + 20 = 380px`

The margin is outside both sizing models.
