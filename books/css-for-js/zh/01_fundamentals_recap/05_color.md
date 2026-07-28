# 颜色

Source: https://courses.joshwcomeau.com/css-for-js/00-recap/05-color

CSS 中的颜色是一个 *非常* 大的话题，后面课程还会反复回到它。我们会学习如何用颜色做很多很棒的事情。不过现在，先关注基础。

可以使用 `color` 属性调整指定元素的文本颜色：

```css
strong {
  color: red;
}
```

## 颜色格式

CSS 提供了许多不同的方式来表示颜色。

很多开发者会使用十六进制颜色值（`#FF0000`），但我认为还有更好的选择！

来看看这些选择是什么。

> **更喜欢文字形式？**
>
> 下面的视频会解释 4 种不同颜色格式的工作方式。如果你更想阅读同主题的交互式文章，可以看看我的博客文章：[Color Formats in CSS](https://www.joshwcomeau.com/css/color-formats/)。

> 视频已跳过。

> **现代颜色格式**
>
> 在这段视频的结尾，我提到过 LAB 和 LCH 这类更新的、感知均匀的颜色格式，但当时它们的支持度还不高。录制视频之后，浏览器支持已经好了很多；截至 2025 年 11 月，支持率已经[大约达到 92%](https://caniuse.com/wf-oklab)。
>
> 在我看来，目前最好的颜色格式是 `oklch()`。它是感知均匀的，并且在广色域显示器上支持更丰富的颜色范围。话虽如此，我大多数时候仍然会使用 `hsl()`。它用百分比表示亮度和饱和度，比 LCH 中那些“无边界”的数值直观得多。而且，虽然 92% 的浏览器支持率已经很不错，但我并不想让每 12 个用户里就有 1 个看不到颜色！
>
> 我们 *可以* 提供 HSL 作为回退值，但坦白说，除非设计里使用了 *非常* 鲜艳的颜色，否则我觉得这件事有点太麻烦，不太值得。下面展示了如何用特性查询来实现：
>
> ```css
> .vibrant-element {
>   /* Fallback color using HSL: */
>   background: hsl(340deg 100% 50%);
>
>   /* Vibrant color using oklch: */
>   background: oklch(0.65 0.25 3);
> }
> ```

如前所述，我最喜欢的颜色格式是 HSL（Hue/Saturation/Lightness，色相/饱和度/亮度）。你可以使用下面视频里的颜色选择器，建立对它的直觉。

**使用方式：** 点击/轻点并拖动两个控制点来调整颜色。如果你没有使用指针设备，也可以聚焦控制点，然后使用方向键调整。

```css
.box {
  background-color: hsl(0deg 100% 50%)
}
```

通常可以放十六进制颜色值的地方，也都可以使用 HSL 颜色：

```css
.colorful-thing {
  color: hsl(200deg 100% 50%);
  border-bottom: 3px solid hsl(100deg 75% 50%);
}
```

第一个数字带有 `deg` 后缀，因为它表示角度（从 0° 到 360°）；后面两个数字是百分比（从 0% 到 100%）。

## 透明度

某些颜色格式允许我们额外提供一个值，用来表示 *alpha 通道*。

它衡量的是不透明度。值为 1（默认值）时，颜色完全不透明、完全实心。值为 0 时，颜色不可见。我们可以使用小数值来创建半透明颜色。

下面是在 HSL 中表示透明度的方式：

```html
<style>
  .first.box {
    background-color: hsl(340deg 100% 50% / 1);
  }
  .second.box {
    background-color: hsl(340deg 100% 50% / 0.75);
  }
  .third.box {
    background-color: hsl(340deg 100% 50% / 0.5);
  }
  .fourth.box {
    background-color: hsl(340deg 100% 50% / 0.25);
  }
</style>

<div class="first box"></div>
<div class="second box"></div>
<div class="third box"></div>
<div class="fourth box"></div>
```

> **这个斜杠是怎么回事？**
>
> 很多同学问过这个有点奇怪的语法：为什么 `hsl` 函数里会有一个斜杠？
>
> `/` 字符正在成为现代 CSS 中越来越常见的模式。它并不是表示 *除法*，而是表示 *分隔*。斜杠允许我们把值分成不同组。第一组描述颜色，第二组描述不透明度。
>
> 后面我们会看到，同样的语法[也可以用于 border-radius](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02-radius#full-shorthand-syntax)，用来分隔水平半径和垂直半径。在 CSS Grid 中，当元素[跨越多行或多列](https://courses.joshwcomeau.com/css-for-js/07-css-grid/08-tracks-and-lines)时，也会用到这种写法。

> **浏览器支持**
>
> 这个 “版本” 的 HSL 颜色来自 2016 年 CSS 颜色规范的一次修订。它拥有广泛的浏览器支持，但 *不能* 在 Internet Explorer 中工作。
>
> 如果你的项目需要支持 IE，就需要使用稍有不同的语法：

### 背景颜色

`color` 属性只会影响文本颜色。如果想设置元素背景的颜色，可以使用 `background-color` 属性。

下面展示如何创建一种“荧光笔”效果：

```html
<style>
  em {
    background-color: hsl(50deg 100% 50%);
  }
</style>

<p>
  This is a paragraph with a
  <em>highlighted section</em>.
</p>
```

后面我们会看到，除了纯色，还可以把图片和渐变作为背景传进去，并学习用它们能做出的各种酷炫效果。
