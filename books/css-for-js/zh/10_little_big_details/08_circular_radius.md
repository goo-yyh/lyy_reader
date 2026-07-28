# 动态盒子的圆形转角

`border-radius: 50%` 会分别取盒子自身宽度和高度的一半作为转角半径。它能让正方形变成圆形，但会让长方形变成椭圆形。

如果动态宽度的长方形需要由圆弧构成的胶囊形两端，可以使用大到足以让半径重叠的长度：

```html
<button class="pill" type="button">Add to collection</button>

<style>
  .pill {
    min-block-size: 2.75rem;
    padding-inline: 1.25rem;
    border: 0;
    border-radius: 9999px;
    color: white;
    background: rebeccapurple;
  }
</style>
```

浏览器不允许相邻圆角半径互相重叠。如果它们的总尺寸超过盒子，浏览器会按比例缩小所有半径，直到刚好容纳。对于 `200px × 100px` 的盒子，极大的统一半径最终会被限制为 `50px` 的圆形端部。

这是规范定义的行为，并非溢出造成的偶然结果。因此，在元素最终尺寸未知时，使用一个足够大的长度仍然有效。

## 百分比与长度值不同

可以在非正方形盒子上比较下面两个声明：

```css
.ellipse {
  border-radius: 50%;
}

.pill {
  border-radius: 9999px;
}
```

百分比会分别根据盒子的宽与高计算水平、垂直半径，因此转角是椭圆弧。超大长度起初具有相等的水平与垂直半径；按比例缩小时，这种关系会保留，所以端部仍是圆弧。

## 保持非对称比例

同一套缩放规则还可以创建上方转角比下方更圆的形状：

```html
<article class="arched-card"></article>

<style>
  .arched-card {
    inline-size: min(20rem, 100%);
    block-size: 10rem;
    border: 3px solid hsl(225deg 12% 40%);
    border-radius: 5000px 5000px 1000px 1000px;
    background: hsl(225deg 30% 96%);
  }
</style>
```

当半径需要缩小时，浏览器会应用同一个缩放因子，因此相对比例仍会保持。这里上方初始值是下方的五倍，最终轮廓会在盒子允许的范围内延续这种关系。

## 有意识地选择写法

- 需要半径同时跟随盒子宽高的圆形或椭圆时，使用 `50%`。
- 需要端部始终为圆弧的胶囊形时，使用非常大的长度。
- 组件变大时仍需保持固定转角尺寸，则使用 `0.75rem` 一类明确令牌。

有时也会用 `100vmax` 替代 `9999px`，但它只保证大于不超过视口尺寸的元素。当内容可能延伸到视口之外时，固定组件令牌或明确的超大长度更容易推理。
