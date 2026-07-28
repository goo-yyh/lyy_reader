# 网纹半径

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02.01-nested-radius

让我们看看 *super common* 错人了

假设我们有一个四舍五入的元素 在四舍五入的容器。 我们对父母和子女都使用同样的边界线:

角落不会 *quite* 看对了吗? 看看他们中间有多粗壮:

![Zoomed-in screenshot from the playground above](../../images/10_little_big_details_07_01_zoomed_in_screenshot_from_the_playground_above.png)

用同样的 `border-radius`两个角都按照自己的圆圈来圆

![The dog result, but with overlapping circles drawn in the corner](../../images/10_little_big_details_07_02_the_dog_result_but_with_overlapping_circles_drawn_in_the_corner.png)

我们的拐角看起来会更一致 如果两个拐角共用同一个中心点,像树环:

![The dog result, but with overlapping circles drawn in the corner](../../images/10_little_big_details_07_03_the_dog_result_but_with_overlapping_circles_drawn_in_the_corner.png)

这样,角是相同的厚度 一路:

![Zoomed-in screenshot from the playground above, but with fixed corners](../../images/10_little_big_details_07_04_zoomed_in_screenshot_from_the_playground_above_but_with_fixed_corners.png)

我们怎么计算? 我们的目标是找出大圆圈的半径。 要做到这一点,我们需要总结 内圈的半径 以及任何粘贴或其他间隔:

![The dog result, but with overlapping circles drawn in the corner](../../images/10_little_big_details_07_05_the_dog_result_but_with_overlapping_circles_drawn_in_the_corner.png)

在这种情况下,正确的外半径是24px(16px内半径+8px pading).

我们可以用 `calc` 和 CSS 用于计算我们的变量:

```html
<style>
  .card {
    /* ⚠️ Try changing these numbers! */
    --inner-radius: 16px;
    --padding: 8px;

    border-radius: calc(
      var(--inner-radius) + var(--padding)
    );
    padding: var(--padding);
  }
  .avatar {
    border-radius: var(--inner-radius);
  }
</style>

<article class="card">
  <img
    class="avatar"
    alt="Dog avatar"
    src="https://courses.joshwcomeau.com/cfj-mats/article-image-spot.jpg"
  />
  <h2>Spot</h2>
  <p>Perennial Good Boy. Parlimentary candidate, district 22. Dog park YIMBY.</p>
</article>
```

如果知道外半径,我们想计算内半径呢? 我们可以做同样的计算, 除了我们减去 垫而不是加:

```html
<style>
  .card {
    --outer-radius: 24px;
    --padding: 8px;
    
    border-radius: var(--outer-radius);
    padding: var(--padding);
  }
  .avatar {
    border-radius: calc(
      var(--outer-radius) - var(--padding)
    );
  }
</style>

<article class="card">
  <img
    class="avatar"
    alt="Dog avatar"
    src="https://courses.joshwcomeau.com/cfj-mats/article-image-spot.jpg"
  />
  <h2>Spot</h2>
  <p>Perennial Good Boy. Parlimentary candidate, district 22. Dog park YIMBY.</p>
</article>
```

许多开发者通过猜测/试测-和-错误来得出嵌入半径值. 这么想出完美的价值 实在太难了

希望这个解释能让过程更加直观,
