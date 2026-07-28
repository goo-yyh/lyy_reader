# 嵌套圆角半径

当圆角子元素位于圆角父元素内部时，如果两个盒子使用相同的 `border-radius`，转角处的间距会显得更厚：

![内外半径未对齐时嵌套转角的局部图](../../images/10_little_big_details_07_01_zoomed_in_screenshot_from_the_playground_above.png)

这是因为两个半径描述了不同的圆：

![嵌套卡片转角上两个不同心圆的示意图](../../images/10_little_big_details_07_02_the_dog_result_but_with_overlapping_circles_drawn_in_the_corner.png)

要让间距看起来均匀，两条圆弧应当同心：

![嵌套卡片转角上两个同心圆的示意图](../../images/10_little_big_details_07_03_the_dog_result_but_with_overlapping_circles_drawn_in_the_corner.png)

修正后，间距会沿整个转角保持视觉一致：

![修正后间距均匀的嵌套转角局部图](../../images/10_little_big_details_07_04_zoomed_in_screenshot_from_the_playground_above_but_with_fixed_corners.png)

## 计算关联半径

如果父元素与子元素之间的可见间距为 `g`，基本关系是：

```text
outer radius = inner radius + gap
```

![标出内半径、间距与外半径关系的测量图](../../images/10_little_big_details_07_05_the_dog_result_but_with_overlapping_circles_drawn_in_the_corner.png)

内半径为 `16px`、间距为 `8px` 时，对应的外半径就是 `24px`。把这些值集中保存，设计调整后关系仍能保持：

```html
<article class="card">
  <div class="card__media" aria-hidden="true"></div>
  <h2>Nested radii</h2>
  <p>The gap follows the same curve around every corner.</p>
</article>

<style>
  .card {
    --inner-radius: 1rem;
    --gap: 0.5rem;
    --outer-radius: calc(var(--inner-radius) + var(--gap));

    max-inline-size: 20rem;
    padding: var(--gap);
    border-radius: var(--outer-radius);
    background: hsl(220deg 25% 92%);
  }

  .card__media {
    aspect-ratio: 16 / 9;
    border-radius: var(--inner-radius);
    background: linear-gradient(135deg, coral, rebeccapurple);
  }
</style>
```

如果设计令牌给出的是外半径，也可以反向推导内半径：

```css
.card {
  --outer-radius: 1.5rem;
  --gap: 0.5rem;
  --inner-radius: max(0px, calc(var(--outer-radius) - var(--gap)));

  padding: var(--gap);
  border-radius: var(--outer-radius);
}

.card__media {
  border-radius: var(--inner-radius);
}
```

当间距大于外半径时，`max(0px, …)` 可以防止得到负半径。

## 以真实可见间距为准

计算时应使用两条可见曲线之间的距离，而不是机械地采用声明的 `padding`。父元素边框、额外包装层，或各边不同的内边距都会改变这段距离。遇到非对称间距时，应分别计算水平与垂直半径，或逐角声明。

同心几何只是起点，不是不可违背的规则。非常小的控件、粗边框或有意夸张的造型，在套用数学值后仍可能需要少量视觉校正。
