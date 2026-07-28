# 二线中心

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/13-two-line-centering

假设我们想把一个元素放在其母体中, 无论是横向还是纵向:

![A box that is horizontally and vertically centered within its parent](../../images/08_css_grid_12_01_a_box_that_is_horizontally_and_vertically_centered_within_its_parent.svg)

长期以来,这是一个众所周知的棘手挑战,特别是如果我们想要保持元素流入。

何时 Flexbox 因此,这项挑战变得不那么艰巨。 CSS:

内 CSS Grid我们可以用同样的把戏。 为了保持一致,我们将使用 `align-content` 改为 `align-items` (尽管两者在此情况下应产生类似的结果)。

因为我们准备 `justify-content` 和 `align-content` 以同样的价值,我们可以利用一个微小的简写:

```html
<style>
  .wrapper {
    display: grid;
    place-content: center;
  }
</style>

<section class="wrapper">
  <div class="box"></div>
</section>
```

那个 `place-content` 属性将同时设置 `justify-content` 和 `align-content` 同时。 这意味着我们现在有了 CSS 中心诡计,这就是 **just 2 declarations long!**

现代 CSS 真他妈的酷
