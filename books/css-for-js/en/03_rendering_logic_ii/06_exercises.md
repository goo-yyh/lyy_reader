# Positioning Exercises

These exercises combine normal flow, containing blocks, absolute positioning, and inset calculations. Try each task before reading its solution.

## 1. Bubble border

Reproduce this decoration without changing the document flow:

![A pink box with three circles attached to its top-left corner](../../images/03_rendering_logic_ii_06_01_a_pink_box_with_3_pink_circles_hung_in_the_top_left_corner.svg)

Requirements:

- `.box` must establish the containing block.
- Every circle must be absolutely positioned.
- The circles should inherit the border color.
- Their centers should sit on or near the box's top and left border.

```html
<div class="box">
  <span class="circle big"></span>
  <span class="circle medium"></span>
  <span class="circle small"></span>
</div>
```

<details>
<summary>Solution</summary>

```css
.box {
  position: relative;
  height: 150px;
  margin: 64px;
  border: 4px solid palevioletred;
  border-radius: 8px;
  color: palevioletred;
}

.circle {
  position: absolute;
  border: 4px solid currentColor;
  border-radius: 50%;
  background: white;
}

.big {
  top: -28px;
  left: -28px;
  width: 48px;
  height: 48px;
}

.medium {
  top: 22px;
  left: -20px;
  width: 28px;
  height: 28px;
}

.small {
  top: -14px;
  left: 28px;
  width: 18px;
  height: 18px;
}
```

`currentColor` makes the border follow `.box`'s `color`, so a theme can recolor the whole decoration in one place. Negative insets deliberately move the circles across the containing block's padding edge.

</details>

## 2. Product flag

Add a “New and Improved!” flag to the card shown below.

![Mockup of a watch product card](../../images/03_rendering_logic_ii_06_02_mockup_of_a_watch.png)

Requirements:

- The flag is anchored to the card, not the viewport.
- Its top edge is 8px below the card's padding edge.
- It protrudes 8px beyond the card's inline-start side.
- Its inline-end corners scale with the flag's own font size.
- The flag must not obscure the product heading at large text zoom.

```html
<article class="product-card">
  <img
    class="product-photo"
    src="/images/watch.jpg"
    alt="Minimal wristwatch with a dark leather strap"
  >
  <p class="flag">New and Improved!</p>
  <h2>Novus Watch <span>Series IV</span></h2>
  <p>The pinnacle of fashion and technology.</p>
</article>
```

<details>
<summary>Solution</summary>

```css
.product-card {
  position: relative;
  max-width: 20rem;
  margin-inline: auto;
  padding: 16px;
  border-radius: 8px;
  background: white;
  box-shadow: 0 2px 8px rgb(40 42 90 / 0.25);
}

.product-photo {
  display: block;
  width: 100%;
  height: auto;
}

.flag {
  position: absolute;
  top: 8px;
  left: -8px;
  margin: 0;
  padding-inline: 8px 16px;
  border-radius: 4px 1em 1em 4px;
  background: hsl(50deg 95% 85%);
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 2rem;
}

.product-card h2 {
  margin-block-start: 24px;
}
```

`1em` follows `.flag`'s computed font size; `1rem` would follow the root font size. The heading has its own spacing so text zoom does not make the out-of-flow flag collide with it.

</details>

## 3. Find the real containing block

Predict where the marker will appear, then make it align with the inner panel's top-right padding edge without changing `.marker`.

```html
<style>
  .page {
    position: relative;
    padding: 32px;
    border: 3px solid navy;
  }

  .panel {
    width: 240px;
    min-height: 120px;
    padding: 20px;
    border: 3px solid silver;
  }

  .marker {
    position: absolute;
    top: 0;
    right: 0;
    width: 24px;
    height: 24px;
    background: tomato;
  }
</style>

<main class="page">
  <section class="panel">
    <span class="marker"></span>
  </section>
</main>
```

<details>
<summary>Solution</summary>

Add `position: relative` to `.panel`:

```css
.panel {
  position: relative;
}
```

Before the change, `.page` is the nearest ancestor establishing an absolute-position containing block. Afterwards, `.panel` is the nearest one. No inset value needs to change.

</details>

## Review checklist

For every positioned component, be able to answer:

1. Is the box still in normal flow?
2. Which ancestor establishes its containing block?
3. Which box edge do the insets use?
4. What reserves space for content that must not be overlapped?
5. Will text zoom, localization, or dynamic content invalidate an explicit size?
