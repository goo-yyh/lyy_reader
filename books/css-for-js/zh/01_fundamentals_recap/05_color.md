# 颜色

CSS 可以用多种坐标系统表示颜色，并把颜色应用到文字、背景、边框、阴影等位置。本节介绍日常开发最常用的颜色格式和透明度语法。

可以使用 `color` 属性调整指定元素的文本颜色：

```css
strong {
  color: red;
}
```

## 颜色格式

CSS 提供了许多不同的方式来表示颜色。

十六进制颜色值（如 `#ff0000`）很紧凑；函数式写法则更容易辨认和调整各个通道，并可直接附加透明度。

> **现代颜色格式**
>
> `oklab()` 和 `oklch()` 具有感知均匀性，因此与 HSL 相比，调整亮度和生成色板时更可预测。它们还可以在支持的显示器上表示 sRGB 色域之外的颜色。
>
> 应根据任务和产品的浏览器目标选择格式。需要回退时，先写旧格式声明，再写现代声明；无法解析后一个值的浏览器会保留前一个值：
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

当需要直接按色相角、饱和度和亮度思考时，HSL 仍然很实用。可以在浏览器 DevTools 中调整各通道，并比较 HSL 与 OKLCH 中相同数值变化产生的视觉差异。

```css
.box {
  background-color: hsl(0deg 100% 50%);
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
> `/` 是分隔符，不表示除法。在现代颜色语法中，斜杠之前的通道描述颜色，之后的值描述 alpha。CSS 的其他语法也会用同样的分隔方式区分两组不同含义的值。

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

`background` 系列属性还可以绘制渐变和图片。纯色 `background-color` 仍然适合作为回退，也可以作为半透明图片下面的一层底色。
