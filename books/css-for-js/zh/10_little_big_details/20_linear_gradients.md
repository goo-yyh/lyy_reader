# 线性渐变

`linear-gradient()` 会沿一条直线绘制颜色。它生成的是图像，因此要把它赋给 `background-image` 一类接受图像的属性。

## 方向与色标

不指定方向时，渐变从上向下。`0deg` 指向上方，`90deg` 指向右侧，`180deg` 指向下方。方向关键字有时更容易阅读：

```css
.banner {
  background-image: linear-gradient(
    to right,
    hsl(265deg 75% 45%),
    hsl(330deg 85% 55%)
  );
}
```

一个渐变可以包含任意数量的色标：

```html
<div class="spectrum" aria-hidden="true"></div>

<style>
  .spectrum {
    inline-size: min(30rem, 100%);
    block-size: 8rem;
    background-image: linear-gradient(
      90deg,
      deeppink,
      red,
      coral,
      gold,
      white
    );
  }
</style>
```

未提供位置时，浏览器会均匀分布色标：

![标出百分之零、二十五、五十、七十五和一百位置的五色标渐变](../../images/10_little_big_details_20_01_the_gradient_from_above_with_5_labels_showing_the_color_stops_at_0_25_50_75_and.png)

显式位置控制某种颜色在哪一点被完全达到：

```css
.compressed {
  background-image: linear-gradient(
    to right,
    deeppink 0%,
    red 10%,
    coral 20%,
    gold 30%,
    white 100%
  );
}
```

## 硬边与色带

两个相邻色标位于同一位置时，会形成突变边界。一个颜色后写两个位置，是在两处重复同一颜色的简写：

```css
.stripes {
  background-image: linear-gradient(
    90deg,
    deeppink 0% 20%,
    gold 20% 40%,
    slateblue 40% 60%,
    turquoise 60% 80%,
    white 80% 100%
  );
}
```

前一条色带的终点与后一条色带的起点重合，两者之间没有插值空间，因此边界保持清晰。

## 移动插值中点

两个色标之间不带颜色的百分比是颜色提示，它指定混合在何处到达中间颜色：

```html
<div class="hint early" aria-label="Gradient whose midpoint occurs at twenty percent"></div>
<div class="hint late" aria-label="Gradient whose midpoint occurs at eighty percent"></div>

<style>
  .hint {
    inline-size: min(24rem, 100%);
    block-size: 5rem;
    margin-block: 1rem;
  }

  .early {
    background: linear-gradient(to right, deeppink, 20%, gold);
  }

  .late {
    background: linear-gradient(to right, deeppink, 80%, gold);
  }
</style>
```

![颜色提示改变渐变中点位置的示意图](../../images/10_little_big_details_20_02_visualization_showing_how_the_hint_affects_the_gradient.png)

颜色提示改变的是相邻色标之间的插值曲线，不会移动色标本身。如果视觉过渡必须精确，应在组件的真实尺寸和色彩配置中检查完整渲染结果。
